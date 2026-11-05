#include <Arduino.h>
#include <Wire.h>
#include <LiquidCrystal_I2C.h>
#include <Adafruit_AHTX0.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
#include <TinyGPSPlus.h>
#include <math.h>

// Pinos do módulo GPS ligados ao ESP32
#define PIN_RX_ESP 19   // recebe do TX do GPS, ligado ao GPIO 19
#define PIN_TX_ESP 18   // transmite ao RX do GPS, ligado ao GPIO 18
#define BAUD_GPS 9600

// OLED: SDA no GPIO 16; SCK/SCL no GPIO 17
#define PIN_OLED_SDA 16
#define PIN_OLED_SCL 17
#define LARGURA_OLED 128
#define ALTURA_OLED 64

// LCD 16x2 e AHT10 no mesmo barramento I2C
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

// Limites climáticos
#define TEMP_ATENCAO 30.0
#define TEMP_GRAVE 32.0
#define UMID_ATENCAO 40.0
#define UMID_GRAVE 30.0

#define INTERVALO_LEITURA 2000
#define INTERVALO_ATUALIZACAO_TELAS 500
#define INTERVALO_PISCADA 400
#define INTERVALO_REINICIO_SENSOR 5000
#define INTERVALO_VERIFICACAO_TELAS 5000
#define INTERVALO_DADOS_GPS 3000

LiquidCrystal_I2C lcd27(ENDERECO_LCD_1, COLUNAS_LCD, LINHAS_LCD);
LiquidCrystal_I2C lcd3F(ENDERECO_LCD_2, COLUNAS_LCD, LINHAS_LCD);
LiquidCrystal_I2C* lcd = nullptr;

Adafruit_AHTX0 sensorAHT;
TinyGPSPlus gps;

TwoWire barramentoOLED = TwoWire(1);
Adafruit_SSD1306 oled(LARGURA_OLED, ALTURA_OLED, &barramentoOLED, -1);

enum EstadoClima {
  CONFORTAVEL,
  ATENCAO,
  GRAVE,
  FALHA_SENSOR
};

float temperatura = NAN;
float umidade = NAN;

bool leituraValida = false;
bool sensorDisponivel = false;
bool lcdDisponivel = false;
bool oledDisponivel = false;
bool amareloPiscando = false;
bool ledsInicializados = false;

uint8_t enderecoLCD = 0;
uint8_t enderecoOLED = 0;

EstadoClima estadoAtual = FALHA_SENSOR;
EstadoClima estadoAnteriorLED = FALHA_SENSOR;

unsigned long ultimaLeitura = 0;
unsigned long ultimaAtualizacaoTelas = 0;
unsigned long ultimaPiscada = 0;
unsigned long ultimaTentativaSensor = 0;
unsigned long ultimaVerificacaoTelas = 0;
unsigned long ultimaAtividadeGPS = 0;
unsigned long bytesGPSRecebidos = 0;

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
  return bytesGPSRecebidos > 0 &&
         millis() - ultimaAtividadeGPS <= INTERVALO_DADOS_GPS;
}

bool gpsTemPosicaoAtual() {
  return gpsRecebendoDados() &&
         gps.location.isValid() &&
         gps.location.age() < 5000;
}

void lerGPS() {
  while (Serial2.available() > 0) {
    char caractere = static_cast<char>(Serial2.read());
    ultimaAtividadeGPS = millis();
    bytesGPSRecebidos++;
    gps.encode(caractere);
  }
}

void iniciarSensor() {
  ultimaTentativaSensor = millis();
  sensorDisponivel = sensorAHT.begin(&Wire, 0, ENDERECO_AHT10);

  if (sensorDisponivel) {
    Serial.println("AHT10 inicializado em 0x38.");
  } else {
    Serial.println("AHT10 indisponivel; nova tentativa em 5 segundos.");
  }
}

void lerSensor() {
  if (!sensorDisponivel &&
      millis() - ultimaTentativaSensor >= INTERVALO_REINICIO_SENSOR) {
    iniciarSensor();
  }

  if (!sensorDisponivel) {
    leituraValida = false;
    temperatura = NAN;
    umidade = NAN;
    return;
  }

  sensors_event_t eventoUmidade;
  sensors_event_t eventoTemperatura;

  bool recebeuLeitura =
    sensorAHT.getEvent(&eventoUmidade, &eventoTemperatura);

  if (!recebeuLeitura) {
    leituraValida = false;
    sensorDisponivel = false;
    ultimaTentativaSensor = millis();
    temperatura = NAN;
    umidade = NAN;
    Serial.println("Falha na leitura do AHT10; tentando reconectar.");
    return;
  }

  temperatura = eventoTemperatura.temperature;
  umidade = eventoUmidade.relative_humidity;

  leituraValida =
    isfinite(temperatura) &&
    isfinite(umidade) &&
    umidade >= 0.0 &&
    umidade <= 100.0;

  if (!leituraValida) {
    sensorDisponivel = false;
    ultimaTentativaSensor = millis();
    temperatura = NAN;
    umidade = NAN;
    Serial.println("Leitura invalida do AHT10; tentando reconectar.");
  }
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
  if (!ledsInicializados || estadoAtual != estadoAnteriorLED) {
    ledsInicializados = true;
    estadoAnteriorLED = estadoAtual;
    ultimaPiscada = millis();
    amareloPiscando = estadoAtual == FALHA_SENSOR;
  }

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
    // Temperatura e umidade aparecem juntas na primeira linha.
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

  // A segunda linha mostra o estado climático.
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


  oled.display();
}

// Atualiza os displays separadamente da leitura do sensor.
void atualizarTelas() {
  if (millis() - ultimaAtualizacaoTelas < INTERVALO_ATUALIZACAO_TELAS) {
    return;
  }

  ultimaAtualizacaoTelas = millis();
  atualizarLCD();
  atualizarOLED();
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
    Serial.print("GPS recebe dados, aguardando posicao valida. Bytes: ");
    Serial.print(bytesGPSRecebidos);
    Serial.print(" | Frases validas: ");
    Serial.print(gps.passedChecksum());
    Serial.print(" | Frases com erro: ");
    Serial.println(gps.failedChecksum());
  } else {
    Serial.print("GPS sem dados UART recentes. Bytes recebidos desde a inicializacao: ");
    Serial.println(bytesGPSRecebidos);
  }
}

void setup() {
  Serial.begin(115200);

  // RX do ESP32 é GPIO 19; TX do ESP32 é GPIO 18,
  // conforme os fios RX e TX do módulo ligados a 18 e 19.
  Serial2.begin(BAUD_GPS, SERIAL_8N1, PIN_RX_ESP, PIN_TX_ESP);

  pinMode(PIN_LED_VERMELHO, OUTPUT);
  pinMode(PIN_LED_AMARELO, OUTPUT);
  pinMode(PIN_LED_VERDE, OUTPUT);

  Wire.begin(PIN_I2C_SDA, PIN_I2C_SCL);
  Wire.setClock(100000);

  iniciarLCD();
  iniciarSensor();

  // A API recebe SDA primeiro e SCL depois.
  barramentoOLED.begin(PIN_OLED_SDA, PIN_OLED_SCL, 100000);
  iniciarOLED();

  Serial.println("Monitor climatico iniciado.");
  Serial.println("GPS configurado para 9600 baud.");

  ultimaLeitura = millis() - INTERVALO_LEITURA;
}

void loop() {
  lerGPS();
  verificarTelas();

  if (millis() - ultimaLeitura >= INTERVALO_LEITURA) {
    ultimaLeitura = millis();

    lerSensor();
    definirEstado();
    imprimirSerial();
  }

  atualizarLEDs();
  atualizarTelas();
}
