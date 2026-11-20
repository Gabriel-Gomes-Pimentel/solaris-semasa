-- Migração do banco que JÁ EXISTE (o `npm run criar` não roda em cima de tabelas): endurece as funções SECURITY DEFINER
-- (search_path vazio), tira a criação de usuário por dentro do schema `auth` (agora é pelo servidor, com a API administrativa do
-- Supabase) e instala o operacoes.sql. Pode rodar mais de uma vez. Um banco novo não precisa disto: o `criar` já traz tudo.

begin;

drop function if exists criar_usuario(text, text, text, text);
drop function if exists criar_login_interno(text, text);

create or replace function agora() returns timestamptz
language sql stable security definer set search_path = '' as $$
  select coalesce((select agora_simulado from public.configuracao), now())
$$;

create or replace function perfil_atual() returns text
language sql stable security definer set search_path = '' as $$
  select perfil from public.usuario where auth_id = auth.uid() and ativo
$$;

create or replace function gerar_chave_dispositivo(p_dispositivo_id text) returns text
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

create or replace function revogar_chave_dispositivo(p_dispositivo_id text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is not null and public.perfil_atual() is distinct from 'administracao' then
    raise exception 'Só a administração revoga chaves de dispositivo.' using errcode = '42501';
  end if;
  update public.credencial_dispositivo set revogada_em = now()
   where dispositivo_id = p_dispositivo_id and revogada_em is null;
end
$$;


-- Cadastro do refúgio com o dispositivo, em UMA operação: se o dispositivo for recusado (código repetido, por exemplo), o refúgio
-- também não fica. É SECURITY INVOKER: roda como quem chama, então a RLS vale e só a administração consegue (a consulta leva 42501).
-- Devolve o id do refúgio novo. O bairro vem pelo nome, como na tela.
create or replace function cadastrar_refugio(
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
