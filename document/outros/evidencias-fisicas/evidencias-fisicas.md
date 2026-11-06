# Evidências do protótipo físico offline (Seção 3.4.2)

Registro da montagem e dos casos de teste físicos CT11 a CT22, preparado para o card #88. Este arquivo é separado do `documentacao.md`, e a integração fica com o William. Cada afirmação abaixo vem das fotos desta pasta ou de informação dada pelo autor, como os dias em que as fotos foram tiradas (as fotos não trazem data gravada). O que as fotos não mostram está marcado como não verificado.

## 1. Montagem

<div align="center">
  <sub>Figura 1 – Protótipo físico em operação na quinta-feira (05/11), com o LCD e o OLED mostrando a leitura e o estado.</sub><br>
  <img src="montagem/montagem-vista-superior.jpeg" width="100%" alt="Vista superior do protótipo no protoboard, com ESP32, GPS, AHT10, OLED, LEDs e LCD; o LCD mostra T:23.9C U:52% e CONFORTAVEL"><br>
  <sup>Fonte: Autoria própria.</sup>
</div>

<div align="center">
  <sub>Figura 2 – Protótipo físico montado na terça-feira (03/11), com os dois displays acesos e o LCD mostrando a mensagem de falha do sensor.</sub><br>
  <img src="montagem/montagem-vista-lateral.jpeg" width="100%" alt="Vista lateral do protótipo no protoboard com o LCD mostrando FALHA SENSOR e Temperatura --"><br>
  <sup>Fonte: Autoria própria.</sup>
</div>

A numeração das figuras é local a este arquivo e deve ser ajustada quando o William integrar à documentação.

### Convenção de cores dos fios

Os fios seguem uma convenção de cores criada pelo grupo, que não é o padrão comercial, para facilitar a visualização da montagem:

| Cor | Função |
|-----|--------|
| Branco | Negativo (GND) |
| Laranja | Positivo (alimentação) |
| Verde | SCL (relógio do I2C) |
| Azul | SDA (dados do I2C) |

### O que as fotos mostram

- Protoboard com a placa do microcontrolador (etiqueta "T28-G3"), o módulo GPS GY-GPS6MV2 (NEO-6M) com antena cerâmica externa, o sensor AHT10, um display OLED pequeno, três LEDs (verde, amarelo e vermelho) com resistores e um display LCD com módulo I2C fora do protoboard, ligado por fios.
- A placa está alimentada por cabo USB.
- Quinta-feira (05/11), com o protótipo em operação (Figura 1):
  - LCD: "T:23.9C U:52%" na primeira linha e "CONFORTAVEL" na segunda.
  - OLED: "T:23.9C U:52%", "CONFORTAVEL" e "GPS: sem dados".
  - LED verde aceso. Os LEDs amarelo e vermelho não se distinguem com segurança como acesos ou apagados.
- Terça-feira (03/11), com falha do sensor (Figura 2):
  - LCD: "FALHA SENSOR" e "Temperatura: --".
  - Os três LEDs aparecem apagados.
- Não há buzzer na montagem.

### Divergências em relação à documentação

| Item | Documentação (Seção 3.4.2) | Observado nas fotos |
|------|----------------------------|---------------------|
| Display LCD | LCD 20×4 com módulo I2C | LCD com duas linhas de texto (aparenta ser 16×2). |
| Display extra | Não previsto | Um display OLED no protoboard, que mostra temperatura, umidade, estado e situação do GPS. |
| Placa | ESP32-S3 DevKitC-1 N16R8 | Placa com a etiqueta "T28-G3". O modelo exato não dá para confirmar pela foto. |

### Não verificado pelas fotos

- Pinagem real (GPIOs de SDA, SCL, UART do GPS e LEDs) comparada com a Tabela 8.
- Tensão de alimentação de cada módulo e nível das linhas I2C.
- Se o GPS recebe sentenças: o OLED indica "GPS: sem dados".
- O que foi corrigido entre a terça-feira (falha do sensor) e a quinta-feira (leitura normal).

## 2. Casos de teste físicos

Estados possíveis: aprovado, reprovado, inconclusivo e não executado. Não há registro de execução dos procedimentos, com valores de entrada controlados e saídas anotadas, então nenhum CT está aprovado.

| CT | Estado | Evidência | Observação |
|----|--------|-----------|------------|
| CT11 | Inconclusivo | [montagem-vista-superior.jpeg](montagem/montagem-vista-superior.jpeg) | A foto mostra CONFORTAVEL com 23,9 °C e 52%, LED verde aceso. O estado é o esperado, mas a leitura difere da prevista no CT11 (25,6 °C e 50%), o Monitor Serial não foi registrado e o procedimento não foi anotado. |
| CT12 | Não executado | — | Sem registro de leitura nem de estado. |
| CT13 | Não executado | — | Sem registro de leitura nem de estado. |
| CT14 | Não executado | — | Sem registro de leitura nem de estado. |
| CT15 | Não executado | — | Sem registro de leitura nem de estado. |
| CT16 | Não executado | — | Sem registro das transições. |
| CT17 | Não executado | [montagem-vista-lateral.jpeg](montagem/montagem-vista-lateral.jpeg) | O LCD mostra "FALHA SENSOR" e "Temperatura: --", mas o procedimento do CT17 (desconectar e reconectar o AHT10) não foi registrado. A foto não prova o resultado nem a recuperação. |
| CT18 | Não executado | [montagem-vista-superior.jpeg](montagem/montagem-vista-superior.jpeg) | O OLED mostra "GPS: sem dados" com as leituras climáticas ativas. Isso é compatível com o cenário, mas o ambiente, o tempo de espera e o procedimento não foram registrados. |
| CT19 | Não executado | — | Sem registro da desconexão do GPS. |
| CT20 | Não executado | — | Sem registro. |
| CT21 | Não executado | — | Sem registro. |
| CT22 | Não executado | — | Sem registro de fix GPS. |

## 3. Pendências para o William

- Executar os CT12 a CT22 e repetir o CT11 com os valores previstos, registrando leituras, saídas e estado de cada um.
- Registrar o Monitor Serial junto às fotos de cada CT.
- Atualizar a Tabela 7 com o OLED e confirmar o modelo da placa e o tamanho do LCD.
- Registrar a pinagem real e compará-la com a Tabela 8.
- Esclarecer a mensagem "FALHA SENSOR" da terça-feira: se foi uma desconexão intencional ou uma falha de leitura, e o que foi feito até o sensor voltar a ler na quinta-feira.
- Os CTs seguem como pendentes na RTM até haver evidência.
