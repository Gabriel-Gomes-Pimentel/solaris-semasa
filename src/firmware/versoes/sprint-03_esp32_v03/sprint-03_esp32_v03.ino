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

// Convenção de nomes: constantes em MAIÚSCULAS com a unidade no final
// (_MS milissegundos, _S segundos, _C graus Celsius, _PCT porcentagem, _HZ hertz);
// variáveis e funções em camelCase, funções com verbo + objeto.

// Monitor serial
#define BAUD_RATE_SERIAL 115200

// GPS: TX do módulo vai ao RX do ESP32 (GPIO 19);
// RX do módulo vai ao TX do ESP32 (GPIO 18).
#define PIN_GPS_RX_ESP 19
#define PIN_GPS_TX_ESP 18
#define BAUD_RATE_GPS 9600
#define MINIMO_CARACTERES_GPS_RECEBIDOS 20
#define IDADE_MAXIMA_POSICAO_GPS_MS 5000

// OLED: SDA no GPIO 16; SCL/SCK no GPIO 17.
#define PIN_OLED_SDA 16
#define PIN_OLED_SCL 17
#define LARGURA_OLED_PX 128
#define ALTURA_OLED_PX 64

// LCD 16x2 e AHT10 compartilham o barramento I2C.
#define PIN_I2C_SDA 22
#define PIN_I2C_SCL 23
#define FREQUENCIA_I2C_HZ 100000
#define COLUNAS_LCD 16
#define LINHAS_LCD 2

#define ENDERECO_AHT10 0x38
#define ENDERECO_LCD_PRINCIPAL 0x27
#define ENDERECO_LCD_ALTERNATIVO 0x3F
#define ENDERECO_OLED_PRINCIPAL 0x3C
#define ENDERECO_OLED_ALTERNATIVO 0x3D

// LEDs
#define PIN_LED_VERMELHO 15
#define PIN_LED_AMARELO 2
#define PIN_LED_VERDE 4

// Botão entre GPIO 27 e GND, usando o pull-up interno.
#define PIN_BOTAO 27
#define TEMPO_DEBOUNCE_BOTAO_MS 50

// Limites climáticos
#define TEMPERATURA_ATENCAO_C 29.0
#define TEMPERATURA_GRAVE_C 32.0
#define UMIDADE_ATENCAO_PCT 40.0
#define UMIDADE_GRAVE_PCT 30.0

// Faixa em que a leitura do AHT10 é considerada válida
#define TEMPERATURA_MINIMA_VALIDA_C -40.0
#define TEMPERATURA_MAXIMA_VALIDA_C 80.0
#define UMIDADE_MINIMA_VALIDA_PCT 0.0
#define UMIDADE_MAXIMA_VALIDA_PCT 100.0

#define INTERVALO_LEITURA_MS 2000
#define INTERVALO_PISCADA_LED_MS 400
#define INTERVALO_REINICIO_SENSOR_MS 5000
#define INTERVALO_VERIFICACAO_TELAS_MS 5000
#define INTERVALO_RECONEXAO_WIFI_MS 10000
#define INTERVALO_RECONEXAO_MQTT_MS 5000
#define INTERVALO_PUBLICACAO_MQTT_MS 30000
#define INTERVALO_MINIMO_ENVIO_IMEDIATO_MS 3000   // protege o limite de 20 mensagens por minuto do servidor
#define VALIDADE_CONFIRMACAO_SERVIDOR_MS 60000

// MQTT
#define KEEPALIVE_MQTT_S 30
#define TIMEOUT_SOCKET_MQTT_S 2
#define TAMANHO_BUFFER_MQTT_BYTES 256

LiquidCrystal_I2C lcdNoEndereco0x27(ENDERECO_LCD_PRINCIPAL, COLUNAS_LCD, LINHAS_LCD);
LiquidCrystal_I2C lcdNoEndereco0x3F(ENDERECO_LCD_ALTERNATIVO, COLUNAS_LCD, LINHAS_LCD);
LiquidCrystal_I2C* lcdEmUso = nullptr;

Adafruit_AHTX0 sensorAHT10;
TinyGPSPlus receptorGPS;
WiFiClient clienteWiFi;
PubSubClient clienteMQTT(clienteWiFi);

TwoWire barramentoOLED = TwoWire(1);
Adafruit_SSD1306 telaOLED(LARGURA_OLED_PX, ALTURA_OLED_PX, &barramentoOLED, -1);

// Situação climática do refúgio, usada nos LEDs, nas telas e no envio MQTT.
enum EstadoClima {
  CONFORTAVEL,
  ATENCAO,
  GRAVE,
  FALHA_SENSOR
};

// Botão com debounce: ignora o ruído do contato e só confirma uma mudança
// depois que a leitura fica estável por TEMPO_DEBOUNCE_BOTAO_MS.
class BotaoComDebounce {
  private:
    uint8_t pino;
    bool leituraBrutaAnterior = HIGH;
    bool estadoEstavel = false;
    unsigned long instanteMudancaMs = 0;

  public:
    // Configura o pino com pull-up interno e registra o estado inicial.
    // Parâmetro: numeroPino, o GPIO onde o botão está ligado.
    void iniciar(uint8_t numeroPino) {
      pino = numeroPino;
      pinMode(pino, INPUT_PULLUP);
      leituraBrutaAnterior = digitalRead(pino);
      estadoEstavel = (leituraBrutaAnterior == LOW);
      instanteMudancaMs = millis();
    }

    // Lê o pino e só confirma a mudança depois do intervalo de debounce.
    // Parâmetro: valorEstavel recebe true (pressionado) ou false (solto) quando há mudança.
    // Retorno: true se o estado estável mudou nesta chamada; false caso contrário.
    bool detectarMudancaConfirmada(bool& valorEstavel) {
      bool leituraBruta = digitalRead(pino);

      if (leituraBruta != leituraBrutaAnterior) {
        leituraBrutaAnterior = leituraBruta;
        instanteMudancaMs = millis();
      }

      if (millis() - instanteMudancaMs < TEMPO_DEBOUNCE_BOTAO_MS) {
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

BotaoComDebounce botao;
bool botaoPressionado = false;

float temperaturaC = NAN;
float umidadePct = NAN;

bool leituraValida = false;
bool sensorDisponivel = false;
bool lcdDisponivel = false;
bool oledDisponivel = false;
bool ledAmareloAceso = false;

uint8_t enderecoI2CDoLCD = 0;
uint8_t enderecoI2CDoOLED = 0;

EstadoClima estadoClimaAtual = FALHA_SENSOR;

unsigned long instanteUltimaLeituraMs = 0;
unsigned long instanteUltimaPiscadaMs = 0;
unsigned long instanteUltimaTentativaSensorMs = 0;
unsigned long instanteUltimaVerificacaoTelasMs = 0;
unsigned long instanteUltimaTentativaWiFiMs = 0;
unsigned long instanteUltimaTentativaMQTTMs = 0;
unsigned long instanteUltimaPublicacaoMQTTMs = 0;
unsigned long instanteUltimaConfirmacaoServidorMs = 0;

// Botão pressionado: pede o envio da leitura agora, sem esperar o intervalo de 30 s.
bool envioImediatoSolicitado = false;
bool servidorJaConfirmou = false;

bool sincronizacaoNTPSolicitada = false;
bool avisoMQTTDesativadoExibido = false;
bool algumaTentativaWiFiFeita = false;
bool wifiEstavaConectado = false;

// Declaração antecipada: atualizarBotao() redesenha o OLED antes da definição abaixo.
void atualizarTelaOLED();

// Verifica se existe algum dispositivo respondendo em um endereço I2C.
// Parâmetros: barramento (Wire ou barramentoOLED) e endereco (7 bits).
// Retorno: true se o dispositivo respondeu (ACK); false caso contrário.
bool dispositivoRespondeNoBarramento(TwoWire& barramento, uint8_t endereco) {
  barramento.beginTransmission(endereco);
  return barramento.endTransmission() == 0;
}

// Procura um componente I2C em dois endereços possíveis (principal e alternativo).
// Parâmetros: barramento onde procurar, endereco principal e endereco alternativo.
// Retorno: o primeiro endereço que respondeu, ou 0 se nenhum respondeu.
uint8_t encontrarEnderecoI2C(
  TwoWire& barramento,
  uint8_t enderecoPrincipal,
  uint8_t enderecoAlternativo
) {
  if (dispositivoRespondeNoBarramento(barramento, enderecoPrincipal)) {
    return enderecoPrincipal;
  }

  if (dispositivoRespondeNoBarramento(barramento, enderecoAlternativo)) {
    return enderecoAlternativo;
  }

  return 0;
}

// Converte o estado climático atual em texto para as telas e o monitor serial.
// Retorno: o nome do estado (ex.: "ATENCAO"), em texto fixo.
const char* obterNomeDoEstado() {
  switch (estadoClimaAtual) {
    case CONFORTAVEL: return "CONFORTAVEL";
    case ATENCAO:     return "ATENCAO";
    case GRAVE:       return "GRAVE";
    default:          return "FALHA SENSOR";
  }
}

// Indica se o módulo GPS está enviando dados pela UART (mesmo sem posição).
// Retorno: true se já chegaram caracteres suficientes; false caso contrário.
bool gpsEstaRecebendoDados() {
  return receptorGPS.charsProcessed() > MINIMO_CARACTERES_GPS_RECEBIDOS;
}

// Indica se o GPS tem uma posição válida e recente.
// Retorno: true se a latitude e a longitude são válidas e têm menos de IDADE_MAXIMA_POSICAO_GPS_MS.
bool gpsTemPosicaoAtual() {
  return receptorGPS.location.isValid() &&
         receptorGPS.location.age() < IDADE_MAXIMA_POSICAO_GPS_MS &&
         isfinite(receptorGPS.location.lat()) &&
         isfinite(receptorGPS.location.lng());
}

// Passa para o decodificador NMEA os bytes que o módulo GPS enviou.
// Sem parâmetros e sem retorno; atualiza o receptorGPS.
void lerDadosDoGPS() {
  while (Serial2.available() > 0) {
    receptorGPS.encode(Serial2.read());
  }
}

// Confere se o mqtt_config.h foi preenchido (Wi-Fi, servidor e id do dispositivo).
// Retorno: true se a configuração mínima existe; false se o MQTT deve ficar desativado.
bool configuracaoMQTTValida() {
  return strlen(WIFI_SSID) > 0 &&
         strlen(MQTT_BROKER_HOST) > 0 &&
         strlen(MQTT_DEVICE_ID) > 0;
}

// Pede a sincronização do relógio por NTP, uma única vez (precisa do horário para o coletada_em).
// Sem parâmetros e sem retorno.
void solicitarSincronizacaoNTP() {
  if (!sincronizacaoNTPSolicitada) {
    configTzTime(FUSO_HORARIO, "pool.ntp.org", "time.google.com");
    sincronizacaoNTPSolicitada = true;
    Serial.println("Sincronizacao do relogio via NTP solicitada.");
  }
}

// Mantém o Wi-Fi conectado: avisa se a configuração falta, registra queda e
// reconecta a cada INTERVALO_RECONEXAO_WIFI_MS. Sem parâmetros e sem retorno.
void manterConexaoWiFi() {
  if (!configuracaoMQTTValida()) {
    if (!avisoMQTTDesativadoExibido) {
      Serial.println(
        "MQTT desativado: crie o mqtt_config.h (copie o mqtt_config.example.h)."
      );
      avisoMQTTDesativadoExibido = true;
    }
    return;
  }

  if (WiFi.status() == WL_CONNECTED) {
    if (!wifiEstavaConectado) {
      wifiEstavaConectado = true;
      Serial.print("Wi-Fi conectado. IP: ");
      Serial.println(WiFi.localIP());
    }

    solicitarSincronizacaoNTP();
    return;
  }

  if (wifiEstavaConectado) {
    wifiEstavaConectado = false;
    Serial.println("Wi-Fi desconectado; tentando reconectar.");
  }

  if ((!algumaTentativaWiFiFeita || WiFi.status() == WL_DISCONNECTED) &&
      millis() - instanteUltimaTentativaWiFiMs >= INTERVALO_RECONEXAO_WIFI_MS) {
    instanteUltimaTentativaWiFiMs = millis();
    algumaTentativaWiFiFeita = true;

    Serial.println("Tentando conectar ao Wi-Fi...");
    WiFi.mode(WIFI_STA);
    WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
  }
}

// Monta o tópico que o dispositivo ASSINA: <prefixo>/<id>/confirmacao.
// O servidor publica aqui, no tópico do próprio dispositivo, quando grava uma leitura no banco.
// Parâmetros: destino (onde escrever o tópico) e tamanhoDestino (capacidade, em bytes).
// Retorno: nenhum.
void montarTopicoDaConfirmacao(char* destino, size_t tamanhoDestino) {
  snprintf(destino, tamanhoDestino, "%s/%s/confirmacao", MQTT_TOPIC_PREFIX, MQTT_DEVICE_ID);
}

// Chamada pela PubSubClient quando chega uma mensagem de um tópico assinado.
// Se o servidor avisa que gravou a leitura ("registrada" ou "duplicada"), guarda o instante e mostra no OLED.
// Parâmetros: topico, conteudo e tamanho (a mensagem recebida). Retorno: nenhum.
void aoReceberMensagemMQTT(char* topico, byte* conteudo, unsigned int tamanho) {
  char texto[96];
  unsigned int copiado = tamanho < sizeof(texto) - 1 ? tamanho : sizeof(texto) - 1;
  memcpy(texto, conteudo, copiado);
  texto[copiado] = '\0';

  Serial.print("MQTT recebido em ");
  Serial.print(topico);
  Serial.print(": ");
  Serial.println(texto);

  if (strstr(texto, "registrada") != nullptr || strstr(texto, "duplicada") != nullptr) {
    servidorJaConfirmou = true;
    instanteUltimaConfirmacaoServidorMs = millis();
    atualizarTelaOLED();
  }
}

// Assina o tópico de confirmação do próprio dispositivo. Sem parâmetros; retorno: true se o pedido foi enviado.
bool assinarTopicoDeConfirmacao() {
  char topico[128];
  montarTopicoDaConfirmacao(topico, sizeof(topico));

  bool assinou = clienteMQTT.subscribe(topico);

  Serial.print(assinou ? "Assinando " : "Falha ao assinar ");
  Serial.println(topico);

  return assinou;
}

// Abre a conexão com o broker MQTT e registra o resultado no monitor serial.
// Servidor do Solaris (src/servidor): usuário e client id = id do dispositivo (RC-NN), senha = a chave gerada no painel.
// O servidor recusa chave errada, revogada ou client id diferente do usuário.
// Token vazio: conecta sem autenticação (só serve para um broker de teste sem login; o servidor do Solaris recusa).
// Retorno: true se conectou; false caso contrário.
bool conectarAoBrokerMQTT() {
  clienteMQTT.setServer(MQTT_BROKER_HOST, MQTT_BROKER_PORT);
  clienteMQTT.setKeepAlive(KEEPALIVE_MQTT_S);
  clienteMQTT.setSocketTimeout(TIMEOUT_SOCKET_MQTT_S);

  Serial.print("Conectando ao broker MQTT ");
  Serial.print(MQTT_BROKER_HOST);
  Serial.print(":");
  Serial.println(MQTT_BROKER_PORT);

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
    assinarTopicoDeConfirmacao();
  } else {
    Serial.print("Falha MQTT, codigo: ");
    Serial.println(clienteMQTT.state());
  }

  return conectado;
}

// Mantém a conexão com o broker: com Wi-Fi ativo e MQTT caído, tenta reconectar
// a cada INTERVALO_RECONEXAO_MQTT_MS. Sem parâmetros e sem retorno.
void manterConexaoMQTT() {
  if (WiFi.status() != WL_CONNECTED) {
    return;
  }

  if (clienteMQTT.connected() ||
      millis() - instanteUltimaTentativaMQTTMs < INTERVALO_RECONEXAO_MQTT_MS) {
    return;
  }

  instanteUltimaTentativaMQTTMs = millis();
  conectarAoBrokerMQTT();
}

// Escreve a data e a hora locais em ISO 8601 com fuso (ex.: 2026-10-29T14:35:00-03:00).
// Parâmetros: destino (onde escrever o texto) e tamanhoDestino (capacidade de destino, em bytes).
// Retorno: true se o relógio já foi sincronizado e o texto coube em destino; false caso contrário.
bool obterDataHoraISO8601(char* destino, size_t tamanhoDestino) {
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

  if (comprimento < 5 || tamanhoDestino < comprimento + 2) {
    return false;
  }

  // Converte, por exemplo, -0300 para -03:00.
  snprintf(
    destino,
    tamanhoDestino,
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

// Monta o tópico MQTT das leituras: <prefixo>/<id>/leituras.
// Parâmetros: destino (onde escrever o tópico) e tamanhoDestino (capacidade, em bytes).
// Retorno: nenhum.
void montarTopicoDasLeituras(char* destino, size_t tamanhoDestino) {
  snprintf(
    destino,
    tamanhoDestino,
    "%s/%s/leituras",
    MQTT_TOPIC_PREFIX,
    MQTT_DEVICE_ID
  );
}

// Monta o JSON da leitura no contrato do servidor. Com leitura válida envia
// temperatura e umidade; sem ela, envia null e "falha_sensor".
// Parâmetros: destino e tamanhoDestino (onde escrever o JSON) e coletadaEm (data e hora ISO 8601).
// Retorno: nenhum.
void montarPayloadDaLeitura(
  char* destino,
  size_t tamanhoDestino,
  const char* coletadaEm
) {
  if (leituraValida) {
    snprintf(
      destino,
      tamanhoDestino,
      "{\"id\":\"%s\",\"temperatura_c\":%.2f,"
      "\"umidade_pct\":%.2f,\"coletada_em\":\"%s\","
      "\"estado_operacional\":\"em_operacao\"}",
      MQTT_DEVICE_ID,
      temperaturaC,
      umidadePct,
      coletadaEm
    );
  } else {
    snprintf(
      destino,
      tamanhoDestino,
      "{\"id\":\"%s\",\"temperatura_c\":null,"
      "\"umidade_pct\":null,\"coletada_em\":\"%s\","
      "\"estado_operacional\":\"falha_sensor\"}",
      MQTT_DEVICE_ID,
      coletadaEm
    );
  }
}

// Publica a leitura atual a cada INTERVALO_PUBLICACAO_MQTT_MS, ou antes disso quando o botão
// pediu o envio imediato (respeitando INTERVALO_MINIMO_ENVIO_IMEDIATO_MS entre dois envios).
// Só publica com o MQTT conectado e o relógio sincronizado. Sem parâmetros e sem retorno.
void publicarTelemetriaMQTT() {
  unsigned long desdeUltimaPublicacaoMs = millis() - instanteUltimaPublicacaoMQTTMs;
  bool vencidoPeloTempo = desdeUltimaPublicacaoMs >= INTERVALO_PUBLICACAO_MQTT_MS;
  bool vencidoPeloBotao = envioImediatoSolicitado && desdeUltimaPublicacaoMs >= INTERVALO_MINIMO_ENVIO_IMEDIATO_MS;

  if (!clienteMQTT.connected() || !(vencidoPeloTempo || vencidoPeloBotao)) {
    return;
  }

  char coletadaEm[32];

  if (!obterDataHoraISO8601(coletadaEm, sizeof(coletadaEm))) {
    Serial.println("Publicacao MQTT aguardando sincronizacao do horario.");
    return;
  }

  char topico[128];
  montarTopicoDasLeituras(topico, sizeof(topico));

  char payload[TAMANHO_BUFFER_MQTT_BYTES];
  montarPayloadDaLeitura(payload, sizeof(payload), coletadaEm);

  if (clienteMQTT.publish(topico, payload, false)) {
    instanteUltimaPublicacaoMQTTMs = millis();
    envioImediatoSolicitado = false;

    Serial.print("MQTT publicado em ");
    Serial.print(topico);
    Serial.print(": ");
    Serial.println(payload);
  } else {
    Serial.println("Falha ao publicar telemetria MQTT.");
  }
}

// Lê o botão e, quando o estado muda, registra no monitor serial e redesenha o OLED.
// Ao pressionar, pede o envio imediato da leitura por MQTT (sem esperar os 30 s).
// Sem parâmetros e sem retorno; atualiza botaoPressionado.
void atualizarBotao() {
  bool novoEstado;

  if (botao.detectarMudancaConfirmada(novoEstado)) {
    botaoPressionado = novoEstado;

    Serial.print("Entrada booleana estabilizada: ");
    Serial.println(botaoPressionado ? "true (pressionada)" : "false (solta)");

    if (botaoPressionado) {
      envioImediatoSolicitado = true;
      Serial.println("Botao pressionado: envio imediato da leitura solicitado.");
    }

    atualizarTelaOLED();
  }
}

// Inicializa o sensor AHT10 e registra o resultado no monitor serial.
// Sem parâmetros e sem retorno; atualiza sensorDisponivel e o instante da tentativa.
void iniciarSensor() {
  instanteUltimaTentativaSensorMs = millis();
  sensorDisponivel = sensorAHT10.begin(&Wire, 0, ENDERECO_AHT10);

  if (sensorDisponivel) {
    Serial.println("AHT10 inicializado em 0x38.");
  } else {
    Serial.println("Falha ao inicializar o AHT10.");
  }
}

// Lê temperatura e umidade do AHT10 e confere se estão na faixa válida.
// Reinicia o sensor a cada INTERVALO_REINICIO_SENSOR_MS enquanto ele estiver indisponível.
// Sem parâmetros e sem retorno; atualiza temperaturaC, umidadePct e leituraValida.
void lerSensor() {
  if (!sensorDisponivel &&
      millis() - instanteUltimaTentativaSensorMs >= INTERVALO_REINICIO_SENSOR_MS) {
    iniciarSensor();
  }

  if (!sensorDisponivel) {
    leituraValida = false;
    return;
  }

  sensors_event_t eventoUmidade;
  sensors_event_t eventoTemperatura;

  bool recebeuLeitura =
    sensorAHT10.getEvent(&eventoUmidade, &eventoTemperatura);

  if (!recebeuLeitura) {
    leituraValida = false;
    sensorDisponivel = false;
    Serial.println("AHT10 detectado, mas a leitura falhou.");
    return;
  }

  temperaturaC = eventoTemperatura.temperature;
  umidadePct = eventoUmidade.relative_humidity;

  leituraValida =
    isfinite(temperaturaC) &&
    temperaturaC >= TEMPERATURA_MINIMA_VALIDA_C &&
    temperaturaC <= TEMPERATURA_MAXIMA_VALIDA_C &&
    isfinite(umidadePct) &&
    umidadePct >= UMIDADE_MINIMA_VALIDA_PCT &&
    umidadePct <= UMIDADE_MAXIMA_VALIDA_PCT;
}

// Classifica a leitura atual em CONFORTAVEL, ATENCAO, GRAVE ou FALHA_SENSOR
// pelos limites de temperatura e umidade. Sem parâmetros e sem retorno; atualiza estadoClimaAtual.
void classificarEstadoClimatico() {
  if (!leituraValida) {
    estadoClimaAtual = FALHA_SENSOR;
  } else if (temperaturaC >= TEMPERATURA_GRAVE_C || umidadePct < UMIDADE_GRAVE_PCT) {
    estadoClimaAtual = GRAVE;
  } else if (temperaturaC >= TEMPERATURA_ATENCAO_C ||
             umidadePct < UMIDADE_ATENCAO_PCT) {
    estadoClimaAtual = ATENCAO;
  } else {
    estadoClimaAtual = CONFORTAVEL;
  }
}

// Liga o LED do estado atual (verde, amarelo ou vermelho); em FALHA_SENSOR
// pisca o amarelo a cada INTERVALO_PISCADA_LED_MS. Sem parâmetros e sem retorno.
void atualizarLEDs() {
  digitalWrite(PIN_LED_VERDE, LOW);
  digitalWrite(PIN_LED_AMARELO, LOW);
  digitalWrite(PIN_LED_VERMELHO, LOW);

  switch (estadoClimaAtual) {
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
      if (millis() - instanteUltimaPiscadaMs >= INTERVALO_PISCADA_LED_MS) {
        instanteUltimaPiscadaMs = millis();
        ledAmareloAceso = !ledAmareloAceso;
      }

      digitalWrite(PIN_LED_AMARELO, ledAmareloAceso);
      break;
  }
}

// Procura o LCD 16x2 em 0x27 ou 0x3F e, se achar, liga a tela e o backlight.
// Sem parâmetros e sem retorno; atualiza lcdDisponivel, lcdEmUso e enderecoI2CDoLCD.
void iniciarLCD() {
  enderecoI2CDoLCD = encontrarEnderecoI2C(
    Wire,
    ENDERECO_LCD_PRINCIPAL,
    ENDERECO_LCD_ALTERNATIVO
  );

  if (enderecoI2CDoLCD == 0) {
    lcdDisponivel = false;
    lcdEmUso = nullptr;
    Serial.println("LCD nao encontrado em 0x27 ou 0x3F.");
    return;
  }

  lcdEmUso = (enderecoI2CDoLCD == ENDERECO_LCD_PRINCIPAL)
    ? &lcdNoEndereco0x27
    : &lcdNoEndereco0x3F;

  lcdEmUso->init();
  lcdEmUso->backlight();
  lcdEmUso->clear();

  lcdDisponivel = true;

  Serial.print("LCD 16x2 encontrado em 0x");
  Serial.println(enderecoI2CDoLCD, HEX);
}

// Escreve um texto em uma linha do LCD, completando com espaços para apagar o resto.
// Parâmetros: linha (0 ou 1) e texto (cortado em 16 caracteres). Sem retorno; não faz nada se o LCD estiver ausente.
void escreverLinhaLCD(uint8_t linha, const char* texto) {
  if (!lcdDisponivel || lcdEmUso == nullptr) {
    return;
  }

  char textoDaLinha[COLUNAS_LCD + 1];
  snprintf(textoDaLinha, sizeof(textoDaLinha), "%-16.16s", texto);

  lcdEmUso->setCursor(0, linha);
  lcdEmUso->print(textoDaLinha);
}

// Mostra no LCD a temperatura e a umidade (linha 0) e o nome do estado (linha 1).
// Sem parâmetros e sem retorno; não faz nada se o LCD estiver ausente.
void atualizarTelaLCD() {
  if (!lcdDisponivel) {
    return;
  }

  char textoMedidas[COLUNAS_LCD + 1];

  if (leituraValida) {
    snprintf(
      textoMedidas,
      sizeof(textoMedidas),
      "T:%4.1fC U:%2.0f%%",
      temperaturaC,
      umidadePct
    );

    escreverLinhaLCD(0, textoMedidas);
  } else {
    escreverLinhaLCD(0, "T:--.-C U:--%");
  }

  escreverLinhaLCD(1, obterNomeDoEstado());
}

// Prepara o barramento I2C separado do OLED (GPIO 16 e 17).
// Sem parâmetros e sem retorno; chamada uma vez no setup().
void iniciarBarramentoOLED() {
  barramentoOLED.begin(PIN_OLED_SDA, PIN_OLED_SCL, FREQUENCIA_I2C_HZ);
}

// Procura o OLED SSD1306 em 0x3C ou 0x3D e, se achar, inicializa a tela.
// Sem parâmetros e sem retorno; atualiza oledDisponivel e enderecoI2CDoOLED.
void iniciarOLED() {
  enderecoI2CDoOLED = encontrarEnderecoI2C(
    barramentoOLED,
    ENDERECO_OLED_PRINCIPAL,
    ENDERECO_OLED_ALTERNATIVO
  );

  if (enderecoI2CDoOLED == 0) {
    oledDisponivel = false;
    Serial.println("OLED nao encontrado em 0x3C ou 0x3D.");
    return;
  }

  oledDisponivel = telaOLED.begin(
    SSD1306_SWITCHCAPVCC,
    enderecoI2CDoOLED,
    true,
    false
  );

  if (!oledDisponivel) {
    Serial.println("Falha ao inicializar o OLED SSD1306.");
    return;
  }

  telaOLED.clearDisplay();
  telaOLED.display();

  Serial.print("OLED encontrado em 0x");
  Serial.println(enderecoI2CDoOLED, HEX);
}

// Desenha no OLED o rosto do estado atual: sorriso (confortável), boca reta (atenção),
// boca triste (grave) ou olhos em X (falha do sensor). Sem parâmetros e sem retorno.
void desenharRostoNoOLED() {
  telaOLED.drawCircle(64, 30, 13, SSD1306_WHITE);

  if (estadoClimaAtual == FALHA_SENSOR) {
    telaOLED.drawLine(57, 24, 61, 28, SSD1306_WHITE);
    telaOLED.drawLine(61, 24, 57, 28, SSD1306_WHITE);
    telaOLED.drawLine(67, 24, 71, 28, SSD1306_WHITE);
    telaOLED.drawLine(71, 24, 67, 28, SSD1306_WHITE);
    telaOLED.drawLine(59, 36, 69, 36, SSD1306_WHITE);
    return;
  }

  telaOLED.fillCircle(59, 27, 2, SSD1306_WHITE);
  telaOLED.fillCircle(69, 27, 2, SSD1306_WHITE);

  if (estadoClimaAtual == CONFORTAVEL) {
    telaOLED.drawLine(57, 34, 60, 37, SSD1306_WHITE);
    telaOLED.drawLine(60, 37, 68, 37, SSD1306_WHITE);
    telaOLED.drawLine(68, 37, 71, 34, SSD1306_WHITE);
  } else if (estadoClimaAtual == ATENCAO) {
    telaOLED.drawLine(58, 36, 70, 36, SSD1306_WHITE);
  } else {
    telaOLED.drawLine(57, 37, 60, 34, SSD1306_WHITE);
    telaOLED.drawLine(60, 34, 68, 34, SSD1306_WHITE);
    telaOLED.drawLine(68, 34, 71, 37, SSD1306_WHITE);
  }
}

// Redesenha o OLED inteiro: medidas, rosto, nome do estado e situação do botão.
// Sem parâmetros e sem retorno; não faz nada se o OLED estiver ausente.
void atualizarTelaOLED() {
  if (!oledDisponivel) {
    return;
  }

  telaOLED.clearDisplay();
  telaOLED.setTextColor(SSD1306_WHITE);
  telaOLED.setTextSize(1);

  telaOLED.setCursor(0, 0);

  if (leituraValida) {
    telaOLED.print("T:");
    telaOLED.print(temperaturaC, 1);
    telaOLED.print("C U:");
    telaOLED.print(umidadePct, 0);
    telaOLED.print("%");
  } else {
    telaOLED.print("Falha AHT10");
  }

  desenharRostoNoOLED();

  telaOLED.setCursor(0, 46);
  telaOLED.print(obterNomeDoEstado());

  telaOLED.setCursor(0, 56);
  telaOLED.print("ENTRADA:");
  telaOLED.print(botaoPressionado ? "ON" : "OFF");
  telaOLED.print(" SRV:");
  telaOLED.print(servidorJaConfirmou && millis() - instanteUltimaConfirmacaoServidorMs < VALIDADE_CONFIRMACAO_SERVIDOR_MS ? "OK" : "--");

  telaOLED.display();
}

// A cada INTERVALO_VERIFICACAO_TELAS_MS confere se o LCD e o OLED ainda respondem
// no barramento e, se sumiram ou voltaram, inicializa de novo. Sem parâmetros e sem retorno.
void verificarPresencaDasTelas() {
  if (millis() - instanteUltimaVerificacaoTelasMs < INTERVALO_VERIFICACAO_TELAS_MS) {
    return;
  }

  instanteUltimaVerificacaoTelasMs = millis();

  if (enderecoI2CDoLCD == 0 ||
      !dispositivoRespondeNoBarramento(Wire, enderecoI2CDoLCD)) {
    lcdDisponivel = false;
    iniciarLCD();
  }

  if (enderecoI2CDoOLED == 0 ||
      !dispositivoRespondeNoBarramento(barramentoOLED, enderecoI2CDoOLED)) {
    oledDisponivel = false;
    iniciarOLED();
  }
}

// Imprime no monitor serial a temperatura, a umidade e o estado (ou a falha do AHT10).
// Sem parâmetros e sem retorno.
void imprimirLeituraDoSensorNaSerial() {
  if (leituraValida) {
    Serial.print("Temperatura: ");
    Serial.print(temperaturaC, 2);
    Serial.print(" C | Umidade: ");
    Serial.print(umidadePct, 2);
    Serial.print(" % | Estado: ");
    Serial.println(obterNomeDoEstado());
  } else {
    Serial.println("Falha na leitura do AHT10.");
  }
}

// Imprime no monitor serial a posição do GPS, ou o motivo de ainda não haver posição.
// Sem parâmetros e sem retorno.
void imprimirSituacaoDoGPSNaSerial() {
  if (gpsTemPosicaoAtual()) {
    Serial.print("GPS: ");
    Serial.print(receptorGPS.location.lat(), 6);
    Serial.print(", ");
    Serial.println(receptorGPS.location.lng(), 6);
  } else if (gpsEstaRecebendoDados()) {
    Serial.println("GPS recebe dados, aguardando posicao valida.");
  } else {
    Serial.print("GPS sem dados UART. Caracteres recebidos: ");
    Serial.println(receptorGPS.charsProcessed());
  }
}

// Ciclo de leitura, executado a cada INTERVALO_LEITURA_MS: lê o sensor, classifica
// o estado e atualiza o monitor serial, o LCD e o OLED. Sem parâmetros e sem retorno.
void executarCicloDeLeitura() {
  if (millis() - instanteUltimaLeituraMs < INTERVALO_LEITURA_MS) {
    return;
  }

  instanteUltimaLeituraMs = millis();

  lerSensor();
  classificarEstadoClimatico();
  imprimirLeituraDoSensorNaSerial();
  imprimirSituacaoDoGPSNaSerial();
  atualizarTelaLCD();
  atualizarTelaOLED();
}

// Configura os três pinos dos LEDs como saída. Sem parâmetros e sem retorno.
void iniciarLEDs() {
  pinMode(PIN_LED_VERMELHO, OUTPUT);
  pinMode(PIN_LED_AMARELO, OUTPUT);
  pinMode(PIN_LED_VERDE, OUTPUT);
}

// Prepara o botão e lê o estado inicial (pressionado = LOW por causa do pull-up).
// Sem parâmetros e sem retorno; atualiza botaoPressionado.
void iniciarBotao() {
  botao.iniciar(PIN_BOTAO);
  botaoPressionado = (digitalRead(PIN_BOTAO) == LOW);
}

// Abre a UART (Serial2) ligada ao módulo GPS. Sem parâmetros e sem retorno.
void iniciarGPS() {
  Serial2.begin(
    BAUD_RATE_GPS,
    SERIAL_8N1,
    PIN_GPS_RX_ESP,
    PIN_GPS_TX_ESP
  );
}

// Abre o barramento I2C compartilhado pelo LCD e pelo AHT10. Sem parâmetros e sem retorno.
void iniciarBarramentoI2C() {
  Wire.begin(PIN_I2C_SDA, PIN_I2C_SCL);
  Wire.setClock(FREQUENCIA_I2C_HZ);
}

// Imprime no monitor serial as mensagens de partida do monitor climático.
// Sem parâmetros e sem retorno.
void imprimirMensagensDePartida() {
  Serial.println("Monitor climatico iniciado.");
  Serial.println("GPS configurado para 9600 baud.");
  Serial.print("Entrada booleana no GPIO ");
  Serial.println(PIN_BOTAO);
}

// Ajusta o buffer do MQTT e os instantes iniciais dos temporizadores, para que a
// primeira leitura, a primeira conexão Wi-Fi e a primeira conexão MQTT aconteçam sem espera.
// Sem parâmetros e sem retorno.
void iniciarTemporizadores() {
  clienteMQTT.setBufferSize(TAMANHO_BUFFER_MQTT_BYTES);
  clienteMQTT.setCallback(aoReceberMensagemMQTT);

  instanteUltimaTentativaWiFiMs = millis() - INTERVALO_RECONEXAO_WIFI_MS;
  instanteUltimaTentativaMQTTMs = millis() - INTERVALO_RECONEXAO_MQTT_MS;
  instanteUltimaPublicacaoMQTTMs = millis();
  instanteUltimaLeituraMs = millis() - INTERVALO_LEITURA_MS;
}

// Inicializa tudo uma vez: serial, LEDs, botão, GPS, I2C, LCD, sensor, OLED e temporizadores.
// Só chama as funções de cada parte, nessa ordem.
void setup() {
  Serial.begin(BAUD_RATE_SERIAL);

  iniciarLEDs();
  iniciarBotao();
  iniciarGPS();
  iniciarBarramentoI2C();

  iniciarLCD();
  iniciarSensor();

  iniciarBarramentoOLED();
  iniciarOLED();

  imprimirMensagensDePartida();
  iniciarTemporizadores();
}

// Repete sem parar: GPS, botão, Wi-Fi, MQTT, telas, ciclo de leitura e LEDs.
// Só chama as funções de cada parte.
void loop() {
  lerDadosDoGPS();
  atualizarBotao();

  manterConexaoWiFi();
  manterConexaoMQTT();

  clienteMQTT.loop();
  publicarTelemetriaMQTT();
  verificarPresencaDasTelas();

  executarCicloDeLeitura();

  atualizarLEDs();
}
