-- Migração do banco que JÁ EXISTE: protege as contas de administração (o mesmo trecho do acesso.sql). Pode rodar mais de uma vez.
-- Sem ela, a tela de usuários e o servidor recusam, mas uma administração ainda conseguiria rebaixar outra chamando o banco direto.

begin;

create or replace function usuario_protege_campos() returns trigger
language plpgsql as $$
begin
  if auth.uid() is not null and perfil_atual() is distinct from 'administracao'
     and (new.id, new.auth_id, new.email, new.perfil, new.ativo, new.cadastrado_por)
         is distinct from
         (old.id, old.auth_id, old.email, old.perfil, old.ativo, old.cadastrado_por) then
    raise exception 'Só a administração altera esses campos do usuário.' using errcode = '42501';
  end if;
  -- Conta de administração é protegida de quem está logado (inclusive outra administração): só o nome muda. Sem isto, bastaria
  -- rebaixar a conta para depois excluí-la pelo servidor. O servidor e os scripts (sem auth.uid()) continuam podendo.
  if auth.uid() is not null and old.perfil = 'administracao'
     and (new.id, new.auth_id, new.email, new.perfil, new.ativo, new.cadastrado_por)
         is distinct from
         (old.id, old.auth_id, old.email, old.perfil, old.ativo, old.cadastrado_por) then
    raise exception 'Em conta de administração só o nome pode ser alterado.' using errcode = '42501';
  end if;
  return new;
end
$$;

commit;
