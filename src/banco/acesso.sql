-- Regras de acesso do Solaris (card #156, aplicadas no card #157).
-- ESPECÍFICO DO SUPABASE: usa os papéis anon e authenticated e a função auth.uid().
-- Trocar de hospedagem é reescrever só este arquivo; esquema.sql e visoes.sql são PostgreSQL padrão.
-- Roda por último, depois de esquema.sql e visoes.sql. Quem pode o quê: document/outros/banco-e-acesso.md.
--
-- Papéis: anon = o app, sem login; authenticated = servidor do SEMASA logado (o perfil vem da tabela usuario);
-- service_role = a rotina do servidor (chave secreta), que ignora a RLS.
-- shortcut: o serviço usa o service_role, que tem acesso total; trocar por um papel próprio com só
-- INSERT em leitura e chamado quando houver produção (banco-e-acesso.md, seção 2).

begin;

-- ---------------------------------------------------------------------------
-- 1. Funções de apoio
-- ---------------------------------------------------------------------------

-- Perfil de quem está logado: 'consulta', 'administracao' ou nulo (sem login, sem cadastro ou inativo).
-- Substitui o padrão de visoes.sql (que devolve nulo para todos) pela leitura do login do Supabase.
create or replace function perfil_atual() returns text
language sql stable security definer set search_path = '' as $$
  select perfil from public.usuario where auth_id = auth.uid() and ativo
$$;

-- As funções SECURITY DEFINER daqui e do operacoes.sql usam `search_path = ''` e nomes com o schema (public.tabela): rodam com
-- privilégio de dono, e um search_path com schemas graváveis deixaria um objeto falso tomar o lugar do verdadeiro.
--
-- Gera (ou rotaciona) a chave do dispositivo. A chave aparece UMA vez, no retorno; no banco fica só o hash (RF012, RN21).
-- A chave antiga deixa de valer na hora, e uma chave revogada volta a valer.
create function gerar_chave_dispositivo(p_dispositivo_id text) returns text
language plpgsql security definer set search_path = '' as $$
declare
  v_chave text;
begin
  if auth.uid() is not null and public.perfil_atual() is distinct from 'administracao' then
    raise exception 'Só a administração gera chaves de dispositivo.' using errcode = '42501';
  end if;
  if not exists (select 1 from public.dispositivo where id = p_dispositivo_id) then
    raise exception 'O dispositivo % não existe.', p_dispositivo_id using errcode = 'P0002';
  end if;

  v_chave := replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '');   -- 64 caracteres, 2 x 122 bits aleatórios

  insert into public.credencial_dispositivo (dispositivo_id, chave_hash, criada_em, revogada_em)
  values (p_dispositivo_id, encode(sha256(convert_to(v_chave, 'UTF8')), 'hex'), now(), null)
  on conflict (dispositivo_id) do update
    set chave_hash = excluded.chave_hash, criada_em = now(), revogada_em = null;

  return v_chave;
end
$$;

create function revogar_chave_dispositivo(p_dispositivo_id text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is not null and public.perfil_atual() is distinct from 'administracao' then
    raise exception 'Só a administração revoga chaves de dispositivo.' using errcode = '42501';
  end if;
  update public.credencial_dispositivo set revogada_em = now()
   where dispositivo_id = p_dispositivo_id and revogada_em is null;
end
$$;

create function eh_administracao_geral() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.usuario where auth_id = auth.uid() and ativo and geral)
$$;
-- RN12: o perfil de consulta só muda o PRÓPRIO nome. Perfil, e-mail, situação e quem cadastrou são da administração.
create function usuario_protege_campos() returns trigger
language plpgsql as $$
begin
  if auth.uid() is not null and perfil_atual() is distinct from 'administracao'
     and (new.id, new.auth_id, new.email, new.perfil, new.ativo, new.cadastrado_por)
         is distinct from
         (old.id, old.auth_id, old.email, old.perfil, old.ativo, old.cadastrado_por) then
    raise exception 'Só a administração altera esses campos do usuário.' using errcode = '42501';
  end if;
  -- Ninguém logado marca nem desmarca a administração geral: só os scripts (sem auth.uid()).
  if auth.uid() is not null and new.geral is distinct from old.geral then
    raise exception 'A administração geral não é definida pelo painel.' using errcode = '42501';
  end if;
  -- Conta de administração é protegida de quem está logado: só o nome muda. Sem isto, bastaria rebaixar a conta para depois
  -- excluí-la pelo servidor. A exceção é a administração geral, que mexe nas outras; a conta dela é protegida de todos.
  if auth.uid() is not null and old.perfil = 'administracao' and (old.geral or not eh_administracao_geral())
     and (new.id, new.auth_id, new.email, new.perfil, new.ativo, new.cadastrado_por)
         is distinct from
         (old.id, old.auth_id, old.email, old.perfil, old.ativo, old.cadastrado_por) then
    raise exception 'Em conta de administração só o nome pode ser alterado.' using errcode = '42501';
  end if;
  return new;
end
$$;

create trigger usuario_protege_campos
before update on usuario
for each row execute function usuario_protege_campos();

-- ---------------------------------------------------------------------------
-- 2. Tudo negado por padrão
-- ---------------------------------------------------------------------------
-- O Supabase dá permissão total a anon e authenticated nos objetos novos. Aqui tiramos tudo e devolvemos só o necessário.
alter default privileges in schema public revoke all on tables    from anon, authenticated;
alter default privileges in schema public revoke all on sequences from anon, authenticated;
alter default privileges in schema public revoke all on functions from anon, authenticated;

revoke all on all tables    in schema public from anon, authenticated;
revoke all on all sequences in schema public from anon, authenticated;
revoke all on all functions in schema public from public, anon, authenticated;

-- A visão pública chama nivel_de() e agora(), e o PostgreSQL confere a permissão de executar funções de quem CONSULTA a visão
-- (diferente das tabelas, conferidas no dono da visão). A função é pura e não expõe nada: liberar para quem lê a visão.
grant execute on function nivel_de(numeric, numeric), agora() to anon, authenticated;

-- ---------------------------------------------------------------------------
-- 3. RLS ligada em todas as tabelas
-- ---------------------------------------------------------------------------
alter table bairro                 enable row level security;
alter table refugio                enable row level security;
alter table dispositivo            enable row level security;
alter table credencial_dispositivo enable row level security;
alter table leitura                enable row level security;
alter table chamado                enable row level security;
alter table usuario                enable row level security;
alter table registro_acesso        enable row level security;
alter table alerta_lido            enable row level security;
alter table configuracao           enable row level security;   -- sem política: ninguém lê nem escreve pela API

-- ---------------------------------------------------------------------------
-- 4. O app (anon): só lê a lista de bairros e a visão pública. CR02: não escreve em nada.
-- ---------------------------------------------------------------------------
grant select on bairro, refugio_publico to anon;
create policy bairro_publico on bairro for select to anon using (true);

-- ---------------------------------------------------------------------------
-- 5. Servidores logados (authenticated). O perfil decide a escrita (RN12).
-- ---------------------------------------------------------------------------
grant usage on schema public to authenticated;
grant execute on function perfil_atual(), eh_administracao_geral() to authenticated;
grant execute on function gerar_chave_dispositivo(text), revogar_chave_dispositivo(text) to authenticated;
grant usage on sequence refugio_seq, usuario_seq to authenticated;

-- Leitura para consulta e administração. "Estar logado" NÃO basta: a conta precisa ter uma linha ATIVA em `usuario` (perfil_atual()
-- não nulo). Sem isso, quem criasse uma conta no serviço de login (cadastro aberto) leria o painel. Desligue também o cadastro
-- aberto no Supabase (README). As visões *_painel filtram pelo mesmo critério por dentro (elas ignoram a RLS). As visões de
-- apoio (ultima_leitura, ultima_leitura_valida, dispositivo_status) NÃO são liberadas: só as outras visões as usam por dentro.
grant select on bairro, refugio, dispositivo, leitura, chamado,
                refugio_publico,
                refugio_painel, historico_refugio, dispositivo_painel, manutencao_painel to authenticated;
create policy bairro_ler      on bairro      for select to authenticated using (true);   -- dado público, como para o app
create policy refugio_ler     on refugio     for select to authenticated using (perfil_atual() is not null);
create policy dispositivo_ler on dispositivo for select to authenticated using (perfil_atual() is not null);
create policy leitura_ler     on leitura     for select to authenticated using (perfil_atual() is not null);
create policy chamado_ler     on chamado     for select to authenticated using (perfil_atual() is not null);

-- Escrita só da administração. Ninguém apaga nada, e ninguém altera uma leitura (RN10, RN16).
grant insert, update on refugio, dispositivo, chamado to authenticated;
create policy refugio_inserir      on refugio      for insert to authenticated with check (perfil_atual() = 'administracao');
create policy refugio_atualizar    on refugio      for update to authenticated using (perfil_atual() = 'administracao') with check (perfil_atual() = 'administracao');
create policy dispositivo_inserir  on dispositivo  for insert to authenticated with check (perfil_atual() = 'administracao');
create policy dispositivo_atualizar on dispositivo for update to authenticated using (perfil_atual() = 'administracao') with check (perfil_atual() = 'administracao');
create policy chamado_inserir      on chamado      for insert to authenticated with check (perfil_atual() = 'administracao');
create policy chamado_atualizar    on chamado      for update to authenticated using (perfil_atual() = 'administracao') with check (perfil_atual() = 'administracao');

-- Credencial: a administração lê só as colunas que não são o hash (RN21). Criar, rotacionar e revogar só pelas funções.
grant select (dispositivo_id, chave_final, criada_em, revogada_em) on credencial_dispositivo to authenticated;
create policy credencial_ler on credencial_dispositivo for select to authenticated using (perfil_atual() = 'administracao');

-- Usuário: cada um lê e atualiza a própria linha (o gatilho limita a atualização ao nome); a administração, todas.
grant select, insert, update on usuario to authenticated;
create policy usuario_ler       on usuario for select to authenticated using (perfil_atual() = 'administracao' or (perfil_atual() is not null and auth_id = auth.uid()));
create policy usuario_inserir   on usuario for insert to authenticated with check (perfil_atual() = 'administracao' and not geral);
create policy usuario_atualizar on usuario for update to authenticated
  using (perfil_atual() = 'administracao' or (perfil_atual() is not null and auth_id = auth.uid()))
  with check (perfil_atual() = 'administracao' or (perfil_atual() is not null and auth_id = auth.uid()));

-- Registro de acessos: só a administração lê; quem grava é o servidor.
grant select on registro_acesso to authenticated;
create policy registro_acesso_ler on registro_acesso for select to authenticated using (perfil_atual() = 'administracao');

grant select, insert on alerta_lido to authenticated;
-- Cada pessoa ativa vê e grava só as PRÓPRIAS marcações; ninguém altera nem apaga.
create policy alerta_lido_ler on alerta_lido for select to authenticated
  using (exists (select 1 from usuario u where u.id = usuario_id and u.auth_id = auth.uid() and u.ativo));
create policy alerta_lido_inserir on alerta_lido for insert to authenticated
  with check (exists (select 1 from usuario u where u.id = usuario_id and u.auth_id = auth.uid() and u.ativo));


commit;
