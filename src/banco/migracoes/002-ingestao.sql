-- Migração do banco que JÁ EXISTE: instala o ingestao.sql (funções que o servidor de ingestão chama). Pode rodar mais de uma vez.

begin;

-- A chave apresentada pelo dispositivo vale? (RF012, RN21) Só o servidor de ingestão chama (service_role). Compara o SHA-256 da chave com o
-- hash guardado; chave revogada, dispositivo inativo, dispositivo desconhecido e chave errada dão a MESMA resposta (falso), para quem tenta não
-- descobrir quais dispositivos existem. O hash vem de uma chave de 244 bits aleatórios: a comparação direta não deixa adivinhar a chave.
create or replace function chave_do_dispositivo_vale(p_dispositivo_id text, p_chave text) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1
    from public.credencial_dispositivo c
    join public.dispositivo d on d.id = c.dispositivo_id
    where c.dispositivo_id = p_dispositivo_id
      and c.revogada_em is null
      and d.situacao <> 'inativo'
      and c.chave_hash = encode(sha256(convert_to(coalesce(p_chave, ''), 'UTF8')), 'hex')
  )
$$;
revoke all on function chave_do_dispositivo_vale(text, text) from public, anon, authenticated;
grant execute on function chave_do_dispositivo_vale(text, text) to service_role;

-- Grava uma leitura recebida do dispositivo (RF009, RF013, RN08, RN10, RN20). Só o servidor de ingestão chama (service_role). A chave é conferida
-- AQUI, a cada leitura, então uma chave revogada para de valer na mensagem seguinte. O dispositivo gravado é sempre o autenticado: o servidor passa
-- o mesmo id da conexão. Reenvio da mesma leitura (mesmo dispositivo e mesma coleta) não duplica e responde 'duplicada' (RN10 e RN20).
-- Recusa coleta no futuro (mais de 5 minutos) ou com mais de 7 dias, que seria relógio do dispositivo errado. As restrições da tabela leitura
-- (faixas, estado e valores nulos na falha) continuam valendo e recusam o resto.
create or replace function registrar_leitura(
  p_dispositivo_id text, p_chave text, p_coletada_em timestamptz, p_estado text, p_temperatura numeric, p_umidade numeric
) returns text
language plpgsql security definer set search_path = '' as $$
begin
  if not public.chave_do_dispositivo_vale(p_dispositivo_id, p_chave) then
    raise exception 'Credencial inválida.' using errcode = '28000';
  end if;
  if p_coletada_em > now() + interval '5 minutes' or p_coletada_em < now() - interval '7 days' then
    raise exception 'A data da coleta está fora do aceitável.' using errcode = '22008';
  end if;
  insert into public.leitura (dispositivo_id, coletada_em, estado_operacional, temperatura_c, umidade_pct)
  values (p_dispositivo_id, p_coletada_em, p_estado, p_temperatura, p_umidade)
  on conflict (dispositivo_id, coletada_em) do nothing;
  return case when found then 'registrada' else 'duplicada' end;
end
$$;
revoke all on function registrar_leitura(text, text, timestamptz, text, numeric, numeric) from public, anon, authenticated;
grant execute on function registrar_leitura(text, text, timestamptz, text, numeric, numeric) to service_role;

commit;
