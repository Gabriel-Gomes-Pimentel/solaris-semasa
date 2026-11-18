# Registro dos dados de carga do circuito RC

A coleta experimental ocorreu em 16 de novembro de 2026 e produziu cinquenta pares de tempo e tensão. Os valores foram transcritos dos mostradores do cronômetro e do multímetro mantidos simultaneamente visíveis durante uma única carga contínua. A série completa está disponível no arquivo [dados-carga-rc.csv](dados-carga-rc.csv), preparado para importação em uma planilha e para a elaboração do gráfico experimental.

<p align="center">Tabela 1 – Condições registradas durante a coleta</p>

| Condição | Registro |
|---|---|
| Circuito | R1 de 82 kΩ e R2 de 39 kΩ em paralelo, capacitor eletrolítico de 2200 µF e alimentação nominal de 5 V fornecida pela ESP32 |
| Instrumento de tensão | Multímetro Minipa ET-1002 na faixa de tensão contínua |
| Resolução visual da tensão | 0,01 V |
| Cronometragem | Cronômetro de celular com centésimos de segundo visíveis |
| Início da série registrada | 2,76 s após o início da alimentação, com tensão de 0,28 V |
| Fim da série registrada | 295,27 s após o início da alimentação, com tensão de 4,31 V |
| Quantidade de pares | 50 |
| Distribuição | 20 leituras no primeiro minuto, 20 leituras entre um e três minutos e 10 leituras entre três e cinco minutos |

<p align="center">Fonte: Autoria própria.</p>

O arquivo CSV usa segundos para o tempo e volts para a tensão, conforme indicado nos nomes das colunas. O ponto como separador decimal facilita o uso direto dos dados em ferramentas de análise. A coluna de observação foi mantida para preservar qualquer ocorrência associada a uma leitura, sem substituir ou descartar valores. Nenhuma leitura foi interpolada, suavizada ou calculada pela curva teórica.

A primeira linha não representa o instante zero, pois a primeira leitura selecionada ocorreu aos 2,76 s. Antes de energizar o circuito, o grupo aguardou a descarga do capacitor e conferiu uma tensão residual de 0,08 V no multímetro. Esse valor descreve a condição inicial e não foi incluído como um dos cinquenta pares. A tensão da fonte também não foi medida separadamente durante a coleta; o valor de 5 V descreve a saída nominal usada na alimentação. Essas condições devem ser consideradas na comparação com a curva teórica.

Os tempos crescem sem duplicações e as tensões aumentam ao longo da carga. Essa conferência verifica a integridade da transcrição, mas não substitui a análise experimental. O gráfico deve preservar todos os cinquenta pontos e apresentar tempo em segundos no eixo horizontal e tensão no capacitor em volts no eixo vertical.
