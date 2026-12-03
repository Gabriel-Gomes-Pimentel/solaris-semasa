-- Esquema do banco do Solaris (card #157).
-- PostgreSQL PADRÃO: nada aqui depende do Supabase (o que depende está em acesso.sql).
-- Modelo e motivos de cada campo: document/outros/modelo-de-dados.md.
-- Ordem de execução: esquema.sql, visoes.sql, acesso.sql (ver README.md).

begin;

-- ---------------------------------------------------------------------------
-- bairro: lista fixa, com o centro aproximado (RF028, RN26)
-- ---------------------------------------------------------------------------
create table bairro (
  id              smallint generated always as identity primary key,
  nome            text          not null unique,
  latitude_centro numeric(9, 6) not null,
  longitude_centro numeric(9, 6) not null
);

-- ---------------------------------------------------------------------------
-- refugio (RF011, RF026, RF029, RF030, RN29, RN31)
-- ---------------------------------------------------------------------------
-- O id segue o formato dos dados simulados (refugio-001). A carga inicial (#158) deve ajustar a sequência.
create sequence refugio_seq;

create table refugio (
  id                  text primary key default ('refugio-' || lpad(nextval('refugio_seq')::text, 3, '0')),
  nome                text          not null,
  tipo                text          not null,
  bairro_id           smallint      not null references bairro (id),
  endereco            text          not null,
  latitude            numeric(9, 6) not null,
  longitude           numeric(9, 6) not null,
  funcionamento_24h   boolean       not null default true,
  dias_funcionamento  text[],
  abre                time,
  fecha               time,
  responsavel         text,          -- SETOR responsável, nunca o nome de uma pessoa (RN18)
  comodidades         text[]        not null default '{}',
  criado_em           timestamptz   not null default now(),

  constraint refugio_id_formato   check (id ~ '^refugio-[0-9]{3,}$'),
  constraint refugio_nome_tamanho check (char_length(btrim(nome)) between 2 and 80),
  constraint refugio_tipo         check (tipo in ('aberto', 'fechado')),
  -- RN29: coordenadas dentro dos limites de Santo André
  constraint refugio_latitude     check (latitude  between -23.8  and -23.6),
  constraint refugio_longitude    check (longitude between -46.62 and -46.43),
  -- RN31: ou funciona 24 h, ou tem dias e horário (abre antes de fecha), nunca os dois
  constraint refugio_funcionamento check (
    (funcionamento_24h and dias_funcionamento is null and abre is null and fecha is null)
    or
    (not funcionamento_24h
       and dias_funcionamento is not null
       and cardinality(dias_funcionamento) > 0
       and dias_funcionamento <@ array['dom','seg','ter','qua','qui','sex','sab']
       and abre is not null and fecha is not null and abre < fecha)
  )
);
alter sequence refugio_seq owned by refugio.id;

-- shortcut: único sem diferenciar maiúsculas, mas diferenciando acentos (o dashboard já compara sem acento);
-- para o banco também ignorar acento, usar a extensão unaccent com uma função imutável.
create unique index refugio_nome_unico on refugio (lower(btrim(nome)));
create index refugio_bairro_idx on refugio (bairro_id);

-- ---------------------------------------------------------------------------
-- dispositivo (RF011, RN07, RN24)
-- ---------------------------------------------------------------------------
create table dispositivo (
  id                      text primary key,
  refugio_id              text        not null unique references refugio (id),   -- RN07: um dispositivo por refúgio
  nome                    text        not null,
  localizacao_descritiva  text        not null,
  situacao                text        not null default 'ativo',
  intervalo_envio_s       integer     not null default 60,
  firmware                text,
  proxima_manutencao      date,
  bateria_pct             smallint,    -- sem origem no MVP: fica nulo (modelo de dados, seção 8, item 1)
  sinal_wifi_dbm          smallint,    -- idem
  criado_em               timestamptz not null default now(),

  constraint dispositivo_id_formato check (id ~ '^RC-[0-9]{2}$'),           -- limite de 99: modelo de dados, seção 2.3
  constraint dispositivo_situacao   check (situacao in ('ativo', 'inativo', 'em_manutencao')),
  constraint dispositivo_intervalo  check (intervalo_envio_s >= 30),         -- RN24
  constraint dispositivo_bateria    check (bateria_pct between 0 and 100)
);

-- ---------------------------------------------------------------------------
-- credencial_dispositivo: SÓ o hash da chave (RF012, RN21, RNF05)
-- ---------------------------------------------------------------------------
create table credencial_dispositivo (
  dispositivo_id text        primary key references dispositivo (id) on delete cascade,
  chave_hash     text        not null,
  -- Só para dizer qual chave está em uso (aparece como •••• 4F2A). É GERADA a partir dos 4 primeiros caracteres do HASH, não da
  -- chave: nenhum pedaço da chave fica no banco.
  chave_final    char(4)     generated always as (upper(left(chave_hash, 4))) stored,
  criada_em      timestamptz not null default now(),
  revogada_em    timestamptz
);

-- ---------------------------------------------------------------------------
-- leitura (RF009, RF013, RF017, RN01, RN08, RN09, RN10, RN16, RN20)
-- ---------------------------------------------------------------------------
create table leitura (
  id                  bigint generated always as identity primary key,
  dispositivo_id      text          not null references dispositivo (id),
  coletada_em         timestamptz   not null,                       -- momento da coleta, enviado pelo device
  recebida_em         timestamptz   not null default now(),         -- momento em que a plataforma recebeu (RN05, RN11, RN20)
  estado_operacional  text          not null,
  temperatura_c       numeric(4, 1),
  umidade_pct         numeric(4, 1),
  temperatura_rua_c   numeric(4, 1),   -- estação de referência; sem carga no MVP (modelo de dados, seção 8, item 2)

  constraint leitura_estado check (estado_operacional in ('em_operacao', 'falha_sensor')),
  -- RN01, RN08, RN09, RN16: em operação exige os dois valores nas faixas; falha de sensor exige os dois nulos.
  -- Atenção: "x between a and b" é nulo (e passa no CHECK) quando x é nulo, por isso o "is not null" explícito.
  constraint leitura_estado_valores check (
    (estado_operacional = 'em_operacao'
       and temperatura_c is not null and temperatura_c between -40 and 80
       and umidade_pct   is not null and umidade_pct   between 0 and 100)
    or
    (estado_operacional = 'falha_sensor' and temperatura_c is null and umidade_pct is null)
  ),
  -- RN10 e RN20: um reenvio depois da reconexão não duplica a leitura. Este índice único também serve à
  -- última leitura (RF015) e ao histórico em ordem cronológica, lido de trás para frente: não precisa de outro.
  constraint leitura_unica unique (dispositivo_id, coletada_em)
);

-- ---------------------------------------------------------------------------
-- chamado (RF019, RN17)
-- ---------------------------------------------------------------------------
create table chamado (
  id              integer generated by default as identity primary key,   -- "by default": a carga inicial mantém os números #11 a #15
  dispositivo_id  text        not null references dispositivo (id),
  componente      text        not null,
  diagnostico     text        not null,
  aberto_em       timestamptz not null default now(),
  prazo           date,
  equipe          text,
  encerrado_em    timestamptz,    -- nulo = aberto (modelo de dados, seção 8, item 4)

  constraint chamado_encerramento check (encerrado_em is null or encerrado_em >= aberto_em)
);
create index chamado_dispositivo_idx on chamado (dispositivo_id);
create index chamado_abertos_idx     on chamado (aberto_em desc) where encerrado_em is null;

-- ---------------------------------------------------------------------------
-- usuario: servidor do SEMASA com acesso ao painel (RF014, RN12)
-- ---------------------------------------------------------------------------
create sequence usuario_seq;

create table usuario (
  id              text primary key default ('usuario-' || lpad(nextval('usuario_seq')::text, 3, '0')),
  auth_id         uuid unique,    -- liga a linha ao login no Supabase Auth; o e-mail de login e a SENHA ficam lá, nunca aqui (#156)
  nome            text        not null,
  email           text        not null,   -- e-mail institucional, o que o Perfil mostra; o login usa o mesmo e-mail
  perfil          text        not null,
  ativo           boolean     not null default true,
  cadastrado_por  text references usuario (id),   -- RN12: quem autorizou o cadastro
  criado_em       timestamptz not null default now(),
  geral           boolean     not null default false,   -- a administração geral: mexe nas outras contas de administração

  constraint usuario_geral_e_administracao check (not geral or perfil = 'administracao'),
  constraint usuario_id_formato   check (id ~ '^usuario-[0-9]{3,}$'),
  constraint usuario_nome_tamanho check (char_length(btrim(nome)) between 2 and 80),
  constraint usuario_email_forma  check (email ~ '^[^@[:space:]]+@[^@[:space:]]+$'),
  constraint usuario_perfil       check (perfil in ('consulta', 'administracao'))
);
alter sequence usuario_seq owned by usuario.id;
create unique index usuario_email_unico on usuario (lower(email));
create unique index usuario_um_so_geral on usuario ((true)) where geral;

-- ---------------------------------------------------------------------------
-- alerta_lido: quem já leu cada alerta no sino do painel (#256)
-- ---------------------------------------------------------------------------
create table alerta_lido (
  chamado_id  integer     not null references chamado (id) on delete cascade,
  usuario_id  text        not null references usuario (id) on delete cascade,
  lido_em     timestamptz not null default now(),
  primary key (usuario_id, chamado_id)
);

-- ---------------------------------------------------------------------------
-- registro_acesso: auditoria do painel; retenção de 6 meses (política de privacidade, 3.1.6.7)
-- ---------------------------------------------------------------------------
create table registro_acesso (
  id           bigint generated always as identity primary key,
  usuario_id   text references usuario (id) on delete set null,   -- nulo quando o e-mail tentado não existe
  ocorrido_em  timestamptz not null default now(),
  ip           inet        not null,
  resultado    text        not null,

  constraint registro_acesso_resultado check (resultado in ('sucesso', 'falha'))
);
create index registro_acesso_ocorrido_idx on registro_acesso (ocorrido_em);   -- serve à limpeza dos registros antigos

-- ---------------------------------------------------------------------------
-- configuracao: UMA linha só. Com agora_simulado preenchido, as visões usam esse instante no lugar de now()
-- ("modo demonstração": os dados simulados são de 29/10/2026, como nos protótipos). Nulo = tempo real.
-- ---------------------------------------------------------------------------
create table configuracao (
  id             boolean primary key default true check (id),
  agora_simulado timestamptz
);
insert into configuracao (id) values (true);

commit;
