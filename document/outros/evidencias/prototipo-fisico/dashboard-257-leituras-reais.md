# Leituras reais do protótipo no dashboard (card #257, Seção 3.4.4)

- **Quando:** 02/12/2026, das 10:27 às 10:37 (horário de Brasília).
- **Dispositivo:** `RC-90` (refúgio "Refúgio de teste ESP"), firmware `sprint-04_esp32_v04`, publicando a cada 30 s, ligado ao servidor do projeto pelo hotspot do celular.
- **Dashboard:** modo banco (`Dados do banco`), com o "agora simulado" desligado, logado com perfil de administração.
- Sem e-mail, chave, rede ou IP nas imagens. A chave aparece só com o final mascarado, como no painel.

## O que foi conferido

| Critério do card | Resultado | Como |
|---|---|---|
| Uma leitura física aparece no dashboard com data e hora corretas | Passou com limitação | A captura do detalhe mostra 24,7 °C, 66,3% e o minuto 10:37. Consulta somente de leitura ao banco em 05/12/2026 às 00:05:44 BRT encontrou a leitura de 10:37:30, coletada e recebida nesse instante, com esses valores. No código, o horário do cartão é formatado a partir de `coletada_em`, sem segundos. O cabeçalho "Atualizado às 10:37" usa `AGORA`, preenchido com o horário devolvido pelo banco na atualização dos dados; não é o horário de recebimento da leitura nem um registro do instante da captura. |
| **CA01:** a leitura mostrada é igual à do dispositivo, com uma casa decimal | Passou com limitação | O Monitor Serial não estava disponível. A foto do LCD mostra 24,3 °C e 60% UR, compatíveis com a leitura do banco às 10:27 (24,3 °C e 59,9%). A captura do painel com 24,7 °C e 66,3% corresponde a outra leitura, de 10:37:30. As evidências confirmam cada leitura em seu registro, mas não mostram uma comparação simultânea do painel e LCD para a mesma amostra. |
| Histórico e status coerentes com o dispositivo | Passou com limitação | O status do RC-90 aparece como "Online" e o histórico mostra leituras do dia. A captura estática não comprova atualização sem recarga manual. |
| **CA02:** leitura desatualizada marcada (RN05) | Passou com limitação | O commit 11991fe do card #257 documentou a interrupção prevista no ensaio do #256. Em 02/12, a ficha do RC-90 mostra ausência de comunicação às 13:02, com última leitura das 13:00. A [ficha após a retomada](dashboard-257-dispositivo-rc90-online.jpg) registra leitura recente às 13:04, e o [painel às 13:05](dashboard-257-grafico-de-hoje.jpg) mostra leitura atual. O [relato do chamado #19](../alerta/teste-alerta-automatico-2026-12-02.md) informa a última mensagem às 13:00:15,8 e a primeira leitura da volta às 13:04:38,0. O horário exato do religamento não foi registrado. |
| **CA03:** a releitura automática continua | Parcial | O banco confirma leituras variáveis entre 10:27 e 10:37:30 e as capturas mostram valores e histórico. A afirmação de que a tela mudou sem recarga e a observação da mão perto do sensor constam no relato, mas as imagens estáticas não comprovam a sequência nem excluem recarga manual. |

### Consulta ampliada ao banco (02/12/2026, 10:36 a 10:40 BRT)

| Coletada | Recebida pelo servidor | Estado | Temperatura (°C) | Umidade (%) |
|---|---|---|---|---|
| 10:37:30 | 10:37:30 | em operação | 24,7 | 66,3 |

Essa linha corresponde aos valores mostrados na captura do detalhe do refúgio. O horário 10:37 do cartão é o minuto de `coletada_em`; o cabeçalho "Atualizado às 10:37" é `AGORA`, obtido do banco durante a atualização dos dados. A imagem não registra de forma independente o instante em que a captura de tela foi feita.

### As seis últimas leituras do `RC-90` no banco (10:27 a 10:29)

| Coletada | Recebida pelo servidor | Estado | Temperatura (°C) | Umidade (%) |
|---|---|---|---|---|
| 10:29:30 | 10:29:31 | em operação | 24,3 | 62,7 |
| 10:29:00 | 10:29:01 | em operação | 24,2 | 62,1 |
| 10:28:30 | 10:28:30 | em operação | 24,3 | 61,4 |
| 10:28:00 | 10:28:01 | em operação | 24,3 | 60,7 |
| 10:27:30 | 10:27:31 | em operação | 24,3 | 60,5 |
| 10:27:00 | 10:27:00 | em operação | 24,3 | 59,9 |

## Ajustes feitos depois de ver o painel com a placa real

- **Dispositivos simulados escondidos.** Com o banco ligado, o painel não mostra mais os 14 dispositivos simulados (RC-01 a RC-14) nem os refúgios, chamados e histórico deles; eles continuam no banco, que o app usa. O painel passou de "1 de 15 online, 13 sem comunicação" para "1 de 1 online". Sem o banco ligado (dados simulados do protótipo), nada muda.
- **Bateria e sinal só aparecem se algum dispositivo informar.** O firmware v04 não envia nenhum dos dois, então a coluna e o contador de bateria, a coluna de sinal e as linhas dessas medidas na ficha do dispositivo e do refúgio ficam escondidos, no lugar de "Sem sinal" e "Desligado". Nos dados simulados, que trazem bateria e sinal, continuam aparecendo.

## Dois defeitos achados com dados reais e corrigidos

1. **Wi-Fi "com defeito" com o dispositivo online.** O firmware v04 não informa a intensidade do sinal, e o painel entendia "sem valor" como defeito. Agora o Wi-Fi só aparece com defeito quando o dispositivo está sem comunicação, e sem intensidade informada o painel diz "Intensidade não informada". Teste automático em `dispositivos/logica.test.ts`.
2. **Gráficos ligavam leituras separadas por horas.** O "Temperatura hoje" e o histórico traçavam uma reta entre a leitura de 00h e as de 10h, sem nenhuma leitura no meio, o que parecia um dado contínuo. Agora mais de 3 h sem leitura abre uma lacuna (o simulado envia de hora em hora e não é afetado).

## Capturas

As capturas abaixo documentam a execução de 02/12/2026, anterior ao commit `a144e8b`. A ficha atual agrupa temperatura e umidade em um diagnóstico do AHT10 e separa a comunicação com o painel. Quando não há mensagens recentes, informa `Sem comunicação` e não apresenta intensidade Wi-Fi antiga como diagnóstico atual. A falta de valor de sinal com o dispositivo comunicando é indicada como intensidade não informada. As imagens e os resultados registrados neste relatório permanecem como evidência histórica daquela execução.

| Arquivo | O que mostra |
|---|---|
| `dashboard-257-lcd-da-placa.jpg` | O LCD da placa com T:24.3C U:60% e CONFORTAVEL, o LED verde aceso e a carinha feliz no OLED |
| `dashboard-257-detalhe-do-refugio.jpg` | Detalhe do refúgio: 24,7 °C e 66,3%; cartão com minuto 10:37, correspondente à leitura coletada e recebida às 10:37:30. O cabeçalho "Atualizado às" é o horário de referência retornado pelo banco, não o horário de recebimento nem a hora comprovada da captura. |
| `dashboard-257-historico-resumo.jpg` | Histórico de 7 dias: médias e o aviso das falhas de sensor de 30/11 |
| `dashboard-257-historico-grafico.jpg` | Histórico: gráfico por hora e ocorrências |
| `dashboard-257-lista-de-dispositivos.jpg` | Lista de dispositivos com só o RC-90, online, depois de esconder os simulados |
| `dashboard-257-dispositivo-rc90-online.jpg` | Ficha do RC-90 online: os três componentes funcionando (Wi-Fi com "Intensidade não informada") e a última leitura às 13:04, em "há 29 s" |
| `dashboard-257-dispositivo-sem-comunicacao.jpg` | Ficha do RC-90 com a placa desligada: "Sem comunicação" e leitura desatualizada (CA02) |
| `dashboard-257-grafico-de-hoje.jpg` | "Temperatura hoje" com lacunas onde a placa ficou sem enviar |

## Limites
- O CA01 não teve comparação simultânea entre LCD e painel para a mesma amostra: o LCD documenta a leitura de 10:27, enquanto a captura do painel corresponde à leitura de 10:37:30. O Monitor Serial não estava disponível.
- O horário do histórico de 30/11 (falhas de sensor às 11:11 a 11:20) vem de testes anteriores com o sensor retirado.
- A bateria e o sinal de Wi-Fi não são enviados pelo firmware v04 (decisão da seção 8 do modelo de dados: não estender a mensagem agora); por isso o painel não os mostra.
- As capturas de 02/12 depois das 13:00 foram tiradas no painel de pré-visualização do app, que estava estreito, por isso aparecem no formato de celular.
- Com os simulados escondidos, o Relatório mostra só o RC-90 como "teste de bancada" e diz que não há leitura de refúgios da cidade no período.
