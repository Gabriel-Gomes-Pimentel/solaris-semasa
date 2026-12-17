# Levantamento dos componentes para o manual de instruções (Artefato 9, card #163)

> **Nota de 16/12/2026:** este levantamento registra o estado de 18/11/2026 e não foi reescrito. Desde então, a alimentação do protótipo mudou: não existe fonte de 12 V (era do primeiro protótipo); a rede usa uma fonte de 5 V WHZ Led de 2 A; a bateria são duas células 18650 em série (cerca de 8 V) com suporte de 2 células e um módulo step-down LM2596 no lugar do transistor T8L05; o diodo é o 1N4007; e o módulo carregador JL-1P, o receptáculo C14 e o cabo C13 saíram da BOM (a fonte liga direto na tomada). Também mudou a numeração do manual: os itens 18 a 21 viraram 17 a 20. As menções abaixo a 12 V, T8L05, diodo zener e JL-1P descrevem o estado antigo. O estado atual está no Manual (Tabela 1) e na BOM (Seção 3.1.7 da documentação).

Base da Seção 1.1 do manual (ManualDeInstrucoes.md): o que o dispositivo usa, em que quantidade, e onde a BOM, o esquema elétrico, o firmware e o protótipo físico **não concordam**. A Seção 1.1 do manual (card #166) deve sair daqui.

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
- **Alimentação (esclarecida em 18/11/2026):** o circuito do **esquema v3 é igual ao montado**. São 3 fontes: **tomada** (receptáculo de 220 V, fonte de 5 V e conector DC), **bateria de 8 V** (com o regulador T8L05 e um diodo zener) e **USB**. O **módulo comutador X801 escolhe sozinho** entre a tomada e a bateria, **com prioridade para a tomada**, e uma chave ON-OFF de alavanca liga o dispositivo. A BOM descreve outra alimentação (D12).
- **Botão do firmware v03 (D13):** o esquema v3, igual ao montado, **não tem botão**. A entrada do GPIO 27 só aparece como "ENTRADA: OFF" no OLED, sem botão. **Não entra no manual.** O **ESP do esquema v3 é genérico** ("ESP32 HiLetgo"), **não** é a placa usada.
- **Wi-Fi e demais itens de software (seção 4):** ficam como estão neste levantamento.

**Limite deste levantamento:** não tive acesso ao protótipo físico. A coluna "No protótipo físico" vem da Seção 3.4.2, do firmware e das duas fotos de 06/11 (cada item foi conferido na foto quando aparece nela). O que a foto não mostra está marcado **a confirmar na bancada** (card #167).

## 1. O que o dispositivo usa hoje (protótipo físico)

Este é o conteúdo da tabela de componentes da Seção 1.1. Quantidades são **por unidade** do dispositivo. **A Figura 1 do manual (card #165) usa os números 1 a 15 desta tabela**, com a foto do protótipo de 18/11/2026.

| # | Componente | Qtd. | Função | Código na BOM nova | Especificação conferida |
|:-:|---|:-:|---|---|---|
| 1 | Placa ESP32 DevKit com o **módulo ESP-32U** (a inscrição no módulo). É a ESP32 comum, com USB micro. O esquema v3 desenha um ESP genérico, **não** esta placa | 1 | Microcontrolador: lê os sensores, classifica o nível e comanda as saídas | SEM-102 é outra placa (ESP32-S3 DevKitC-1 N16R8): ver D1 | Lógica de 3,3 V; GPIOs 22 e 23 funcionam (o AHT10 foi lido neles em 17/11) |
| 2 | Sensor AHT10 | 1 | Temperatura e umidade relativa | **SEM-115** (R$ 16,90) | I²C, endereço 0x38, 3,3 V; GPIO 22 (SDA) e 23 (SCL) |
| 3 | Módulo GPS GY-GPS6MV2 (NEO-6M) com antena | 1 | Posição. **Instalado, mas ainda não funciona** (sem posição válida), e nenhum requisito usa a posição | OPC-102, opcional na BOM | UART 9600 baud, 3,3 V; GPIO 19 (RX do ESP32) e 18 (TX do ESP32); antena cerâmica externa (foto) |
| 4 | Display LCD 16×2 com módulo I²C | 1 | Temperatura, umidade e nível por extenso | **Fora da BOM** (ver D4) | I²C, endereço 0x27 ou 0x3F, no mesmo barramento do AHT10; 5 V |
| 5 | Display OLED 0,96″ I²C 128×64 (SSD1306, módulo GM009605 v4.3) | 1 | Leituras e rosto que acompanha o nível | **SEM-116** (R$ 25,00) | I²C, endereço 0x3C ou 0x3D; GPIO 16 (SDA) e 17 (SCL) |
| 6 | LED difuso de 5 mm: 1 verde, 1 amarelo, 1 vermelho | 3 | Nível: verde confortável, amarelo atenção (e pisca na falha), vermelho grave | SEM-111 | GPIO 4 (verde), 2 (amarelo), 15 (vermelho) |
| 7 | Resistor em série com cada LED | 3 | Limitar a corrente dos LEDs | SEM-103 (220 Ω, ¼ W) | **220 Ω**, confirmado na bancada (18/11/2026) |
| 8 | Protoboard | 1 | Montagem do protótipo | **Fora da BOM** (a BOM prevê a PCB SEM-101) | **Tamanho normal**, confirmado na bancada (a foto mostra duas placas de furos unidas; confirmar se é uma protoboard só) |
| 9 | Fios jumper, **macho-macho e macho-fêmea** | **cerca de 20** | Ligações entre a placa, os módulos e a alimentação | **Fora da BOM** | Os dois tipos confirmados na bancada; **a quantidade (cerca de 20, informada pelo grupo em 19/11/2026) não distingue os tipos** |
| 10 | Cabo USB (micro-USB) | 1 | Alimentação de 5 V e Monitor Serial a 115200 baud | **Fora da BOM** (a BOM prevê fonte, conversor e bateria) | Aparece na foto energizada |
| 11 | Conector DC fêmea (jack) com borne | 1 | Entrada da alimentação da tomada (saída da fonte de 5 V) | **Fora da BOM** (a BOM prevê entrada C14 e cabo C13) | Foto de 18/11/2026 |
| 12 | Módulo comutador X801 (módulo azul com relé e bornes de parafuso) | 1 | Escolhe **automaticamente** entre a tomada e a bateria, com **prioridade para a tomada** | **Fora da BOM** (a BOM prevê a chave seletora manual SEM-206) | Esquema v3 e foto de 18/11/2026 |
| 13 | Diodo zener | 1 | Na linha da bateria, entre o regulador e o comutador (esquema v3) | **Fora da BOM** | Modelo e tensão não registrados |
| 14 | Transistor T8L05 (regulador de 5 V, encapsulamento TO-92) | 1 | Reduz a tensão da bateria de 8 V para 5 V | **Fora da BOM** (a BOM prevê o LM2596 e o carregador JL-1P) | O esquema v3 o desenha como "Voltage Regulator 5V T8L05" |
| 15 | Antena Wi-Fi 2,4 GHz externa, com conector SMA | 1 | Envio das leituras por MQTT (ligada ao módulo ESP-32U) | **Fora da BOM** | Foto de 18/11/2026 |

**Itens do esquema v3 que não aparecem na foto de 18/11/2026** (o grupo disse que o esquema é igual ao montado; faltam as especificações): receptáculo de 220 V, **fonte de 5 V "S-360-60"** (a BOM trata essa referência como a fonte de 12 V), **bateria de 8 V** e **chave ON-OFF de alavanca**. **Decisão do grupo (18/11/2026): entram na tabela da Seção 1.1 exatamente como no esquema** (itens 16 a 19 do manual), com as especificações que o esquema traz.

Alimentação do protótipo: **três fontes** (tomada, bateria de 8 V e USB), com o **módulo comutador X801** escolhendo sozinho entre a tomada e a bateria. Na foto de 18/11/2026 aparecem o conector DC, o X801, o zener e o T8L05, e o ESP está ligado pelo **cabo USB**. A fonte de 12 V, o LM2596, a bateria 18650 e o carregador JL-1P **da BOM não são os do circuito** (ver D6 e D12).

## 2. Divergências entre BOM, esquema, firmware e protótipo

Situação em relação à primeira versão deste levantamento (16/11), antes da BOM do #185: **D2 foi resolvida**, **D4 ficou pela metade**, **D6 mudou** (agora é a bateria 18650) e **D12 e D13 são novas**.

| # | Divergência | Onde aparece | O que o manual deve dizer |
|:-:|---|---|---|
| **D1** | **Placa. A montada é a ESP32 comum (módulo "ESP-32U"), e a BOM (SEM-102) diz ESP32-S3 DevKitC-1 N16R8.** A inscrição no módulo, a USB micro da foto e o teste de 17/11 (o AHT10 foi lido nos GPIOs 22 e 23, que a ESP32-S3 não tem pelo datasheet) apontam para a ESP32 comum. O ESP do esquema v3 é **genérico** (informação do grupo), então **não** serve de prova da placa. O firmware v02 e o v03 foram escritos e testados para a ESP32 comum | BOM, Seção 3.4.2, firmware, teste de 17/11 | O manual descreve a **placa montada: ESP32 DevKit com o módulo ESP-32U**. A BOM fica como está (só registrado) |
| **D2** | **Sensor. RESOLVIDA** pela BOM do #185: o DHT22 (SEM-112) saiu, e o **AHT10 (SEM-115, R$ 16,90)** entrou. **Resta** o resistor pull-up SEM-104 (10 kΩ), mantido com a nota "previsto para o DHT22, que saiu da BOM; manter só se o módulo não trouxer pull-up, ou dispensar". O Wokwi (Sprint 1) continua com o DHT22 | BOM nova, Wokwi | O sensor do dispositivo é o AHT10. O grupo decide se o SEM-104 sai |
| **D3** | **GPS. Decidido:** fica no manual, como **instalado e ainda sem função**. Na BOM continua opcional (OPC-102) e fora do subtotal | BOM, Seção 3.3.5, Seção 3.4.2 | Listar o GPS como componente do protótipo que ainda não funciona. A BOM não precisa mudar |
| **D4** | **Displays. Metade resolvida.** O **OLED entrou na BOM** (SEM-116, R$ 25,00). O **LCD 16×2 I²C continua fora da BOM**, embora esteja montado, no firmware, no esquema v3 e nas Seções 3.3.5 e 3.4.2. O **TFT SPI de 2,8″** (SEM-113, R$ 99,00) segue como candidato, nunca montado. O Wokwi usou um LCD 20×4 | BOM nova, Wokwi, Seção 3.4.2 | Os displays reais são o LCD 16×2 e o OLED. O TFT é candidato. **Falta o LCD 16×2 na BOM** (sem preço hoje) |
| **D5** | **LoRa. Decidido: não será usado e não entra no manual.** O módulo SX1276 (SEM-114, R$ 69,90) **continua na BOM base e dentro do subtotal de R$ 419,88**. Fica registrado para quem mantém a BOM | BOM | Nada no manual |
| **D6** | **Alimentação e gabinete. Esclarecido pelo grupo (18/11/2026):** são 3 fontes (tomada, bateria de 8 V e USB), com o módulo comutador X801 escolhendo sozinho entre a tomada e a bateria (prioridade para a tomada), o regulador T8L05, o diodo zener e uma chave ON-OFF de alavanca. A BOM nova prevê outra coisa (fonte de 12 V, **um** LM2596, bateria 18650 com suporte, chave KDC1101 e carregador JL-1P, além de entrada C14, cabo C13, bornes, PCB e caixa). O gabinete impresso em 3D **ainda não existe** | BOM nova, esquema v3 | O manual descreve a alimentação **do circuito montado** (esquema v3). A BOM fica como está (só registrado) |
| **D7** | **Buzzer e botões do Wokwi.** Estão no Wokwi (Sprint 1) e no esquema histórico, mas **não estão na BOM**, saíram da solução na Sprint 2 e não estão no esquema v3. (O botão do firmware v03 é outra coisa: ver D13) | Wokwi, Figura 14, Seção 3.4.1 | Não listar. Dizer que existiram só na simulação da Sprint 1 |
| **D8** | **Sensor de vazão YF-S201.** Está no esquema histórico, nos opcionais (OPC-103) e fora do firmware e do protótipo físico | Figura 14, Tabela 5 | Opcional para o ponto de hidratação (Sprint 4). Não listar como componente do kit |
| **D9** | **Esquema elétrico.** A Figura 14 (Sprint 1) está desatualizada e a própria documentação diz que **não representa a configuração física atual**. **Há um esquema novo, o v3, na branch do #172**: desenha ESP32, AHT10, LCD, OLED, GPS, 3 LEDs com 220 Ω e a alimentação, e é o candidato a entrar no manual quando for mesclado | Figura 14, esquema v3 | Não usar a Figura 14. Usar o v3 depois do merge do #172, com a ressalva do D12 |
| **D10** | **Resistor. Resolvida:** são **220 Ω**, como na BOM e no esquema v3 (confirmado na bancada em 18/11/2026) | BOM, Seção 3.4.2 | O manual diz "3 resistores de 220 Ω em série com os LEDs" |
| **D11** | **Itens da BOM sem correspondência na Seção 3.4.2:** barras de soquete e de pinos (SEM-105 e 106) e jumpers. A protoboard, o cabo USB e o **LCD 16×2** não estão na BOM | BOM, Seção 3.4.2 | Incluir protoboard, jumpers e cabo USB no kit do protótipo. A BOM descreve o produto final, e o manual descreve o protótipo |
| **D12** | **Alimentação: o projeto real é o do esquema v3, e a BOM descreve outro.** Esquema v3 (igual ao montado): receptáculo de 220 V, fonte de 5 V S-360-60, **conector DC**, **módulo comutador X801**, **bateria de 8 V**, **regulador T8L05**, **diodo zener** e chave ON-OFF. BOM nova: fonte de **12 V**, LM2596, bateria **18650** com suporte, chave KDC1101 e carregador JL-1P. O conector DC, o X801, o T8L05, o zener e a bateria de 8 V **não estão na BOM**, e o suporte 18650, a chave KDC1101 e o JL-1P **não estão no circuito** | BOM nova, esquema v3 | Só registrado (a BOM é do Kaylan, o esquema v3 é do William). O manual usa o esquema v3 |
| **D13** | **Botão no firmware v03. Resolvida:** o esquema v3, igual ao montado, **não tem botão**. O firmware lê o GPIO 27 com resistor interno de pull-up, então o OLED mostra "ENTRADA: OFF" **sem botão ligado** | Firmware v03 | Não listar botão |

**Resumo dos números (BOM nova):** a configuração base tem **26 códigos** (SEM-101 a 109, 111, 113 a 116, 201 e 204 a 211 e 301 a 303; os SEM-110, 112, 202 e 203 deixaram de ser usados). **Só 5 existem no protótipo**: SEM-102 (a placa, **trocada**, D1), SEM-103 (resistores), SEM-111 (LEDs), SEM-115 (AHT10) e SEM-116 (OLED). **Itens do protótipo que não estão na BOM:** LCD 16×2, protoboard, jumpers, cabo USB, conector DC, módulo comutador X801, diodo zener, transistor T8L05 e antena Wi-Fi (9), mais os do esquema que não aparecem na foto (receptáculo de 220 V, bateria de 8 V e chave ON-OFF; a fonte S-360-60 a BOM trata como de 12 V). O subtotal conhecido da BOM nova é **R$ 419,88**, e confere: 380,62 − DHT22 18,99 − bateria 9 V 10,44 − clipe 1,62 − um LM2596 13,89 + AHT10 16,90 + OLED 25,00 + suporte 7,90 + chave 1,90 + carregador 32,50 = 419,88.

## 3. Candidatos, opcionais e itens fora do que o dispositivo usa (CR03)

Estes itens **não entram** na tabela da Seção 1.1 como "incluídos no kit". Ficam em uma lista à parte ("Previstos, não incluídos").

| Item | Código | Situação | Motivo de não estar no kit |
|---|---|---|---|
| Display TFT SPI de 2,8″ | SEM-113 | Candidato à versão final | Nunca montado nem usado no firmware (D4) |
| Módulo BME280 I²C | OPC-101 | Opcional (o grupo tem o componente) | Integração e firmware não validados |
| Receptor GPS/GNSS GY-NEO6MV2 | OPC-102 | Opcional na BOM, **instalado no protótipo, ainda não funciona** | Fica na tabela da Seção 1.1 como instalado, sem função (D3) |
| Sensor de vazão YF-S201 | OPC-103 | Opcional (hidratação, Sprint 4) | Fora do protótipo e do firmware (D8) |
| Itens de alimentação **da BOM** que o circuito montado **não usa** (fonte de 12 V, LM2596, suporte 18650, chave KDC1101, carregador JL-1P, C14 e C13) | SEM-109, 201, 204 a 211 | Na BOM, fora do circuito real | O circuito é o do esquema v3 (D12) |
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
3. **O que ainda falta para fechar o manual.** O grupo pediu para manter **exatamente como na foto e no esquema v3**, então o que não aparece na foto entra como está no esquema, e o que não tem registro fica dito como tal no manual:
   - **Jumpers:** cerca de 20, informado pelo grupo em 19/11/2026 (a quantidade de cada tipo não foi contada).
   - **Diodo zener:** o modelo e a tensão não estão registrados (o manual diz isso).
   - **Baterias:** informado pelo grupo em 19/11/2026 (foto): **2 baterias Samsung ICR18650-22P** (3,7 V cada, cerca de 8 V no conjunto, ligação em série inferida do esquema de 8 V, a confirmar).
   - **Protoboard:** o manual diz "tamanho normal".
   - **Merges:** a BOM nova (!106), o esquema v3 e o firmware v03 (branch do #172) e o servidor (!137). Quando entrarem na `dev`, reconferir os valores e a Seção 1.2.

   **Resolvido em 18/11/2026:** resistores de 220 Ω, tipos de jumper, protoboard de tamanho normal, gabinete 3D inexistente (fora do kit), IDE fora do manual, servidor MQTT local (Seção 1.2), endereço do LCD (o firmware detecta 0x27 ou 0x3F), **botão inexistente**, **o módulo comutador X801, o conector DC, o zener, o T8L05 e a antena Wi-Fi** (identificados pelo grupo), o fato de o circuito do esquema v3 ser o montado e **a Seção 1.1 do manual escrita (card #166)**.
4. **BOM:** a BOM é do grupo e **este card não a altera**. A BOM do #185 resolveu o sensor e acrescentou o OLED e a bateria 18650; as divergências restantes (a placa D1, o LCD D4, o LoRa D5, o pull-up D2, o kit D11 e a alimentação D6 e D12) ficam **só registradas**, sem pedido de alteração.
5. **#167:** a conferência final contra o protótipo físico vai resolver os itens "a confirmar na bancada" (resistores, jumpers, protoboard, modelo da placa e o botão do D13).

## 6. Conferência do manual contra o protótipo e a BOM (card #167, 18/11/2026)

O grupo confirmou que o protótipo físico é **exatamente o da foto de 18/11/2026**. Cada item da Tabela 1 do manual foi conferido assim:

| Item | Conferido na foto | Conferido na BOM (!106) | Observação |
|:-:|:-:|---|---|
| 1 Placa ESP32 (ESP-32U) | Sim (inscrição no módulo) | SEM-102 diverge (ESP32-S3) | Diferença explicada no manual |
| 2 AHT10 | Sim | SEM-115 | Só na BOM do !106 |
| 3 GPS com antena | Sim | OPC-102 (opcional) | "Instalado, ainda sem função" |
| 4 LCD 16×2 | Sim | Não consta | Diferença explicada no manual |
| 5 OLED | Sim | SEM-116 | Só na BOM do !106 |
| 6 LEDs (3) | Sim (verde, amarelo e vermelho) | SEM-111 | |
| 7 Resistores 220 Ω (3) | Sim (3) | SEM-103 | Valor confirmado pelo grupo |
| 8 Protoboard | Sim | Não consta | |
| 9 Fios jumper | Sim | Não consta | Cerca de 20 (informado pelo grupo) |
| 10 Cabo USB (micro-USB) | Sim | Não consta | |
| 11 Conector DC | Sim | Não consta | |
| 12 Módulo comutador X801 | Sim | Não consta | Função informada pelo grupo |
| 13 Diodo zener | Sim | Não consta | Modelo e tensão não registrados |
| 14 Transistor T8L05 | Sim | Não consta | Função informada pelo grupo |
| 15 Antena Wi-Fi (SMA) | Sim | Não consta | Função informada pelo grupo |
| 16 Fonte de 5 V | **Não aparece** | SEM-201 (fonte de 12 V) | Só no esquema v3 |
| 17 Receptáculo de 220 V | **Não aparece** | SEM-204 | Só no esquema v3 |
| 18 Bateria de 8 V | **Não aparece** | Prevê 18650 | Só no esquema v3 |
| 19 Chave ON-OFF | **Não aparece** | SEM-207 | Só no esquema v3 |

**Corrigido no manual nesta revisão** (afirmações que contradiziam o protótipo): os exemplos do template com furadeira, buchas e base circular (Seção 2), os passos que diziam que o dispositivo cria uma rede Wi-Fi própria (Seção 4, o do Solaris não cria), o "acionamento de atuadores" (o Solaris não tem) e o problema de "atuador não responde" (Seção 7), o "Case 3D" como se existisse (Seção 6) e a referência à Seção 4 para o endereço do servidor (agora Seção 1.2).

**Dependência de merge:** os códigos SEM-115 e SEM-116 só existem na BOM do !106. Se o manual for mesclado antes dele, a Tabela 1 cita códigos que a BOM da `dev` ainda não tem.
