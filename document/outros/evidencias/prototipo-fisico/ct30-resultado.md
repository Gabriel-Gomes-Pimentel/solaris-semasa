# Resultado do CT30 (card #199)

Caso de teste da Tabela 18 da Seção 3.4.3: reconexão ao broker MQTT com o servidor do Solaris desligado e depois ligado.

| CT | Configuração | Ação | Resultado observado | Passou? | Evidência |
|----|--------------|------|---------------------|---------|-----------|
| CT30 | Configuração base, com o Wi-Fi funcionando e o servidor desligado; firmware `sprint-03_esp32_v03` com o IP do broker na rede do ESP32 (`10.75.233.235`) | Ligar o ESP32 e observar por pelo menos 30 s; depois ligar o servidor. | Com o servidor desligado, o Serial registrou `Falha MQTT, codigo: -2` a cada 5 s, nada foi publicado e a medição continuou. Com o servidor no ar, o Serial registrou `Conectado ao broker MQTT.` e as publicações foram retomadas, sem reinício do ESP32. | Sim | `CT-30.mp4` (Serial) |

Observações:
- A conferência é só pelo Serial, como a Tabela 18 pede para o CT30.
- A linha do CT30 na Tabela 18 (Seção 3.4.3) deve receber o "Passou?" quando o MR !144 (`docs/#188/casos-de-uso-secao-3-4-3`) for mesclado em `dev`.
