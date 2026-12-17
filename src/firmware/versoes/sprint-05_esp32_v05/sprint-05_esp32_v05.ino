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
#define INTERVALO_DADOS_GPS_RECENTES_MS 3000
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

// LEDs informativos: verde para CONFORTAVEL, amarelo para ATENCAO
// ou FALHA_SENSOR, e vermelho para GRAVE.
#define PIN_LED_VERMELHO 15
#define PIN_LED_AMARELO 2
#define PIN_LED_VERDE 4

// GPIO 27 envia a leitura e GPIO 14 reinicia o ESP32; em ambos, pressionado = HIGH.
// Não conecte 5 V diretamente: use divisor de tensão/conversor para limitar o GPIO a 3,3 V.
#define PIN_BOTAO 27
#define PIN_BOTAO_RESET 14
#define PIN_ULTRASSOM_TRIG 25
#define PIN_ULTRASSOM_ECHO 26  // HC-SR04 ECHO fornece 5 V: use divisor ou conversor para 3,3 V.
#define DISTANCIA_MAXIMA_PRESENCA_CM 100.0f
#define DISTANCIA_DESLIGAMENTO_TELAS_CM 120.0f
#define TEMPO_RETENCAO_PRESENCA_MS 5000
#define INTERVALO_LEITURA_ULTRASSOM_MS 100
#define INTERVALO_IMPRESSAO_ULTRASSOM_MS 1500
#define TIMEOUT_ECO_ULTRASSOM_US 7000UL
// Salvaguarda: sem nenhum eco por este tempo desde a partida, assume sensor ausente e liga as telas.
// shortcut: não distingue ECHO desconectado de caminho livre à frente; por isso só vale enquanto nenhum eco chegar. Ao primeiro eco, a presença volta a valer.
#define TEMPO_SEM_ECO_PARA_AUSENTE_MS 30000UL
#define AMOSTRAS_PARA_DETECTAR_PRESENCA 3
#define TEMPO_DEBOUNCE_BOTAO_MS 50

// Faixas do indice de calor adotadas pelo projeto, em Fahrenheit: 80 F inicia atencao; 90 F inicia grave.
#define INDICE_ATENCAO_F 80.0
#define INDICE_GRAVE_F 90.0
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
#define TIMEOUT_CONEXAO_MQTT_MS 1000   // o laço fica parado enquanto a conexão não responde (o padrão do ESP32 é 3 s)
#define TAMANHO_BUFFER_MQTT_BYTES 256

LiquidCrystal_I2C lcdNoEndereco0x27(ENDERECO_LCD_PRINCIPAL, COLUNAS_LCD, LINHAS_LCD);
LiquidCrystal_I2C lcdNoEndereco0x3F(ENDERECO_LCD_ALTERNATIVO, COLUNAS_LCD, LINHAS_LCD);
LiquidCrystal_I2C* lcdEmUso = nullptr;

Adafruit_AHTX0 sensorAHT10;
TinyGPSPlus receptorGPS;
unsigned long gpsBytesUARTRecebidos = 0;
unsigned long instanteUltimoByteGPSMs = 0;
WiFiClient clienteWiFi;
PubSubClient clienteMQTT(clienteWiFi);

TwoWire barramentoOLED = TwoWire(1);
Adafruit_SSD1306 telaOLED(LARGURA_OLED_PX, ALTURA_OLED_PX, &barramentoOLED, -1);

// Estados climáticos utilizados pelas telas, pelo MQTT e pela sinalização dos LEDs.
// Cada estado climático válido corresponde a uma indicação visual específica.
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
    bool leituraBrutaAnterior = LOW;
    bool estadoEstavel = false;
    unsigned long instanteMudancaMs = 0;

  public:
    // Configura o pino com pull-down interno e registra o estado inicial.
    // Parâmetro: numeroPino, o GPIO onde o botão está ligado.
    void iniciar(uint8_t numeroPino) {
      pino = numeroPino;
      pinMode(pino, INPUT_PULLDOWN);
      leituraBrutaAnterior = digitalRead(pino);
      estadoEstavel = (leituraBrutaAnterior == HIGH);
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

      bool novoEstado = (leituraBrutaAnterior == HIGH);
      if (novoEstado == estadoEstavel) {
        return false;
      }

      estadoEstavel = novoEstado;
      valorEstavel = estadoEstavel;
      return true;
    }
};

BotaoComDebounce botao;
BotaoComDebounce botaoReset;
bool botaoPressionado = false;
bool botaoResetPressionado = false;

float temperaturaC = NAN;
float umidadePct = NAN;

bool leituraValida = false;
bool sensorDisponivel = false;
bool lcdDisponivel = false;
bool oledDisponivel = false;
bool ledAmareloAceso = false;
bool telasLigadasPorPresenca = false;
uint8_t leiturasConsecutivasParaLigar = 0;
unsigned long instanteUltimaPresencaValidaMs = 0;
unsigned long instanteUltimaLeituraUltrassomMs = 0;
unsigned long instanteUltimaImpressaoUltrassomMs = 0;
unsigned long instanteInicioSensorMs = 0;
bool ecoJaRecebido = false;
bool modoSemSensorDePresenca = false;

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

// Declarações antecipadas usadas antes da definição das rotinas de tela.
void atualizarTelaLCD();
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
// Retorno: true se chegaram bytes pela UART nos últimos 3 s; false caso contrário.
bool gpsEstaRecebendoDados() {
  return gpsBytesUARTRecebidos > 0 &&
         millis() - instanteUltimoByteGPSMs <= INTERVALO_DADOS_GPS_RECENTES_MS;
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
    int byteRecebido = Serial2.read();
    if (byteRecebido < 0) {
      break;
    }

    gpsBytesUARTRecebidos++;
    instanteUltimoByteGPSMs = millis();
    receptorGPS.encode(static_cast<char>(byteRecebido));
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
// Se o servidor avisa que gravou a leitura ("registrada" ou "duplicada"), guarda o instante da confirmação.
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

// Lê o botão de envio imediato, ativo em HIGH, e aplica debounce por software.
// Ao pressionar, pede o envio da leitura por MQTT sem aguardar os 30 s.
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

// Lê o botão de reset no GPIO 14, ativo em HIGH, com o mesmo debounce por software.
// O ESP32 reinicia uma única vez após o pressionamento ficar estável por 50 ms.
void atualizarBotaoReset() {
  bool novoEstado;

  if (!botaoReset.detectarMudancaConfirmada(novoEstado)) {
    return;
  }

  botaoResetPressionado = novoEstado;
  if (botaoResetPressionado) {
    Serial.println("Botao de reset pressionado; reiniciando o ESP32.");
    delay(20);
    ESP.restart();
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

// Calcula o indice de calor do NWS, em Fahrenheit, a partir da temperatura em Celsius e da umidade relativa.
// Primeiro aplica a aproximacao simples de Steadman; a regressao de Rothfusz e seus ajustes
// sao usados quando essa aproximacao chega a 80 F, conforme a orientacao do NWS.
float indiceDeCalorF(float temperaturaEntradaC, float umidadeEntradaPct) {
  const float temperaturaF = temperaturaEntradaC * 9.0f / 5.0f + 32.0f;
  const float umidade = umidadeEntradaPct;

  float aproximacaoF = 0.5f * (
    temperaturaF + 61.0f + (temperaturaF - 68.0f) * 1.2f + umidade * 0.094f
  );
  aproximacaoF = 0.5f * (aproximacaoF + temperaturaF);

  if (aproximacaoF < 80.0f) {
    return aproximacaoF;
  }

  float indiceF = -42.379f + 2.04901523f * temperaturaF + 10.14333127f * umidade
    - 0.22475541f * temperaturaF * umidade
    - 0.00683783f * temperaturaF * temperaturaF
    - 0.05481717f * umidade * umidade
    + 0.00122874f * temperaturaF * temperaturaF * umidade
    + 0.00085282f * temperaturaF * umidade * umidade
    - 0.00000199f * temperaturaF * temperaturaF * umidade * umidade;

  if (umidade < 13.0f && temperaturaF >= 80.0f && temperaturaF <= 112.0f) {
    const float fatorRaiz = (17.0f - fabsf(temperaturaF - 95.0f)) / 17.0f;
    if (fatorRaiz > 0.0f) {
      indiceF -= ((13.0f - umidade) / 4.0f) * sqrtf(fatorRaiz);
    }
  } else if (umidade > 85.0f && temperaturaF >= 80.0f && temperaturaF <= 87.0f) {
    indiceF += ((umidade - 85.0f) / 10.0f) * ((87.0f - temperaturaF) / 5.0f);
  }

  return indiceF;
}

// Classifica a leitura valida pelo indice de calor do NWS. Uma leitura invalida
// continua indicada como falha do sensor, sem aplicar a classificacao ambiental.
void classificarEstadoClimatico() {
  if (!leituraValida) {
    estadoClimaAtual = FALHA_SENSOR;
    return;
  }

  const float indiceF = indiceDeCalorF(temperaturaC, umidadePct);
  if (indiceF >= INDICE_GRAVE_F) {
    estadoClimaAtual = GRAVE;
  } else if (indiceF >= INDICE_ATENCAO_F) {
    estadoClimaAtual = ATENCAO;
  } else {
    estadoClimaAtual = CONFORTAVEL;
  }
}

// Atualiza os LEDs com uma única indicação por vez: primeiro desliga todas as saídas
// e depois acende a correspondente ao estado climático. A falha do sensor é indicada
// independentemente da presença; os estados ambientais dependem da detecção de presença.
// Verde = CONFORTAVEL; amarelo = ATENCAO; vermelho = GRAVE.
// Em FALHA_SENSOR, o amarelo pisca para indicar que a leitura do AHT10 não é válida.
void atualizarLEDs() {
  // Limpar todas as saídas antes da seleção impede que dois LEDs indiquem estados diferentes.
  digitalWrite(PIN_LED_VERDE, LOW);
  digitalWrite(PIN_LED_AMARELO, LOW);
  digitalWrite(PIN_LED_VERMELHO, LOW);

  // A falha precisa continuar visível mesmo sem presença, pois indica indisponibilidade do sensor.
  if (estadoClimaAtual == FALHA_SENSOR) {
    if (millis() - instanteUltimaPiscadaMs >= INTERVALO_PISCADA_LED_MS) {
      instanteUltimaPiscadaMs = millis();
      ledAmareloAceso = !ledAmareloAceso;
    }

    digitalWrite(PIN_LED_AMARELO, ledAmareloAceso);
    return;
  }

  // Somente as indicações ambientais são condicionadas à presença detectada.
  if (!telasLigadasPorPresenca) {
    return;
  }

  // Com leitura válida, cada estado ambiental aciona apenas a sua saída.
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
      // Tratado antes da verificação de presença para não ocultar a falha do sensor.
      break;
  }
}

// Mede a distância até o primeiro obstáculo usando o sensor ultrassônico.
// Retorna centímetros ou NAN quando não há eco dentro do tempo limite.
float medirDistanciaUltrassomCm() {
  digitalWrite(PIN_ULTRASSOM_TRIG, LOW);
  delayMicroseconds(2);
  digitalWrite(PIN_ULTRASSOM_TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(PIN_ULTRASSOM_TRIG, LOW);

  const unsigned long duracaoEcoUs = pulseIn(
    PIN_ULTRASSOM_ECHO,
    HIGH,
    TIMEOUT_ECO_ULTRASSOM_US
  );

  if (duracaoEcoUs == 0) {
    return NAN;
  }

  return (duracaoEcoUs * 0.0343f) / 2.0f;
}

// Atualiza o estado elétrico dos displays conforme a presença detectada.
// Sensores, LEDs, GPS e MQTT continuam operando com as telas apagadas.
void definirTelasLigadas(bool ligar) {
  if (telasLigadasPorPresenca == ligar) {
    return;
  }

  telasLigadasPorPresenca = ligar;

  if (lcdDisponivel && lcdEmUso != nullptr) {
    if (ligar) {
      lcdEmUso->display();
      lcdEmUso->backlight();
    } else {
      lcdEmUso->noDisplay();
      lcdEmUso->noBacklight();
    }
  }

  if (oledDisponivel) {
    telaOLED.ssd1306_command(ligar ? SSD1306_DISPLAYON : SSD1306_DISPLAYOFF);
  }

  if (ligar) {
    atualizarTelaLCD();
    atualizarTelaOLED();
    Serial.println("Presenca detectada a ate 1 m: displays ligados.");
  } else {
    Serial.println("Nenhuma pessoa a ate 1 m: displays desligados.");
  }
}

// Lê a distância periodicamente e aplica histerese e retenção contra ecos intermitentes.
// Liga após 3 leituras até 100 cm; já ligado, espera 3 s sem presença válida para desligar.
void atualizarPresencaEEstadoDasTelas() {
  if (millis() - instanteUltimaLeituraUltrassomMs < INTERVALO_LEITURA_ULTRASSOM_MS) {
    return;
  }

  instanteUltimaLeituraUltrassomMs = millis();
  const float distanciaCm = medirDistanciaUltrassomCm();
  if (isfinite(distanciaCm)) {
    ecoJaRecebido = true;
  }
  if (millis() - instanteUltimaImpressaoUltrassomMs >= INTERVALO_IMPRESSAO_ULTRASSOM_MS) {
    instanteUltimaImpressaoUltrassomMs = millis();
    Serial.println();
    Serial.println("--------- ULTRASSOM ---------");
    Serial.print("Distancia: ");
    if (isfinite(distanciaCm)) {
      Serial.print(distanciaCm, 1);
      Serial.println(" cm");
      if (distanciaCm <= DISTANCIA_MAXIMA_PRESENCA_CM) {
        Serial.println("Faixa: ate 1 metro");
      } else if (distanciaCm <= DISTANCIA_DESLIGAMENTO_TELAS_CM) {
        Serial.println("Faixa: histerese (mantem o estado atual)");
      } else {
        Serial.println("Faixa: acima de 1,2 metro");
      }
    } else {
      Serial.println("Sem eco detectado");
    }
    Serial.print("Displays: ");
    Serial.println(telasLigadasPorPresenca ? "LIGADOS" : "DESLIGADOS");
    Serial.println("-----------------------------");
  }

  // Salvaguarda: sem eco algum por TEMPO_SEM_ECO_PARA_AUSENTE_MS, as telas ligam e ficam ligadas até o primeiro eco.
  if (!ecoJaRecebido && !modoSemSensorDePresenca &&
      millis() - instanteInicioSensorMs >= TEMPO_SEM_ECO_PARA_AUSENTE_MS) {
    modoSemSensorDePresenca = true;
    definirTelasLigadas(true);
    Serial.println("Sem eco do sensor de presenca: displays ligados por padrao.");
  }
  if (modoSemSensorDePresenca && !ecoJaRecebido) {
    return;
  }

  if (!telasLigadasPorPresenca) {
    if (isfinite(distanciaCm) && distanciaCm <= DISTANCIA_MAXIMA_PRESENCA_CM) {
      if (leiturasConsecutivasParaLigar < AMOSTRAS_PARA_DETECTAR_PRESENCA) {
        leiturasConsecutivasParaLigar++;
      }
    } else {
      leiturasConsecutivasParaLigar = 0;
    }

    if (leiturasConsecutivasParaLigar >= AMOSTRAS_PARA_DETECTAR_PRESENCA) {
      leiturasConsecutivasParaLigar = 0;
      instanteUltimaPresencaValidaMs = millis();
      definirTelasLigadas(true);
    }
  } else {
    leiturasConsecutivasParaLigar = 0;
    if (isfinite(distanciaCm) && distanciaCm <= DISTANCIA_DESLIGAMENTO_TELAS_CM) {
      instanteUltimaPresencaValidaMs = millis();
    } else if (millis() - instanteUltimaPresencaValidaMs >= TEMPO_RETENCAO_PRESENCA_MS) {
      definirTelasLigadas(false);
    }
  }
}

// Procura o LCD 16x2 em 0x27 ou 0x3F e inicializa sem iluminacao se nao houver presenca.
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
  lcdEmUso->clear();
  lcdDisponivel = true;

  if (telasLigadasPorPresenca) {
    lcdEmUso->display();
    lcdEmUso->backlight();
  } else {
    lcdEmUso->noDisplay();
    lcdEmUso->noBacklight();
  }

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
  if (!lcdDisponivel || !telasLigadasPorPresenca) {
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
  if (!telasLigadasPorPresenca) {
    telaOLED.ssd1306_command(SSD1306_DISPLAYOFF);
  }

  Serial.print("OLED encontrado em 0x");
  Serial.println(enderecoI2CDoOLED, HEX);
}

// Desenha apenas o emoji do estado atual, ampliado e centralizado no OLED 128x64.
// Sem parâmetros e sem retorno.
void desenharRostoNoOLED() {
  telaOLED.drawCircle(64, 32, 27, SSD1306_WHITE);

  if (estadoClimaAtual == FALHA_SENSOR) {
    telaOLED.drawLine(50, 19, 58, 27, SSD1306_WHITE);
    telaOLED.drawLine(58, 19, 50, 27, SSD1306_WHITE);
    telaOLED.drawLine(70, 19, 78, 27, SSD1306_WHITE);
    telaOLED.drawLine(78, 19, 70, 27, SSD1306_WHITE);
    telaOLED.drawLine(56, 45, 72, 45, SSD1306_WHITE);
    return;
  }

  telaOLED.fillCircle(54, 23, 3, SSD1306_WHITE);
  telaOLED.fillCircle(74, 23, 3, SSD1306_WHITE);

  if (estadoClimaAtual == CONFORTAVEL) {
    telaOLED.drawLine(49, 39, 55, 46, SSD1306_WHITE);
    telaOLED.drawLine(55, 46, 64, 49, SSD1306_WHITE);
    telaOLED.drawLine(64, 49, 73, 46, SSD1306_WHITE);
    telaOLED.drawLine(73, 46, 79, 39, SSD1306_WHITE);
  } else if (estadoClimaAtual == ATENCAO) {
    telaOLED.drawLine(52, 44, 76, 44, SSD1306_WHITE);
  } else {
    telaOLED.drawLine(49, 49, 55, 42, SSD1306_WHITE);
    telaOLED.drawLine(55, 42, 64, 39, SSD1306_WHITE);
    telaOLED.drawLine(64, 39, 73, 42, SSD1306_WHITE);
    telaOLED.drawLine(73, 42, 79, 49, SSD1306_WHITE);
  }
}

// Limpa o OLED e exibe somente o emoji centralizado quando a tela está habilitada.
// Sem parâmetros e sem retorno; não faz nada se o OLED estiver ausente ou desligado.
void atualizarTelaOLED() {
  if (!oledDisponivel || !telasLigadasPorPresenca) {
    return;
  }

  telaOLED.clearDisplay();
  desenharRostoNoOLED();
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
  unsigned long agoraMs = millis();

  Serial.println("========== GPS ==========");
  Serial.print("UART2: ESP32 RX GPIO ");
  Serial.print(PIN_GPS_RX_ESP);
  Serial.print(" <- TX GPS | ESP32 TX GPIO ");
  Serial.print(PIN_GPS_TX_ESP);
  Serial.print(" -> RX GPS | ");
  Serial.print(BAUD_RATE_GPS);
  Serial.println(" baud, 8N1");

  if (gpsBytesUARTRecebidos == 0) {
    Serial.println("UART: nenhum byte recebido desde a inicializacao.");
  } else {
    Serial.print("UART: ");
    if (gpsEstaRecebendoDados()) {
      Serial.print("recebendo dados; ultimo byte ha ");
    } else {
      Serial.print("sem dados recentes; ultimo byte ha ");
    }
    Serial.print(agoraMs - instanteUltimoByteGPSMs);
    Serial.println(" ms.");
  }

  Serial.print("Bytes recebidos: ");
  Serial.print(gpsBytesUARTRecebidos);
  Serial.print(" | caracteres processados: ");
  Serial.print(receptorGPS.charsProcessed());
  Serial.print(" | checksum valido: ");
  Serial.print(receptorGPS.passedChecksum());
  Serial.print(" | checksum com erro: ");
  Serial.println(receptorGPS.failedChecksum());

  Serial.print("Satelites: ");
  if (receptorGPS.satellites.isValid()) {
    Serial.println(receptorGPS.satellites.value());
  } else {
    Serial.println("aguardando sentenca GPS valida.");
  }

  Serial.print("HDOP (valor da biblioteca): ");
  if (receptorGPS.hdop.isValid()) {
    Serial.println(receptorGPS.hdop.value());
  } else {
    Serial.println("indisponivel.");
  }

  if (gpsTemPosicaoAtual()) {
    Serial.print("Fix GPS valido | latitude: ");
    Serial.print(receptorGPS.location.lat(), 6);
    Serial.print(" | longitude: ");
    Serial.print(receptorGPS.location.lng(), 6);
    Serial.print(" | idade: ");
    Serial.print(receptorGPS.location.age());
    Serial.println(" ms.");
  } else if (gpsEstaRecebendoDados()) {
    Serial.println("Fix GPS: ainda sem posicao valida; aguarde visao aberta do ceu.");
  } else if (gpsBytesUARTRecebidos > 0) {
    Serial.println("Fix GPS: indisponivel porque a UART parou de receber dados.");
  } else {
    Serial.println("Fix GPS: indisponivel porque ainda nao ha dados UART.");
  }

  Serial.println("=========================");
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

// Configura TRIG como saída e ECHO como entrada do sensor ultrassônico.
void iniciarSensorUltrassonico() {
  pinMode(PIN_ULTRASSOM_TRIG, OUTPUT);
  // INPUT_PULLDOWN: com o ECHO desconectado, a linha fica em LOW e não gera pulsos falsos.
  pinMode(PIN_ULTRASSOM_ECHO, INPUT_PULLDOWN);
  digitalWrite(PIN_ULTRASSOM_TRIG, LOW);
  instanteInicioSensorMs = millis();
  instanteUltimaLeituraUltrassomMs = millis() - INTERVALO_LEITURA_ULTRASSOM_MS;
  instanteUltimaImpressaoUltrassomMs = millis() - INTERVALO_IMPRESSAO_ULTRASSOM_MS;
}

// Configura os GPIOs dos três LEDs informativos como saídas digitais.
// Os resistores de 220 ohms limitam a corrente dos LEDs na montagem.
void iniciarLEDs() {
  pinMode(PIN_LED_VERMELHO, OUTPUT);
  pinMode(PIN_LED_AMARELO, OUTPUT);
  pinMode(PIN_LED_VERDE, OUTPUT);
}

// Prepara os dois botões como entradas ativas em HIGH, com pull-down interno.
// O botão do GPIO 27 solicita publicação imediata; o do GPIO 14 reinicia o ESP32.
void iniciarBotao() {
  botao.iniciar(PIN_BOTAO);
  botaoReset.iniciar(PIN_BOTAO_RESET);
  botaoPressionado = (digitalRead(PIN_BOTAO) == HIGH);
  botaoResetPressionado = (digitalRead(PIN_BOTAO_RESET) == HIGH);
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
  Serial.print("GPS UART2 configurada: RX GPIO ");
  Serial.print(PIN_GPS_RX_ESP);
  Serial.print(" <- TX do modulo; TX GPIO ");
  Serial.print(PIN_GPS_TX_ESP);
  Serial.print(" -> RX do modulo; ");
  Serial.print(BAUD_RATE_GPS);
  Serial.println(" baud, 8N1.");
  Serial.print("Sensor ultrassonico: TRIG GPIO ");
  Serial.print(PIN_ULTRASSOM_TRIG);
  Serial.print(", ECHO GPIO ");
  Serial.println(PIN_ULTRASSOM_ECHO);
  Serial.print("Entrada booleana no GPIO ");
  Serial.println(PIN_BOTAO);
  Serial.print("Botao de reset no GPIO ");
  Serial.println(PIN_BOTAO_RESET);
}

// Ajusta o buffer do MQTT e os instantes iniciais dos temporizadores, para que a
// primeira leitura, a primeira conexão Wi-Fi e a primeira conexão MQTT aconteçam sem espera.
// Sem parâmetros e sem retorno.
void iniciarTemporizadores() {
  clienteMQTT.setBufferSize(TAMANHO_BUFFER_MQTT_BYTES);
  clienteMQTT.setCallback(aoReceberMensagemMQTT);
  clienteWiFi.setConnectionTimeout(TIMEOUT_CONEXAO_MQTT_MS);

  instanteUltimaTentativaWiFiMs = millis() - INTERVALO_RECONEXAO_WIFI_MS;
  instanteUltimaTentativaMQTTMs = millis() - INTERVALO_RECONEXAO_MQTT_MS;
  instanteUltimaPublicacaoMQTTMs = millis();
  instanteUltimaLeituraMs = millis() - INTERVALO_LEITURA_MS;
}

// Inicializa tudo uma vez: serial, LEDs, botões, GPS, I2C, LCD, sensor, OLED e temporizadores.
// Só chama as funções de cada parte, nessa ordem.
void setup() {
  Serial.begin(BAUD_RATE_SERIAL);

  iniciarLEDs();
  iniciarBotao();
  iniciarSensorUltrassonico();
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
  atualizarBotaoReset();

  manterConexaoWiFi();
  manterConexaoMQTT();

  clienteMQTT.loop();
  atualizarPresencaEEstadoDasTelas();
  publicarTelemetriaMQTT();
  verificarPresencaDasTelas();

  executarCicloDeLeitura();

  atualizarLEDs();
}
