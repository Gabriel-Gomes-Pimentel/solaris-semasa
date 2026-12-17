#include <Arduino.h>
#include <DHTesp.h>
#include <Wire.h>
#include <LiquidCrystal_I2C.h>
#include <math.h>

// Sensor, botões, buzzer e LEDs separados
#define PIN_DHT              13
#define PIN_BOTAO_SILENCIAR   2
#define PIN_BOTAO_FALHA       4
#define PIN_BUZZER           15
#define PIN_LED_VERDE        14
#define PIN_LED_AMARELO      26
#define PIN_LED_VERMELHO     33

// LCD I2C 20x4
#define PIN_LCD_SDA          32
#define PIN_LCD_SCL          25
#define ENDERECO_LCD         0x27
#define COLUNAS_LCD          20
#define LINHAS_LCD            4

// Limites dos estados
#define TEMP_ATENCAO         29.0
#define TEMP_CUIDADO         32.0
#define UMID_ATENCAO         40.0
#define UMID_CUIDADO         30.0
#define INTERVALO_LEITURA  2000

// Botão com debounce de 30 ms: atualizar() devolve true só quando o botão é pressionado.
class Botao {
  private:
    uint8_t pino;
    bool leituraAnterior = false;
    bool estadoEstavel = false;
    unsigned long mudouEm = 0;

  public:
    void iniciar(uint8_t numeroPino) {
      pino = numeroPino;
      pinMode(pino, INPUT_PULLDOWN);
      estadoEstavel = digitalRead(pino);
      leituraAnterior = estadoEstavel;
    }

    bool atualizar() {
      bool leitura = digitalRead(pino);

      if (leitura != leituraAnterior) {
        leituraAnterior = leitura;
        mudouEm = millis();
      }

      if (millis() - mudouEm >= 30 && leitura != estadoEstavel) {
        estadoEstavel = leitura;
        return estadoEstavel;
      }

      return false;
    }
};

// Display LCD 20x4: reescreve só a linha que mudou.
class DisplayLCD {
  private:
    LiquidCrystal_I2C lcd;
    String linhasAtuais[LINHAS_LCD] = {"", "", "", ""};

    void escreverLinha(uint8_t linha, String texto) {
      if (texto.length() > COLUNAS_LCD) {
        texto = texto.substring(0, COLUNAS_LCD);
      }

      while (texto.length() < COLUNAS_LCD) {
        texto += " ";
      }

      if (texto != linhasAtuais[linha]) {
        lcd.setCursor(0, linha);
        lcd.print(texto);
        linhasAtuais[linha] = texto;
      }
    }

  public:
    DisplayLCD() : lcd(ENDERECO_LCD, COLUNAS_LCD, LINHAS_LCD) {}

    void iniciar() {
      Wire.begin(PIN_LCD_SDA, PIN_LCD_SCL);
      lcd.init();
      lcd.backlight();
      lcd.clear();

      lcd.setCursor(0, 0);
      lcd.print("MONITOR DO REFUGIO");
      lcd.setCursor(0, 1);
      lcd.print("LCD 20x4 iniciado");
    }

    void mostrar(String linhaTemperatura, String linhaUmidade, String linhaEstado) {
      escreverLinha(0, "MONITOR DO REFUGIO");
      escreverLinha(1, linhaTemperatura);
      escreverLinha(2, linhaUmidade);
      escreverLinha(3, linhaEstado);
    }
};

// Alarme sonoro do buzzer: guarda se o tom está ligado.
class AlarmeSonoro {
  private:
    static const unsigned int FREQUENCIA_HZ = 2000;
    uint8_t pino;
    bool ligado = false;

  public:
    void iniciar(uint8_t numeroPino) {
      pino = numeroPino;
      pinMode(pino, OUTPUT);
    }

    void ligar() {
      if (!ligado) {
        tone(pino, FREQUENCIA_HZ);
        ligado = true;
      }
    }

    void desligar() {
      noTone(pino);
      ligado = false;
    }

    bool estaLigado() const {
      return ligado;
    }
};

// LEDs verde, amarelo e vermelho; o amarelo também pisca na falha.
class SinalizadorLeds {
  private:
    bool amareloAceso = false;
    unsigned long ultimaPiscada = 0;

  public:
    void iniciar() {
      pinMode(PIN_LED_VERDE, OUTPUT);
      pinMode(PIN_LED_AMARELO, OUTPUT);
      pinMode(PIN_LED_VERMELHO, OUTPUT);
    }

    void apagar() {
      digitalWrite(PIN_LED_VERDE, LOW);
      digitalWrite(PIN_LED_AMARELO, LOW);
      digitalWrite(PIN_LED_VERMELHO, LOW);
    }

    void acenderVerde() {
      digitalWrite(PIN_LED_VERDE, HIGH);
    }

    void acenderAmarelo() {
      digitalWrite(PIN_LED_AMARELO, HIGH);
    }

    void acenderVermelho() {
      digitalWrite(PIN_LED_VERMELHO, HIGH);
    }

    void piscarAmarelo() {
      if (millis() - ultimaPiscada >= 300) {
        ultimaPiscada = millis();
        amareloAceso = !amareloAceso;
      }

      digitalWrite(PIN_LED_AMARELO, amareloAceso);
    }

    void testar() {
      digitalWrite(PIN_LED_VERDE, HIGH);
      delay(250);
      digitalWrite(PIN_LED_VERDE, LOW);

      digitalWrite(PIN_LED_AMARELO, HIGH);
      delay(250);
      digitalWrite(PIN_LED_AMARELO, LOW);

      digitalWrite(PIN_LED_VERMELHO, HIGH);
      delay(250);
      digitalWrite(PIN_LED_VERMELHO, LOW);
    }
};

// Lê o sensor, decide o estado e comanda os componentes de saída.
class MonitorClima {
  private:
    DHTesp sensor;
    Botao botaoSilenciar;
    Botao botaoFalha;
    DisplayLCD display;
    AlarmeSonoro alarme;
    SinalizadorLeds leds;

    float temperatura = NAN;
    float umidade = NAN;

    bool leituraValida = false;
    bool falhaSimulada = false;
    bool silenciadoNoCiclo = false;
    bool cicloCuidadoAnterior = false;

    unsigned long ultimaLeitura = 0;

    bool falhaAtiva() const {
      return falhaSimulada || !leituraValida;
    }

    bool estadoCuidado() const {
      return !falhaAtiva() &&
             (temperatura >= TEMP_CUIDADO || umidade < UMID_CUIDADO);
    }

    bool estadoAtencao() const {
      return !falhaAtiva() &&
             (temperatura >= TEMP_ATENCAO || umidade < UMID_ATENCAO);
    }

    void lerSensor() {
      TempAndHumidity dados = sensor.getTempAndHumidity();

      temperatura = dados.temperature;
      umidade = dados.humidity;

      leituraValida =
        isfinite(temperatura) &&
        isfinite(umidade) &&
        umidade >= 0.0 &&
        umidade <= 100.0;
    }

    void atualizarLCD() {
      char linhaTemperatura[21];
      char linhaUmidade[21];

      if (falhaAtiva()) {
        snprintf(linhaTemperatura, sizeof(linhaTemperatura),
                 "Temperatura: --.- C");
        snprintf(linhaUmidade, sizeof(linhaUmidade), "Umidade: -- %%");
      } else {
        snprintf(linhaTemperatura, sizeof(linhaTemperatura),
                 "Temperatura: %5.1f C", temperatura);
        snprintf(linhaUmidade, sizeof(linhaUmidade),
                 "Umidade: %3.0f %%", umidade);
      }

      String linhaEstado;

      if (falhaSimulada) {
        linhaEstado = "FALHA SIMULADA";
      } else if (!leituraValida) {
        linhaEstado = "FALHA DO SENSOR";
      } else if (estadoCuidado() && silenciadoNoCiclo) {
        linhaEstado = "CUIDADO: SILENCIADO";
      } else if (estadoCuidado()) {
        linhaEstado = "CUIDADO: ALARME ATIVO";
      } else if (estadoAtencao()) {
        linhaEstado = "ATENCAO";
      } else {
        linhaEstado = "CONFORTAVEL";
      }

      display.mostrar(String(linhaTemperatura), String(linhaUmidade), linhaEstado);
    }

    void imprimirLeituraSerial() {
      Serial.print("Temperatura: ");

      if (falhaAtiva()) {
        Serial.print("--");
      } else {
        Serial.print(temperatura, 1);
      }

      Serial.print(" C | Umidade: ");

      if (falhaAtiva()) {
        Serial.print("--");
      } else {
        Serial.print(umidade, 1);
      }

      Serial.print(" % | Estado: ");

      if (falhaSimulada) {
        Serial.println("FALHA SIMULADA DO SENSOR");
      } else if (!leituraValida) {
        Serial.println("FALHA NA LEITURA DO SENSOR");
      } else if (estadoCuidado()) {
        Serial.println(silenciadoNoCiclo
                       ? "CUIDADO - ALARME SILENCIADO"
                       : "CUIDADO");
      } else if (estadoAtencao()) {
        Serial.println("ATENCAO");
      } else {
        Serial.println("CONFORTAVEL");
      }
    }

    void processarBotoes() {
      if (botaoSilenciar.atualizar()) {
        if (estadoCuidado()) {
          silenciadoNoCiclo = true;
          alarme.desligar();
          Serial.println("Alarme de cuidado silenciado ate o fim deste ciclo.");
        } else {
          Serial.println("Sem alarme de cuidado ativo para silenciar.");
        }
      }

      if (botaoFalha.atualizar()) {
        falhaSimulada = !falhaSimulada;

        if (falhaSimulada) {
          Serial.println("ATENCAO: falha do sensor simulada.");
        } else {
          Serial.println("Simulacao de falha encerrada.");
        }
      }
    }

    void atualizarSaidas() {
      bool falha = falhaAtiva();
      bool cuidado = estadoCuidado();

      leds.apagar();

      if (cuidado && !cicloCuidadoAnterior) {
        silenciadoNoCiclo = false;
        Serial.println("Novo ciclo de cuidado iniciado.");
      }

      if (!cuidado && cicloCuidadoAnterior) {
        silenciadoNoCiclo = false;
        alarme.desligar();
        Serial.println("Ciclo de cuidado encerrado.");
      }

      cicloCuidadoAnterior = cuidado;

      if (falha) {
        leds.piscarAmarelo();
        alarme.desligar();
      } else if (cuidado) {
        leds.acenderVermelho();

        if (!silenciadoNoCiclo) {
          alarme.ligar();
        } else if (alarme.estaLigado()) {
          alarme.desligar();
        }
      } else {
        alarme.desligar();

        if (estadoAtencao()) {
          leds.acenderAmarelo();
        } else {
          leds.acenderVerde();
        }
      }

      atualizarLCD();
    }

  public:
    void iniciar() {
      Serial.begin(115200);
      Serial.println("Monitor do refugio iniciado.");

      leds.iniciar();
      alarme.iniciar(PIN_BUZZER);

      botaoSilenciar.iniciar(PIN_BOTAO_SILENCIAR);
      botaoFalha.iniciar(PIN_BOTAO_FALHA);

      display.iniciar();

      sensor.setup(PIN_DHT, DHTesp::DHT22);
      leds.testar();

      ultimaLeitura = millis() - INTERVALO_LEITURA;
    }

    void atualizar() {
      processarBotoes();

      if (millis() - ultimaLeitura >= INTERVALO_LEITURA) {
        ultimaLeitura = millis();
        lerSensor();
        imprimirLeituraSerial();
      }

      atualizarSaidas();
    }
};

MonitorClima monitor;

void setup() {
  monitor.iniciar();
}

void loop() {
  monitor.atualizar();
}
