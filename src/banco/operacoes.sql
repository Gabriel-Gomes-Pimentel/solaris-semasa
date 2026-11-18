-- Operações do Solaris que precisam acontecer inteiras ou não acontecer (card #160). Roda depois de acesso.sql.
-- ESPECÍFICO DO SUPABASE: usa os papéis authenticated e service_role e a função auth.uid().

begin;

-- Cadastro do refúgio com o dispositivo, em UMA operação: se o dispositivo for recusado (código repetido, por exemplo), o refúgio
-- também não fica. É SECURITY INVOKER: roda como quem chama, então a RLS vale e só a administração consegue (a consulta leva 42501).
-- Devolve o id do refúgio novo. O bairro vem pelo nome, como na tela.
create function cadastrar_refugio(
  p_nome text, p_tipo text, p_bairro text, p_endereco text, p_latitude numeric, p_longitude numeric,
  p_funcionamento_24h boolean, p_dias text[], p_abre time, p_fecha time, p_responsavel text,
  p_dispositivo_id text, p_localizacao text, p_situacao text, p_intervalo_s integer, p_firmware text, p_proxima_manutencao date
) returns text
language plpgsql security invoker set search_path = '' as $$
declare
  v_bairro smallint;
  v_refugio text;
begin
  select id into v_bairro from public.bairro where nome = p_bairro;
  if v_bairro is null then
    raise exception 'O bairro % não existe.', p_bairro using errcode = 'P0002';
  end if;
  insert into public.refugio (nome, tipo, bairro_id, endereco, latitude, longitude, funcionamento_24h, dias_funcionamento, abre, fecha, responsavel)
  values (btrim(p_nome), p_tipo, v_bairro, btrim(p_endereco), p_latitude, p_longitude, p_funcionamento_24h, p_dias, p_abre, p_fecha, p_responsavel)
  returning id into v_refugio;
  insert into public.dispositivo (id, refugio_id, nome, localizacao_descritiva, situacao, intervalo_envio_s, firmware, proxima_manutencao)
  values (p_dispositivo_id, v_refugio, 'Dispositivo ' || p_dispositivo_id, btrim(p_localizacao), p_situacao, p_intervalo_s, p_firmware, p_proxima_manutencao);
  return v_refugio;
end
$$;
revoke all on function cadastrar_refugio(text, text, text, text, numeric, numeric, boolean, text[], time, time, text, text, text, text, integer, text, date) from public, anon;
grant execute on function cadastrar_refugio(text, text, text, text, numeric, numeric, boolean, text[], time, time, text, text, text, text, integer, text, date) to authenticated;

commit;
