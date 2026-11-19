#include <Arduino.h>
#include <Wire.h>
#include <LiquidCrystal_I2C.h>
#include <Adafruit_AHTX0.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
#include <TinyGPSPlus.h>
#include <math.h>
#include <WiFi.h>
#include <PubSubClient.h>
#include <time.h>
#include <string.h>

// Os valores vêm do mqtt_config.h (copie o mqtt_config.example.h; o Git ignora o mqtt_config.h).
// NÃO escreva a senha do Wi-Fi nem a chave do dispositivo neste arquivo: ele vai para o repositório.
#if __has_include("mqtt_config.h")
  #include "mqtt_config.h"
#else
  #define WIFI_SSID ""
  #define WIFI_PASSWORD ""
  #define MQTT_BROKER_HOST ""
  #define MQTT_BROKER_PORT 1883
  #define MQTT_DEVICE_ID ""
  #define MQTT_DEVICE_TOKEN ""
  #define MQTT_TOPIC_PREFIX "solaris/dispositivos"
  #define FUSO_HORARIO "BRT3"
#endif

// GPS: TX do módulo vai ao RX do ESP32 (GPIO 19);
// RX do módulo vai ao TX do ESP32 (GPIO 18).
#define PIN_RX_ESP 19
#define PIN_TX_ESP 18
#define BAUD_GPS 9600

// OLED: SDA no GPIO 16; SCL/SCK no GPIO 17.
#define PIN_OLED_SDA 16
#define PIN_OLED_SCL 17
#define LARGURA_OLED 128
#define ALTURA_OLED 64

// LCD 16x2 e AHT10 compartilham o barramento I2C.
#define PIN_I2C_SDA 22
#define PIN_I2C_SCL 23
#define COLUNAS_LCD 16
#define LINHAS_LCD 2

#define ENDERECO_AHT10 0x38
#define ENDERECO_LCD_1 0x27
#define ENDERECO_LCD_2 0x3F
#define ENDERECO_OLED_1 0x3C
#define ENDERECO_OLED_2 0x3D

// LEDs
#define PIN_LED_VERMELHO 15
#define PIN_LED_AMARELO 2
#define PIN_LED_VERDE 4

// Botão entre GPIO 27 e GND, usando o pull-up interno.
#define PIN_ENTRADA_BOOLEANA 27
#define INTERVALO_DEBOUNCE 50

// Limites climáticos
#define TEMP_ATENCAO 29.0
#define TEMP_GRAVE 32.0
#define UMID_ATENCAO 40.0
#define UMID_GRAVE 30.0

#define INTERVALO_LEITURA 2000
#define INTERVALO_PISCADA 400
#define INTERVALO_REINICIO_SENSOR 5000
#define INTERVALO_VERIFICACAO_TELAS 5000
#define INTERVALO_RECONEXAO_WIFI 10000
#define INTERVALO_RECONEXAO_MQTT 5000
#define INTERVALO_PUBLICACAO_MQTT 30000

LiquidCrystal_I2C lcd27(ENDERECO_LCD_1, COLUNAS_LCD, LINHAS_LCD);
LiquidCrystal_I2C lcd3F(ENDERECO_LCD_2, COLUNAS_LCD, LINHAS_LCD);
LiquidCrystal_I2C* lcd = nullptr;

Adafruit_AHTX0 sensorAHT;
TinyGPSPlus gps;
WiFiClient clienteWiFi;
PubSubClient clienteMQTT(clienteWiFi);

TwoWire barramentoOLED = TwoWire(1);
Adafruit_SSD1306 oled(LARGURA_OLED, ALTURA_OLED, &barramentoOLED, -1);

enum EstadoClima {
  CONFORTAVEL,
  ATENCAO,
  GRAVE,
  FALHA_SENSOR
};

class EntradaBooleana {
  private:
    uint8_t pino;
    bool leituraBrutaAnterior = HIGH;
    bool estadoEstavel = false;
    unsigned long instanteMudanca = 0;

  public:
    void iniciar(uint8_t numeroPino) {
      pino = numeroPino;
      pinMode(pino, INPUT_PULLUP);
      leituraBrutaAnterior = digitalRead(pino);
      estadoEstavel = (leituraBrutaAnterior == LOW);
      instanteMudanca = millis();
    }

    // Só confirma a mudança depois do intervalo de debounce.
    bool atualizar(bool& valorEstavel) {
      bool leituraBruta = digitalRead(pino);

      if (leituraBruta != leituraBrutaAnterior) {
        leituraBrutaAnterior = leituraBruta;
        instanteMudanca = millis();
      }

      if (millis() - instanteMudanca < INTERVALO_DEBOUNCE) {
        return false;
      }

      bool novoEstado = (leituraBrutaAnterior == LOW);
      if (novoEstado == estadoEstavel) {
        return false;
      }

      estadoEstavel = novoEstado;
      valorEstavel = estadoEstavel;
      return true;
    }
};

EntradaBooleana entradaBooleana;
bool entradaAtiva = false;

float temperatura = NAN;
float umidade = NAN;

bool leituraValida = false;
bool sensorDisponivel = false;
bool lcdDisponivel = false;
bool oledDisponivel = false;
bool amareloPiscando = false;

uint8_t enderecoLCD = 0;
uint8_t enderecoOLED = 0;

EstadoClima estadoAtual = FALHA_SENSOR;

unsigned long ultimaLeitura = 0;
unsigned long ultimaPiscada = 0;
unsigned long ultimaTentativaSensor = 0;
unsigned long ultimaVerificacaoTelas = 0;
unsigned long ultimaTentativaWiFi = 0;
unsigned long ultimaTentativaMQTT = 0;
unsigned long ultimaPublicacaoMQTT = 0;

bool configuracaoNTPIniciada = false;
bool mensagemConfiguracaoMQTTExibida = false;
bool tentativaWiFiIniciada = false;
bool wifiConectadoAnterior = false;

void atualizarOLED();

bool dispositivoPresente(TwoWire& barramento, uint8_t endereco) {
  barramento.beginTransmission(endereco);
  return barramento.endTransmission() == 0;
}

uint8_t encontrarEndereco(
  TwoWire& barramento,
  uint8_t endereco1,
  uint8_t endereco2
) {
  if (dispositivoPresente(barramento, endereco1)) {
    return endereco1;
  }

  if (dispositivoPresente(barramento, endereco2)) {
    return endereco2;
  }

  return 0;
}

const char* nomeEstado() {
  switch (estadoAtual) {
    case CONFORTAVEL: return "CONFORTAVEL";
    case ATENCAO:     return "ATENCAO";
    case GRAVE:       return "GRAVE";
    default:          return "FALHA SENSOR";
  }
}

bool gpsRecebendoDados() {
  return gps.charsProcessed() > 20;
}

bool gpsTemPosicaoAtual() {
  return gps.location.isValid() &&
         gps.location.age() < 5000 &&
         isfinite(gps.location.lat()) &&
         isfinite(gps.location.lng());
}

void lerGPS() {
  while (Serial2.available() > 0) {
    gps.encode(Serial2.read());
  }
}

bool configuracaoMQTTValida() {
  return strlen(WIFI_SSID) > 0 &&
         strlen(MQTT_BROKER_HOST) > 0 &&
         strlen(MQTT_DEVICE_ID) > 0;
}

void iniciarRelogioNTP() {
  if (!configuracaoNTPIniciada) {
    configTzTime(FUSO_HORARIO, "pool.ntp.org", "time.google.com");
    configuracaoNTPIniciada = true;
    Serial.println("Sincronizacao do relogio via NTP solicitada.");
  }
}

void manterConexaoWiFi() {
  if (!configuracaoMQTTValida()) {
    if (!mensagemConfiguracaoMQTTExibida) {
      Serial.println(
        "MQTT desativado: crie o mqtt_config.h (copie o mqtt_config.example.h)."
      );
      mensagemConfiguracaoMQTTExibida = true;
    }
    return;
  }

  if (WiFi.status() == WL_CONNECTED) {
    if (!wifiConectadoAnterior) {
      wifiConectadoAnterior = true;
      Serial.print("Wi-Fi conectado. IP: ");
      Serial.println(WiFi.localIP());
    }

    iniciarRelogioNTP();
    return;
  }

  if (wifiConectadoAnterior) {
    wifiConectadoAnterior = false;
    Serial.println("Wi-Fi desconectado; tentando reconectar.");
  }

  if ((!tentativaWiFiIniciada || WiFi.status() == WL_DISCONNECTED) &&
      millis() - ultimaTentativaWiFi >= INTERVALO_RECONEXAO_WIFI) {
    ultimaTentativaWiFi = millis();
    tentativaWiFiIniciada = true;

    Serial.println("Tentando conectar ao Wi-Fi...");
    WiFi.mode(WIFI_STA);
    WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
  }
}

void manterConexaoMQTT() {
  if (WiFi.status() != WL_CONNECTED) {
    return;
  }

  if (clienteMQTT.connected() ||
      millis() - ultimaTentativaMQTT < INTERVALO_RECONEXAO_MQTT) {
    return;
  }

  ultimaTentativaMQTT = millis();
  clienteMQTT.setServer(MQTT_BROKER_HOST, MQTT_BROKER_PORT);
  clienteMQTT.setKeepAlive(30);
  clienteMQTT.setSocketTimeout(2);

  Serial.print("Conectando ao broker MQTT ");
  Serial.print(MQTT_BROKER_HOST);
  Serial.print(":");
  Serial.println(MQTT_BROKER_PORT);

  // Servidor do Solaris (src/servidor): usuário e client id = id do dispositivo (RC-NN), senha = a chave gerada no painel.
  // O servidor recusa chave errada, revogada ou client id diferente do usuário.
  // Token vazio: conecta sem autenticação (só serve para um broker de teste sem login; o servidor do Solaris recusa).
  bool conectado;

  if (strlen(MQTT_DEVICE_TOKEN) > 0) {
    conectado = clienteMQTT.connect(
      MQTT_DEVICE_ID,
      MQTT_DEVICE_ID,
      MQTT_DEVICE_TOKEN
    );
  } else {
    conectado = clienteMQTT.connect(MQTT_DEVICE_ID);
  }

  if (conectado) {
    Serial.println("Conectado ao broker MQTT.");
  } else {
    Serial.print("Falha MQTT, codigo: ");
    Serial.println(clienteMQTT.state());
  }
}

bool obterDataHoraISO8601(char* destino, size_t tamanho) {
  struct tm horarioLocal;

  if (!getLocalTime(&horarioLocal, 50) || horarioLocal.tm_year < 125) {
    return false;
  }

  char dataHoraSemSeparador[26];

  if (strftime(
        dataHoraSemSeparador,
        sizeof(dataHoraSemSeparador),
        "%Y-%m-%dT%H:%M:%S%z",
        &horarioLocal
      ) == 0) {
    return false;
  }

  size_t comprimento = strlen(dataHoraSemSeparador);

  if (comprimento < 5 || tamanho < comprimento + 2) {
    return false;
  }

  // Converte, por exemplo, -0300 para -03:00.
  snprintf(
    destino,
    tamanho,
    "%.*s%c%c%c:%c%c",
    static_cast<int>(comprimento - 5),
    dataHoraSemSeparador,
    dataHoraSemSeparador[comprimento - 5],
    dataHoraSemSeparador[comprimento - 4],
    dataHoraSemSeparador[comprimento - 3],
    dataHoraSemSeparador[comprimento - 2],
    dataHoraSemSeparador[comprimento - 1]
  );

  return true;
}

void publicarTelemetriaMQTT() {
  if (!clienteMQTT.connected() ||
      millis() - ultimaPublicacaoMQTT < INTERVALO_PUBLICACAO_MQTT) {
    return;
  }

  char coletadaEm[32];

  if (!obterDataHoraISO8601(coletadaEm, sizeof(coletadaEm))) {
    Serial.println("Publicacao MQTT aguardando sincronizacao do horario.");
    return;
  }

  char topico[128];

  snprintf(
    topico,
    sizeof(topico),
    "%s/%s/leituras",
    MQTT_TOPIC_PREFIX,
    MQTT_DEVICE_ID
  );

  char payload[256];

  if (leituraValida) {
    snprintf(
      payload,
      sizeof(payload),
      "{\"id\":\"%s\",\"temperatura_c\":%.2f,"
      "\"umidade_pct\":%.2f,\"coletada_em\":\"%s\","
      "\"estado_operacional\":\"em_operacao\"}",
      MQTT_DEVICE_ID,
      temperatura,
      umidade,
      coletadaEm
    );
  } else {
    snprintf(
      payload,
      sizeof(payload),
      "{\"id\":\"%s\",\"temperatura_c\":null,"
      "\"umidade_pct\":null,\"coletada_em\":\"%s\","
      "\"estado_operacional\":\"falha_sensor\"}",
      MQTT_DEVICE_ID,
      coletadaEm
    );
  }

  if (clienteMQTT.publish(topico, payload, false)) {
    ultimaPublicacaoMQTT = millis();

    Serial.print("MQTT publicado em ");
    Serial.print(topico);
    Serial.print(": ");
    Serial.println(payload);
  } else {
    Serial.println("Falha ao publicar telemetria MQTT.");
  }
}

void atualizarEntradaBooleana() {
  bool novoEstado;

  if (entradaBooleana.atualizar(novoEstado)) {
    entradaAtiva = novoEstado;

    Serial.print("Entrada booleana estabilizada: ");
    Serial.println(entradaAtiva ? "true (pressionada)" : "false (solta)");

    atualizarOLED();
  }
}

void iniciarSensor() {
  ultimaTentativaSensor = millis();
  sensorDisponivel = sensorAHT.begin(&Wire, 0, ENDERECO_AHT10);

  if (sensorDisponivel) {
    Serial.println("AHT10 inicializado em 0x38.");
  } else {
    Serial.println("Falha ao inicializar o AHT10.");
  }
}

void lerSensor() {
  if (!sensorDisponivel &&
      millis() - ultimaTentativaSensor >= INTERVALO_REINICIO_SENSOR) {
    iniciarSensor();
  }

  if (!sensorDisponivel) {
    leituraValida = false;
    return;
  }

  sensors_event_t eventoUmidade;
  sensors_event_t eventoTemperatura;

  bool recebeuLeitura =
    sensorAHT.getEvent(&eventoUmidade, &eventoTemperatura);

  if (!recebeuLeitura) {
    leituraValida = false;
    sensorDisponivel = false;
    Serial.println("AHT10 detectado, mas a leitura falhou.");
    return;
  }

  temperatura = eventoTemperatura.temperature;
  umidade = eventoUmidade.relative_humidity;

  leituraValida =
    isfinite(temperatura) &&
    temperatura >= -40.0 &&
    temperatura <= 80.0 &&
    isfinite(umidade) &&
    umidade >= 0.0 &&
    umidade <= 100.0;
}

void definirEstado() {
  if (!leituraValida) {
    estadoAtual = FALHA_SENSOR;
  } else if (temperatura >= TEMP_GRAVE || umidade < UMID_GRAVE) {
    estadoAtual = GRAVE;
  } else if (temperatura >= TEMP_ATENCAO ||
             umidade < UMID_ATENCAO) {
    estadoAtual = ATENCAO;
  } else {
    estadoAtual = CONFORTAVEL;
  }
}

void atualizarLEDs() {
  digitalWrite(PIN_LED_VERDE, LOW);
  digitalWrite(PIN_LED_AMARELO, LOW);
  digitalWrite(PIN_LED_VERMELHO, LOW);

  switch (estadoAtual) {
    case CONFORTAVEL:
      digitalWrite(PIN_LED_VERDE, HIGH);
      break;

    case ATENCAO:
      digitalWrite(PIN_LED_AMARELO, HIGH);
      break;

    case GRAVE:
      digitalWrite(PIN_LED_VERMELHO, HIGH);
      break;

    case FALHA_SENSOR:
      if (millis() - ultimaPiscada >= INTERVALO_PISCADA) {
        ultimaPiscada = millis();
        amareloPiscando = !amareloPiscando;
      }

      digitalWrite(PIN_LED_AMARELO, amareloPiscando);
      break;
  }
}

void iniciarLCD() {
  enderecoLCD = encontrarEndereco(Wire, ENDERECO_LCD_1, ENDERECO_LCD_2);

  if (enderecoLCD == 0) {
    lcdDisponivel = false;
    lcd = nullptr;
    Serial.println("LCD nao encontrado em 0x27 ou 0x3F.");
    return;
  }

  lcd = (enderecoLCD == ENDERECO_LCD_1) ? &lcd27 : &lcd3F;

  lcd->init();
  lcd->backlight();
  lcd->clear();

  lcdDisponivel = true;

  Serial.print("LCD 16x2 encontrado em 0x");
  Serial.println(enderecoLCD, HEX);
}

void escreverLinhaLCD(uint8_t linha, const char* texto) {
  if (!lcdDisponivel || lcd == nullptr) {
    return;
  }

  char buffer[COLUNAS_LCD + 1];
  snprintf(buffer, sizeof(buffer), "%-16.16s", texto);

  lcd->setCursor(0, linha);
  lcd->print(buffer);
}

void atualizarLCD() {
  if (!lcdDisponivel) {
    return;
  }

  char linha[COLUNAS_LCD + 1];

  if (leituraValida) {
    snprintf(
      linha,
      sizeof(linha),
      "T:%4.1fC U:%2.0f%%",
      temperatura,
      umidade
    );

    escreverLinhaLCD(0, linha);
  } else {
    escreverLinhaLCD(0, "T:--.-C U:--%");
  }

  escreverLinhaLCD(1, nomeEstado());
}

void iniciarOLED() {
  enderecoOLED =
    encontrarEndereco(barramentoOLED, ENDERECO_OLED_1, ENDERECO_OLED_2);

  if (enderecoOLED == 0) {
    oledDisponivel = false;
    Serial.println("OLED nao encontrado em 0x3C ou 0x3D.");
    return;
  }

  oledDisponivel = oled.begin(
    SSD1306_SWITCHCAPVCC,
    enderecoOLED,
    true,
    false
  );

  if (!oledDisponivel) {
    Serial.println("Falha ao inicializar o OLED SSD1306.");
    return;
  }

  oled.clearDisplay();
  oled.display();

  Serial.print("OLED encontrado em 0x");
  Serial.println(enderecoOLED, HEX);
}

void desenharRosto() {
  oled.drawCircle(64, 30, 13, SSD1306_WHITE);

  if (estadoAtual == FALHA_SENSOR) {
    oled.drawLine(57, 24, 61, 28, SSD1306_WHITE);
    oled.drawLine(61, 24, 57, 28, SSD1306_WHITE);
    oled.drawLine(67, 24, 71, 28, SSD1306_WHITE);
    oled.drawLine(71, 24, 67, 28, SSD1306_WHITE);
    oled.drawLine(59, 36, 69, 36, SSD1306_WHITE);
    return;
  }

  oled.fillCircle(59, 27, 2, SSD1306_WHITE);
  oled.fillCircle(69, 27, 2, SSD1306_WHITE);

  if (estadoAtual == CONFORTAVEL) {
    oled.drawLine(57, 34, 60, 37, SSD1306_WHITE);
    oled.drawLine(60, 37, 68, 37, SSD1306_WHITE);
    oled.drawLine(68, 37, 71, 34, SSD1306_WHITE);
  } else if (estadoAtual == ATENCAO) {
    oled.drawLine(58, 36, 70, 36, SSD1306_WHITE);
  } else {
    oled.drawLine(57, 37, 60, 34, SSD1306_WHITE);
    oled.drawLine(60, 34, 68, 34, SSD1306_WHITE);
    oled.drawLine(68, 34, 71, 37, SSD1306_WHITE);
  }
}

void atualizarOLED() {
  if (!oledDisponivel) {
    return;
  }

  oled.clearDisplay();
  oled.setTextColor(SSD1306_WHITE);
  oled.setTextSize(1);

  oled.setCursor(0, 0);

  if (leituraValida) {
    oled.print("T:");
    oled.print(temperatura, 1);
    oled.print("C U:");
    oled.print(umidade, 0);
    oled.print("%");
  } else {
    oled.print("Falha AHT10");
  }

  desenharRosto();

  oled.setCursor(0, 46);
  oled.print(nomeEstado());

  oled.setCursor(0, 56);
  oled.print("ENTRADA: ");
  oled.print(entradaAtiva ? "ON" : "OFF");

  oled.display();
}

void verificarTelas() {
  if (millis() - ultimaVerificacaoTelas < INTERVALO_VERIFICACAO_TELAS) {
    return;
  }

  ultimaVerificacaoTelas = millis();

  if (enderecoLCD == 0 ||
      !dispositivoPresente(Wire, enderecoLCD)) {
    lcdDisponivel = false;
    iniciarLCD();
  }

  if (enderecoOLED == 0 ||
      !dispositivoPresente(barramentoOLED, enderecoOLED)) {
    oledDisponivel = false;
    iniciarOLED();
  }
}

void imprimirSerial() {
  if (leituraValida) {
    Serial.print("Temperatura: ");
    Serial.print(temperatura, 2);
    Serial.print(" C | Umidade: ");
    Serial.print(umidade, 2);
    Serial.print(" % | Estado: ");
    Serial.println(nomeEstado());
  } else {
    Serial.println("Falha na leitura do AHT10.");
  }

  if (gpsTemPosicaoAtual()) {
    Serial.print("GPS: ");
    Serial.print(gps.location.lat(), 6);
    Serial.print(", ");
    Serial.println(gps.location.lng(), 6);
  } else if (gpsRecebendoDados()) {
    Serial.println("GPS recebe dados, aguardando posicao valida.");
  } else {
    Serial.print("GPS sem dados UART. Caracteres recebidos: ");
    Serial.println(gps.charsProcessed());
  }
}

void setup() {
  Serial.begin(115200);

  pinMode(PIN_LED_VERMELHO, OUTPUT);
  pinMode(PIN_LED_AMARELO, OUTPUT);
  pinMode(PIN_LED_VERDE, OUTPUT);

  entradaBooleana.iniciar(PIN_ENTRADA_BOOLEANA);
  entradaAtiva = (digitalRead(PIN_ENTRADA_BOOLEANA) == LOW);

  Serial2.begin(
    BAUD_GPS,
    SERIAL_8N1,
    PIN_RX_ESP,
    PIN_TX_ESP
  );

  Wire.begin(PIN_I2C_SDA, PIN_I2C_SCL);
  Wire.setClock(100000);

  iniciarLCD();
  iniciarSensor();

  barramentoOLED.begin(PIN_OLED_SDA, PIN_OLED_SCL, 100000);
  iniciarOLED();

  Serial.println("Monitor climatico iniciado.");
  Serial.println("GPS configurado para 9600 baud.");
  Serial.print("Entrada booleana no GPIO ");
  Serial.println(PIN_ENTRADA_BOOLEANA);

  clienteMQTT.setBufferSize(256);

  ultimaTentativaWiFi = millis() - INTERVALO_RECONEXAO_WIFI;
  ultimaTentativaMQTT = millis() - INTERVALO_RECONEXAO_MQTT;
  ultimaPublicacaoMQTT = millis();
  ultimaLeitura = millis() - INTERVALO_LEITURA;
}

void loop() {
  lerGPS();
  atualizarEntradaBooleana();

  manterConexaoWiFi();
  manterConexaoMQTT();

  clienteMQTT.loop();
  publicarTelemetriaMQTT();
  verificarTelas();

  if (millis() - ultimaLeitura >= INTERVALO_LEITURA) {
    ultimaLeitura = millis();

    lerSensor();
    definirEstado();
    imprimirSerial();
    atualizarLCD();
    atualizarOLED();
  }

  atualizarLEDs();
}