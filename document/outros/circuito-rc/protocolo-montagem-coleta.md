# Preparação da montagem e da coleta do circuito RC

Este protocolo prepara a montagem e a medição da carga do capacitor para o relatório experimental do circuito RC. Ele descreve o que será feito; não contém leituras, fotografias ou resultados obtidos na bancada. O esquema e os valores de referência vêm do [enunciado do experimento](https://drive.google.com/file/d/1tWtIaKf3IM3JIPH30g9S8Dw9lX_doyTs/view), fornecido pelo Inteli. O relatório final ficará na Seção 6, Anexos, da documentação do projeto.

## Materiais e conferência antes da montagem

Mariana confirmou a disponibilidade dos materiais do experimento em 10/11/2026. O enunciado atribui ao grupo 3 um resistor R1 de 82 kΩ, determina um capacitor de 2200 µF e oferece resistores R2 de 33 kΩ, 39 kΩ, 43 kΩ e 47 kΩ. O R2 efetivamente usado será identificado após o cálculo e a seleção conduzidos por Alícia; nenhuma opção é tratada aqui como decisão final. Também estão disponíveis protoboard, fios, saída de 5 V do microcontrolador e instrumento de medição de tensão. Antes do ensaio, registrar o modelo do instrumento e conferir as inscrições ou medições dos componentes, a polaridade do capacitor e a tensão real da fonte.

| Item a conferir na bancada | Referência para a montagem | Registro antes de energizar |
|---|---|---|
| R1 | 82 kΩ, valor atribuído ao grupo 3 | Confirmar a identificação do resistor. |
| R2 | Uma das opções de 33, 39, 43 ou 47 kΩ | Registrar o valor escolhido após o cálculo de Alícia. |
| Capacitor | 2200 µF | Confirmar capacitância, polaridade e tensão nominal compatível com 5 V. |
| Alimentação | Saída de 5 V do microcontrolador | Medir a tensão disponível e identificar o retorno GND. |
| Medição | Instrumento capaz de registrar a tensão no capacitor | Registrar o modelo, a resolução, a faixa e a forma de marcar o tempo. |

## Montagem planejada

Com a alimentação desligada, ligar R1 e R2 em paralelo entre a saída de 5 V e o nó de entrada do capacitor, como na Figura 1 do enunciado. Conectar o outro terminal do capacitor ao GND da fonte e medir a tensão diretamente entre os dois terminais do capacitor, respeitando a polaridade indicada no componente. Se o capacitor for eletrolítico, confirmar qual terminal é positivo e qual é negativo antes de aplicar tensão. Conferir também que R1 e R2 estão realmente entre os mesmos dois nós; colocá-los em série mudaria a constante de tempo prevista.

Antes de conectar qualquer entrada analógica de microcontrolador ao capacitor, verificar a tensão máxima permitida nessa entrada. Uma entrada da ESP32 de 3,3 V não pode receber diretamente a tensão de até 5 V do capacitor; nesse caso, usar um instrumento de medição adequado ou um divisor de tensão dimensionado e conferido pelo grupo. Não alterar fios com o circuito energizado. Para repetir a carga, desligar a alimentação, descarregar o capacitor de forma controlada por um resistor e confirmar no instrumento que a tensão voltou próxima de 0 V; não curto-circuitar seus terminais diretamente.

O início da medição, t = 0 s, será o momento em que a fonte de 5 V for aplicada ao circuito já descarregado. A pessoa responsável pela coleta registrará o tempo transcorrido e a tensão entre os terminais do capacitor no mesmo instante. Se o instrumento fornecer registro automático, salvar os horários reais da aquisição. Se a anotação for manual, combinar previamente quem aciona a alimentação, quem acompanha o cronômetro e quem lê e registra a tensão. Caso a cadência de três segundos não seja reproduzível manualmente, usar um meio de aquisição apropriado ou anotar os tempos reais, sem substituir medições perdidas por valores estimados.

## Plano de amostragem

A meta é obter 51 pares de tempo e tensão entre 0 e 300 s, com maior densidade no primeiro minuto. A distribuição segue a recomendação do enunciado de concentrar aproximadamente 20 pontos entre 0 e 1 min, 20 entre 1 e 3 min e 10 entre 3 e 5 min. Os instantes abaixo são planejados, não dados já coletados. A tabela final deve trazer os tempos efetivos em segundos, as tensões medidas em volts, a resolução do instrumento e apenas os algarismos significativos sustentados por ela.

| Trecho | Instantes planejados em segundos | Quantidade |
|---|---|---:|
| Início até 1 min | 0, 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39, 42, 45, 48, 51, 54, 57, 60 | 21 |
| Após 1 min até 3 min | 66, 72, 78, 84, 90, 96, 102, 108, 114, 120, 126, 132, 138, 144, 150, 156, 162, 168, 174, 180 | 20 |
| Após 3 min até 5 min | 192, 204, 216, 228, 240, 252, 264, 276, 288, 300 | 10 |

Cada linha de dados deverá conter, no mínimo, tempo (s) e tensão no capacitor (V). Se houver reinício de ensaio, guardar as séries separadas e identificar qual delas foi usada no gráfico; não juntar pontos de cargas diferentes como se fossem uma única curva. Também registrar a tensão da fonte, o valor de R2 efetivamente montado, o instrumento empregado e qualquer interrupção que afete a comparação com a curva teórica.

## Evidências a obter durante o experimento

Antes da coleta, fotografar a protoboard de cima e de lado com luz suficiente para identificar R1, R2, o capacitor, a saída de 5 V, o GND e os fios entre eles. Uma imagem aproximada deve deixar visíveis a polaridade do capacitor e o ponto em que a tensão é medida. Durante o ensaio, registrar ao menos uma evidência legível do instrumento ou da aquisição de dados, sem apresentar uma simulação como medição física. O relatório final poderá usar essas imagens, a tabela de leituras e o gráfico produzido a partir dos dados realmente coletados.
