-- Cadastro de usuários do painel pela administração (card #160). Só Supabase: escreve no schema `auth` do Supabase Auth.
-- Roda depois de acesso.sql. A administração informa e-mail, nome, perfil e a senha INICIAL; a pessoa troca a senha depois de entrar.
-- Por que no banco: criar uma conta com senha exige a chave secreta (service_role), que não pode ir para o navegador. A função
-- roda com as permissões do dono, mas só aceita quem é administração ativa (perfil_atual()).

begin;

-- Cria o login (auth.users + auth.identities) e devolve o id. NINGUÉM executa: só o dono (o script criar-usuario e criar_usuario abaixo).
-- Os campos de token ficam '' (e não nulos), senão o login do Supabase Auth falha ao ler a conta.
create function criar_login_interno(p_email text, p_senha text) returns uuid
language plpgsql security definer set search_path = public, auth, extensions as $$
declare
  v_id uuid := gen_random_uuid();
  v_email text := lower(btrim(p_email));
begin
  if char_length(p_senha) < 8 then
    raise exception 'A senha precisa ter ao menos 8 caracteres.' using errcode = '22023';
  end if;
  insert into auth.users (
    instance_id, id, aud, role, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data,
    created_at, updated_at, confirmation_token, recovery_token, email_change_token_new, email_change
  ) values (
    '00000000-0000-0000-0000-000000000000', v_id, 'authenticated', 'authenticated', v_email,
    crypt(p_senha, gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{}',
    now(), now(), '', '', '', ''
  );
  insert into auth.identities (id, user_id, provider_id, provider, identity_data, last_sign_in_at, created_at, updated_at)
  values (gen_random_uuid(), v_id, v_id::text, 'email',
          jsonb_build_object('sub', v_id::text, 'email', v_email, 'email_verified', true), now(), now(), now());
  return v_id;
end
$$;
revoke all on function criar_login_interno(text, text) from public, anon, authenticated;

-- A administração cadastra um servidor: cria o login e a linha em `usuario` de uma vez (RN12). Devolve o id do usuário.
create function criar_usuario(p_email text, p_senha text, p_nome text, p_perfil text) returns text
language plpgsql security definer set search_path = public, auth, extensions as $$
declare
  v_quem text;
  v_auth uuid;
  v_id text;
begin
  if perfil_atual() is distinct from 'administracao' then
    raise exception 'Só a administração cadastra usuários.' using errcode = '42501';
  end if;
  select id into v_quem from usuario where auth_id = auth.uid();
  v_auth := criar_login_interno(p_email, p_senha);
  insert into usuario (auth_id, nome, email, perfil, cadastrado_por)
  values (v_auth, btrim(p_nome), lower(btrim(p_email)), p_perfil, v_quem)
  returning id into v_id;
  return v_id;
end
$$;
revoke all on function criar_usuario(text, text, text, text) from public, anon;
grant execute on function criar_usuario(text, text, text, text) to authenticated;

commit;
