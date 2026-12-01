# Broker do protótipo online e alerta do dashboard (card #251)

Este documento registra duas decisões da Sprint 4 para o protótipo físico online (Seção 3.4.4): qual broker MQTT o protótipo usa e qual é o alerta específico do projeto. Não contém senha, chave nem outro segredo.

## 1. Decisão do broker

| Item | Decisão | Situação |
|---|---|---|
| Broker do protótipo | O broker do grupo (`src/servidor`, biblioteca Aedes) | Decidido em 26/11/2026; pode mudar com a resposta do professor (seção 3) |
| Broker futuro | O do SEMASA, quando for disponibilizado | Pendente: endereço, autenticação e formato ainda não são conhecidos |
| Broker da sala | Não usado no protótipo | Registrado na seção 2 |

### Por que o broker do grupo

- O enunciado do protótipo online pede comunicação com um broker usando MQTT, sem indicar qual.
- Cada dispositivo se identifica com a própria chave, conferida na conexão e a cada mensagem (RF012). O broker da sala não pede usuário nem senha.
- O dispositivo foi programado para continuar medindo e mostrando o nível sem rede e sem broker, e reconectar sem reiniciar (RN19 e RN20). Sem o broker, isso foi testado no CT30; sem a rede, o CT29 está pendente.
- O caminho já tem testes: 33 testes do servidor passando na `dev` em 27/11/2026, e os casos CT23, CT24 e CT30 registrados na Seção 3.4.3.
- A arquitetura do protótipo (Seção 3.3.6 e `levantamento-arquitetura-prototipo.md`) já descreve esse broker.

### Limites que continuam

- A conexão é sem TLS e só serve para teste na rede local.
- O servidor não está hospedado: roda no computador de alguém do grupo, na mesma rede de 2,4 GHz do ESP32, e esse computador precisa de internet para gravar no banco.

## 2. Ambiente da sala (analisado, não adotado)

Informações da biblioteca de conexão entregue no módulo e do painel do grupo no Node-RED, consultados em 26/11/2026. O arquivo da biblioteca não é versionado, porque traz a senha da rede.

| Item | O que foi visto |
|---|---|
| Rede Wi-Fi | `broker-e-iot`, 2,4 GHz, com senha |
| Broker | Mosquitto local, porta 1883, sem usuário, sem senha e sem TLS |
| Identificação | Número do ESP; o grupo recebeu os números de 179 a 187, e o 179 é o que aparece no gráfico e no log do painel |
| Tópico | `inteli/iot/<id>/telemetria` |
| Mensagem | JSON com `device`, `seq`, `rssi`, `uptime_ms`, `reconnects` e campos extras, a cada 500 ms, sem data e hora |
| Painel | Node-RED, com lista de ESPs, gráfico de sensor, distância e detecção |
| Reconexão da biblioteca | Reinicia o ESP32 se não conectar ao Wi-Fi ou ao broker dentro do tempo limite |

Não foi verificado: se essa rede tem acesso à internet e se o broker é alcançável de fora dela.

## 3. Pergunta ao professor

**Situação: pendente.** A pergunta a fazer:

> O nosso projeto já tem um broker MQTT próprio, com autenticação por dispositivo, e um dashboard web. Na Sprint 4 somos obrigados a usar o broker e o Node-RED da sala, ou podemos manter os nossos até a integração com o SEMASA?

Se a resposta for que o broker da sala é obrigatório, esta decisão é revista antes dos cards #252 e #254.

## 4. O que mudaria para usar o broker do SEMASA

O que vale depende de como o broker do SEMASA funcionar. Com um broker de terceiros:

| Parte | Hoje | O que mudaria |
|---|---|---|
| Servidor | É o próprio broker | Passaria a ser cliente: assinar o tópico das leituras, validar, gravar e publicar a confirmação |
| Identificação do dispositivo | Chave conferida na conexão (RF012) | Dependeria de usuário e permissão por dispositivo no broker. Sem isso, seria preciso outra prova de origem, como assinar o conteúdo com a chave (a chave não pode ir na mensagem, RN21) |
| Firmware | Endereço, porta, chave e prefixo no `mqtt_config.h` | Os mesmos campos mudam. Os finais dos tópicos (`leituras` e `confirmacao`) estão no código, e TLS exigiria trocar o tipo de conexão |
| Formato da mensagem | Cinco campos (RF013) | Teria de ser mantido ou convertido no servidor |
| Banco e dashboard | Leem e mostram as leituras gravadas | Sem mudança, se o formato gravado for o mesmo |

## 5. Alerta específico do projeto

**Alerta de manutenção:** avisar a equipe de manutenção quando um dispositivo fica **sem comunicação** ou com **falha de sensor**.

| Item | Definição |
|---|---|
| Requisitos e regras | RF018 e RF019; RN11 (como o status é determinado) e RN17 (a falha é o estado atual) |
| Quando dispara | Na mudança para sem comunicação (mais de duas vezes o intervalo de envio sem mensagem autenticada) ou para falha de sensor |
| Quantas vezes | Uma vez por mudança de status; não se repete enquanto o status continuar o mesmo |
| Onde aparece | Destaque no dashboard, e-mail e notificação push no celular da manutenção |
| O que o aviso diz | Refúgio, motivo e horário, sem dado pessoal, chave ou informação de rede (RN21) |
| Se uma notificação falhar | O outro canal segue, a leitura continua sendo gravada, e o erro fica no log |

O que o alerta **não** é: não é alerta oficial à população, que continua com a Defesa Civil (limite do TAPI), e não é o aviso sonoro retirado na Sprint 2 (RF007).

### Canais de notificação (decidido em 27/11/2026)

O alerta sai por **dois canais ao mesmo tempo**, para o caso de um falhar ou atrasar. Nenhum dos dois pede um aplicativo novo no celular. Limites consultados em 27/11/2026. No mesmo dia, um e-mail e um push de teste, enviados à mão com a configuração do `.env` do servidor, chegaram ao celular. O disparo automático do alerta é o card #256 e ainda não existe.

| Canal | Papel | Limite do plano gratuito | Ponto fraco |
|---|---|---|---|
| E-mail, pelo Resend | Principal | 100 por dia e 3.000 por mês ([preços](https://resend.com/pricing)) | Sem domínio próprio, só envia para o e-mail do dono da conta ([erro 403](https://resend.com/docs/knowledge-base/403-error-resend-dev-domain)); pode cair no spam |
| ntfy, pelo navegador do celular | Segundo canal, como notificação push | 250 mensagens por dia ([limites](https://docs.ntfy.sh/publish/)) | Sem cadastro, quem souber o nome do tópico lê e publica avisos ([documentação](https://docs.ntfy.sh/publish/)); as mensagens ficam guardadas no serviço, por padrão, por 12 horas ([privacidade](https://docs.ntfy.sh/privacy/)) |

Como funciona:

- Cada canal só liga se a configuração dele estiver no `.env` do servidor. Sem ela, ou com falha no envio, o outro canal segue.
- Os dois recebem o mesmo texto, uma vez por mudança de status.

### Registro do teste manual (27/11/2026)

Os dois avisos foram enviados à mão às 11:31:34, com a configuração do `.env` do servidor, e o Resend e o ntfy responderam que aceitaram o envio. As capturas são do celular que recebeu e não mostram chave, endereço de e-mail nem o nome do tópico.

| Push, pelo ntfy no navegador | E-mail, pelo Resend |
|:---:|:---:|
| <img src="evidencias/alerta/teste-push-ntfy-2026-11-27.jpg" alt="Notificação do Chrome no celular, vinda do ntfy.sh às 11:31, com o título Solaris: teste do alerta e o texto de que nenhum dispositivo está com problema" width="360"> | <img src="evidencias/alerta/teste-email-resend-2026-11-27.jpg" alt="E-mail aberto no celular, de Solaris às 11:31, na caixa de entrada, com o assunto Solaris: teste do alerta de manutenção e o texto de que nenhum dispositivo está com problema" width="360"> |

Fonte: Registro dos autores (2026).

Esse teste mostra só que os dois canais entregam no celular. Ele não testa o disparo automático por mudança de status, que é o card #256.

### Cuidados com o ntfy

O risco de alguém ler ou forjar um aviso é aceito por se tratar de um MVP, com estes cuidados:

- O nome do tópico é longo e gerado ao acaso (pelo menos 32 caracteres), fica só no `.env` e não aparece em commit, captura de tela, vídeo ou apresentação.
- Se o nome vazar, troca-se o tópico.
- O aviso não leva dado pessoal, chave, informação de rede nem link.
- Um aviso do ntfy é um chamado para conferir: a manutenção confirma o status no dashboard antes de agir.

### Opções avaliadas e não adotadas

| Opção | Por que não |
|---|---|
| Bot do Telegram | Exige instalar um aplicativo novo |
| IFTTT, citado como exemplo no enunciado | Pede conta, applet e aplicativo, e as páginas oficiais não deixam claro se o webhook está no plano gratuito |
| Pushover | Pago depois do período de teste |
| WhatsApp | A API oficial pede mais preparação do que o card comporta; serviços não oficiais não foram verificados |
| Web Push no próprio dashboard | Exige o dashboard hospedado em página segura para chegar ao celular |

### Pendências

- A política de privacidade (Seção 3.1.6) precisa citar os serviços que recebem o aviso: o Resend trata o endereço de e-mail de quem recebe.
- Para avisar mais de uma pessoa por e-mail, é preciso um domínio próprio no Resend.
- Confirmar com o professor, junto com a pergunta da seção 3, se o alerta por e-mail e ntfy atende ao enunciado.

## 6. Avisar o grupo

Os cards #206, #208, #214, #216 (guias do manual), #215 (leitura do dashboard e dos alertas) e #241 (arquitetura do protótipo) descrevem o broker ou o dashboard. Quem está com eles precisa saber que o broker continua o do grupo e qual é o alerta.
