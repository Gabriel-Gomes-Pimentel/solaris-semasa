# Banco de dados do Solaris

Scripts do banco do MVP: **PostgreSQL no Supabase** (decisão e regras de acesso em [`banco-e-acesso.md`](../../document/outros/banco-e-acesso.md); campos e regras em [`modelo-de-dados.md`](../../document/outros/modelo-de-dados.md)).

## Arquivos

| Arquivo | O que faz | Depende do Supabase? |
|---|---|:---:|
| `esquema.sql` | Tabelas, chaves, restrições e índices | Não (PostgreSQL padrão) |
| `visoes.sql` | `agora()`, nível, última leitura, status do dispositivo e a visão pública do app (e um `perfil_atual()` padrão, que devolve ninguém) | Não |
| `consultas.sql` | Uma visão por tela do dashboard (refúgios, histórico, dispositivos, manutenção), só para quem tem cadastro ativo | Não |
| `acesso.sql` | Permissões por papel, RLS, o `perfil_atual()` de verdade, funções da chave do dispositivo e o gatilho do usuário | **Sim** (papéis `anon` e `authenticated`, `auth.uid()`) |
| `remover.sql` | Apaga tudo o que os três criaram, **dados inclusos** | Não |
| `executar.mjs` | `npm run criar` e `npm run remover`: roda os arquivos acima no banco do `.env` | — |
| `carregar.mjs` | `npm run carregar`: a carga inicial, a partir dos dados simulados dos protótipos | — |
| `conexao.mjs` | A conexão (com o certificado verificado), usada pelos dois | — |
| `.env.example` | Só os **nomes** das variáveis (o `.env` real não vai para o Git) | — |

Trocar de hospedagem é reescrever só o `acesso.sql`.

## Como criar o banco do zero

Precisa do Node 20.19 ou mais novo.

1. `cd src/banco` e `npm install` (uma vez).
2. Copie `.env.example` para `.env` e preencha (valores em **Connect** no painel do Supabase):
   - `DATABASE_URL`: o texto de conexão do **Session pooler**, com a senha do banco. A conexão direta usa IPv6 e pode não resolver na sua rede.
   - `DATABASE_CA`: o caminho do certificado do Supabase. Baixe em **Project Settings → Database → SSL Configuration → Download certificate** e salve como `src/banco/supabase-ca.crt` (o arquivo é ignorado pelo Git). O script só conecta com o certificado **verificado**.
3. `npm run criar`. Ele roda `esquema.sql`, `visoes.sql`, `consultas.sql` e `acesso.sql`, nesta ordem, e mostra `ok` em cada um. Cada arquivo é uma transação: se um comando falha, o arquivo inteiro é desfeito.
4. `npm run carregar` (opcional): a carga inicial, na seção seguinte.

Para **apagar e recriar**: `npm run remover` (apaga tudo, inclusive os dados) e depois `npm run criar`. O `criar` não roda em cima de um banco que já tem as tabelas.

**Sem instalar nada:** cole os quatro arquivos, na ordem, no **SQL Editor** do painel do Supabase. Não precisa de certificado (a carga inicial precisa do `npm run carregar`).

O `.env` nunca vai para o Git, e o script não imprime nenhum valor dele (os erros saem com a senha, o usuário e o servidor trocados por `***`).

## Carga inicial

`npm run carregar` converte os **mesmos dados simulados dos protótipos** (`src/web/compartilhado`: os JSON e a lista de bairros) em linhas: 16 bairros, 14 refúgios, 14 dispositivos com a credencial, 1.898 leituras, 5 chamados e 2 usuários de demonstração. Tudo em uma transação: se algo falha, nada é gravado. Só roda em banco **vazio** (para recarregar: `npm run remover`, `npm run criar` e `npm run carregar`).

- **Credenciais dos dispositivos.** Os dados simulados não têm a chave de nenhum dispositivo. Cada um recebe um hash de um valor aleatório descartado, então **nenhuma chave funciona** até a administração gerar uma (`gerar_chave_dispositivo`). O banco guarda **só o hash**: o `chave_final` (que a tela mostra como `•••• 4F2A`) é uma coluna **gerada pelo banco a partir dos 4 primeiros caracteres do hash**, e não um pedaço da chave.
- **Usuários de demonstração** (Alice, administração, e Willy, consulta; e-mails em `exemplo.invalid`): entram **sem senha e sem login ligado**. Para entrar pelo dashboard, crie os dois no Supabase (**Authentication → Users**, com uma senha de vocês, nunca a `solaris-demo`) e ligue cada um: `update usuario set auth_id = '<id do usuário no Authentication>' where email = 'alice.nunes@exemplo.invalid';`.

### O "agora simulado"

As leituras são de 29/10/2026, 14:35, a data fixa dos protótipos. As visões usam `agora()`, que vale o `agora_simulado` da tabela `configuracao` quando ele está preenchido, ou `now()` quando está nulo. O `npm run carregar` o liga em 29/10/2026 14:35, e assim o banco mostra os mesmos níveis e status dos protótipos (3 níveis, 3 status e leituras desatualizadas).

Quando chegarem leituras reais, **desligue** (no SQL Editor): `update configuracao set agora_simulado = null;`. Sem isso, as leituras novas (de "hoje") ficariam no futuro e as visões ficariam erradas.

## Login dos servidores (Supabase Auth)

O login dos servidores do SEMASA fica com o **Supabase Auth** (decisão do #156): a senha é guardada em hash por ele, e a tabela `usuario` só liga a conta ao perfil (`auth_id`).

1. **Desligue o cadastro aberto** no painel do Supabase (**Authentication → Sign In / Providers → desative "Allow new users to sign up"**; o nome do botão pode variar). Só a administração cria usuários (RN12). Com o cadastro aberto, qualquer pessoa com a chave pública criaria uma conta.
2. **Estar logado não basta.** Quem lê o painel precisa ter uma linha **ativa** em `usuario`: as políticas das tabelas e as visões do dashboard exigem `perfil_atual() is not null`. Uma conta sem cadastro, ou de usuário inativo, lê zero linhas, não escreve nada e só vê a visão pública (que é dado público, como no app).
3. Crie cada usuário em **Authentication → Users** e ligue ao cadastro (`update usuario set auth_id = ...`, como na seção da carga inicial).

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

## O que o esquema garante

O banco rejeita, sozinho, o que o modelo proíbe: coordenadas fora de Santo André (RN29), dois dispositivos no mesmo refúgio e identificador repetido (RN07), intervalo de envio abaixo de 30 s (RN24), leitura `em_operacao` fora das faixas ou com valor nulo (RN01 e RN16), leitura `falha_sensor` com valor preenchido (RN08 e RN09), leitura repetida no mesmo instante (RN10 e RN20), tipo, situação, perfil e funcionamento inválidos.

## Para quem for usar

- **Sequências.** `refugio_seq` e `usuario_seq` geram `refugio-001` e `usuario-001`. A carga inicial usa ids explícitos e ajusta as sequências.
- **Índice da leitura.** O índice único (`dispositivo_id`, `coletada_em`) serve também à última leitura e ao histórico, lido de trás para frente. Não há índice descendente à parte: economiza espaço no plano gratuito.
- **Nome do refúgio.** É único sem diferenciar maiúsculas, mas diferenciando acentos (o dashboard já compara sem acento). Para o banco também ignorar acento, usar a extensão `unaccent` com uma função imutável.
- **Chave do dispositivo.** A função `gerar_chave_dispositivo(id)` devolve a chave **uma única vez** e guarda só o hash; só a administração a executa. Revogar é `revogar_chave_dispositivo(id)`.
- **Servidor.** A rotina que recebe o MQTT usa o `service_role` (chave secreta), que tem acesso total. Trocar por um papel só com `INSERT` em `leitura` e `chamado` quando houver produção.

## Como foi verificado

Em 12/11/2026, no **banco real do Supabase** (PostgreSQL 17):

- **Esquema e acesso:** `npm run criar` roda do zero, e **147 verificações** passaram: dado válido aceito e inválido recusado (com os limites exatos), o app só lê a visão pública, a consulta não lê a credencial, ninguém altera uma leitura, e **uma conta sem cadastro e um usuário inativo leem zero linhas** do painel (tabelas e visões do dashboard) e não escrevem nada. A mesma bateria, mais o `remover.sql`, passou em um PostgreSQL local com papéis simulados (153).
- **Carga e consultas, contra os protótipos:** a lógica TypeScript dos protótipos foi executada e comparada com o banco, refúgio por refúgio: status, leitura desatualizada, nível e diferença de temperatura (14 refúgios), status, problema, manutenção, bateria, sinal, início da falha e chamado (14 dispositivos), prioridade, situação e atraso (5 chamados) e a contagem de leituras (1.898). **Tudo igual.** O seed cobre os 3 níveis (1 grave, 3 atenção, 6 confortáveis e 4 sem nível), os 3 status (10 online, 3 sem comunicação e 1 falha de sensor) e leituras desatualizadas.
- **Permissões com os dados reais (32 verificações):** o app lê a `refugio_publico` (14 linhas) e nenhuma visão do dashboard; a consulta lê as visões do dashboard, mas não a credencial; nenhuma visão tem coluna de chave; a credencial guarda só o hash (o `chave_final` é gerado dele); uma conta sem cadastro lê zero linhas das tabelas e das visões do dashboard.
- **Índices:** o histórico por período, a última leitura e os chamados abertos usam índice.

Esses scripts de verificação ainda não estão versionados: é o card #159.
