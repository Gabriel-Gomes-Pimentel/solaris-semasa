// Copie este arquivo para mqtt_config.h e preencha os dados locais.
// mqtt_config.h e ignorado pelo Git para evitar publicar credenciais.
#pragma once

#define WIFI_SSID ""
#define WIFI_PASSWORD ""

#define MQTT_BROKER_HOST "" // IP ou endereço do servidor do Solaris (src/servidor), por exemplo "192.168.0.10"
#define MQTT_BROKER_PORT 1883
#define MQTT_DEVICE_ID "RC-01" // O id cadastrado no painel, no formato RC-NN (é também o usuário e o client id).
#define MQTT_DEVICE_TOKEN "" // A chave do dispositivo: no painel, Dispositivos > Rotacionar chave. Aparece uma única vez.
#define MQTT_TOPIC_PREFIX "solaris/dispositivos" // O tópico final é <prefixo>/<id>/leituras.

// Fuso POSIX. Sao Paulo: BRT3 (UTC-3).
#define FUSO_HORARIO "BRT3"
