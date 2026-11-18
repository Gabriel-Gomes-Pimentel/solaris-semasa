# Ensaio de carga do circuito RC

O ensaio verificou o método de medição da carga do capacitor e produziu uma série experimental com cinquenta pares de tempo e tensão. O circuito foi montado com o capacitor de 2200 µF exigido pelo enunciado, os resistores R1 de 82 kΩ e R2 de 39 kΩ e a alimentação nominal de 5 V fornecida pela ESP32. A tensão foi observada com um multímetro Minipa ET-1002 na faixa de tensão contínua, enquanto um cronômetro de celular registrou o tempo transcorrido.

## Condições do ensaio

<p align="center">Tabela 1 – Condições registradas durante o ensaio</p>

| Informação observada | Registro do ensaio |
|---|---|
| Data e responsável pela medição | 16/11/2026; Mariana Pires de Carvalho Moussa |
| Resistor R1 | 82 kΩ, identificado pelas faixas cinza, vermelho e laranja |
| Resistor R2 | 39 kΩ, identificado pelas faixas laranja, branco e laranja |
| Capacitor | 2200 µF, eletrolítico e montado com a polaridade conferida |
| Alimentação | Saída nominal de 5 V da ESP32; a tensão da fonte não foi medida separadamente |
| Instrumento | Multímetro Minipa ET-1002, faixa de tensão contínua e resolução visual de 0,01 V |
| Cronometragem | Cronômetro de celular, com centésimos de segundo visíveis no vídeo |
| Forma de medição | Pontas do multímetro mantidas nos terminais do capacitor durante a carga |

<p align="center">Fonte: Autoria própria.</p>

As Figuras 1 e 2 registram a montagem antes da medição. A vista superior permite identificar a ESP32, o capacitor eletrolítico, os dois resistores e os fios de conexão na protoboard. A vista lateral complementa o registro ao mostrar a disposição dos terminais dos componentes e sua ligação física no circuito.

<p align="center">Figura 1 – Vista superior da montagem do circuito RC na protoboard</p>
<p align="center"><img src="../../assets/circuito-rc/montagem-rc-vista-superior.jpeg" alt="Vista superior da protoboard com a ESP32, o capacitor eletrolítico, dois resistores e fios de conexão" width="70%"></p>
<p align="center">Fonte: Autoria própria.</p>

<p align="center">Figura 2 – Vista lateral das ligações do circuito RC</p>
<p align="center"><img src="../../assets/circuito-rc/montagem-rc-vista-lateral.jpeg" alt="Vista lateral da protoboard mostrando a ESP32, o capacitor e os dois resistores conectados" width="70%"></p>
<p align="center">Fonte: Autoria própria.</p>

Antes de energizar o circuito, o grupo aguardou a descarga do capacitor e conferiu no multímetro uma tensão residual de 0,08 V, valor próximo de zero. O tempo zero corresponde ao início da alimentação do circuito e do cronômetro. O vídeo começa imediatamente após esse instante e mostra o cronômetro e o multímetro durante toda a carga. A primeira leitura selecionada para a tabela ocorreu aos 2,76 s. Em uma repetição, a alimentação deve ser desligada e o capacitor deve ser descarregado de forma controlada por um resistor, com nova confirmação de tensão próxima de 0 V antes de reiniciar.

<p align="center">Figura 3 – Medição da tensão do capacitor durante o ensaio de carga</p>
<p align="center"><img src="../../assets/circuito-rc/medicao-carga-rc.jpeg" alt="Circuito RC na protoboard, multímetro medindo o capacitor e cronômetro registrando o tempo" width="70%"></p>
<p align="center">Fonte: Autoria própria.</p>

## Validação do procedimento

O ensaio manteve o cronômetro e o mostrador do multímetro visíveis ao mesmo tempo, o que permitiu associar cada tensão ao instante real da leitura. O instrumento apresentou valores com duas casas decimais e a tensão aumentou de forma contínua, sem quedas ou interrupções visíveis. A medição manual exigiu que as pontas permanecessem pressionadas durante aproximadamente cinco minutos, o que pode introduzir variação de contato e erro de leitura. A câmera também não ficou perfeitamente alinhada aos mostradores, mas os cinquenta pares selecionados permaneceram legíveis.

A distribuição adotou vinte valores no primeiro minuto, vinte entre um e três minutos e dez entre três e cinco minutos. Essa divisão concentra mais observações no início, quando a tensão muda mais rapidamente, e segue a recomendação do enunciado. Os tempos abaixo são os valores efetivamente mostrados no cronômetro, e não os instantes planejados. As tensões são leituras do multímetro, e não valores calculados pela função teórica.

<p align="center">Tabela 2 – Tensão experimental do capacitor durante a carga</p>

| N.º | Tempo real (s) | Tensão no capacitor (V) |
|---:|---:|---:|
| 1 | 2,76 | 0,28 |
| 2 | 5,78 | 0,44 |
| 3 | 8,76 | 0,64 |
| 4 | 11,79 | 0,82 |
| 5 | 14,78 | 1,00 |
| 6 | 17,78 | 1,18 |
| 7 | 20,77 | 1,34 |
| 8 | 23,78 | 1,49 |
| 9 | 26,77 | 1,63 |
| 10 | 29,78 | 1,77 |
| 11 | 32,79 | 1,90 |
| 12 | 35,76 | 2,02 |
| 13 | 38,78 | 2,13 |
| 14 | 41,78 | 2,24 |
| 15 | 44,76 | 2,35 |
| 16 | 47,77 | 2,45 |
| 17 | 50,78 | 2,54 |
| 18 | 53,77 | 2,63 |
| 19 | 56,78 | 2,72 |
| 20 | 59,78 | 2,80 |
| 21 | 64,28 | 2,92 |
| 22 | 70,26 | 3,05 |
| 23 | 76,28 | 3,18 |
| 24 | 82,27 | 3,29 |
| 25 | 88,27 | 3,40 |
| 26 | 94,28 | 3,49 |
| 27 | 100,27 | 3,57 |
| 28 | 106,26 | 3,64 |
| 29 | 112,28 | 3,70 |
| 30 | 118,27 | 3,76 |
| 31 | 124,26 | 3,80 |
| 32 | 130,28 | 3,84 |
| 33 | 136,27 | 3,88 |
| 34 | 142,27 | 3,91 |
| 35 | 148,28 | 3,95 |
| 36 | 154,28 | 3,98 |
| 37 | 160,26 | 4,01 |
| 38 | 166,29 | 4,04 |
| 39 | 172,27 | 4,06 |
| 40 | 178,27 | 4,08 |
| 41 | 187,26 | 4,13 |
| 42 | 199,27 | 4,16 |
| 43 | 211,28 | 4,19 |
| 44 | 223,26 | 4,21 |
| 45 | 235,27 | 4,24 |
| 46 | 247,29 | 4,26 |
| 47 | 259,26 | 4,28 |
| 48 | 271,28 | 4,29 |
| 49 | 283,28 | 4,30 |
| 50 | 295,27 | 4,31 |

<p align="center">Fonte: Autoria própria, a partir das leituras visíveis no vídeo do ensaio.</p>

Os cinquenta registros formam uma única série de carga. A tensão cresce rapidamente no primeiro minuto e depois se aproxima de um valor estável, comportamento compatível com a carga de um capacitor em circuito RC. Essa observação ainda não substitui o gráfico experimental nem a comparação com a curva teórica. Antes dessa análise, a tabela deve ser conferida pela pessoa responsável pelo gráfico e os valores efetivos dos componentes devem permanecer associados ao ensaio.
