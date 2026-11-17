# Folha de preparação do ensaio de carga do circuito RC

Os tempos das Tabelas 2 e 3 são instantes planejados, não leituras obtidas. Os valores de tensão devem ser registrados somente depois que o circuito com os componentes exigidos estiver montado e conferido. Os dados do ensaio-piloto devem permanecer separados da série escolhida para o gráfico experimental.

## Identificação e condições do ensaio

<p align="center">Tabela 1 – Condições reais a registrar antes do ensaio</p>

| Informação a registrar na bancada | Valor observado |
|---|---|
| Data e responsável pela medição | |
| Resistor R1 identificado e valor medido, se disponível (kΩ) | |
| Resistor R2 identificado e valor medido, se disponível (kΩ) | |
| Capacitância e tensão nominal do capacitor | |
| Tensão da fonte medida antes da carga (V) | |
| Instrumento, faixa, resolução e intervalo de atualização | |
| Método de cronometragem e divisão das funções entre as pessoas | |
| Forma de descarregar o capacitor e tensão conferida antes de reiniciar (V) | |

<p align="center">Fonte: Autoria própria.</p>

## Procedimento para testar a medição

Antes de energizar, conferir a ligação dos resistores em paralelo, a polaridade do capacitor eletrolítico e a conexão das pontas do instrumento diretamente aos terminais do capacitor. Confirmar também a tensão de alimentação e a faixa de medição. Se a leitura for feita por uma entrada da ESP32, não aplicar diretamente os 5 V ao pino de 3,3 V; primeiro é preciso adaptar e conferir o circuito de medição. Para este ensaio, usar o capacitor de 2200 µF previsto no enunciado.

Com a fonte desligada, descarregar o capacitor por um resistor apropriado e conferir no instrumento que a tensão voltou próxima de zero. Não unir seus terminais diretamente. Aplicar os 5 V ao circuito e iniciar o cronômetro no mesmo instante. Esse é o tempo zero. Para cada leitura, anotar o instante efetivo, em segundos, e a tensão indicada, em volts, respeitando a resolução do instrumento. Se o intervalo previsto não puder ser acompanhado manualmente, registrar os tempos reais, sem reconstruir valores faltantes. Antes de repetir, desligar, descarregar e conferir novamente a tensão do capacitor.

O ensaio-piloto deve verificar se as pessoas conseguem identificar o mesmo tempo zero, ler a tensão e registrar as primeiras leituras com a cadência planejada. Anotar qualquer atraso de atualização do instrumento, dificuldade de sincronização, oscilação de leitura ou falha de contato observada. Depois dessa verificação, definir se a coleta final seguirá os instantes da Tabela 3 ou se precisará de outro método de aquisição.

<p align="center">Tabela 2 – Registro exclusivo do ensaio-piloto</p>

| Tempo planejado (s) | Tempo real (s) | Tensão no capacitor (V) | Observação |
|---:|---:|---:|---|
| 0 | | | |
| 3 | | | |
| 6 | | | |
| 9 | | | |
| 12 | | | |
| 30 | | | |
| 60 | | | |

<p align="center">Fonte: Autoria própria.</p>

## Plano para a coleta definitiva

A coleta final deve seguir o [protocolo de montagem e coleta](protocolo-montagem-coleta.md) e prevê 51 pares de tempo e tensão entre 0 e 300 s (INSTITUTO DE TECNOLOGIA E LIDERANÇA, 2025). Há 21 instantes previstos no primeiro minuto, 20 entre 1 e 3 minutos e 10 entre 3 e 5 minutos. Essa concentração inicial ajuda a observar a parte da curva que muda mais depressa. O tempo real de cada leitura pode diferir do planejado e deve ser anotado como ocorreu. Caso seja necessário recomeçar, manter as séries identificadas separadamente e informar qual foi usada na análise; não completar lacunas com números calculados ou com dados do piloto.

<p align="center">Tabela 3 – Folha vazia para a coleta definitiva</p>

| N.º | Tempo planejado (s) | Tempo real (s) | Tensão no capacitor (V) | Observação |
|---:|---:|---:|---:|---|
| 1 | 0 | | | |
| 2 | 3 | | | |
| 3 | 6 | | | |
| 4 | 9 | | | |
| 5 | 12 | | | |
| 6 | 15 | | | |
| 7 | 18 | | | |
| 8 | 21 | | | |
| 9 | 24 | | | |
| 10 | 27 | | | |
| 11 | 30 | | | |
| 12 | 33 | | | |
| 13 | 36 | | | |
| 14 | 39 | | | |
| 15 | 42 | | | |
| 16 | 45 | | | |
| 17 | 48 | | | |
| 18 | 51 | | | |
| 19 | 54 | | | |
| 20 | 57 | | | |
| 21 | 60 | | | |
| 22 | 66 | | | |
| 23 | 72 | | | |
| 24 | 78 | | | |
| 25 | 84 | | | |
| 26 | 90 | | | |
| 27 | 96 | | | |
| 28 | 102 | | | |
| 29 | 108 | | | |
| 30 | 114 | | | |
| 31 | 120 | | | |
| 32 | 126 | | | |
| 33 | 132 | | | |
| 34 | 138 | | | |
| 35 | 144 | | | |
| 36 | 150 | | | |
| 37 | 156 | | | |
| 38 | 162 | | | |
| 39 | 168 | | | |
| 40 | 174 | | | |
| 41 | 180 | | | |
| 42 | 192 | | | |
| 43 | 204 | | | |
| 44 | 216 | | | |
| 45 | 228 | | | |
| 46 | 240 | | | |
| 47 | 252 | | | |
| 48 | 264 | | | |
| 49 | 276 | | | |
| 50 | 288 | | | |
| 51 | 300 | | | |
| Verificação final | Após 300 s | | | Comparar a tensão do capacitor com a tensão da fonte registrada na Tabela 1. |

<p align="center">Fonte: Autoria própria.</p>

Depois da coleta, identificar a série escolhida, conferir unidades, quantidade de pares completos e coerência dos instantes reais. A tabela preenchida e as condições da bancada devem ser entregues à pessoa responsável pelo gráfico sem misturar valores teóricos e medidos.

## Referência

INSTITUTO DE TECNOLOGIA E LIDERANÇA. *Artefato de Física*: análise experimental de circuito RC. Módulo 2025.2B.IN04. Professores Fernando Pizzo, Geraldo Magela e Henrique Paiva. São Paulo: Inteli, nov. 2025. Enunciado de atividade, não publicado.
