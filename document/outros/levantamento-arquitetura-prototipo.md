# Levantamento das tecnologias e das ligações do protótipo

> **Nota de 16/12/2026:** este levantamento registra o estado de 18/11/2026 e não foi reescrito. Desde então, a alimentação do protótipo mudou: não existe fonte de 12 V (era do primeiro protótipo); a rede usa uma fonte de 5 V WHZ Led de 2 A; a bateria são duas células 18650 em série (cerca de 8 V) com suporte de 2 células e um módulo step-down LM2596 no lugar do transistor T8L05; o diodo é o 1N4007; e o módulo carregador JL-1P, o receptáculo C14 e o cabo C13 saíram da BOM (a fonte liga direto na tomada). Também mudou a numeração do manual: os itens 18 a 21 viraram 17 a 20. As menções abaixo a 12 V, T8L05, diodo zener e JL-1P descrevem o estado antigo. O estado atual está no Manual (Tabela 1) e na BOM (Seção 3.1.7 da documentação).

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

## 2. Software, servidor e interfaces

A Tabela 2 mostra o software lido no código do repositório. As versões vêm dos arquivos package-lock.json de src/servidor e de src/web. O repositório não registra a versão das bibliotecas do firmware nem a do pacote de placas da Espressif.

Tabela 2 – Tecnologias de software do protótipo

| Elemento | Tecnologia | Versão | Função | Origem |
|---|---|---|---|---|
| Firmware | Linguagem do Arduino em C++ para ESP32 | sprint-03_esp32_v03 | Mede, classifica, exibe e publica | src/firmware/versoes/sprint-03_esp32_v03 |
| Leitura do AHT10 | Adafruit_AHTX0 (ADAFRUIT, [s.d.]a) | Não registrada | Lê temperatura e umidade por I2C | Firmware, linha 4 |
| LCD | LiquidCrystal_I2C | Não registrada | Escreve nas duas linhas do LCD | Firmware, linha 3 |
| OLED | Adafruit_SSD1306 (ADAFRUIT, [s.d.]b) e Adafruit_GFX | Não registrada | Desenha textos e rosto | Firmware, linhas 5 e 6 |
| GPS | TinyGPSPlus (HART, [s.d.]) | Não registrada | Interpreta as sentenças NMEA | Firmware, linha 7 |
| Cliente MQTT | PubSubClient (O’LEARY, [s.d.]) | Não registrada | Publica em QoS 0 e assina a confirmação por MQTT 3.1.1 | Firmware, linha 10 |
| Relógio | NTP, com pool.ntp.org e time.google.com | Não se aplica | Fornece a data e a hora da coleta | Firmware, solicitarSincronizacaoNTP |
| Broker MQTT | Aedes (MOSCAJS, [s.d.]), em Node.js | 1.2.0 | Recebe as conexões, confere a chave do dispositivo e valida cada mensagem | src/servidor/mqtt.mjs |
| Banco | Supabase, com PostgreSQL (SUPABASE, [s.d.]) | Cliente supabase-js 2.119.0 | Guarda leituras, cadastros e contas | src/servidor/banco.mjs e src/banco |
| Dashboard | React, Vite, TypeScript e Leaflet | 18.3.1, 7.3.7, 5.9.3 e 1.9.4 | Interface da gestão, com login pelo Supabase Auth | src/web/dashboard |
| App | React, Vite, React Leaflet e Capacitor | 18.3.1, 7.3.7, 4.2.1 e 7.6.10 | Interface de quem procura um refúgio, só com leitura | src/web/app |

Fonte: Autoria própria, com base no código do repositório e nas referências citadas.

O dashboard e o app só consultam o banco quando o arquivo .env traz o endereço e a chave pública do Supabase. Sem esses valores, usam dados simulados (banco.ts de cada interface). Ainda falta evidência de uma leitura física exibida nessas telas (Seção 3.3.5).

A Tabela 3 traz os tempos e os limites do firmware usados na descrição do microcontrolador.

Tabela 3 – Tempos e limites do firmware sprint-03_esp32_v03

| Parâmetro | Valor | Constante |
|---|---|---|
| Leitura do AHT10 e atualização das telas | 2 s | INTERVALO_LEITURA_MS |
| Publicação periódica por MQTT | 30 s | INTERVALO_PUBLICACAO_MQTT_MS |
| Intervalo mínimo no envio pelo botão | 3 s | INTERVALO_MINIMO_ENVIO_IMEDIATO_MS |
| Nova tentativa de Wi-Fi | 10 s | INTERVALO_RECONEXAO_WIFI_MS |
| Nova tentativa de MQTT | 5 s | INTERVALO_RECONEXAO_MQTT_MS |
| Nova tentativa do sensor e verificação das telas | 5 s | INTERVALO_REINICIO_SENSOR_MS e INTERVALO_VERIFICACAO_TELAS_MS |
| Keep alive do MQTT | 30 s | KEEPALIVE_MQTT_S |
| Buffer do MQTT | 256 bytes | TAMANHO_BUFFER_MQTT_BYTES |
| Validade da confirmação no OLED | 60 s | VALIDADE_CONFIRMACAO_SERVIDOR_MS |
| Nível de atenção | Temperatura a partir de 29 °C ou umidade abaixo de 40% | TEMPERATURA_ATENCAO_C e UMIDADE_ATENCAO_PCT |
| Nível grave | Temperatura a partir de 32 °C ou umidade abaixo de 30% | TEMPERATURA_GRAVE_C e UMIDADE_GRAVE_PCT |

Fonte: Autoria própria, com base no firmware.

## 3. Ligações e protocolos

A Tabela 4 relaciona as ligações do protótipo. Os pinos foram conferidos nas constantes do firmware e na Tabela 16 da Seção 3.4.2. O I2C e a UART são as duas formas de comunicação serial com fio entre os módulos e o ESP32.

Tabela 4 – Ligações entre os elementos do protótipo

| Origem e destino | Meio | Protocolo | Pino, endereço ou porta | O que trafega |
|---|---|---|---|---|
| AHT10 para ESP32 | Com fio | I2C a 100 kHz | GPIO 22 (SDA) e 23 (SCL), 0x38 | Temperatura e umidade |
| ESP32 para LCD | Com fio | I2C a 100 kHz, mesmo barramento do AHT10 | GPIO 22 e 23, 0x27 ou 0x3F | Duas linhas de 16 caracteres |
| ESP32 para OLED | Com fio | I2C, segundo barramento, iniciado a 100 kHz | GPIO 16 (SDA) e 17 (SCL), 0x3C ou 0x3D | Textos e rosto |
| GPS para ESP32 | Com fio | UART a 9600 baud, 8N1, sentenças NMEA | GPIO 19 (RX do ESP32) e 18 (TX do ESP32) | Posição e situação do receptor |
| ESP32 para LEDs | Com fio | Saída digital | GPIO 4 (verde), 2 (amarelo) e 15 (vermelho) | Aceso ou apagado |
| Botão para ESP32 | Com fio | Entrada digital com pull-up | GPIO 27 e GND | Pressionado ou solto |
| ESP32 e computador | Com fio | Serial por USB | 115200 baud | Firmware e mensagens do Monitor Serial |
| ESP32 para servidores de horário | Sem fio | Wi-Fi e NTP | pool.ntp.org e time.google.com | Data e hora |
| ESP32 para broker | Sem fio | Wi-Fi, TCP e MQTT 3.1.1 (OASIS, 2014), QoS 0 | Porta 1883, sem TLS no teste | Leitura em JSON |
| Broker para ESP32 | Sem fio | Wi-Fi, TCP e MQTT 3.1.1, QoS 0 | Porta 1883, tópico de confirmação | Situação do registro em JSON |
| Servidor para banco | Pela rede | HTTPS, função registrar_leitura | Supabase | Leitura validada |
| Banco para dashboard e app | Pela rede | HTTPS, API do Supabase | Chave pública no .env | Leituras, situação e cadastros |

Fonte: Autoria própria, com base no firmware, em src/servidor e em src/web.

## 4. Mensagens trocadas por MQTT

O ESP32 publica a leitura no tópico solaris/dispositivos/RC-01/leituras, em que RC-01 é o identificador de exemplo. A mensagem é um objeto JSON (BRAY, 2017) com cinco campos, montado pela função montarPayloadDaLeitura.

    {"id":"RC-01","temperatura_c":28.60,"umidade_pct":52.00,"coletada_em":"2026-10-29T14:34:00-03:00","estado_operacional":"em_operacao"}

Quando a leitura do AHT10 é inválida, a temperatura e a umidade são enviadas como nulas.

    {"id":"RC-01","temperatura_c":null,"umidade_pct":null,"coletada_em":"2026-10-29T14:34:00-03:00","estado_operacional":"falha_sensor"}

Depois de gravar a leitura, o servidor publica a confirmação em solaris/dispositivos/RC-01/confirmacao (mqtt.mjs). O valor de situacao pode ser registrada ou duplicada. Ao reconhecer um deles, o firmware mostra SRV:OK no OLED por 60 s. O recebimento dessa resposta na placa ainda não tem caso de teste executado.

    {"situacao":"registrada","coletada_em":"2026-10-29T14:34:00-03:00"}

Na conexão, o identificador do dispositivo é o client id e o usuário do MQTT, e a chave emitida pelo painel é a senha. O servidor confere a chave na conexão e em cada mensagem, e recusa tópico, conteúdo ou identificador de outro dispositivo. O CT23 registra a conexão válida, e o CT31, de chave inválida, está pendente. Sem Wi-Fi ou sem broker, a medição e a exibição continuam, mas o firmware não guarda as leituras para envio posterior.

## 5. Divergências entre as fontes

A Tabela 5 registra as diferenças que precisam ser tratadas na Seção 3.3.6. Este levantamento não altera a BOM, o esquema, o firmware nem o servidor.

Tabela 5 – Divergências encontradas e tratamento proposto

| Assunto | O que as fontes dizem | Tratamento proposto na Seção 3.3.6 |
|---|---|---|
| Placa | A BOM (SEM-102) prevê ESP32-S3; o Manual registra ESP32 DevKit com módulo ESP-32U | Descrever a placa montada e dizer que a BOM prevê outra |
| LCD 16×2 | Montado e usado no firmware; não consta da BOM | Incluir na tabela de componentes |
| GPS | Montado; a BOM o trata como opcional (OPC-102) | Incluir como montado, com a posição válida ainda sem demonstração |
| Botão | O levantamento de 18 nov. diz que não há botão; a Seção 3.4.3 e o Manual de 20 nov. o incluem; as Tabelas 13, 15 e 16 e a Figura 12 não | Incluir no diagrama e na tabela depois de confirmar na bancada |
| QoS da publicação | O README do servidor descreve QoS 1; a PubSubClient só publica em QoS 0 (O’LEARY, [s.d.]) | Descrever QoS 0, sem PUBACK, com a confirmação no tópico próprio |
| TLS | O servidor exige TLS por padrão, na porta 8883; o teste usou a porta 1883 sem TLS e o firmware usa WiFiClient | Descrever a conexão sem TLS como limitação do teste local |
| LoRa | O SX1276 (SEM-114) está na BOM base; não há montagem nem código | Deixar fora da arquitetura do protótipo |
| Alimentação | A BOM prevê 12 V, LM2596 e JL-1P; o esquema v3 prevê fonte de 5 V, X801 e T8L05; os testes usaram USB | Descrever USB como a alimentação testada e as demais como previstas |
| Faixa de temperatura | O AHT10 mede até +85 °C; o firmware aceita até +80 °C | Informar a faixa do sensor e o limite do firmware |
| Referência cruzada | A Seção 3.4.3 cita as Tabelas 14 e 15 para componentes e pinagem; o título delas é Tabela 15 e Tabela 16 | Citar Tabela 15 e Tabela 16 |
| Versões do firmware | O repositório não registra as versões das bibliotecas | Pedir a versão a quem compila e não presumir valor |

Fonte: Autoria própria, com base nas fontes do levantamento.

Três pontos dependem de confirmação da equipe antes do texto final. São a presença do botão na montagem, as versões das bibliotecas do firmware e o uso do GPS na versão da Sprint 4.

## 6. Referências

ADAFRUIT. *Adafruit AHTX0*. [S.l.]: GitHub, [s.d.]a. Disponível em: https://github.com/adafruit/Adafruit_AHTX0. Acesso em: 24 nov. 2026.

ADAFRUIT. *Adafruit SSD1306*. [S.l.]: GitHub, [s.d.]b. Disponível em: https://github.com/adafruit/Adafruit_SSD1306. Acesso em: 24 nov. 2026.

BRAY, Tim (ed.). *RFC 8259*: the JavaScript Object Notation (JSON) data interchange format. [S.l.]: Internet Engineering Task Force, dez. 2017. Disponível em: https://www.rfc-editor.org/rfc/rfc8259. Acesso em: 24 nov. 2026.

ESPRESSIF SYSTEMS. *ESP32 Series Datasheet*. Xangai: Espressif Systems, 2026. Disponível em: https://documentation.espressif.com/esp32_datasheet_en.pdf. Acesso em: 24 nov. 2026.

HART, Mikal. *TinyGPSPlus*. [S.l.]: GitHub, [s.d.]. Disponível em: https://github.com/mikalhart/TinyGPSPlus. Acesso em: 24 nov. 2026.

LCSC ELECTRONICS. *Aosong AHT10*: temperature and humidity sensor. [S.l.]: LCSC Electronics, [s.d.]. Disponível em: https://lcsc.com/product-detail/Temperature-Humidity-Sensors_Aosong-Guangzhou-Elec-AHT10_C368909.html. Acesso em: 24 nov. 2026.

LINUX KERNEL ORGANIZATION. *Kernel driver aht10*. [S.l.]: The Linux Kernel documentation, [s.d.]. Disponível em: https://docs.kernel.org/6.3/hwmon/aht10.html. Acesso em: 24 nov. 2026.

MOSCAJS. *Aedes*. [S.l.]: GitHub, [s.d.]. Disponível em: https://github.com/moscajs/aedes. Acesso em: 24 nov. 2026.

OASIS. *MQTT version 3.1.1*: OASIS standard. Edição de Andrew Banks e Rahul Gupta. [S.l.]: OASIS, 29 out. 2014. Disponível em: https://docs.oasis-open.org/mqtt/mqtt/v3.1.1/os/mqtt-v3.1.1-os.html. Acesso em: 24 nov. 2026.

O’LEARY, Nick. *PubSubClient*. [S.l.]: GitHub, [s.d.]. Disponível em: https://github.com/knolleary/pubsubclient. Acesso em: 24 nov. 2026.

SOLOMON SYSTECH. *SSD1306*: 128 x 64 dot matrix OLED/PLED segment/common driver with controller. Rev. 1.1. [S.l.]: Solomon Systech, abr. 2008. Disponível em: https://cdn-shop.adafruit.com/datasheets/SSD1306.pdf. Acesso em: 24 nov. 2026.

SUPABASE. *Database*. [S.l.]: Supabase Docs, [s.d.]. Disponível em: https://supabase.com/docs/guides/database/overview. Acesso em: 24 nov. 2026.

U-BLOX. *NEO-6*: u-blox 6 GPS modules: data sheet. Documento GPS.G6-HW-09005-B1. [S.l.]: u-blox, 2010. Disponível em: https://microcontroller-course.web.cern.ch/Project_Material/resources/NEO6MV2_GPS_Module_Datasheet.pdf. Acesso em: 24 nov. 2026.
