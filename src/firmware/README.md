# Firmware do Solaris

Esta pasta guarda o programa que roda no ESP32 do dispositivo. Cada versão fica em uma pasta própria dentro de [versoes](versoes), com um arquivo .ino de mesmo nome. A v05 é a versão entregue e a usada no Manual de Instruções. Ela tem a mesma montagem da v04 e muda só o cálculo do nível, que passa a usar o índice de calor proposto na RN02. Foi gravada no protótipo físico e usada no vídeo demonstrativo de 17/12/2026; os cenários de fronteira da RN02 seguem planejados no CT-RN02.

## Como verificar no Arduino IDE

1. Instale o Arduino IDE 2 e o pacote esp32 da Espressif. O passo a passo está na Seção 3.1 do [Manual de Instruções](../../document/ManualDeInstrucoes.md).
2. Instale as bibliotecas da versão que você quer abrir, conforme a tabela abaixo. No Arduino IDE, use Ferramentas > Gerenciar Bibliotecas e aceite instalar as dependências.
3. Abra o arquivo .ino da versão e escolha a placa ESP32 Dev Module.
4. Clique em Verificar.

## Bibliotecas de cada versão

| Versão | Pasta | Bibliotecas para instalar |
|---|---|---|
| v01 (simulador Wokwi) | [sprint-01_wokwi_v01](versoes/sprint-01_wokwi_v01) | DHT sensor library for ESPx (beegee_tokyo), LiquidCrystal I2C |
| v02 (protótipo offline) | [sprint-02_esp32_v02](versoes/sprint-02_esp32_v02) | Adafruit AHTX0, Adafruit SSD1306, Adafruit GFX Library, LiquidCrystal I2C, TinyGPSPlus |
| v03 (com MQTT) | [sprint-03_esp32_v03](versoes/sprint-03_esp32_v03) | As mesmas da v02 e a PubSubClient |
| v04 (com servidor e presença) | [sprint-04_esp32_v04](versoes/sprint-04_esp32_v04) | As mesmas da v03 |
| v05 (nível pelo índice de calor) | [sprint-05_esp32_v05](versoes/sprint-05_esp32_v05) | As mesmas da v04 |

A biblioteca DHT sensor library for ESPx traz o arquivo DHTesp.h, que lê o sensor DHT22 do simulador. Só a v01 usa esse sensor. A partir da v02, o dispositivo usa o AHT10.

As bibliotecas Wire, WiFi e time já vêm com o pacote esp32.

## Arquivo de configuração da rede

A v03 e a v04 passam na verificação sem arquivo de configuração. Para conectar o dispositivo ao Wi-Fi e ao servidor, copie o mqtt_config.example.h da pasta da versão com o nome mqtt_config.h e preencha os dados, como explica a Seção 4.1 do Manual de Instruções.
