# Servidor do Solaris

Um processo Node que guarda a **chave secreta do Supabase** (que não pode ir para o navegador nem para o dispositivo) e faz dois trabalhos:

1. **Recebe as mensagens MQTT dos dispositivos (ESP32)** e grava as leituras no banco, só se o dispositivo for um dos nossos (RF009, RF010, RF012, RF013).
2. **Gerencia os usuários do painel**, pela API administrativa do Supabase, quando quem pede é administração ativa (RN12): cadastra (`POST /api/usuarios`), edita nome, e-mail e perfil (`PATCH /api/usuarios/<id>`) e exclui (`DELETE /api/usuarios/<id>`). Conta de administração não pode ser excluída e nela só o nome muda; a regra também está no banco (`acesso.sql`, migração `003`). A **administração geral** é a exceção: edita e exclui as outras contas de administração (a dela é protegida de todos).

O dashboard continua sendo um site estático. Ele **não** recebe nem grava as leituras: elas chegam aqui e entram no banco, e o dashboard as lê do banco como lê o resto.

## Como o dispositivo prova que é um dos nossos

| Camada | O que é conferido |
|---|---|
| **Conexão** | Usuário MQTT = id do dispositivo (`RC-NN`), senha = a **chave** que a administração gerou no painel, e o client id igual ao id. O servidor confere no banco (`chave_do_dispositivo_vale`) o **hash** da chave. Chave errada, dispositivo desconhecido, dispositivo inativo e chave revogada recebem **a mesma recusa** |
| **Cada mensagem** | A chave é conferida **de novo** ao gravar (`registrar_leitura`): uma chave revogada ou rotacionada para de valer na mensagem seguinte e a conexão cai |
| **Tópico** | O dispositivo só publica em `solaris/dispositivos/<id>/leituras`, o **próprio**. Outro tópico, `retain` ou QoS 2: a conexão é derrubada |
| **Conteúdo** | Exatamente os 5 campos do RF013 (`id`, `temperatura_c`, `umidade_pct`, `coletada_em` com fuso, `estado_operacional`), até 512 bytes, com o `id` **igual ao da conexão**: um dispositivo válido não grava como outro. Valores nas faixas (RN01 e RN16), nulos na falha de sensor (RN08 e RN09) |
| **Data** | Coleta no futuro (mais de 5 min) ou com mais de 7 dias é recusada (relógio errado). Reenvio depois de uma queda é aceito (RN20) e **não duplica** (RN10) |
| **Assinar** | O dispositivo assina **só** `solaris/dispositivos/<id>/confirmacao`, o **próprio** (sem curinga): ali o servidor avisa, com `{"situacao":"registrada" ou "duplicada","coletada_em":...}`, que a leitura foi gravada. Assinar qualquer outro tópico derruba a conexão |
| **Abuso** | 10 conexões recusadas em 5 min por endereço bloqueiam o endereço; mais de 20 mensagens por minuto por dispositivo derrubam a conexão |
| **Banco** | As funções que gravam só o `service_role` (a chave secreta deste servidor) executa; o app e o painel não. Todas têm `search_path` vazio |

**O que isto prova e o que não prova.** Prova que quem enviou **tem a chave emitida para aquele dispositivo**. Não prova que o aparelho é o ESP original: quem copiar a chave do firmware passa a falar como ele. Por isso a chave se **rotaciona ou revoga** no painel assim que houver suspeita, e a chave de um dispositivo **não vale para outro**.

**TLS é obrigatório.** Sem TLS, a chave passa sem proteção. O servidor **não sobe** sem `TLS_CERT` e `TLS_KEY`, a menos que se diga `ACEITA_SEM_TLS=sim` (só para testar na sua máquina). O HTTP da API escuta sem TLS: ele deve ficar atrás do proxy do host, que põe o HTTPS.

## Mensagem

Tópico `solaris/dispositivos/RC-01/leituras`, QoS 1, sem `retain`:

```json
{"id":"RC-01","temperatura_c":28.6,"umidade_pct":52,"coletada_em":"2026-10-29T14:34:00-03:00","estado_operacional":"em_operacao"}
```

Com falha de sensor: `"temperatura_c":null,"umidade_pct":null,"estado_operacional":"falha_sensor"`. O intervalo de envio não pode ser menor que 30 s (RN24). Com QoS 1, a confirmação (`PUBACK`) só volta **depois de gravar** no banco: se não voltar, reenvie a mesma leitura.

A chave é gerada na tela **Dispositivos → detalhe → Rotacionar chave** (administração). Ela aparece **uma única vez**, para copiar e gravar no dispositivo; no banco fica só o hash.

**Firmware:** o do protótipo (`src/firmware/versoes/sprint-05_esp32_v05`, a versão entregue) publica nesse contrato (tópico `solaris/dispositivos/<id>/leituras`, campo `id`, usuário e senha MQTT = id e chave). A configuração fica no `mqtt_config.h` (copie o `mqtt_config.example.h`; o Git ignora o arquivo). O teste de publicação foi feito com a v03, que usa o mesmo contrato, no ESP32 do protótipo: leituras a cada 30 s gravadas no banco (resultado em `TESTE-COM-ESP32.md`). Para a produção, trocar `WiFiClient` por `WiFiClientSecure`, conferindo o certificado do servidor, na porta 8883.

## Como rodar

```bash
cd src/servidor
npm install
cp .env.example .env   # SUPABASE_URL e SUPABASE_SECRET_KEY; TLS_CERT e TLS_KEY (ou ACEITA_SEM_TLS=sim só para testar)
npm run iniciar
npm test               # 41 testes, sem rede e sem banco (o banco é trocado por um falso)
npm run e2e            # ingestão de ponta a ponta (cria 2 dispositivos de teste com ids RC-NN livres e apaga só o que criou; precisa do .env de src/banco e de SOLARIS_E2E_BANCO_DE_TESTE=sim, num banco de TESTE)
```

O painel em desenvolvimento (`npm run dashboard`) leva `/api` a `localhost:3000` pelo proxy do Vite. Em produção, defina `ORIGENS_PERMITIDAS` (o endereço do painel) e `VITE_API_URL` no build do dashboard.

**Testar com um ESP32 de verdade:** [`TESTE-COM-ESP32.md`](TESTE-COM-ESP32.md) (passo a passo completo, com um sketch de teste em `exemplos/esp32-teste-mqtt/` e um publicador sem o ESP em `exemplos/publicar-teste.mjs`).

## Subir para a demonstração, em outro computador ou outra rede

Lista curta para quem vai levar o servidor para outra máquina. O detalhe de cada passo (cadastro do dispositivo, firmware, firewall) está em [`TESTE-COM-ESP32.md`](TESTE-COM-ESP32.md).

1. Instale o Node 20.19 ou mais novo, atualize o repositório e rode `npm install` em `src/servidor`.
2. Copie `.env.example` para `.env` e preencha `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `MQTT_PORTA=1883`, `HTTP_PORTA=3000` e `ACEITA_SEM_TLS=sim`. Para os avisos, `RESEND_API_KEY`, `ALERTA_EMAIL_PARA` e `NTFY_TOPICO`. Os valores passam entre pessoas por um meio privado, nunca pelo Git nem pelo grupo.
3. Rode `npm test` (41 testes).
4. Ponha o computador e o ESP32 na **mesma rede Wi-Fi de 2,4 GHz, com internet**. Redes que isolam os aparelhos, como a Inteli-Alunos, não servem: use o ponto de acesso de um celular.
5. Veja o IPv4 do computador (`ipconfig`) e libere a porta 1883 no firewall (passo 3 do `TESTE-COM-ESP32.md`). Remova a regra depois.
6. Rode `npm run iniciar`. Têm de aparecer `MQTT na porta 1883` e `API na porta 3000`. O erro `EADDRINUSE` quer dizer que já há um servidor aberto nessa porta.
7. No `mqtt_config.h` do firmware, atualize a rede e o `MQTT_BROKER_HOST` com o IPv4 novo e grave o ESP32. O id e a chave do dispositivo **não mudam** de um computador para outro, porque o hash está no banco.
8. Rode `npm run testar-avisos` e confira no celular se o e-mail e o push chegaram.
9. Para a leitura de hoje aparecer como atual nas telas, o "agora simulado" precisa estar desligado (passo 8 do `TESTE-COM-ESP32.md`).

### O que o terminal mostra

Cada linha começa com a data e a hora em UTC e `mqtt`. A chave nunca aparece.

| Linha | O que quer dizer | O que fazer |
|---|---|---|
| `RC-NN conectou` | Id e chave aceitos | Nada |
| `conexão recusada (ip ...)` | Id ou chave errados, chave revogada, dispositivo inativo, ou endereço bloqueado por tentativas | Conferir o id e a chave no `mqtt_config.h`; depois de 10 recusas em 5 min, esperar ou reiniciar o servidor |
| `RC-NN: leitura registrada` | Gravou no banco | Nada |
| `RC-NN: leitura duplicada` | Reenvio de uma leitura que já estava no banco | Nada |
| `RC-NN: mensagem recusada (motivo)` | Conteúdo fora do contrato; o motivo diz o quê (`campos`, `valores`, `coletada_em`...) | Conferir o firmware |
| `RC-NN: publicação fora do permitido` | Outro tópico, `retain`, QoS 2 ou mensagem grande demais | Conferir o tópico no firmware |
| `RC-NN: assinatura negada` | Tentou assinar algo além da própria confirmação | Conferir o tópico no firmware |
| `RC-NN: mensagens demais` | Mais de 20 mensagens em um minuto | Conferir o intervalo de envio |
| `RC-NN: leitura descartada (o banco a recusou)` | Data fora do aceitável ou valor que o banco recusa | Conferir o relógio do ESP32 (a rede precisa de internet para o NTP) |
| `RC-NN: chave deixou de valer` | A chave foi revogada ou trocada com o dispositivo conectado | Gravar a chave nova |
| `RC-NN: falha ao gravar` | O banco não respondeu | Conferir a internet do computador e se o projeto do Supabase não está pausado |

Se não aparece **nenhuma** linha quando o ESP32 liga, ele não está chegando ao computador: confira a rede, o IPv4 e o firewall.

### Avisos do alerta de manutenção

`npm run testar-avisos` envia um aviso de teste por e-mail (Resend) e por push (ntfy) e mostra o código da resposta de cada um. No celular, o push chega pelo navegador: abra `ntfy.sh/app`, assine o tópico do `.env`, permita as notificações e ligue as notificações em segundo plano. A decisão e os cuidados estão em [`decisao-broker-e-alerta.md`](../../document/outros/decisao-broker-e-alerta.md).

Com algum canal configurado, o servidor também envia o aviso sozinho:

- A cada 15 s ele lê o status de cada dispositivo (RN11). Quando um dispositivo **ativo** passa a *sem comunicação* (mais de 2 vezes o intervalo de envio sem mensagem) ou a *falha de sensor*, abre um chamado, que aparece na tela Manutenção do dashboard, e envia o e-mail e o push.
- O chamado aberto pelo servidor começa com "Alerta automático" e é encerrado por ele quando o problema passa. Chamado aberto por pessoas não é alterado.
- O mesmo problema no mesmo dispositivo não avisa de novo por 10 minutos.
- A primeira conferência depois de subir só registra como cada um está. O que mudou com o servidor desligado não é avisado.
- Sem nenhum canal no `.env`, o alerta fica desligado e nenhum chamado é aberto.
- Cotas do plano gratuito: 100 e-mails por dia no Resend e 250 mensagens por dia no ntfy.

No terminal, as linhas começam com `alerta`: o canal ligado, o chamado aberto ou encerrado e o código da resposta de cada serviço, sem a chave, o e-mail nem o tópico.

## Para hospedar, ou trocar de broker

**Hospedar com TLS** ainda não foi feito nem testado. Falta:

- um host que aceite conexão TCP na porta do MQTT;
- um certificado (`TLS_CERT` e `TLS_KEY`, porta 8883), sem `ACEITA_SEM_TLS`;
- o firmware passar a usar `WiFiClientSecure`, conferindo o certificado;
- a API HTTP atrás de um proxy com HTTPS, e o endereço do painel em `ORIGENS_PERMITIDAS`;
- um papel do banco com menos acesso que o `service_role`.

**Usar o broker do SEMASA** muda o papel deste servidor, que passaria de broker a cliente. O que muda em cada parte está na seção 4 de [`decisao-broker-e-alerta.md`](../../document/outros/decisao-broker-e-alerta.md).

## O que os testes cobrem

- `leitura.test.mjs`: a validação da mensagem (campos, faixas, fuso, id da conexão, tamanho).
- `mqtt.test.mjs`: o **broker de verdade** (aedes e um cliente MQTT, em uma porta local): chave certa grava, chave errada e client id diferente são recusados, chave revogada derruba a conexão, outro tópico, outro id no conteúdo, mensagem inválida, `retain` e QoS 2 são negados, o dispositivo só assina o próprio tópico de confirmação (curinga e tópico de outro derrubam a conexão) e recebe a confirmação depois que a leitura é gravada, falha do banco não confirma e o reenvio grava uma vez só, bloqueio por tentativas, limite de mensagens e a chave fora do log.
- `usuarios.test.mjs`: sem token, consulta, inativo e conta sem cadastro recebem 401 ou 403; validação dos campos; e-mail repetido; o login criado é apagado se a linha de `usuario` falhar; CORS só para o painel.
- `servidor.e2e.mjs` (`npm run e2e`): o **servidor de verdade, um cliente MQTT de verdade e o Supabase real**: a leitura entra no banco e o reenvio não duplica; chave errada e chave de outro dispositivo não conectam; outro tópico ou outro id derrubam a conexão; data no futuro não entra; chave revogada derruba a conexão aberta; chave rotacionada troca. Apaga no fim só o que criou, e só roda com `SOLARIS_E2E_BANCO_DE_TESTE=sim`.
- As funções do banco que o servidor chama (`registrar_leitura`, `chave_do_dispositivo_vale`) têm casos no `src/banco/testes/testar.mjs`, no banco real.

## Limites e o que falta

- **Onde roda:** não está hospedado. Precisa de um host que aceite conexão **TCP** na porta do MQTT (a maioria dos planos gratuitos de hospedagem só aceita HTTP) e de um certificado TLS. **Pendente: decidir a hospedagem.**
- **Um processo só:** os limites de tentativas e de mensagens ficam na memória e somem ao reiniciar; com mais de uma instância, precisam de um armazenamento compartilhado.
- **Sem MQTT por WebSocket:** só MQTT sobre TCP/TLS.
- **Chave secreta:** o servidor usa o `service_role`, que tem acesso total (`banco-e-acesso.md`). Antes da produção, trocar por um papel só com o que as duas funções precisam.
- **`agora_simulado`:** enquanto estiver preenchido (`configuracao`), leituras reais de hoje ficam "no futuro" para as visões. Desligue ao ligar dispositivos reais (README do banco).
- **TLS não foi testado** (o teste com o ESP32 de verdade usou uma porta local sem TLS). Revogar e rotacionar a chave com o ESP conectado e a falha de sensor no ESP real também não foram feitos; têm testes automáticos.
