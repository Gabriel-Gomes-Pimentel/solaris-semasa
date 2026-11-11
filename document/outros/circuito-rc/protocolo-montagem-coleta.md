# Preparação da montagem e da coleta do circuito RC

A montagem e a medição da carga do capacitor seguirão o esquema do enunciado do Artefato de Física (INSTITUTO DE TECNOLOGIA E LIDERANÇA, 2025). Os valores desta preparação são referências de projeto, não leituras obtidas na bancada. O relatório experimental ficará na Seção 6, Anexos, da documentação do projeto.

## Materiais e conferência antes da montagem

Os materiais do experimento foram conferidos em 10/11/2026. O enunciado atribui ao grupo 3 um resistor R1 de 82 kΩ e determina um capacitor de 2200 µF. Entre as opções disponíveis no enunciado, o cálculo da Seção 6.2 da documentação seleciona R2 de 39 kΩ, com resistência equivalente aproximada de 26,4 kΩ e constante de tempo teórica de 58,1 s. Também estão disponíveis protoboard, fios, saída de 5 V do microcontrolador e instrumento de medição de tensão. A Tabela 1 reúne os valores de referência e as conferências a fazer antes de energizar o circuito, incluindo o modelo do instrumento, a polaridade do capacitor e a tensão real da fonte.

<p align="center">Tabela 1 – Materiais e conferências para a montagem do circuito RC</p>

| Item a conferir na bancada | Referência para a montagem | Registro antes de energizar |
|---|---|---|
| R1 | 82 kΩ, valor atribuído ao grupo 3 | Confirmar a identificação do resistor. |
| R2 | 39 kΩ, valor selecionado no cálculo da Seção 6.2 | Confirmar a identificação do resistor antes de montar. |
| Capacitor | 2200 µF | Confirmar capacitância, polaridade e tensão nominal compatível com 5 V. |
| Alimentação | Saída de 5 V do microcontrolador | Medir a tensão disponível e identificar o retorno GND. |
| Medição | Instrumento capaz de registrar a tensão no capacitor | Registrar o modelo, a resolução, a faixa e a forma de marcar o tempo. |

<p align="center">Fonte: Autoria própria, com base no enunciado do experimento e na Seção 6.2 da documentação.</p>

## Montagem planejada

Com a alimentação desligada, ligar R1 e R2 em paralelo entre a saída de 5 V e o nó de entrada do capacitor, como na Figura 1 do enunciado. Conectar o outro terminal do capacitor ao GND da fonte e medir a tensão diretamente entre os dois terminais do capacitor, respeitando a polaridade indicada no componente. Se o capacitor for eletrolítico, confirmar qual terminal é positivo e qual é negativo antes de aplicar tensão. Conferir também que R1 e R2 estão realmente entre os mesmos dois nós; colocá-los em série mudaria a constante de tempo prevista.

Antes de conectar qualquer entrada analógica de microcontrolador ao capacitor, verificar a tensão máxima permitida nessa entrada. Uma entrada da ESP32 de 3,3 V não pode receber diretamente a tensão de até 5 V do capacitor; nesse caso, usar um instrumento de medição adequado ou um divisor de tensão dimensionado e conferido pelo grupo. Não alterar fios com o circuito energizado. Para repetir a carga, desligar a alimentação, descarregar o capacitor de forma controlada por um resistor e confirmar no instrumento que a tensão voltou próxima de 0 V; não curto-circuitar seus terminais diretamente.

O início da medição, t = 0 s, será o momento em que a fonte de 5 V for aplicada ao circuito já descarregado. A pessoa responsável pela coleta registrará o tempo transcorrido e a tensão entre os terminais do capacitor no mesmo instante. Se o instrumento fornecer registro automático, salvar os horários reais da aquisição. Se a anotação for manual, combinar previamente quem aciona a alimentação, quem acompanha o cronômetro e quem lê e registra a tensão. Caso a cadência de três segundos não seja reproduzível manualmente, usar um meio de aquisição apropriado ou anotar os tempos reais, sem substituir medições perdidas por valores estimados.

## Plano de amostragem

A meta é obter 51 pares de tempo e tensão entre 0 e 300 s, com maior densidade no primeiro minuto. Com a constante de tempo teórica de 58,1 s calculada na Seção 6.2, essa janela corresponde a pouco mais de cinco constantes de tempo; ao fim dela, a tensão teórica ultrapassa 99% da tensão final. A distribuição segue a recomendação do enunciado de concentrar aproximadamente 20 pontos entre 0 e 1 min, 20 entre 1 e 3 min e 10 entre 3 e 5 min. Os instantes da Tabela 2 são planejados, não dados coletados. A tabela final deve trazer os tempos efetivos em segundos, as tensões medidas em volts, a resolução do instrumento e apenas os algarismos significativos sustentados por ela.

<p align="center">Tabela 2 – Instantes previstos para a coleta da tensão no capacitor</p>

| Trecho | Instantes planejados em segundos | Quantidade |
|---|---|---:|
| Início até 1 min | 0, 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39, 42, 45, 48, 51, 54, 57, 60 | 21 |
| Após 1 min até 3 min | 66, 72, 78, 84, 90, 96, 102, 108, 114, 120, 126, 132, 138, 144, 150, 156, 162, 168, 174, 180 | 20 |
| Após 3 min até 5 min | 192, 204, 216, 228, 240, 252, 264, 276, 288, 300 | 10 |

<p align="center">Fonte: Autoria própria, com base na distribuição recomendada pelo enunciado do experimento.</p>

Cada linha de dados deverá conter, no mínimo, tempo (s) e tensão no capacitor (V). Se houver reinício de ensaio, guardar as séries separadas e identificar qual delas foi usada no gráfico; não juntar pontos de cargas diferentes como se fossem uma única curva. Também registrar a tensão da fonte, o valor de R2 efetivamente montado, o instrumento empregado e qualquer interrupção que afete a comparação com a curva teórica.

## Evidências a obter durante o experimento

Antes da coleta, fotografar a protoboard de cima e de lado com luz suficiente para identificar R1, R2, o capacitor, a saída de 5 V, o GND e os fios entre eles. Uma imagem aproximada deve deixar visíveis a polaridade do capacitor e o ponto em que a tensão é medida. Durante o ensaio, registrar ao menos uma evidência legível do instrumento ou da aquisição de dados, sem apresentar uma simulação como medição física. O relatório final poderá usar essas imagens, a tabela de leituras e o gráfico produzido a partir dos dados realmente coletados.

## Referência

INSTITUTO DE TECNOLOGIA E LIDERANÇA. *Artefato de Física*: análise experimental de circuito RC. Módulo 2025.2B.IN04. Professores Fernando Pizzo, Geraldo Magela e Henrique Paiva. São Paulo: Inteli, nov. 2025. Enunciado de atividade, não publicado.
