# Banco do MVP e regras de acesso (card #156)

Este documento registra a decisão do banco de dados do MVP e as regras de acesso a ele: quem pode ler e escrever o quê, como as chaves e as senhas são tratadas e quais riscos o plano gratuito traz. Ele usa o modelo de dados do card #155 (`modelo-de-dados.md`). Os scripts de criação do banco e das permissões são o card #157.

## 1. Decisão

| Item | Decisão | Situação |
|---|---|---|
| Tipo de banco | **PostgreSQL** | Decidido |
| Hospedagem do MVP | **Supabase, plano gratuito** | Provisória |
| Hospedagem final | A definir | **Pendente, Sprint 5** |

### Por que PostgreSQL

- O modelo precisa de restrições que o banco garante sozinho: `CHECK` (faixas de temperatura e umidade, coordenadas, intervalo mínimo de 30 s), `UNIQUE` (um dispositivo por refúgio), chaves estrangeiras, vetores (`dias_funcionamento` e `comodidades`) e tipos de data e hora com fuso. Um banco só de documentos não aplicaria a RN07, a RN24 e a RN29 no próprio banco.
- Ele tem controle de acesso por tabela e por coluna (`GRANT`) e por linha (*Row Level Security*, RLS), o que a seção 2 usa.

### Por que o Supabase como hospedagem provisória

- A fonte de recursos do projeto ainda não está definida (Seção 3.1.3.2 da documentação), e o plano gratuito não tem custo.
- O mesmo serviço entrega o banco PostgreSQL, o login dos servidores e o painel de administração. O grupo não precisa montar nem operar um servidor de banco nem um sistema de senhas.
- O banco é PostgreSQL de verdade: sair do Supabase é exportar com `pg_dump` e recriar em outro PostgreSQL.

### Como manter a saída aberta (critério CR01)

O esquema (tabelas, restrições, índices e visões) é escrito em **PostgreSQL padrão**, em um arquivo. Tudo que é específico do Supabase fica em **outro arquivo** de acesso (`acesso.sql`): os papéis `anon` e `authenticated`, e a função que descobre quem está logado (`auth.uid()`). Trocar de hospedagem é reescrever só esse arquivo.

### Alternativas consideradas

| Alternativa | Por que não |
|---|---|
| Arquivo local ou SQLite | Não atende o painel e o app ao mesmo tempo, nem tem login por perfil |
| Banco de documentos (NoSQL) | Não aplica as restrições do modelo (RN07, RN24, RN29) no próprio banco |
| PostgreSQL em servidor próprio | O grupo teria de operar o servidor, os backups e a segurança |
| Outro PostgreSQL gerenciado gratuito | Serve como plano B. A escolha do Supabase vem do login e do painel já incluídos |

A hospedagem final, se mudar, fica para a Sprint 5, junto com a hospedagem do dashboard e do app.

## 2. Perfis e permissões

Quatro papéis acessam o banco. Os três primeiros são pessoas ou o app; o quarto é o serviço que roda no servidor.

| Papel | Quem é | Como se identifica no Supabase |
|---|---|---|
| `publico` | O **app** da população, sem login | Chave pública (*publishable*), papel `anon` |
| `consulta` | Servidor do SEMASA com perfil de consulta (RN12) | Login, papel `authenticated`, com `usuario.perfil = consulta` |
| `administracao` | Servidor do SEMASA com perfil de administração (RN12) | Login, papel `authenticated`, com `usuario.perfil = administracao` |
| `servico` | A rotina do servidor que recebe as mensagens MQTT e abre chamados automáticos | Chave secreta ou papel próprio, **só no servidor** |

### Quem pode o quê

`L` = ler, `E` = inserir ou atualizar, `A` = apagar, `—` = nada.

| Entidade | `publico` (app) | `consulta` | `administracao` | `servico` |
|---|---|---|---|---|
| `bairro` | L | L | L | L |
| `refugio` (tabela) | — | L | L, E | L |
| `refugio_publico` (visão, seção 2.2) | **L** | L | L | L |
| `dispositivo` | — | L | L, E | L |
| `credencial_dispositivo` | — | — | L só de `chave_final`, `criada_em` e `revogada_em`; gerar, rotacionar e revogar só por função | L de `chave_hash` (para conferir a chave) |
| `leitura` | — | L | L | L, E (inserir) |
| `chamado` | — | L | L, E (inclui encerrar) | E (abrir automático) |
| `usuario` | — | L e E só da **própria linha** (o nome) | L, E (cadastrar e desativar; em conta de administração, só o nome, RN12) | L, E, A (a tela Usuários: cadastrar, editar e excluir conta de consulta) |
| `registro_acesso` | — | — | L | E (inserir), A (limpeza de 6 meses) |

Ninguém atualiza nem apaga uma `leitura` no MVP: o histórico não é reescrito (RN10 e RN16). A limpeza por retenção, quando o prazo for definido, é uma rotina própria.

### 2.1 Como as permissões são aplicadas

1. **Tudo negado por padrão.** Cada tabela começa sem permissão para ninguém (`REVOKE ALL`) e recebe só os `GRANT` da tabela acima. Isso é PostgreSQL padrão.
2. **RLS ligada em todas as tabelas**, com uma regra por papel. O app (`anon`) não tem **nenhuma** regra de escrita, e as tabelas base não têm `GRANT` para ele.
3. **Permissão por coluna na credencial.** O `administracao` só lê `chave_final`, `criada_em` e `revogada_em`. A coluna `chave_hash` só o `servico` lê (RN21).
4. **O perfil vem da tabela `usuario`.** Uma função `perfil_atual()` devolve o perfil de quem está logado; é a única que usa `auth.uid()`, do Supabase (seção 1).
5. **O app só enxerga o que a lista e o detalhe mostram**, por uma visão pública (seção 2.2).

### 2.2 A visão pública do app

`refugio_publico` expõe: nome, tipo, bairro, coordenadas, funcionamento, a leitura atual e o nível e o status já calculados (modelo de dados, seção 5). **Não** expõe chave, bateria, firmware, chamados, credencial nem endereço do responsável (RN21). É a única porta de leitura do app.

### 2.3 Conferência com as regras

| Regra | Onde fica garantida |
|---|---|
| RN12: o perfil de consulta vê leituras, históricos e estados; a administração também cadastra usuários e dispositivos | Colunas `consulta` e `administracao` da tabela acima |
| RN18 e RN25: o app não coleta nem guarda dado de quem usa | O app não tem escrita em nenhuma tabela |
| RN21: a interface pública não expõe credenciais nem informação técnica | O app só lê a visão; a credencial tem permissão por coluna |
| **CR02:** o app não consegue escrever no banco | Sem `GRANT` e sem regra de RLS de escrita para `anon`. O teste do #159 tenta inserir, atualizar e apagar como `anon` e espera recusa |
| Política de privacidade, Seção 3.1.6.3: nenhum dado da população | Nenhuma tabela tem esse dado; `usuario` e `registro_acesso` são só de servidores |

## 3. Chaves e senhas

### 3.1 O que é segredo e onde fica

| Segredo | Quem usa | Onde fica | Nunca |
|---|---|---|---|
| Chave secreta do Supabase (*secret*, que dá acesso total e ignora a RLS) | Só o `servico` | Variável de ambiente no servidor | No app, no navegador, no repositório |
| Senha do banco e a URL de conexão direta | Só o `servico` e quem administra | Variável de ambiente no servidor e no `.env` local | No repositório |
| Chave pública (*publishable*) e a URL do projeto | App e dashboard | Variável de ambiente do build | (Pode ir ao navegador, **porque a RLS protege**, seção 2.1) |
| Senha dos servidores | O próprio servidor, no login | **Só no Supabase Auth**, em hash | Em tabela do projeto, em log, no repositório |
| Chave do dispositivo | O ESP32 e a conferência no servidor | Gravada no aparelho na instalação; no banco, **só o hash** | No banco em texto, no histórico, no conteúdo da mensagem MQTT |
| Usuário e senha do broker MQTT | O ESP32 e o `servico` | Variável de ambiente e configuração do aparelho | No repositório |

### 3.2 Regras

1. **Nada de segredo no repositório.** O `.env` real fica fora do Git. O que vai para o Git é um `.env.example` só com os **nomes** das variáveis, sem valor.
2. **O `.gitignore` ignora `.env`.** Antes deste card o `.gitignore` da raiz não tinha essa regra; este card acrescenta `.env` e `.env.*` (menos `.env.example`), antes de qualquer arquivo do banco existir.
3. **Variáveis com prefixo `VITE_` vão para o navegador.** No app e no dashboard (Vite), só a URL do projeto e a chave pública podem ter esse prefixo. A chave secreta e a senha do banco **nunca** levam `VITE_`.
4. **Chave do dispositivo:** gerada pela plataforma com bytes aleatórios (pelo menos 32), mostrada **uma única vez** para ser gravada no aparelho, guardada **só como hash**: nenhum pedaço da chave fica no banco. O `chave_final` (como `•••• 4F2A`), que a tela mostra para dizer qual chave está em uso, é uma coluna **gerada a partir dos 4 primeiros caracteres do hash**, não da chave. Rotacionar troca o hash e invalida a chave antiga na hora; revogar preenche `revogada_em` (RF012, RN21).
5. **Senhas dos servidores:** ficam com o Supabase Auth, que as guarda em hash. A tabela `usuario` não tem senha. O tamanho mínimo é o do protótipo, 8 caracteres.
6. **Se um segredo vazar** (por exemplo, subir num commit), a resposta é **trocar o segredo no Supabase na hora**. Apagar o commit não resolve, porque o histórico do Git guarda o valor.
7. **A senha de demonstração `solaris-demo` não vale para a plataforma real.** Ela é pública de propósito e existe só nos protótipos. Quando o dashboard passar a usar o login do Supabase, os usuários reais são criados com senha própria, e a senha de demonstração sai do código.
8. **Desligar o cadastro aberto do Supabase** (Authentication → Sign In / Providers → "Allow new users to sign up"; o nome do botão pode variar): só a administração cria usuários (RN12). Com o cadastro aberto, qualquer pessoa com a chave pública criaria uma conta no serviço de login. O banco já só deixa ler o painel quem tem uma linha **ativa** em `usuario` (`perfil_atual()`), mas a conta criada por alguém de fora continuaria existindo. É uma configuração do painel, não do banco.

## 4. Riscos do plano gratuito

Números consultados em 11/11/2026 nas páginas do Supabase (seção 6). A documentação do Supabase avisa que os recursos do plano gratuito podem mudar. **Confirmar antes da demonstração.**

| # | Risco | O que o plano gratuito diz | Impacto | O que fazer |
|---|---|---|---|---|
| 1 | **Pausa por inatividade** | Projetos gratuitos são pausados depois de **1 semana sem atividade**; o projeto fica fora do ar até alguém retomar | O dashboard e o app sem dados na apresentação | Abrir o projeto e conferir no dia anterior à entrega e retomar se estiver pausado; registrar o passo a passo no README do banco (#162) |
| 2 | **Armazenamento** | **500 MB** de banco por projeto | Estourar o limite impede novas gravações | Acompanhar o tamanho toda semana. A conta de leituras está no modelo de dados (seção 8, item 9): com envio a cada 60 s e 14 dispositivos, o limite não dura um ano. Definir a retenção com o SEMASA e, se preciso, subir o intervalo de envio (RN24 exige só 30 s ou mais) |
| 3 | **Sem cópia de segurança automática** | Backups diários e recuperação em ponto no tempo **só nos planos pagos** | Perder o banco por engano ou falha significa perder as leituras reais | Os scripts de criação e de carga ficam versionados (#157 e #158) e recriam esquema e dados simulados. Para dados reais, exportar com `pg_dump` de tempos em tempos, **fora do repositório** (contém e-mails dos servidores) |
| 4 | **Conexões** | Instância gratuita: 60 conexões diretas e até 200 clientes no *pooler* (pool de 15); o *pooler* compartilhado só tem IPv4 | O servidor e o dashboard disputando conexão, com muitos dispositivos | Usar o *pooler* na conexão do servidor. Com 14 dispositivos o limite não aperta, mas é preciso conferir se a rede do servidor tem IPv4 |
| 5 | **Dois projetos ativos por conta** | Limite de 2 projetos ativos | Não dá para ter desenvolvimento, demonstração e produção separados | Usar **um** projeto para o MVP, ou no máximo dois (desenvolvimento e demonstração) |
| 6 | **Dono da conta** | O projeto pertence a uma conta | Se o dono perder o acesso ou sair do grupo, o projeto some | Criar a conta com um e-mail do grupo e convidar os membros como administradores (ver seção 5) |
| 7 | **Tráfego de saída** | 5 GB de saída (a página não deixa claro o período) | Pouco provável: o app e o dashboard trocam dados pequenos | Acompanhar no painel; o mapa do app (OpenStreetMap) não passa pelo Supabase |
| 8 | **Terceiro como operador (LGPD)** | O Supabase passa a ser o provedor de nuvem que trata os dados dos servidores | A política de privacidade falava em "provedor a definir" | **Feito no #162:** as Seções 3.1.6.6, 3.1.6.8, 3.1.6.9 e a Tabela 3 citam o Supabase como operador. A região é **us-east-2 (Ohio, EUA)**, fora do Brasil: é **transferência internacional** (art. 33), e a política já diz isso. Falta o SEMASA definir a base legal e as garantias, ou migrar para uma região no Brasil |

## 5. Pendências

1. **Conta e região do Supabase:** o projeto já foi criado (11/11/2026) e a conexão foi testada. Falta confirmar a **região** escolhida (a mais próxima do Brasil que o plano oferecer) e que a conta dona do projeto seja a do grupo, com os integrantes como administradores (risco 6 da seção 4).
2. **Política de privacidade:** atualizada no #162 (Supabase como operador, token de sessão no lugar do cookie, e o app guardando a última lista de refúgios). A região é **us-east-2 (Ohio, EUA)** e a Seção 3.1.6.6 já a cita, com a transferência internacional. Falta o SEMASA definir a base legal e as garantias (ou migrar para uma região no Brasil).
3. **Registro de acessos e retenção de 6 meses:** a política promete o registro do IP, mas **nada preenche** a tabela `registro_acesso` hoje, e a limpeza dos 6 meses também não existe. É preciso decidir: preencher pelo servidor, aproveitar o registro do Supabase Auth ou retirar a promessa da política (decisão do grupo, antes de ir para produção).
4. ~~Teste das permissões~~ Feito no #159 (291 + 88 casos).
5. **Chave do dispositivo:** o dashboard descarta a chave que o banco devolve ao gerar (a tela nunca mostra a chave). Falta decidir como a administração a entrega ao dispositivo (por exemplo, mostrar uma vez, com botão de copiar) quando o envio por MQTT for feito.
6. **Cadastro aberto do Supabase:** desligar "Allow new users to sign up" no painel (ver o README do banco).
7. ~~Cadastro de usuários por dentro do schema `auth`~~ Substituído (review do !119): o login é criado pelo servidor (`src/servidor`), com a API administrativa do Supabase. A função `criar_usuario` foi removida do banco.
8. **Ingestão das leituras dos dispositivos:** feita pelo servidor `src/servidor` (broker MQTT que confere a chave de cada dispositivo no banco, `ingestao.sql`). **Falta decidir a hospedagem** (precisa de TCP e TLS), trocar o `service_role` por um papel mínimo e testar com um ESP32 de verdade.

## 6. Fontes

Consultadas em 11/11/2026. Os números do plano gratuito podem ter mudado desde então.

- Supabase. *Pricing*: <https://supabase.com/pricing> (500 MB por projeto, pausa após 1 semana, 2 projetos ativos, backups só nos planos pagos, 5 GB de saída).
- Supabase. *Compute and Disk*: <https://supabase.com/docs/guides/platform/compute-and-disk> (60 conexões diretas e *pooler* de 200 clientes na instância gratuita).
- Supabase. *Row Level Security*: <https://supabase.com/docs/guides/database/postgres/row-level-security>.
- Supabase. *API keys*: <https://supabase.com/docs/guides/getting-started/api-keys> (a chave pública depende da RLS; a chave secreta ignora a RLS e fica só no servidor).
- Supabase. *Securing your data*: <https://supabase.com/docs/guides/database/secure-data> (revogar permissões das tabelas que o app não precisa).
