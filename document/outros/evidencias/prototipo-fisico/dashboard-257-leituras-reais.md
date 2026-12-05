# Leituras reais do protótipo no dashboard (card #257, Seção 3.4.4)

- **Quando:** 02/12/2026, das 10:27 às 10:37 (horário de Brasília).
- **Dispositivo:** `RC-90` (refúgio "Refúgio de teste ESP"), firmware `sprint-04_esp32_v04`, publicando a cada 30 s, ligado ao servidor do projeto pelo hotspot do celular.
- **Dashboard:** modo banco (`Dados do banco`), com o "agora simulado" desligado, logado com perfil de administração.
- Sem e-mail, chave, rede ou IP nas imagens. A chave aparece só com o final mascarado, como no painel.

## O que foi conferido

| Critério do card | Resultado | Como |
|---|---|---|
| Uma leitura física aparece no dashboard com data e hora corretas | Passou | A leitura de 10:27:00 aparece no painel como "Última leitura válida 10:27", "atual", com a mesma hora que o banco gravou (coletada 10:27:00, recebida 10:27:00). |
| **CA01:** a leitura mostrada é igual à do dispositivo, com uma casa decimal | Passou, **com o LCD e o banco no lugar do Monitor Serial** | O Monitor Serial não estava mais disponível no momento do registro. A comparação foi feita com o LCD da placa (24,3 °C, umidade 60%, que é 59,9% arredondado) e com o valor gravado no banco para a mesma leitura (24,3 °C e 59,9%). |
| Histórico e status coerentes com o dispositivo | Passou, depois de duas correções (abaixo) | O status do RC-90 é "Online" e o histórico mostra as leituras do dia. |
| **CA02:** leitura desatualizada marcada (RN05) | Passou | Com a placa desligada às 13:00 (última leitura 13:00:15), às 13:02 a ficha do RC-90 mostrou o status "Sem comunicação", o aviso "sem comunicação desde 02/12 13:00; o nível do refúgio não é calculado e a última leitura não aparece como atual" e "Última leitura 13:00 (há 2 min) · desatualizada". Ao religar, voltou a "Online" e "atual". |
| **CA03:** a releitura automática continua | Passou | O selo "Atualizado há X s" avança, e a temperatura e a umidade mudam sozinhas (24,3 → 24,7 °C e 59,9 → 66,3% em 10 min, com a mão perto do sensor). |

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
| `dashboard-257-detalhe-do-refugio.jpg` | Detalhe do refúgio: nível, temperatura e umidade agora e "Última leitura válida 10:37, atual" |
| `dashboard-257-historico-resumo.jpg` | Histórico de 7 dias: médias e o aviso das falhas de sensor de 30/11 |
| `dashboard-257-historico-grafico.jpg` | Histórico: gráfico por hora e ocorrências |
| `dashboard-257-lista-de-dispositivos.jpg` | Lista de dispositivos com só o RC-90, online, depois de esconder os simulados |
| `dashboard-257-dispositivo-rc90-online.jpg` | Ficha do RC-90 online: os três componentes funcionando (Wi-Fi com "Intensidade não informada") e a última leitura em "há 29 s" |
| `dashboard-257-dispositivo-sem-comunicacao.jpg` | Ficha do RC-90 com a placa desligada: "Sem comunicação" e leitura desatualizada (CA02) |
| `dashboard-257-grafico-de-hoje.jpg` | "Temperatura hoje" com lacunas onde a placa ficou sem enviar |

## Limites
- O CA01 foi comparado com o LCD e o banco, não com o Monitor Serial.
- O horário do histórico de 30/11 (falhas de sensor às 11:11 a 11:20) vem de testes anteriores com o sensor retirado.
- A bateria e o sinal de Wi-Fi não são enviados pelo firmware v04 (decisão da seção 8 do modelo de dados: não estender a mensagem agora); por isso o painel não os mostra.
- As capturas de 02/12 depois das 13:00 foram tiradas no painel de pré-visualização do app, que estava estreito, por isso aparecem no formato de celular.
- Com os simulados escondidos, o Relatório mostra só o RC-90 como "teste de bancada" e diz que não há leitura de refúgios da cidade no período.
