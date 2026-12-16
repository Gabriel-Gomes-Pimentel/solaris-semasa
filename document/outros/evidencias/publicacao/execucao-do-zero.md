# Execução do zero seguindo o README (card #303)

Conferência de que uma pessoa de fora consegue rodar o projeto só com o README, numa cópia nova do repositório. Feita em 15/12/2026 por Vito Giuliano Martins Pinheiro, no Windows 11, com Node.js 24.13.0, npm 11.12.1, Arduino CLI 1.5.1 e pacote esp32 3.3.12.

## 1. Cópia nova

```bash
git clone --branch dev <endereço do repositório> pasta-nova
```

A cópia, com os arquivos grandes (imagens e vídeos, no Git LFS), ficou com cerca de 700 MB e levou mais de 10 minutos. Não é preciso nenhum arquivo local: o `.env` e o `mqtt_config.h` não vão para o Git.

## 2. Dashboard e app (seção "Instalação" do README)

```bash
cd src/web
npm install
```

Resultado: 239 pacotes instalados em 12 s, sem erro. O npm avisou de 4 vulnerabilidades em ferramentas de desenvolvimento (`cross-spawn`, `glob`, `minimatch` e `tar`, uma crítica). Elas não são do código do Solaris e não foram corrigidas aqui; `npm audit fix` fica para o grupo decidir.

| Passo | Resultado |
|---|---|
| Subir o dashboard (`npm run dashboard`, porta 5173) | Abriu a tela de acesso, em modo simulado ("Protótipo com dados simulados"). Com a conta de demonstração de Administração, abriu a visão geral com 14 refúgios. |
| Subir o app (`npm run app`, porta 5174) | Abriu a tela "Usar sua localização?", sem erro no console do navegador. |

Diferença para o README: os servidores foram iniciados chamando o Vite direto, com `--open false` (para não abrir outra janela), em vez de `npm run dashboard` e `npm run app`. O script do README roda o mesmo Vite no mesmo pacote. Não rodei `npm test`, `npm run tipos` nem `npm run build` na cópia nova.

## 3. Firmware, sem o `mqtt_config.h`

```bash
arduino-cli compile --fqbn esp32:esp32:esp32 src/firmware/versoes/<pasta da versão>
```

Bibliotecas instaladas na máquina: Adafruit AHTX0 2.0.6, Adafruit BusIO 1.17.4, Adafruit Unified Sensor 1.1.15, Adafruit GFX Library 1.13.0, Adafruit SSD1306 2.5.17, LiquidCrystal I2C 1.1.2, TinyGPSPlus 1.0.3 e PubSubClient 2.8.

| Versão | Resultado | Memória de programa |
|---|---|---|
| `sprint-02_esp32_v02` | Compilou | 316.608 bytes (24%) |
| `sprint-03_esp32_v03` | Compilou | 463.193 bytes (35%) |
| `sprint-04_esp32_v04` | Compilou (de novo depois da mudança de 15/12, abaixo) | 466.393 bytes (35%) |
| `sprint-01_wokwi_v01` | **Não compilou sem a biblioteca do sensor:** `DHTesp.h: No such file or directory`. Compilou em 16/12 depois de instalar a "DHT sensor library for ESPx" 1.19.0 | 309.859 bytes (23%) |

Em 15/12/2026 a `dev` recebeu uma alteração no `sprint-04_esp32_v04.ino` (commit `85740c9`): uma salvaguarda que liga as telas se o sensor de presença não der nenhum eco em 30 s, e o pino ECHO passou a `INPUT_PULLDOWN`. Recompilei a v04 na `dev` atualizada, sem o `mqtt_config.h`: sem erro, 466.393 bytes de programa (35%) e 34.032 bytes de memória dinâmica (10%). Não gravei na placa.

Sem o `mqtt_config.h`, a v03 e a v04 usam valores vazios e compilam, mas ficam com o MQTT desligado. A v01 foi feita para o simulador Wokwi e usa a biblioteca `DHTesp` ("DHT sensor library for ESPx"), que não é instalada para as outras versões. Na primeira conferência não instalei a biblioteca. Em 16/12/2026 instalei a "DHT sensor library for ESPx" 1.19.0 (`arduino-cli lib install`) e a v01 compilou sem erro: 309.859 bytes de programa (23%) e 23.880 bytes de memória dinâmica (7%). O !231 (cartão #327) registra 309.879 bytes. Também compilei a v05 do !219 (William), sem erro: 466.205 bytes (35%). Não gravei nenhuma na placa.
