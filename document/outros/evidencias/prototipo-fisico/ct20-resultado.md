# Resultado do CT20 (card #199)

Caso de teste da Tabela 28 da Seção 3.4.3: reconexão ao broker MQTT com o servidor do Solaris desligado e depois ligado.

| CT | Configuração | Ação | Resultado observado | Passou? | Evidência |
|----|--------------|------|---------------------|---------|-----------|
| CT20 | Configuração base, com o Wi-Fi funcionando e o servidor desligado; firmware `sprint-03_esp32_v03` com o IP do broker na rede do ESP32 (`10.75.233.235`) | Ligar o ESP32 e observar por pelo menos 30 s; depois ligar o servidor. | Com o servidor desligado, o Serial registrou `Falha MQTT, codigo: -2` a cada 5 s, nada foi publicado e a medição continuou. Com o servidor no ar, o Serial registrou `Conectado ao broker MQTT.` e as publicações foram retomadas, sem reinício do ESP32. | Sim | `CT-20.mp4` (Serial) |

Observações:
- A conferência é só pelo Serial, como a Tabela 28 pede para o CT20.
- A linha do CT20 na Tabela 28 (Seção 3.4.3) traz o mesmo resultado (Passou), com o link para o vídeo e para este registro.
