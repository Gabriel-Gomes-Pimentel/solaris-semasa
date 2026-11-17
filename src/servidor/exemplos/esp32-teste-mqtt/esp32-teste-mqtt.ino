/*
 * Teste do servidor de ingestão do Solaris com um ESP32 (card #192). NÃO é o firmware do produto: é um sketch pequeno para provar que a
 * leitura do AHT10 chega ao banco. Passo a passo: src/servidor/TESTE-COM-ESP32.md.
 *
 * Bibliotecas (Gerenciador de Bibliotecas): "PubSubClient" (Nick O'Leary) e "Adafruit AHTX0" (com a Adafruit BusIO).
 * Placa: "ESP32 Dev Module" (pacote "esp32" da Espressif).
 *
 * ATENÇÃO: este arquivo tem a senha do Wi-Fi e a CHAVE do dispositivo quando preenchido. NÃO faça commit dele preenchido.
 * Sem TLS: só para a rede local de teste. Com o servidor em produção, a conexão tem de ser MQTTS (WiFiClientSecure).
 */
#include <Adafruit_AHTX0.h>
#include <PubSubClient.h>
#include <WiFi.h>
#include <Wire.h>
#include <time.h>

// ===== EDITE AQUI ============================================================================================
const char* WIFI_SSID = "NOME-DA-REDE";
const char* WIFI_SENHA = "SENHA-DA-REDE";
const char* SERVIDOR = "192.168.0.10";           // IP do computador que roda o servidor (ipconfig)
const uint16_t PORTA = 1883;
const char* ID_DISPOSITIVO = "RC-90";            // o mesmo id cadastrado no painel
const char* CHAVE = "COLE-AQUI-A-CHAVE-GERADA-NO-PAINEL";
const unsigned long INTERVALO_MS = 30000;        // RN24: nunca menos de 30 s
#define PIN_SDA 22                               // a pinagem do protótipo físico (Tabela 13 da documentação)
#define PIN_SCL 23
// ==============================================================================================================

WiFiClient rede;
PubSubClient mqtt(rede);
Adafruit_AHTX0 aht;
bool sensorOk = false;
char topico[64];
unsigned long ultimoEnvio = 0;

void conectarWifi() {
  WiFi.mode(WIFI_STA);
  WiFi.begin(WIFI_SSID, WIFI_SENHA);
  Serial.print("Wi-Fi");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.print(" ok, IP ");
  Serial.println(WiFi.localIP());
}

// O servidor recusa data no futuro (mais de 5 min) e com mais de 7 dias: o relógio precisa estar certo (NTP).
bool horaIso(char* saida, size_t tam) {
  time_t t = time(nullptr);
  if (t < 1700000000) return false;  // ainda não sincronizou
  struct tm utc;
  gmtime_r(&t, &utc);
  strftime(saida, tam, "%Y-%m-%dT%H:%M:%SZ", &utc);
  return true;
}

void conectarMqtt() {
  while (!mqtt.connected()) {
    Serial.print("MQTT... ");
    // client id = usuário = id do dispositivo; senha = a chave. O servidor exige os três iguais ao cadastro.
    if (mqtt.connect(ID_DISPOSITIVO, ID_DISPOSITIVO, CHAVE)) {
      Serial.println("conectado");
    } else {
      // -2 = não achou o servidor (IP, porta, firewall); 4 ou 5 = chave ou id recusados (ou o IP foi bloqueado por tentativas demais)
      Serial.print("falhou, estado ");
      Serial.println(mqtt.state());
      delay(10000);  // o servidor bloqueia o endereço depois de 10 recusas em 5 min: não insista rápido
    }
  }
}

void enviarLeitura() {
  char iso[32];
  if (!horaIso(iso, sizeof(iso))) {
    Serial.println("Sem hora (NTP) ainda; não envio.");
    return;
  }
  char json[200];
  sensors_event_t umidade, temperatura;
  if (sensorOk && aht.getEvent(&umidade, &temperatura)) {
    snprintf(json, sizeof(json),
             "{\"id\":\"%s\",\"temperatura_c\":%.1f,\"umidade_pct\":%.0f,\"coletada_em\":\"%s\",\"estado_operacional\":\"em_operacao\"}",
             ID_DISPOSITIVO, temperatura.temperature, umidade.relative_humidity, iso);
  } else {
    // falha de sensor: valores nulos, nunca uma medição inventada (RN08 e RN09)
    snprintf(json, sizeof(json),
             "{\"id\":\"%s\",\"temperatura_c\":null,\"umidade_pct\":null,\"coletada_em\":\"%s\",\"estado_operacional\":\"falha_sensor\"}",
             ID_DISPOSITIVO, iso);
    sensorOk = aht.begin(&Wire);  // tenta religar o sensor
  }
  bool enviou = mqtt.publish(topico, json);
  Serial.print(enviou ? "enviado: " : "NÃO enviado: ");
  Serial.println(json);  // a chave nunca é impressa
}

void setup() {
  Serial.begin(115200);
  Wire.begin(PIN_SDA, PIN_SCL);
  sensorOk = aht.begin(&Wire);
  Serial.println(sensorOk ? "AHT10 ok" : "AHT10 NÃO encontrado (vai enviar falha_sensor)");
  snprintf(topico, sizeof(topico), "solaris/dispositivos/%s/leituras", ID_DISPOSITIVO);
  conectarWifi();
  configTime(0, 0, "pool.ntp.org", "time.google.com");
  mqtt.setServer(SERVIDOR, PORTA);
  mqtt.setBufferSize(256);
}

void loop() {
  if (WiFi.status() != WL_CONNECTED) conectarWifi();
  if (!mqtt.connected()) conectarMqtt();
  mqtt.loop();
  if (millis() - ultimoEnvio >= INTERVALO_MS || ultimoEnvio == 0) {
    ultimoEnvio = millis();
    enviarLeitura();
  }
}
