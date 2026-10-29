#include <Arduino.h>
#include <Wire.h>
#include <Adafruit_AHTX0.h>
#include <TinyGPSPlus.h>
#include <math.h>

// LEDs
#define PIN_LED_VERMELHO 5
#define PIN_LED_AMARELO  18
#define PIN_LED_VERDE    19

// LCD I2C 20x4
// GPIO 35 é somente entrada no ESP32 clássico; por isso o SCL usa GPIO 25.
#define PIN_LCD_SDA      32
#define PIN_LCD_SCL      25
#define ENDERECO_LCD     0x27

// AHT10 em um barramento I2C separado
// GPIO 12 pode interferir na configuração de boot do ESP32 clássico.
#define PIN_AHT_SDA      14
#define PIN_AHT_SCL      27

// GPS na UART2
// TX do GPS -> GPIO 16 (RX do ESP32)
// RX do GPS -> GPIO 17 (TX do ESP32)
#define PIN_GPS_RX       16
#define PIN_GPS_TX       17

#define TEMP_ATENCAO      29.0
#define TEMP_GRAVE        32.0
#define UMID_ATENCAO      40.0
#define UMID_GRAVE        30.0

#define INTERVALO_LEITURA 2000
#define INTERVALO_LCD      500
#define INTERVALO_GPS_LCD 3000
#define INTERVALO_CHECK_LCD 500

// Barramento I2C 0 para o AHT10 e I2C 1 para o LCD
TwoWire I2C_LCD = TwoWire(1);
Adafruit_AHTX0 aht10;
TinyGPSPlus gps;
HardwareSerial SerialGPS(2);

const uint32_t BAUDS_GPS[] = {
  9600, 4800, 19200, 38400, 57600, 115200
};

uint32_t gpsBaud = 9600;

float temperatura = NAN;
float umidade = NAN;
bool sensorDisponivel = false;
bool lcdDisponivel = false;
bool mostrarLongitude = false;

String estadoClima = "FALHA DO SENSOR";

unsigned long ultimaLeitura = 0;
unsigned long ultimaAtualizacaoLCD = 0;
unsigned long ultimaTrocaGPS = 0;
unsigned long ultimoDiagnosticoGPS = 0;
unsigned long ultimaVerificacaoLCD = 0;

// Mapeamento comum do adaptador LCD com PCF8574
const uint8_t LCD_RS = 0x01;
const uint8_t LCD_EN = 0x04;
const uint8_t LCD_BACKLIGHT = 0x08;

// Escreve no adaptador I2C do LCD.
void escreverExpansor(uint8_t valor) {
  I2C_LCD.beginTransmission(ENDERECO_LCD);
  I2C_LCD.write(valor | LCD_BACKLIGHT);
  I2C_LCD.endTransmission();
}

// Pulsa o pino Enable do LCD.
void pulsarEnable(uint8_t valor) {
  escreverExpansor(valor | LCD_EN);
  delayMicroseconds(1);
  escreverExpansor(valor & ~LCD_EN);
  delayMicroseconds(50);
}

// Envia um nibble ao LCD.
void escreverNibble(uint8_t nibble, bool dado) {
  uint8_t valor = nibble | (dado ? LCD_RS : 0);
  escreverExpansor(valor);
  pulsarEnable(valor);
}

// Envia um comando ou caractere em modo de 4 bits.
void enviarLCD(uint8_t valor, bool dado) {
  escreverNibble(valor & 0xF0, dado);
  escreverNibble((valor << 4) & 0xF0, dado);
}

void comandoLCD(uint8_t comando) {
  enviarLCD(comando, false);
}

void posicionarLCD(uint8_t coluna, uint8_t linha) {
  const uint8_t deslocamento[] = {0x00, 0x40, 0x14, 0x54};
  comandoLCD(0x80 | (coluna + deslocamento[linha]));
}

void escreverLinhaLCD(uint8_t linha, String texto) {
  if (texto.length() > 20) {
    texto = texto.substring(0, 20);
  }

  while (texto.length() < 20) {
    texto += ' ';
  }

  posicionarLCD(0, linha);

  for (uint8_t i = 0; i < 20; i++) {
    enviarLCD(texto[i], true);
  }
}

// Inicializa o LCD com pulsos Enable em cada etapa.
void iniciarLCD() {
  delay(50);

  escreverNibble(0x30, false);
  delay(5);

  escreverNibble(0x30, false);
  delayMicroseconds(150);

  escreverNibble(0x30, false);
  delayMicroseconds(150);

  escreverNibble(0x20, false);
  delayMicroseconds(150);

  comandoLCD(0x28);  // Interface de 4 bits
  comandoLCD(0x08);  // Display desligado durante a configuração
  comandoLCD(0x01);  // Limpa o display
  delay(2);
  comandoLCD(0x06);  // Cursor avança após cada caractere
  comandoLCD(0x0C);  // Display ligado, cursor desligado
}

// Verifica o adaptador I2C e reinicializa o LCD após reconexão.
void verificarReconexaoLCD() {
  if (millis() - ultimaVerificacaoLCD < INTERVALO_CHECK_LCD) {
    return;
  }

  ultimaVerificacaoLCD = millis();

  I2C_LCD.beginTransmission(ENDERECO_LCD);
  bool lcdPresente = (I2C_LCD.endTransmission() == 0);

  if (!lcdPresente) {
    if (lcdDisponivel) {
      Serial.println("LCD desconectado.");
    }

    lcdDisponivel = false;
    return;
  }

  if (!lcdDisponivel) {
    Serial.println("LCD reconectado; reinicializando.");

    I2C_LCD.end();
    delay(10);
    I2C_LCD.begin(PIN_LCD_SDA, PIN_LCD_SCL, 100000);

    iniciarLCD();
    lcdDisponivel = true;
    ultimaAtualizacaoLCD = 0;
  }
}

// Procura baud rate recebendo frases GPS com checksum válido.
bool detectarBaudGPS() {
  const uint8_t quantidadeBauds =
    sizeof(BAUDS_GPS) / sizeof(BAUDS_GPS[0]);

  for (uint8_t i = 0; i < quantidadeBauds; i++) {
    uint32_t baud = BAUDS_GPS[i];

    SerialGPS.end();
    SerialGPS.begin(baud, SERIAL_8N1, PIN_GPS_RX, PIN_GPS_TX);
    delay(100);

    uint32_t bytesAntes = gps.charsProcessed();
    uint32_t frasesValidasAntes = gps.passedChecksum();
    unsigned long inicio = millis();

    while (millis() - inicio < 2500) {
      while (SerialGPS.available()) {
        gps.encode(SerialGPS.read());
      }

      delay(1);
    }

    uint32_t bytesRecebidos = gps.charsProcessed() - bytesAntes;
    uint32_t frasesValidas =
      gps.passedChecksum() - frasesValidasAntes;

    Serial.printf(
      "Baud %lu: %lu bytes, %lu frases validas\n",
      (unsigned long)baud,
      (unsigned long)bytesRecebidos,
      (unsigned long)frasesValidas
    );

    if (frasesValidas > 0) {
      gpsBaud = baud;
      Serial.printf("GPS detectado em %lu baud\n", (unsigned long)gpsBaud);
      return true;
    }
  }

  gpsBaud = 9600;
  SerialGPS.end();
  SerialGPS.begin(gpsBaud, SERIAL_8N1, PIN_GPS_RX, PIN_GPS_TX);

  Serial.println(
    "Nenhuma frase GPS valida detectada. UART mantida em 9600 baud."
  );

  return false;
}

String classificarClima() {
  if (!sensorDisponivel) {
    return "FALHA DO SENSOR";
  }

  if (temperatura >= TEMP_GRAVE || umidade < UMID_GRAVE) {
    return "GRAVE";
  }

  if (temperatura >= TEMP_ATENCAO || umidade < UMID_ATENCAO) {
    return "ATENCAO";
  }

  return "CONFORTAVEL";
}

void atualizarLEDs() {
  digitalWrite(PIN_LED_VERDE, estadoClima == "CONFORTAVEL");
  digitalWrite(PIN_LED_AMARELO, estadoClima == "ATENCAO");
  digitalWrite(PIN_LED_VERMELHO, estadoClima == "GRAVE");
}

void lerAHT10() {
  sensors_event_t eventoUmidade;
  sensors_event_t eventoTemperatura;

  sensorDisponivel = aht10.getEvent(&eventoUmidade, &eventoTemperatura);

  if (sensorDisponivel) {
    temperatura = eventoTemperatura.temperature;
    umidade = eventoUmidade.relative_humidity;

    sensorDisponivel =
      isfinite(temperatura) &&
      isfinite(umidade) &&
      temperatura >= -40.0 &&
      temperatura <= 85.0 &&
      umidade >= 0.0 &&
      umidade <= 100.0;
  }

  if (!sensorDisponivel) {
    temperatura = NAN;
    umidade = NAN;
  }

  estadoClima = classificarClima();
  atualizarLEDs();

  Serial.print("Temperatura: ");

  if (sensorDisponivel) {
    Serial.print(temperatura, 1);
    Serial.print(" C | Umidade: ");
    Serial.print(umidade, 1);
    Serial.print(" % | Estado: ");
  } else {
    Serial.print("-- | Umidade: -- | Estado: ");
  }

  Serial.println(estadoClima);
}

void processarGPS() {
  while (SerialGPS.available()) {
    gps.encode(SerialGPS.read());
  }
}

bool posicaoGPSValida() {
  return gps.location.isValid() && gps.location.age() < 5000;
}

void imprimirDiagnosticoGPS() {
  if (posicaoGPSValida()) {
    Serial.print("Latitude: ");
    Serial.print(gps.location.lat(), 6);
    Serial.print(" | Longitude: ");
    Serial.println(gps.location.lng(), 6);
  } else {
    Serial.print("GPS aguardando posicao. Baud: ");
    Serial.print(gpsBaud);
    Serial.print(" | Bytes: ");
    Serial.print(gps.charsProcessed());
    Serial.print(" | Frases validas: ");
    Serial.print(gps.passedChecksum());
    Serial.print(" | Frases com erro: ");
    Serial.println(gps.failedChecksum());
  }
}

void atualizarLCD() {
  escreverLinhaLCD(0, "MONITOR DO REFUGIO");

  if (sensorDisponivel) {
    char linhaLeitura[21];

    snprintf(
      linhaLeitura,
      sizeof(linhaLeitura),
      "T:%4.1f C UR:%2.0f%%",
      temperatura,
      umidade
    );

    escreverLinhaLCD(1, linhaLeitura);
  } else {
    escreverLinhaLCD(1, "T: --.- C UR: -- %");
  }

  escreverLinhaLCD(2, "Estado: " + estadoClima);

  if (!posicaoGPSValida()) {
    escreverLinhaLCD(3, "GPS: buscando sinal");
  } else if (mostrarLongitude) {
    char linhaGPS[21];

    snprintf(
      linhaGPS,
      sizeof(linhaGPS),
      "Lon: %.6f",
      gps.location.lng()
    );

    escreverLinhaLCD(3, linhaGPS);
  } else {
    char linhaGPS[21];

    snprintf(
      linhaGPS,
      sizeof(linhaGPS),
      "Lat: %.6f",
      gps.location.lat()
    );

    escreverLinhaLCD(3, linhaGPS);
  }

  if (millis() - ultimaTrocaGPS >= INTERVALO_GPS_LCD) {
    ultimaTrocaGPS = millis();
    mostrarLongitude = !mostrarLongitude;
  }
}

void setup() {
  Serial.begin(115200);

  pinMode(PIN_LED_VERMELHO, OUTPUT);
  pinMode(PIN_LED_AMARELO, OUTPUT);
  pinMode(PIN_LED_VERDE, OUTPUT);

  digitalWrite(PIN_LED_VERMELHO, LOW);
  digitalWrite(PIN_LED_AMARELO, LOW);
  digitalWrite(PIN_LED_VERDE, LOW);

  // Inicia o AHT10.
  Wire.begin(PIN_AHT_SDA, PIN_AHT_SCL, 100000);
  bool ahtIniciado = aht10.begin(&Wire);

  // Inicia o barramento do LCD e verifica se ele está conectado.
  I2C_LCD.begin(PIN_LCD_SDA, PIN_LCD_SCL, 100000);

  I2C_LCD.beginTransmission(ENDERECO_LCD);
  lcdDisponivel = (I2C_LCD.endTransmission() == 0);

  if (lcdDisponivel) {
    iniciarLCD();
    escreverLinhaLCD(0, "MONITOR DO REFUGIO");
    escreverLinhaLCD(1, "Iniciando sensores");
    escreverLinhaLCD(2, ahtIniciado ? "AHT10 iniciado" : "Falha no AHT10");
    escreverLinhaLCD(3, "Procurando GPS...");
  }

  Serial.println("Monitor do refugio iniciado.");
  Serial.println(
    ahtIniciado ? "AHT10 iniciado." : "Falha ao iniciar o AHT10."
  );

  // A varredura inicial do GPS pode levar até cerca de 15 segundos.
  detectarBaudGPS();

  ultimaLeitura = millis() - INTERVALO_LEITURA;
}

void loop() {
  processarGPS();
  verificarReconexaoLCD();

  if (millis() - ultimaLeitura >= INTERVALO_LEITURA) {
    ultimaLeitura = millis();
    lerAHT10();
    imprimirDiagnosticoGPS();
  }

  if (lcdDisponivel &&
      millis() - ultimaAtualizacaoLCD >= INTERVALO_LCD) {
    ultimaAtualizacaoLCD = millis();
    atualizarLCD();
  }
}