# Banco de dados do Solaris

Scripts do banco do MVP: **PostgreSQL no Supabase** (decisão e regras de acesso em [`banco-e-acesso.md`](../../document/outros/banco-e-acesso.md); campos e regras em [`modelo-de-dados.md`](../../document/outros/modelo-de-dados.md)).

## Arquivos

| Arquivo | O que faz | Depende do Supabase? |
|---|---|:---:|
| `esquema.sql` | Tabelas, chaves, restrições e índices | Não (PostgreSQL padrão) |
| `visoes.sql` | Nível, última leitura, status do dispositivo e a visão pública do app | Não |
| `acesso.sql` | Permissões por papel, RLS, funções da chave do dispositivo e o gatilho do usuário | **Sim** (papéis `anon` e `authenticated`, `auth.uid()`) |
| `remover.sql` | Apaga tudo o que os três criaram, **dados inclusos** | Não |
| `executar.mjs` | Roda os arquivos acima no banco do `.env` | — |
| `.env.example` | Só os **nomes** das variáveis (o `.env` real não vai para o Git) | — |

Trocar de hospedagem é reescrever só o `acesso.sql`.

## Como criar o banco do zero

Precisa do Node 20.19 ou mais novo.

1. `cd src/banco` e `npm install` (uma vez).
2. Copie `.env.example` para `.env` e preencha (valores em **Connect** no painel do Supabase):
   - `DATABASE_URL`: o texto de conexão do **Session pooler**, com a senha do banco. A conexão direta usa IPv6 e pode não resolver na sua rede.
   - `DATABASE_CA`: o caminho do certificado do Supabase. Baixe em **Project Settings → Database → SSL Configuration → Download certificate** e salve como `src/banco/supabase-ca.crt` (o arquivo é ignorado pelo Git). O script só conecta com o certificado **verificado**.
3. `npm run criar`. Ele roda `esquema.sql`, `visoes.sql` e `acesso.sql`, nesta ordem, e mostra `ok` em cada um. Cada arquivo é uma transação: se um comando falha, o arquivo inteiro é desfeito.

Para **apagar e recriar**: `npm run remover` (apaga tudo, inclusive os dados) e depois `npm run criar`. O `criar` não roda em cima de um banco que já tem as tabelas.

**Sem instalar nada:** cole os três arquivos, na ordem, no **SQL Editor** do painel do Supabase. Não precisa de certificado.

O `.env` nunca vai para o Git, e o script não imprime nenhum valor dele (os erros saem com a senha, o usuário e o servidor trocados por `***`).

## O que o esquema garante

O banco rejeita, sozinho, o que o modelo proíbe: coordenadas fora de Santo André (RN29), dois dispositivos no mesmo refúgio e identificador repetido (RN07), intervalo de envio abaixo de 30 s (RN24), leitura `em_operacao` fora das faixas ou com valor nulo (RN01 e RN16), leitura `falha_sensor` com valor preenchido (RN08 e RN09), leitura repetida no mesmo instante (RN10 e RN20), tipo, situação, perfil e funcionamento inválidos.

## Para quem for usar

- **Sequências.** `refugio_seq` e `usuario_seq` geram `refugio-001` e `usuario-001`. A carga inicial (#158) traz ids explícitos e deve ajustar as sequências com `setval`.
- **"Agora" das visões.** `dispositivo_status` e `refugio_publico` usam `now()`. Os dados simulados são de 29/10/2026, então a carga inicial (#158) precisa alinhar as datas, ou tudo aparece como "sem comunicação".
- **Índice da leitura.** O índice único (`dispositivo_id`, `coletada_em`) serve também à última leitura e ao histórico, lido de trás para frente. Não há índice descendente à parte: economiza espaço no plano gratuito.
- **Nome do refúgio.** É único sem diferenciar maiúsculas, mas diferenciando acentos (o dashboard já compara sem acento). Para o banco também ignorar acento, usar a extensão `unaccent` com uma função imutável.
- **Chave do dispositivo.** A função `gerar_chave_dispositivo(id)` devolve a chave **uma única vez** e guarda só o hash; só a administração a executa. Revogar é `revogar_chave_dispositivo(id)`.
- **Servidor.** A rotina que recebe o MQTT usa o `service_role` (chave secreta), que tem acesso total. Trocar por um papel só com `INSERT` em `leitura` e `chamado` quando houver produção.

## Como foi verificado

Os três arquivos rodam do zero e recriam depois do `remover.sql`. Em 11/11/2026 rodaram também no **banco real do Supabase** (PostgreSQL 17), onde 108 verificações passaram (sem criar nada permanente). A mesma bateria, mais o `remover.sql`, passou em um PostgreSQL local com os papéis e o `auth.uid()` simulados (113 verificações). Foi conferido: restrições (dado válido aceito, inválido recusado), os limites exatos (−40, 80, 0, 100 e 30 s), o nível e o status, a visão pública (sem nível nem temperatura sem leitura atual, e sem coluna interna), e as permissões de `anon`, consulta, administração e servidor (o app não escreve em nada, a consulta não lê a credencial, ninguém altera uma leitura). Esses testes ainda não estão versionados: é o card #159.
