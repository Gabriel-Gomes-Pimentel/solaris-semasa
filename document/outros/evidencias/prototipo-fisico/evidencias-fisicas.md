# Evidências complementares do protótipo físico (Seção 3.4.2)

Este arquivo reúne duas fotos complementares da montagem e consolida o estado dos casos CT11 a CT22 com a documentação da Seção 3.4.2. Os registros audiovisuais dos CTs executados estão na pasta de materiais do protótipo físico. As figuras abaixo têm numeração local e não substituem as Figuras 21 e 22 da documentação principal.

## 1. Montagem

<div align="center">
  <sub>Figura 1 – Registro complementar do protótipo em operação; a data de 05/11 foi informada pelo autor e não está gravada na imagem.</sub><br>
  <img src="../../../assets/prototipo-fisico/fotos/montagem-vista-superior.jpeg" width="100%" alt="Vista superior do protótipo no protoboard; LCD e OLED mostram 23,9 graus Celsius, 52 por cento de umidade e CONFORTAVEL, com o OLED indicando GPS sem dados"><br>
  <sup>Fonte: Registro dos autores (2026).</sup>
</div>

<div align="center">
  <sub>Figura 2 – Registro complementar com indicação de falha no LCD; a data de 03/11 foi informada pelo autor e não está gravada na imagem.</sub><br>
  <img src="../../../assets/prototipo-fisico/fotos/montagem-vista-lateral.jpeg" width="100%" alt="Vista lateral da montagem; o LCD indica FALHA SENSOR e temperatura indisponível, enquanto o OLED ainda mostra CONFORTAVEL"><br>
  <sup>Fonte: Registro dos autores (2026).</sup>
</div>

A Figura 1 é uma foto distinta da montagem energizada registrada em 06/11 na Figura 21 da documentação principal. A Figura 2 é um registro pontual: o LCD indica falha do sensor, mas o OLED ainda exibe conforto. Portanto, ela documenta uma divergência visual entre saídas e, isoladamente, não comprova o procedimento completo nem a recuperação do CT17.

### Convenção de cores dos fios

Os fios seguem uma convenção criada pelo grupo para facilitar a visualização da montagem; as cores não representam um padrão comercial:

| Cor | Função |
|-----|--------|
| Branco | Negativo (GND) |
| Laranja | Positivo (alimentação) |
| Verde | SCL (relógio do I2C) |
| Azul | SDA (dados do I2C) |

### O que as fotos mostram

- Protoboard com placa ESP32 identificada pela etiqueta “T28-G3”, receptor GPS GY-GPS6MV2 (NEO-6M) com antena cerâmica, sensor AHT10, OLED, três LEDs com resistores e LCD com módulo I2C conectado por fios.
- Alimentação da placa por USB e ausência de buzzer na montagem fotografada.
- Na Figura 1, LCD e OLED mostram aproximadamente 23,9 °C, 52% e `CONFORTAVEL`; o OLED também indica `GPS: sem dados`. O LED verde está aceso; não é possível determinar com segurança, pela foto, o estado dos LEDs amarelo e vermelho.
- Na Figura 2, o LCD mostra `FALHA SENSOR` e temperatura indisponível, enquanto o OLED continua indicando `CONFORTAVEL`; os LEDs não aparecem acesos com clareza.

### Alinhamento com a montagem descrita na Seção 3.4.2

| Item | Documentação atual | O que as fotos permitem confirmar |
|------|--------------------|-----------------------------------|
| LCD | LCD 16×2 com módulo I2C | LCD de duas linhas, compatível visualmente com 16×2; endereço e barramento não são verificáveis pela imagem. |
| OLED | OLED SSD1306 128×64 em barramento separado | Há um OLED pequeno; modelo, resolução e pinagem não podem ser confirmados apenas pelas fotos. |
| Placa | ESP32 DevKit; variante exata não identificada | A etiqueta “T28-G3” identifica o conjunto do grupo, não o modelo exato da placa. |
| Sensor e receptor | AHT10 e GPS GY-GPS6MV2 (GY-NEO6MV2) | Os módulos são visíveis na montagem. A imagem não comprova o funcionamento do GPS. |
| Saídas | LEDs verde, amarelo e vermelho | Os três LEDs e seus resistores estão presentes; a foto de operação confirma o verde aceso. |

A pinagem documentada na Tabela 29 e no firmware é: AHT10 e LCD no I2C principal (SDA 22, SCL 23), OLED em barramento separado (SDA 16, SCL 17), GPS na UART (TX do módulo no GPIO 19 e RX no GPIO 18), LEDs verde no GPIO 4, amarelo no GPIO 2 e vermelho no GPIO 15. As fotos mostram os fios, mas não permitem rastrear com segurança cada ligação até o GPIO; por isso, a correspondência física da pinagem não é declarada como verificada aqui. A documentação principal também registra que as tensões individuais dos módulos não foram confirmadas.

## 2. Casos de teste físicos

Os estados abaixo acompanham a Seção 3.4.2 da `dev`: “Executado” significa que há registro audiovisual do procedimento e das saídas observadas; não implica aprovação formal do CT nem comprova aspectos que o vídeo não mostra. Os demais casos permanecem pendentes, sem resultado atribuído.

| CT | Estado | Evidência | Resultado observado ou pendência |
|----|--------|-----------|----------------------------------|
| CT11 | Executado | [Vídeo dos CT11 e CT19](../../../assets/prototipo-fisico/videos/CT11_CT-19.mp4) e Figura 1 | Displays indicam valores próximos de 23,1 °C e 52% UR e `CONFORTAVEL`, com LED verde aceso. Em momento próximo, o Serial registra cerca de 23,06 °C e 51,67% UR. A gravação alterna entre montagem e Serial, sem mostrar todas as saídas no mesmo quadro. A foto complementar registra 23,9 °C e 52%. |
| CT12 | Executado | [Vídeo do CT12](../../../assets/prototipo-fisico/videos/CT-12.mp4) | O registro descreve o OLED com 29,0 °C em CONFORTAVEL e, depois, 29,1 °C em ATENCAO, com o LED amarelo aceso. A gravação não identifica a versão do firmware, não mostra o valor sem arredondamento e não permite confirmar o limite exato de 29,0 °C. Os outros dois LEDs parecem apagados, mas suas cores não são identificáveis com segurança. O LCD, a umidade e o Serial não aparecem no registro. |
| CT13 | Execução relatada pelo grupo | — | O grupo relata que observou a atenção por umidade abaixo de 40%, sem condição grave. Leituras e saídas não foram preservadas. |
| CT14 | Execução relatada pelo grupo | — | O grupo relata que observou o estado grave por temperatura a partir de 32 °C. Leituras e saídas não foram preservadas. |
| CT15 | Execução relatada pelo grupo | — | O grupo relata que observou o estado grave por umidade abaixo de 30%. Leituras e saídas não foram preservadas. |
| CT16 | Execução relatada pelo grupo | — | O grupo relata que observou as transições das faixas. As leituras e as saídas do ensaio não foram preservadas. |
| CT17 | Executado | [Vídeo do CT17](../../../assets/prototipo-fisico/videos/CT-17.mp4); Figura 2 é complementar | O registro descreve a falha do AHT10 sinalizada no OLED e pelo LED amarelo e, após reconexão e reinicialização do sensor, o retorno das leituras no Serial. Também registra 29,83 °C e 42,73% UR classificados como CONFORTAVEL. Essa classificação contraria a RN02 atual, que prevê ATENCAO a partir de 29 °C, e indica diferença entre versões ou lógica aplicada; o vídeo não identifica a versão executada. A foto da Figura 2, por si só, mostra divergência entre LCD e OLED e não comprova a recuperação. |
| CT18 | Execução relatada pelo grupo | — | O grupo relata que observou sentenças do GPS sem posição válida. O conteúdo recebido não foi preservado; a indicação de ausência de dados nas fotos não comprova esse cenário. |
| CT19 | Executado | [Vídeo dos CT11 e CT19](../../../assets/prototipo-fisico/videos/CT11_CT-19.mp4) | Serial informa `GPS sem dados UART. Caracteres recebidos: 1`, enquanto temperatura, umidade e estado climático continuam sendo atualizados. O registro não deve ser confundido com CT18, que exige sentenças recebidas sem fix. |
| CT20 | Executado | [Vídeo do CT20](../../../assets/prototipo-fisico/videos/CT-20.mp4) | LCD desconectado da placa; OLED e LEDs funcionando; Serial exibe `LCD nao encontrado em 0x27 ou 0x3F.`. A checagem do firmware detecta a ausência do módulo, não o funcionamento de um display conectado. |
| CT21 | Execução relatada pelo grupo | — | O grupo relata que interrompeu o circuito de cada LED e observou as demais saídas. As observações não foram preservadas. |
| CT22 | Execução relatada pelo grupo | — | O grupo relata que obteve uma posição GPS válida com atualização climática mantida. As coordenadas e as saídas não foram preservadas. |

### Registros ainda necessários

O grupo informou que executou CT13–CT16, CT18 e CT21–CT22 e obteve os resultados esperados, mas não preservou registros que permitam conferir as leituras e as saídas. Para documentar esses casos, são necessários valores e imagens efetivamente obtidos: sentenças recebidas sem posição válida no CT18 e coordenadas de uma posição válida no CT22. A foto estática da Figura 2 não demonstra a recuperação do sensor; esse resultado aparece no vídeo do CT17.
