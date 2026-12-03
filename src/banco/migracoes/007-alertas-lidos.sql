-- Migração do banco que JÁ EXISTE: quem já leu cada alerta no sino do painel (o mesmo que esquema.sql e acesso.sql criam num banco novo).
-- Pode rodar mais de uma vez.

begin;

create table if not exists alerta_lido (
  chamado_id  integer     not null references chamado (id) on delete cascade,
  usuario_id  text        not null references usuario (id) on delete cascade,
  lido_em     timestamptz not null default now(),
  primary key (usuario_id, chamado_id)
);
alter table alerta_lido enable row level security;
revoke all on alerta_lido from anon, authenticated;
grant select, insert on alerta_lido to authenticated;

-- Cada pessoa ativa vê e grava só as PRÓPRIAS marcações; ninguém altera nem apaga.
drop policy if exists alerta_lido_ler on alerta_lido;
create policy alerta_lido_ler on alerta_lido for select to authenticated
  using (exists (select 1 from usuario u where u.id = usuario_id and u.auth_id = auth.uid() and u.ativo));
drop policy if exists alerta_lido_inserir on alerta_lido;
create policy alerta_lido_inserir on alerta_lido for insert to authenticated
  with check (exists (select 1 from usuario u where u.id = usuario_id and u.auth_id = auth.uid() and u.ativo));

commit;
