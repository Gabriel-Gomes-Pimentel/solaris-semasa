# Levantamento das tecnologias e das ligações do protótipo

Este levantamento sustenta a Seção 3.3.6 da documentação, que apresenta a arquitetura do protótipo na visão de tecnologia. Ele reúne os componentes usados, a função de cada um, as versões de software, as ligações e as divergências entre as fontes do projeto. Cada informação indica o arquivo, a seção ou a referência de onde saiu. Os dados foram lidos em 24 nov. 2026, na versão da dev de 20 nov. 2026.

As fontes internas são a BOM (Seção 3.1.7), a arquitetura da solução (Seção 3.3.5), as Seções 3.4.2 e 3.4.3 da documentação, o Manual de Instruções, o firmware sprint-03_esp32_v03, o servidor em src/servidor e as interfaces em src/web. O documento levantamento-componentes-manual.md, de 18 nov. 2026, serviu de ponto de partida. Quando ele diverge de uma fonte posterior, vale a posterior, e a diferença aparece na Seção 5.

Um componente é tratado como montado quando consta da montagem registrada ou da lista do Manual. É tratado como previsto quando aparece só na BOM ou no esquema elétrico. Um comportamento é tratado como testado apenas quando há caso de teste com resultado registrado.

## 1. Componentes do dispositivo

A Tabela 1 reúne os componentes que medem, processam, apresentam ou transmitem informação. A solução não tem atuador. Os LEDs e as telas apenas apresentam informação, e o buzzer existiu só na simulação do Wokwi (Seção 3.4.2).

Tabela 1 – Componentes eletrônicos do protótipo

| Componente | Tipo | Função no sistema | Especificação | Situação | Origem |
|---|---|---|---|---|---|
| ESP32 DevKit, módulo ESP-32U | Microcontrolador | Lê o AHT10, classifica o nível e atualiza as telas a cada 2 s, lê o GPS de forma contínua e publica por MQTT a cada 30 s | Xtensa LX6 de 32 bits, até 240 MHz, 520 KB de SRAM e Wi-Fi 802.11 b/g/n em 2,4 GHz (ESPRESSIF SYSTEMS, 2026) | Montado | Manual, item 1; firmware, linhas 84 e 90 |
| AHT10 | Sensor | Mede a temperatura do ar em °C e a umidade relativa em % | −40 °C a +85 °C, precisão de ±0,3 °C; 0% a 100%, precisão de ±2% (LCSC ELECTRONICS, [s.d.]); I2C no endereço 0x38 (LINUX KERNEL ORGANIZATION, [s.d.]) | Montado; CT11 e CT17 executados | Manual, item 2; Tabela 16 |
| GPS GY-GPS6MV2, chip NEO-6M, com antena | Sensor | Informa latitude e longitude no Monitor Serial; a posição não é publicada | 50 canais, sinal L1, até 5 Hz, erro horizontal de 2,5 m com bom sinal (U-BLOX, 2010); UART a 9600 baud | Montado; posição válida ainda não demonstrada | Manual, item 3; firmware, linhas 38 a 42 |
| LCD 16×2 com módulo I2C | Display | Mostra temperatura, umidade e o nível por extenso | 16 colunas e 2 linhas; I2C em 0x27 ou 0x3F | Montado | Manual, item 4; firmware, linhas 54, 55, 58 e 59 |
| OLED 0,96 pol. SSD1306 | Display | Mostra temperatura, umidade, rosto e nome do nível, estado do botão e confirmação do servidor | Matriz de 128 × 64 pontos (SOLOMON SYSTECH, 2008); I2C em 0x3C ou 0x3D | Montado | Manual, item 5; firmware, linhas 45 a 48, 60 e 61 |
| LEDs verde, amarelo e vermelho | Sinalização visual | Indicam confortável, atenção e grave; o amarelo pisca a cada 400 ms na falha do sensor | 5 mm, um resistor de 220 Ω em série por LED | Montado | Manual, itens 6 e 7; Tabela 18 |
| Botão momentâneo | Entrada digital | Pede o envio imediato da leitura, com mínimo de 3 s entre publicações | Pull-up interno e 50 ms de estabilidade por software | Consta do Manual; CT27 pendente | Manual, item 20; firmware, linhas 69, 70 e 91 |
| Antena externa de 2,4 GHz | Comunicação | Atende ao Wi-Fi do módulo ESP-32U | Conector SMA | Montado | Manual, item 15 |
| Cabo micro-USB | Alimentação e serial | Fornece 5 V, grava o firmware e leva o Monitor Serial | 115200 baud no Monitor Serial | Montado e usado nos testes | Manual, item 10; Tabela 18 |

Fonte: Autoria própria, com base nas fontes indicadas em cada linha.

A protoboard, cerca de 20 fios jumper e três resistores de 220 Ω completam a montagem (Manual, itens 7 a 9). O conector DC, o módulo X801, o diodo zener, o regulador T8L05, a fonte de 5 V, o receptáculo de rede, as duas células 18650 e a chave ON-OFF formam a alimentação do esquema elétrico v3 (Manual, itens 11 a 14 e 16 a 19). O Manual registra que a operação pela rede, pela bateria e a comutação entre elas ainda não foi testada.
