-- Migração do banco que JÁ EXISTE: administração geral (o mesmo que esquema.sql e acesso.sql criam num banco novo).
-- Pode rodar mais de uma vez. Ninguém vira geral aqui: quem marca a conta é o administrador-geral.mjs.

begin;

alter table usuario add column if not exists geral boolean not null default false;
alter table usuario drop constraint if exists usuario_geral_e_administracao;
alter table usuario add constraint usuario_geral_e_administracao check (not geral or perfil = 'administracao');
create unique index if not exists usuario_um_so_geral on usuario ((true)) where geral;

create or replace function eh_administracao_geral() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.usuario where auth_id = auth.uid() and ativo and geral)
$$;
revoke all on function eh_administracao_geral() from public, anon;
grant execute on function eh_administracao_geral() to authenticated;

create or replace function usuario_protege_campos() returns trigger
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

drop policy if exists usuario_inserir on usuario;
create policy usuario_inserir on usuario for insert to authenticated with check (perfil_atual() = 'administracao' and not geral);

commit;
