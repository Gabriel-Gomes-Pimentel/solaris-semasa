-- Migração do banco que JÁ EXISTE: instala excluir_refugio (o mesmo trecho do operacoes.sql). Pode rodar mais de uma vez.

begin;

-- Excluir um cadastro errado ou de teste (RN12): só a administração ativa, e só o refúgio que NUNCA enviou leitura nem teve chamado,
-- para nenhum histórico ser apagado. SECURITY DEFINER porque ninguém logado tem DELETE nas tabelas: esta é a única porta.
create or replace function excluir_refugio(p_refugio text) returns void
language plpgsql security definer set search_path = '' as $$
declare
  v_dispositivo text;
begin
  if auth.uid() is null or public.perfil_atual() is distinct from 'administracao' then
    raise exception 'Só a administração exclui refúgios.' using errcode = '42501';
  end if;
  perform 1 from public.refugio where id = p_refugio for update;
  if not found then
    raise exception 'O refúgio não existe.' using errcode = 'P0002';
  end if;
  -- O bloqueio da linha do dispositivo segura uma leitura que esteja chegando agora, até a exclusão terminar.
  select id into v_dispositivo from public.dispositivo where refugio_id = p_refugio for update;
  if exists (select 1 from public.leitura where dispositivo_id = v_dispositivo)
     or exists (select 1 from public.chamado where dispositivo_id = v_dispositivo) then
    raise exception 'O refúgio tem histórico e não pode ser excluído.' using errcode = '23503';
  end if;
  delete from public.dispositivo where id = v_dispositivo; -- a credencial sai junto (on delete cascade)
  delete from public.refugio where id = p_refugio;
end
$$;
revoke all on function excluir_refugio(text) from public, anon;
grant execute on function excluir_refugio(text) to authenticated;

commit;
