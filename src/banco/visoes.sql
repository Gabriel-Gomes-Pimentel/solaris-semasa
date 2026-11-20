-- Valores calculados do Solaris (card #157): nível, última leitura, status e a visão pública do app.
-- PostgreSQL PADRÃO. Nada disso é guardado: é calculado a cada consulta (modelo de dados, seção 5).
-- Roda depois de esquema.sql e antes de acesso.sql.
--
-- O "agora" das visões é agora(): now(), ou o instante simulado de `configuracao` (os protótipos usam 29/10/2026, 14:35).

begin;

-- O instante que vale como "agora". É security definer porque quem consulta as visões (como o app) não lê `configuracao`.
create function agora() returns timestamptz
language sql stable security definer set search_path = '' as $$
  select coalesce((select agora_simulado from public.configuracao), now())
$$;

-- RN02: nível de conforto. Nulo quando falta temperatura ou umidade (falha de sensor).
-- Os limites são provisórios (a validar com o SEMASA): ficam só aqui, em um lugar.
create function nivel_de(temperatura numeric, umidade numeric) returns text
language sql immutable as $$
  select case
    when temperatura is null or umidade is null then null
    when temperatura >= 32 or umidade < 30 then 'grave'
    when temperatura >= 29 or umidade < 40 then 'atencao'
    else 'confortavel'
  end
$$;

-- Quem é o usuário do painel logado: 'consulta', 'administracao' ou nulo (sem login, sem cadastro ou inativo). Aqui é só um
-- padrão que devolve nulo (ninguém), para as visões do dashboard existirem em qualquer PostgreSQL. O acesso.sql (Supabase)
-- redefine esta função com o login de verdade.
create function perfil_atual() returns text
language sql stable as $$ select null::text $$;

-- RF015: a leitura mais recente de cada dispositivo.
create view ultima_leitura as
select distinct on (dispositivo_id) *
from leitura
order by dispositivo_id, coletada_em desc;

-- RN17: a última leitura em operação, mesmo que a mais recente seja uma falha de sensor.
create view ultima_leitura_valida as
select distinct on (dispositivo_id) *
from leitura
where estado_operacional = 'em_operacao'
order by dispositivo_id, coletada_em desc;

-- RN05 e RN11: desatualizada e status do dispositivo, pela última mensagem RECEBIDA.
-- Exatamente 2x o intervalo ainda é atual; passou disso, sem comunicação.
create view dispositivo_status as
select
  d.id                 as dispositivo_id,
  d.refugio_id,
  d.situacao,
  d.intervalo_envio_s,
  l.coletada_em,
  l.recebida_em,
  l.estado_operacional,
  l.temperatura_c,
  l.umidade_pct,
  (l.recebida_em is null
     or agora() - l.recebida_em > make_interval(secs => 2 * d.intervalo_envio_s)) as desatualizada,
  case
    when l.recebida_em is null
      or agora() - l.recebida_em > make_interval(secs => 2 * d.intervalo_envio_s) then 'sem_comunicacao'
    when l.estado_operacional = 'falha_sensor' then 'falha_sensor'
    else 'online'
  end as status
from dispositivo d
left join ultima_leitura l on l.dispositivo_id = d.id;

-- Visão pública: a ÚNICA porta de leitura do app (card #156, seção 2.2).
-- Só o que a lista e o detalhe mostram. Sem chave, bateria, firmware, endereço, responsável, chamados nem credencial (RN21).
-- RN28: sem leitura atual (sem comunicação, falha de sensor), nível e temperatura vêm nulos.
create view refugio_publico as
select
  r.id,
  r.nome,
  r.tipo,
  b.nome as bairro,
  r.latitude,
  r.longitude,
  r.funcionamento_24h,
  r.dias_funcionamento,
  r.abre,
  r.fecha,
  coalesce(s.status, 'sem_comunicacao') as status,
  s.coletada_em as ultima_coleta_em,
  case when s.status = 'online' then s.temperatura_c end as temperatura_c,
  case when s.status = 'online' then s.umidade_pct end as umidade_pct,
  case when s.status = 'online' then nivel_de(s.temperatura_c, s.umidade_pct) end as nivel
from refugio r
join bairro b on b.id = r.bairro_id
left join dispositivo_status s on s.refugio_id = r.id;

commit;
