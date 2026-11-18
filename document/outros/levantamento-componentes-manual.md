# Levantamento dos componentes para o manual de instruções (Artefato 9, card #163)

Base da Seção 1.1 do manual (`TemplateManual.md`): o que o dispositivo usa, em que quantidade, e onde a BOM, o esquema elétrico, o firmware e o protótipo físico **não concordam**. A Seção 1.1 do manual (card #166) deve sair daqui.

**Fontes conferidas** (18/11/2026):

| Fonte | Onde | Situação |
|---|---|---|
| BOM **atualizada**, configuração base e opcionais | `document/documentacao.md`, Seção 3.1.7, Tabelas 4 e 5, **na branch `docs/#185/atualiza-bom-aht10-oled`** (MR !106, aberto, sem conflito, commits #185 e #193) | **Ainda não está na `dev`**: a `dev` (`5ef4fa9`) tem a BOM antiga (R$ 380,62). Este levantamento usa a nova (R$ 419,88). Se o MR mudar antes do merge, reconferir |
| Esquema elétrico completo **v3** | `document/assets/prototipo-fisico/esquemas/esquema_eletrico_completo_v3.png`, na branch `feat/#172/sprint-03/atualizacao-do-circuito-e-codigo` | Ainda não está na `dev` |
| Esquema elétrico completo (Sprint 1, histórico) e circuito do Wokwi | Seção 3.4.1, Figuras 14 e 13 | Na `dev` (a própria documentação diz que não representa a configuração atual) |
| Protótipo físico offline (Sprint 2): componentes e pinagem | Seção 3.4.2, **Tabelas 14 e 15**, e as fotos em `document/assets/prototipo-fisico/fotos/` | Na `dev` |
| Firmware do protótipo | `src/firmware/versoes/sprint-02_esp32_v02/` (na `dev`) e `sprint-03_esp32_v03/` (branch #172: acrescenta Wi-Fi, NTP e MQTT) | v03 ainda não está na `dev` |
| Arquitetura da solução | Seção 3.3.5 | Na `dev` |

**Decisões do grupo em 18/11/2026** (passadas por Vito, valem para o manual):
- **LoRa:** não será usado. **Não entra no manual.**
- **GPS:** está instalado, mas ainda não funciona. **Entra no manual**, dito assim.
- **Placa:** **o manual usa a ESP32 DevKit com o módulo ESP-32U** (a inscrição na placa montada; é a ESP32 comum, não a S3). A BOM diz S3: **fica registrado como divergência, sem alterar a BOM** (ver D1).
- **LCD 16×2:** continua, e entra no manual.
- **Confirmado na bancada (18/11/2026):** os resistores dos LEDs são de **220 Ω**; os jumpers são **macho-macho e macho-fêmea**; a protoboard é **de tamanho normal**; o **gabinete impresso em 3D ainda não existe**; **IDE e versões não entram no manual**; o **servidor MQTT ainda é local**.
- **Este documento só registra o que o manual vai dizer.** Não altera a BOM, o esquema v3, o firmware nem nada que seja de outro card.
- **Alimentação:** são **3 fontes, com chaves de troca**: rede (220 V), bateria e USB. Ver D6 e D12: faltam alinhar os componentes.
- **Botão do firmware v03 (D13), Wi-Fi e demais itens de software (seção 4):** ficam como estão neste levantamento.

**Limite deste levantamento:** não tive acesso ao protótipo físico. A coluna "No protótipo físico" vem da Seção 3.4.2, do firmware e das duas fotos de 06/11 (cada item foi conferido na foto quando aparece nela). O que a foto não mostra está marcado **a confirmar na bancada** (card #167).

## 1. O que o dispositivo usa hoje (protótipo físico)

Este é o conteúdo da tabela de componentes da Seção 1.1. Quantidades são **por unidade** do dispositivo. **A Figura 1 do manual (card #165) usa os números 1 a 10 desta tabela**; o item 11 (botão) não aparece na figura porque não existe na foto.

| # | Componente | Qtd. | Função | Código na BOM nova | Especificação conferida |
|:-:|---|:-:|---|---|---|
| 1 | Placa **ESP32 DevKit com o módulo ESP-32U** (a inscrição no módulo; o esquema v3 a desenha como "ESP32 HiLetgo Module"). É a ESP32 **comum**, com USB micro | 1 | Microcontrolador: lê os sensores, classifica o nível e comanda as saídas | **SEM-102 é outra placa** (ESP32-S3 DevKitC-1 N16R8): ver D1 | Lógica de 3,3 V; alimentada por USB de 5 V; GPIOs 22 e 23 funcionam (o AHT10 foi lido neles em 17/11) |
| 2 | Sensor AHT10 | 1 | Temperatura e umidade relativa | **SEM-115** (R$ 16,90) | I²C, endereço 0x38, 3,3 V; GPIO 22 (SDA) e 23 (SCL) |
| 3 | Módulo GPS GY-GPS6MV2 (NEO-6M) com antena | 1 | Posição. **Instalado, mas ainda não funciona** (sem posição válida), e nenhum requisito usa a posição | OPC-102, opcional na BOM | UART 9600 baud, 3,3 V; GPIO 19 (RX do ESP32) e 18 (TX do ESP32); antena cerâmica externa (foto) |
| 4 | Display LCD 16×2 com módulo I²C | 1 | Temperatura, umidade e nível por extenso | **Fora da BOM** (ver D4) | I²C, endereço 0x27 ou 0x3F, no mesmo barramento do AHT10; 5 V |
| 5 | Display OLED 0,96″ I²C 128×64 (SSD1306, módulo GM009605 v4.3) | 1 | Leituras e rosto que acompanha o nível | **SEM-116** (R$ 25,00) | I²C, endereço 0x3C ou 0x3D; GPIO 16 (SDA) e 17 (SCL) |
| 6 | LED difuso de 5 mm: 1 verde, 1 amarelo, 1 vermelho | 3 | Nível: verde confortável, amarelo atenção (e pisca na falha), vermelho grave | SEM-111 | GPIO 4 (verde), 2 (amarelo), 15 (vermelho) |
| 7 | Resistor em série com cada LED | 3 | Limitar a corrente dos LEDs | SEM-103 (220 Ω, ¼ W) | **220 Ω**, confirmado na bancada (18/11/2026) |
| 8 | Protoboard | 1 | Montagem do protótipo | **Fora da BOM** (a BOM prevê a PCB SEM-101) | **Tamanho normal**, confirmado na bancada (a foto mostra duas placas de furos unidas; confirmar se é uma protoboard só) |
| 9 | Fios jumper, **macho-macho e macho-fêmea** | a contar | Ligações entre a placa, os módulos e a alimentação | **Fora da BOM** | Os dois tipos confirmados na bancada; **a quantidade de cada tipo falta contar** |
| 10 | Cabo USB (micro-USB) | 1 | Alimentação de 5 V e Monitor Serial a 115200 baud | **Fora da BOM** (a BOM prevê fonte, conversor e bateria) | Aparece na foto energizada |
| 11 | Botão (entrada booleana) entre o GPIO 27 e o GND | **a confirmar** | O firmware v03 lê esse botão e mostra "ENTRADA: ON/OFF" no OLED | **Fora da BOM** | **Não aparece** no esquema v3, nas tabelas 14 e 15 nem nas fotos de 06/11. Confirmar na bancada se existe e qual é |

Alimentação do protótipo: **só pelo cabo USB**. A fonte de 12 V, o conversor LM2596, a bateria 18650 com o módulo carregador e as chaves da BOM **não estão montados** (ver D6).

## 2. Divergências entre BOM, esquema, firmware e protótipo

Situação em relação à primeira versão deste levantamento (16/11), antes da BOM do #185: **D2 foi resolvida**, **D4 ficou pela metade**, **D6 mudou** (agora é a bateria 18650) e **D12 e D13 são novas**.

| # | Divergência | Onde aparece | O que o manual deve dizer |
|:-:|---|---|---|
| **D1** | **Placa. A montada é a ESP32 comum (módulo "ESP-32U"), e a BOM (SEM-102) diz ESP32-S3 DevKitC-1 N16R8.** A inscrição no módulo, a USB micro da foto, o esquema v3 ("ESP32 HiLetgo") e o teste de 17/11 (o AHT10 foi lido nos GPIOs 22 e 23, que a ESP32-S3 não tem pelo datasheet) apontam para a mesma placa: **ESP32 comum**. O firmware v02 e o v03 foram escritos e testados para ela. A BOM descreve uma placa que **não é a que está montada** | BOM, esquema v3, Seção 3.4.2, firmware, teste de 17/11 | O manual descreve a **placa montada: ESP32 DevKit com o módulo ESP-32U**. O grupo decide uma das duas saídas: **(a)** corrigir o SEM-102 da BOM para a ESP32 comum (preço novo), ou **(b)** trocar a placa do protótipo pela S3, o que exige mudar a pinagem do firmware e a Tabela 15 |
| **D2** | **Sensor. RESOLVIDA** pela BOM do #185: o DHT22 (SEM-112) saiu, e o **AHT10 (SEM-115, R$ 16,90)** entrou. **Resta** o resistor pull-up SEM-104 (10 kΩ), mantido com a nota "previsto para o DHT22, que saiu da BOM; manter só se o módulo não trouxer pull-up, ou dispensar". O Wokwi (Sprint 1) continua com o DHT22 | BOM nova, Wokwi | O sensor do dispositivo é o AHT10. O grupo decide se o SEM-104 sai |
| **D3** | **GPS. Decidido:** fica no manual, como **instalado e ainda sem função**. Na BOM continua opcional (OPC-102) e fora do subtotal | BOM, Seção 3.3.5, Seção 3.4.2 | Listar o GPS como componente do protótipo que ainda não funciona. A BOM não precisa mudar |
| **D4** | **Displays. Metade resolvida.** O **OLED entrou na BOM** (SEM-116, R$ 25,00). O **LCD 16×2 I²C continua fora da BOM**, embora esteja montado, no firmware, no esquema v3 e nas Seções 3.3.5 e 3.4.2. O **TFT SPI de 2,8″** (SEM-113, R$ 99,00) segue como candidato, nunca montado. O Wokwi usou um LCD 20×4 | BOM nova, Wokwi, Seção 3.4.2 | Os displays reais são o LCD 16×2 e o OLED. O TFT é candidato. **Falta o LCD 16×2 na BOM** (sem preço hoje) |
| **D5** | **LoRa. Decidido: não será usado e não entra no manual.** O módulo SX1276 (SEM-114, R$ 69,90) **continua na BOM base e dentro do subtotal de R$ 419,88**. Fica registrado para quem mantém a BOM | BOM | Nada no manual |
| **D6** | **Alimentação e gabinete.** O grupo confirmou que são **3 fontes com chaves de troca: rede (220 V), bateria e USB**. Hoje **só o USB está montado** (protoboard). A BOM nova prevê fonte de 12 V, **um** LM2596, bateria 18650 (suporte SEM-209, chave KDC1101 SEM-210 e carregador JL-1P SEM-211), entrada C14, cabo C13, chaves, bornes, PCB e caixa. O gabinete do protótipo será impresso em 3D | BOM nova, Seção 3.4.2 | O manual descreve as 3 fontes e as chaves, e diz o que está montado hoje (só o USB). Os componentes exatos dependem do D12 |
| **D7** | **Buzzer e botões do Wokwi.** Estão no Wokwi (Sprint 1) e no esquema histórico, mas **não estão na BOM**, saíram da solução na Sprint 2 e não estão no esquema v3. (O botão do firmware v03 é outra coisa: ver D13) | Wokwi, Figura 14, Seção 3.4.1 | Não listar. Dizer que existiram só na simulação da Sprint 1 |
| **D8** | **Sensor de vazão YF-S201.** Está no esquema histórico, nos opcionais (OPC-103) e fora do firmware e do protótipo físico | Figura 14, Tabela 5 | Opcional para o ponto de hidratação (Sprint 4). Não listar como componente do kit |
| **D9** | **Esquema elétrico.** A Figura 14 (Sprint 1) está desatualizada e a própria documentação diz que **não representa a configuração física atual**. **Há um esquema novo, o v3, na branch do #172**: desenha ESP32, AHT10, LCD, OLED, GPS, 3 LEDs com 220 Ω e a alimentação, e é o candidato a entrar no manual quando for mesclado | Figura 14, esquema v3 | Não usar a Figura 14. Usar o v3 depois do merge do #172, com a ressalva do D12 |
| **D10** | **Resistor. Resolvida:** são **220 Ω**, como na BOM e no esquema v3 (confirmado na bancada em 18/11/2026) | BOM, Seção 3.4.2 | O manual diz "3 resistores de 220 Ω em série com os LEDs" |
| **D11** | **Itens da BOM sem correspondência na Seção 3.4.2:** barras de soquete e de pinos (SEM-105 e 106) e jumpers. A protoboard, o cabo USB e o **LCD 16×2** não estão na BOM | BOM, Seção 3.4.2 | Incluir protoboard, jumpers e cabo USB no kit do protótipo. A BOM descreve o produto final, e o manual descreve o protótipo |
| **D12** | **Alimentação: as 3 fontes estão decididas, mas a BOM e o esquema v3 descrevem componentes diferentes.** BOM nova: fonte chaveada de **12 V** + LM2596 e bateria **18650** com carregador JL-1P. Esquema v3: "Fonte 5V" S-360-60, **módulo comutador X801**, **bateria de 8 V** com regulador **T8L05** e um diodo, e a chave ON-OFF. O X801 e o T8L05 **não estão na BOM**, e o suporte 18650, a chave KDC1101 e o JL-1P **não estão no esquema v3** | BOM nova, esquema v3 | Só registrado (a BOM é do Kaylan, o esquema v3 é do William). O manual descreve as 3 fontes sem citar os módulos até saber qual projeto é o real |
| **D13** | **(Nova) Botão no firmware v03.** O firmware lê um botão no GPIO 27 (entrada booleana) e mostra no OLED, mas ele **não está** na BOM, no esquema v3, nas Tabelas 14 e 15 nem nas fotos | Firmware v03 | Confirmar na bancada. Se existir, entra na tabela (item 11) e na BOM |

**Resumo dos números (BOM nova):** a configuração base tem **26 códigos** (SEM-101 a 109, 111, 113 a 116, 201 e 204 a 211 e 301 a 303; os SEM-110, 112, 202 e 203 deixaram de ser usados). **Só 5 existem no protótipo**: SEM-102 (a placa, **trocada**, D1), SEM-103 (resistores), SEM-111 (LEDs), SEM-115 (AHT10) e SEM-116 (OLED). **4 itens do protótipo não estão na BOM**: LCD 16×2, protoboard, jumpers e cabo USB (mais o botão do D13, se existir, e o GPS, que está só nos opcionais). O subtotal conhecido da BOM nova é **R$ 419,88**, e confere: 380,62 − DHT22 18,99 − bateria 9 V 10,44 − clipe 1,62 − um LM2596 13,89 + AHT10 16,90 + OLED 25,00 + suporte 7,90 + chave 1,90 + carregador 32,50 = 419,88.

## 3. Candidatos, opcionais e itens fora do que o dispositivo usa (CR03)

Estes itens **não entram** na tabela da Seção 1.1 como "incluídos no kit". Ficam em uma lista à parte ("Previstos, não incluídos").

| Item | Código | Situação | Motivo de não estar no kit |
|---|---|---|---|
| Display TFT SPI de 2,8″ | SEM-113 | Candidato à versão final | Nunca montado nem usado no firmware (D4) |
| Módulo BME280 I²C | OPC-101 | Opcional (o grupo tem o componente) | Integração e firmware não validados |
| Receptor GPS/GNSS GY-NEO6MV2 | OPC-102 | Opcional na BOM, **instalado no protótipo, ainda não funciona** | Fica na tabela da Seção 1.1 como instalado, sem função (D3) |
| Sensor de vazão YF-S201 | OPC-103 | Opcional (hidratação, Sprint 4) | Fora do protótipo e do firmware (D8) |
| Alimentação completa (fonte 12 V, LM2596, suporte 18650, chave KDC1101, carregador JL-1P, chaves, C14 e C13) | SEM-109, 201, 204 a 211 | Prevista | Não montada, e com três versões diferentes (D6 e D12) |
| Pull-up de 10 kΩ | SEM-104 | Na BOM, mas era do DHT22 | O AHT10 usa I²C; o grupo decide se sai (D2) |
| PCB personalizada, bornes, soquetes e pinos | SEM-101, 105 a 108 | Previstos | A montagem atual é em protoboard (D6 e D11) |
| Caixa Patola PB-114 e fixação | SEM-301 a 303 | Referência | O invólucro impresso em 3D **ainda não existe** (confirmado em 18/11/2026); não entra no kit |
| Buzzer e botões do Wokwi | — | Só no Wokwi | Retirados na Sprint 2 (D7) |

## 4. Software e serviços (para a Seção 1.1 e a Seção 1.2)

| Item | Para que serve | Situação | Observação |
|---|---|---|---|
| Ambiente de programação do ESP32 (Arduino IDE ou PlatformIO) | Compilar e gravar o firmware | **Não entra no manual** (decisão do grupo, 18/11/2026) | Só há os `.ino`: não dizem a IDE, a versão, o pacote da placa nem a velocidade de gravação. O teste de 17/11 foi feito com o Arduino IDE e a placa "ESP32 Dev Module", mas **as versões não foram registradas**. Perguntar a quem fez o firmware |
| Bibliotecas do firmware: `LiquidCrystal_I2C`, `Adafruit_AHTX0`, `Adafruit_GFX`, `Adafruit_SSD1306`, `TinyGPSPlus`, `Wire`, e no v03 também `PubSubClient`, `WiFi` e `time.h` | LCD, AHT10, OLED, GPS, MQTT, Wi-Fi e relógio | Em uso (firmware v02 e v03) | **Versões não registradas**. O Wokwi (v01) usava `DHTesp` |
| Monitor Serial a 115200 baud | Ver as leituras, o GPS e o estado do MQTT | Em uso | — |
| Wokwi | Simulação da Sprint 1 | Histórico | Projeto citado na Seção 3.4.1 |
| **Servidor do Solaris** (`src/servidor`, Node.js 20.19 ou mais novo): broker MQTT 3.1.1 que confere a chave de cada dispositivo, e a rota que cria usuários | Receber as leituras do dispositivo e gravar no banco | **Existe, testado com o ESP32 (17/11/2026)**; MR !137 aberto; **roda localmente** (no computador, na rede local), sem hospedagem e sem TLS | Substitui "broker ainda não definido". Tópico `solaris/dispositivos/<id>/leituras`, usuário e senha MQTT = id e chave do dispositivo |
| Supabase (PostgreSQL e Auth), região us-east-2 | Banco, login e dados do painel e do app | Em uso (cards #155 a #162), plano gratuito | Ver `banco-e-acesso.md` |
| Dashboard da gestão (site) | Painel do SEMASA | Em uso (protótipo, `src/web/dashboard`) | Node.js 20.19 ou mais novo para rodar |
| App da população (site e `.apk` pelo Capacitor) | Achar o refúgio e ver a condição | Em uso (protótipo, `src/web/app`) | O `.apk` é de teste |
| Wi-Fi 2,4 GHz | Envio das leituras | **Em uso no v03** | O ESP32 não usa 5 GHz. Redes como a Inteli-Alunos podem isolar os aparelhos entre si; o teste de 17/11 só fechou em outra rede. **Nunca escrever a senha do Wi-Fi no código** (o v03 usa o `mqtt_config.h`, que o Git ignora) |

## 5. O que fazer com isto

1. **#164 a #166 (manual):** usar a seção 1 como tabela de componentes incluídos, a seção 3 como "previstos, não incluídos" e a seção 4 para a lista de software.
2. **O que depende de merges de outros cards:** a BOM nova (MR !106), o esquema v3 e o firmware v03 (branch #172) e o servidor (MR !137). Antes de fechar a Seção 1.1, conferir se entraram na `dev` e se os valores continuam iguais.
3. **O que ainda falta confirmar para fechar o manual** (só o que muda o texto; o que é da BOM ou de outro card fica nas divergências, sem ação aqui):
   - **Jumpers:** a **quantidade** de cada tipo (macho-macho e macho-fêmea).
   - **Protoboard:** se é uma só placa ou duas unidas (a foto mostra duas).
   - **Botão no GPIO 27 (D13):** existe ou não? Se existir, entra na tabela (item 11).
   - **Alimentação (D6 e D12):** qual projeto é o **real**, o do esquema v3 (5 V, X801, bateria de 8 V com T8L05) ou o da BOM (12 V, LM2596, 18650 e JL-1P), e **o que já está montado** além do USB. O manual descreve as 3 fontes e as chaves de troca, mas só pode listar os módulos do projeto real.
   - **Merges:** a BOM nova (!106), o esquema v3 e o firmware v03 (branch do #172) e o servidor (!137). Quando entrarem na `dev`, reconferir os valores.

   **Resolvido em 18/11/2026:** resistores de 220 Ω, tipos de jumper, protoboard de tamanho normal, gabinete 3D inexistente (fora do kit), IDE fora do manual, servidor MQTT local (Seção 1.2: o endereço é o IP do computador na rede local, porta 1883, sem TLS) e o endereço do LCD (o firmware detecta 0x27 ou 0x3F sozinho, então o manual diz "0x27 ou 0x3F").
4. **BOM:** a BOM é do grupo e **este card não a altera**. A BOM do #185 resolveu o sensor e acrescentou o OLED e a bateria 18650; as divergências restantes (a placa D1, o LCD D4, o LoRa D5, o pull-up D2, o kit D11 e a alimentação D12) ficam **só registradas**, sem pedido de alteração.
5. **#167:** a conferência final contra o protótipo físico vai resolver os itens "a confirmar na bancada" (resistores, jumpers, protoboard, modelo da placa e o botão do D13).
