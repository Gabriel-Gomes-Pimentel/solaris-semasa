# Servidor do Solaris

Um processo Node que guarda a **chave secreta do Supabase** (que não pode ir para o navegador) e, por enquanto, faz um trabalho: **criar usuários do painel** (`POST /api/usuarios`), pela API administrativa do Supabase, quando quem pede é administração ativa (RN12). Substitui a função de banco que escrevia dentro do schema `auth` (review do !119).

## Como a rota decide

1. Exige `Authorization: Bearer <token de login>` e confere o token no Supabase Auth. Sem token ou token inválido: **401**.
2. Procura a linha **ativa** de `usuario` desse login. Se o perfil não for `administracao` (consulta, inativo, conta sem cadastro): **403**.
3. Valida nome (2 a 80), e-mail, perfil e senha (8 a 72 caracteres). Cria o login (`auth.admin.createUser`) e a linha em `usuario` com `cadastrado_por`. **Se a linha falhar, o login criado é apagado**: não sobra conta sem cadastro. E-mail repetido: **409**.
4. A senha inicial vai direto ao Supabase: não é guardada nem registrada, e a resposta não devolve nada além de `{"ok":true}`.
5. **CORS** só para as origens de `ORIGENS_PERMITIDAS` (o endereço do painel).

O HTTP escuta sem TLS: em produção ele deve ficar **atrás do proxy do host**, que põe o HTTPS (a senha inicial passa por aqui).

## Como rodar

```bash
cd src/servidor
npm install
cp .env.example .env   # SUPABASE_URL e SUPABASE_SECRET_KEY
npm run iniciar
npm test               # sem rede e sem banco (o banco é trocado por um falso)
```

O painel em desenvolvimento (`npm run dashboard`) leva `/api` a `localhost:3000` pelo proxy do Vite. Em produção, defina `ORIGENS_PERMITIDAS` e `VITE_API_URL` (no build do dashboard).

## Limites

- **Não está hospedado.** Hospedagem pendente.
- O servidor usa o `service_role`, que tem acesso total (`banco-e-acesso.md`).
