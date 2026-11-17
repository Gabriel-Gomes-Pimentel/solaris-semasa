// Copie este arquivo para mqtt_config.h e preencha os dados locais.
// mqtt_config.h e ignorado pelo Git para evitar publicar credenciais.
#pragma once

#define WIFI_SSID ""
#define WIFI_PASSWORD ""

#define MQTT_BROKER_HOST "broker.hivemq.com"
#define MQTT_BROKER_PORT 1883
#define MQTT_DEVICE_ID "esp32-refugio-01"
#define MQTT_DEVICE_TOKEN "" // Vazio para broker público sem autenticação.
#define MQTT_TOPIC_PREFIX "solaris/devices"

// Fuso POSIX. Sao Paulo: BRT3 (UTC-3).
#define FUSO_HORARIO "BRT3"
