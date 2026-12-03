# Banco de dados do Solaris

Scripts do banco do MVP: **PostgreSQL no Supabase** (decisão e regras de acesso em [`banco-e-acesso.md`](../../document/outros/banco-e-acesso.md); campos e regras em [`modelo-de-dados.md`](../../document/outros/modelo-de-dados.md)).

## Arquivos

| Arquivo | O que faz | Depende do Supabase? |
|---|---|:---:|
| `esquema.sql` | Tabelas, chaves, restrições e índices | Não (PostgreSQL padrão) |
| `visoes.sql` | `agora()`, nível, última leitura, status do dispositivo e a visão pública do app (e um `perfil_atual()` padrão, que devolve ninguém) | Não |
| `consultas.sql` | Uma visão por tela do dashboard (refúgios, histórico, dispositivos, manutenção), só para quem tem cadastro ativo | Não |
| `acesso.sql` | Permissões por papel, RLS, o `perfil_atual()` de verdade, funções da chave do dispositivo e o gatilho do usuário | **Sim** (papéis `anon` e `authenticated`, `auth.uid()`) |
| `operacoes.sql` | `cadastrar_refugio` (refúgio e dispositivo em uma operação só) e `excluir_refugio` (só o que nunca teve leitura nem chamado) | **Sim** (papel `authenticated`) |
| `ingestao.sql` | `chave_do_dispositivo_vale` e `registrar_leitura`: o que o servidor de ingestão (`src/servidor`) chama para conferir a chave do dispositivo e gravar a leitura. Só o `service_role` executa | **Sim** (papel `service_role`) |
| `remover.sql` | Apaga tudo o que os três criaram, **dados inclusos** | Não |
| `executar.mjs` | `npm run criar` e `npm run remover`: roda os arquivos acima no banco do `.env` | — |
| `criar-usuario.mjs` | `npm run criar-usuario -- <e-mail>`: cria o login de um usuário que já está em `usuario` (o primeiro administrador), pela API administrativa do Supabase. Pede a senha sem mostrá-la | — |
| `migracoes/` | Para o banco que **já existe** (o `criar` não roda em cima de tabelas): `npm run migrar` aplica `001-operacoes-e-funcoes-seguras.sql`, `002-ingestao.sql`, `003-protege-administradores.sql` (em conta de administração, quem está logado só muda o nome) e `004-bairros-ibge.sql` (acrescenta os bairros do IBGE) e `005-excluir-refugio.sql` (a administração exclui refúgio sem histórico) e `007-alertas-lidos.sql` (quem leu cada alerta do sino), `006-administrador-geral.sql` (administração geral; a conta é escolhida com `node --env-file=.env administrador-geral.mjs <e-mail>`) | — |
| `carregar.mjs` | `npm run carregar`: a carga inicial, a partir dos dados simulados dos protótipos | — |
| `conexao.mjs` | A conexão (com o certificado verificado), usada pelos scripts | — |
| `testes/` | Os casos de teste do banco: `npm run testar` e `npm run testar:carga` (seção "Testes") | — |
| `.env.example` | Só os **nomes** das variáveis (o `.env` real não vai para o Git) | — |

Trocar de hospedagem é reescrever o `acesso.sql` e o `operacoes.sql`.

## Como criar o banco do zero

Precisa do Node 20.19 ou mais novo.

1. `cd src/banco` e `npm install` (uma vez).
2. Copie `.env.example` para `.env` e preencha (valores em **Connect** no painel do Supabase):
   - `DATABASE_URL`: o texto de conexão do **Session pooler**, com a senha do banco. A conexão direta usa IPv6 e pode não resolver na sua rede.
   - `DATABASE_CA`: o caminho do certificado do Supabase. Baixe em **Project Settings → Database → SSL Configuration → Download certificate** e salve como `src/banco/supabase-ca.crt` (o arquivo é ignorado pelo Git). O script só conecta com o certificado **verificado**.
3. `npm run criar`. Ele roda `esquema.sql`, `visoes.sql`, `consultas.sql`, `acesso.sql`, `operacoes.sql` e `ingestao.sql`, nesta ordem, e mostra `ok` em cada um. Cada arquivo é uma transação: se um comando falha, o arquivo inteiro é desfeito.
4. `npm run carregar` (opcional): a carga inicial, na seção seguinte.

Para **apagar e recriar**: `npm run remover` (apaga tudo, inclusive os dados) e depois `npm run criar`. O `criar` não roda em cima de um banco que já tem as tabelas.

**Sem instalar nada:** cole os cinco arquivos, na ordem, no **SQL Editor** do painel do Supabase. Não precisa de certificado (a carga inicial precisa do `npm run carregar`).

O `.env` nunca vai para o Git, e o script não imprime nenhum valor dele (os erros saem com a senha, o usuário e o servidor trocados por `***`).

## Carga inicial

`npm run carregar` converte os **mesmos dados simulados dos protótipos** (`src/web/compartilhado`: os JSON e a lista de bairros) em linhas: 105 bairros, 14 refúgios, 14 dispositivos com a credencial, 1.898 leituras, 5 chamados e 2 usuários de demonstração. Tudo em uma transação: se algo falha, nada é gravado. Só roda em banco **vazio** (para recarregar: `npm run remover`, `npm run criar` e `npm run carregar`).

- **Credenciais dos dispositivos.** Os dados simulados não têm a chave de nenhum dispositivo. Cada um recebe um hash de um valor aleatório descartado, então **nenhuma chave funciona** até a administração gerar uma (`gerar_chave_dispositivo`). O banco guarda **só o hash**: o `chave_final` (que a tela mostra como `•••• 4F2A`) é uma coluna **gerada pelo banco a partir dos 4 primeiros caracteres do hash**, e não um pedaço da chave.
- **Usuários de demonstração** (Alice, administração, e Willy, consulta; e-mails em `exemplo.invalid`): entram **sem senha e sem login ligado**. Para entrar pelo dashboard, crie os dois no Supabase (**Authentication → Users**, com uma senha de vocês, nunca a `solaris-demo`) e ligue cada um: `update usuario set auth_id = '<id do usuário no Authentication>' where email = 'alice.nunes@exemplo.invalid';`.

### O "agora simulado"

As leituras são de 29/10/2026, 14:35, a data fixa dos protótipos. As visões usam `agora()`, que vale o `agora_simulado` da tabela `configuracao` quando ele está preenchido, ou `now()` quando está nulo. O `npm run carregar` o liga em 29/10/2026 14:35, e assim o banco mostra os mesmos níveis e status dos protótipos (3 níveis, 3 status e leituras desatualizadas).

Quando chegarem leituras reais, **desligue** (no SQL Editor): `update configuracao set agora_simulado = null;`. Sem isso, as leituras novas (de "hoje") ficariam no futuro e as visões ficariam erradas.

## Login dos servidores (Supabase Auth)

O login dos servidores do SEMASA fica com o **Supabase Auth** (decisão do #156): a senha é guardada em hash por ele, e a tabela `usuario` só liga a conta ao perfil (`auth_id`).

1. **Desligue o cadastro aberto** no painel do Supabase (**Authentication → Sign In / Providers → desative "Allow new users to sign up"**; o nome do botão pode variar). Só a administração cria usuários (RN12). Com o cadastro aberto, qualquer pessoa com a chave pública criaria uma conta.
2. **Estar logado não basta.** Quem lê o painel precisa ter uma linha **ativa** em `usuario`: as políticas das tabelas e as visões do dashboard exigem `perfil_atual() is not null`. Uma conta sem cadastro, ou de usuário inativo, lê zero linhas, não escreve nada e só vê a visão pública (que é dado público, como no app).
3. **O primeiro administrador:** `npm run criar-usuario -- alice.nunes@exemplo.invalid` (ou o e-mail de quem for). O script pede a senha no terminal, sem mostrá-la, cria o login e liga à linha de `usuario`. Troque o e-mail de demonstração pelo real antes, se for o caso (`update usuario set email = '...' where ...`).
4. **Os demais usuários:** a administração cadastra pelo dashboard, na tela **Usuários** (nome, e-mail, perfil e senha inicial), onde também edita e exclui contas. Conta de administração não pode ser excluída e nela só o nome muda; para rebaixar ou remover uma, só direto no banco, por quem tem a conexão. Quem cria o login é o **servidor** (`src/servidor`, rota `POST /api/usuarios`), com a chave secreta e a API administrativa do Supabase: ele confere que quem pede é administração ativa, cria o login e a linha em `usuario`, e apaga o login se a linha falhar. A pessoa troca a senha em **Configurações do perfil** (a troca pede a senha atual). A **administração geral** é a exceção: edita e exclui as outras contas de administração (a dela é protegida de todos).

O servidor precisa estar no ar para cadastrar usuários pelo dashboard (`npm run iniciar` em `src/servidor`, README de lá). Sem ele, o primeiro administrador sai pelo `criar-usuario` acima.

## Consultas por tela

O app lê só `refugio_publico`. O dashboard lê as visões abaixo (só logado). As escritas vão direto nas tabelas, e a chave do dispositivo sempre pelas funções.

| Tela | Consulta | Exemplo (`supabase-js`) |
|---|---|---|
| **App**: mapa, lista e detalhe | `refugio_publico` (nível e status já calculados; a distância é calculada no aparelho) | `from('refugio_publico').select('*')` |
| **App**: escolha do bairro | `bairro` (a lista também fica embutida no app) | `from('bairro').select('*')` |
| **Dashboard**: acesso e perfil | `usuario` (a própria linha); a senha é do Supabase Auth | `from('usuario').select('nome, perfil').single()` |
| **Dashboard**: visão geral e refúgios | `refugio_painel` | `from('refugio_painel').select('*')` |
| **Dashboard**: histórico e gráfico do dia | `historico_refugio` (filtrar por refúgio e período, ordenar por `coletada_em`) | `from('historico_refugio').select('*').eq('refugio_id', id).gte('coletada_em', inicio).order('coletada_em')` |
| **Dashboard**: dispositivos | `dispositivo_painel`; credencial (só administração): `credencial_dispositivo` | `from('dispositivo_painel').select('*')` |
| **Dashboard**: rotacionar ou revogar a chave | funções `gerar_chave_dispositivo` e `revogar_chave_dispositivo` (só administração) | `rpc('gerar_chave_dispositivo', { p_dispositivo_id: 'RC-01' })` |
| **Dashboard**: manutenção e CSV | `manutencao_painel` (só chamados abertos; sem chave) | `from('manutencao_painel').select('*')` |
| **Dashboard**: cadastro (só administração) | `insert` em `refugio` e `dispositivo`, e a função da chave | `from('refugio').insert({...})` |

## Dashboard ligado ao banco

O dashboard (`src/web/dashboard`) lê estas consultas quando o `.env` **dele** tem `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY` (nomes em `src/web/dashboard/.env.example`; é a chave **pública**, nunca a secreta). Sem as duas, ele segue com os dados simulados.

- **Login:** Supabase Auth (`signInWithPassword`), e o perfil vem da linha ativa em `usuario`. Conta sem cadastro é recusada, com a mesma mensagem de senha errada.
- **Telas:** `carregarDoBanco` troca o conteúdo das listas que as telas já liam (refúgios, dispositivos, chamados, histórico) e o "agora" (`agora()`); o que cada perfil vê é decidido pelo banco (RLS e visões), não pela tela.
- **Cadastro** grava em `refugio` e `dispositivo` (o banco recusa o que as restrições proíbem e a tela mostra a mensagem). **Rotacionar e revogar a chave** chamam as funções do banco; a chave devolvida **não é mostrada nem guardada** (ver o MR do #160).
- **Conferência:** `cd src/web && DATABASE_CA=<caminho absoluto do certificado> node --env-file=../banco/.env --import tsx dashboard/scripts/conferir-banco.ts` lê as visões como um usuário cadastrado (transação desfeita) e compara com os dados simulados: refúgios, dispositivos, chamados e as 1.898 leituras batem.

## App ligado ao banco

O app (`src/web/app`) lê `refugio_publico` quando o `.env` **dele** tem `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY` (nomes em `src/web/app/.env.example`; chave **pública**). Sem as duas, segue com os dados simulados.

- **Só leitura, sem login:** dois `GET` (a visão pública e `rpc/agora`), e nada mais. O app não vê dispositivo, chamado nem usuário (o `anon` não tem acesso a eles).
- **Sem posição na requisição:** o app baixa todos os refúgios e calcula a distância no aparelho. Há um teste que trava isso no código (`compartilhado/src/localizacao.test.ts`).
- **Sem conexão:** cada leitura boa fica guardada no aparelho. Se o banco não responde, o app mostra o último dado como **não confirmado** (a mesma faixa "Sem internet"); sem dado guardado, a lista vazia.
- **Conferência:** `cd src/web && node --env-file=../banco/.env --import tsx app/scripts/conferir-banco.ts` lê o banco sem login e compara com os dados simulados: os 14 refúgios, o status e o nível batem.

## O que o esquema garante

O banco rejeita, sozinho, o que o modelo proíbe: coordenadas fora de Santo André (RN29), dois dispositivos no mesmo refúgio e identificador repetido (RN07), intervalo de envio abaixo de 30 s (RN24), leitura `em_operacao` fora das faixas ou com valor nulo (RN01 e RN16), leitura `falha_sensor` com valor preenchido (RN08 e RN09), leitura repetida no mesmo instante (RN10 e RN20), tipo, situação, perfil e funcionamento inválidos.

## Para quem for usar

- **Sequências.** `refugio_seq` e `usuario_seq` geram `refugio-001` e `usuario-001`. A carga inicial usa ids explícitos e ajusta as sequências.
- **Índice da leitura.** O índice único (`dispositivo_id`, `coletada_em`) serve também à última leitura e ao histórico, lido de trás para frente. Não há índice descendente à parte: economiza espaço no plano gratuito.
- **Nome do refúgio.** É único sem diferenciar maiúsculas, mas diferenciando acentos (o dashboard já compara sem acento). Para o banco também ignorar acento, usar a extensão `unaccent` com uma função imutável.
- **Chave do dispositivo.** A função `gerar_chave_dispositivo(id)` devolve a chave **uma única vez** e guarda só o hash; só a administração a executa. Revogar é `revogar_chave_dispositivo(id)`.
- **Servidor.** A rotina que recebe o MQTT usa o `service_role` (chave secreta), que tem acesso total. Trocar por um papel só com `INSERT` em `leitura` e `chamado` quando houver produção.

## Testes

Dois comandos, os dois contra o banco do `.env` (mesmo `.env` e certificado da criação):

| Comando | O que testa | Casos |
|---|---|---:|
| `npm run testar` | Restrições do esquema (cada uma violada e respeitada), valores calculados (nível, status, desatualizada), a visão pública do app, as consultas do dashboard por tela, as permissões por perfil (app, consulta, administração, conta sem cadastro, usuário inativo e servidor) e a chave do dispositivo | 321 |
| `npm run testar:carga` | A carga inicial: quantidades, credenciais e usuários, cobertura do seed (3 níveis, 3 status e leituras desatualizadas) e a **comparação com a lógica TypeScript dos protótipos**, refúgio por refúgio. Precisa da carga feita (`npm run carregar`) | 88 |

- **Não deixam nada no banco.** Tudo roda dentro de uma transação que é **desfeita** no fim (o `npm run testar` monta o próprio cenário depois de um `TRUNCATE` também desfeito). Se o banco tem a carga, os dados e as sequências voltam como estavam: o último caso de cada relatório confere isso.
- **Demoram alguns minutos**, porque cada caso faz várias idas e voltas à rede. Enquanto o `npm run testar` roda, ele segura as tabelas: não use o banco ao mesmo tempo.
- **O relatório sai do que foi executado:** cada comando grava o log e as tabelas de casos (com o esperado e o observado de cada um) em [`document/outros/evidencias/banco/`](../../document/outros/evidencias/banco/casos-de-teste.md).
- O código dos casos está em `testes/` (`suite.mjs` é o executor; `testar.mjs` e `carga.mjs` têm os casos; `esperado.ts` roda a lógica dos protótipos).

## Como foi verificado

Os casos de teste, com o resultado de cada um, estão em [`casos-de-teste.md`](../../document/outros/evidencias/banco/casos-de-teste.md) e [`casos-da-carga.md`](../../document/outros/evidencias/banco/casos-da-carga.md), no banco real do Supabase (PostgreSQL 17). Os dois relatórios trazem a data, o commit e o resumo por grupo, e dizem o que os casos **não** cobrem (o login em si e o envio real por MQTT).
