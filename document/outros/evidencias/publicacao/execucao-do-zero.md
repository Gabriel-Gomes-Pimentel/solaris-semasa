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

**Como tratar a vulnerabilidade crítica** (conferido em 16/12/2026): as 4 vêm de uma só ferramenta, o `@capacitor/cli`, que gera o instalador Android e só roda na máquina de quem compila o APK (`cross-spawn` pelo `@ionic/utils-subprocess`; `glob` e `minimatch` pelo `rimraf`; `tar` direto). Nenhuma está no dashboard, no app publicado nem no servidor: `npm audit --omit=dev` dá 0 avisos em `src/web`, e `src/servidor` e `src/banco` dão 0 em todos os casos. O `npm audit fix` simulado (`--dry-run`) resolve as quatro sem subir versão maior. Tratamento combinado: não rodar o `npm audit fix` agora (ele troca o `package-lock.json` perto da entrega); antes de publicar o site, rodar `npm audit --omit=dev` e confirmar 0; depois da entrega, rodar `npm audit fix` num MR próprio, com `npm run tipos`, `npm test` e `npm run build` depois.

| Passo | Resultado |
|---|---|
| Subir o dashboard (`npm run dashboard`, porta 5173) | Abriu a tela de acesso, em modo simulado ("Protótipo com dados simulados"). Com a conta de demonstração de Administração, abriu a visão geral com 14 refúgios. |
| Subir o app (`npm run app`, porta 5174) | Abriu a tela "Usar sua localização?", sem erro no console do navegador. |

Diferença para o README: os servidores foram iniciados chamando o Vite direto, com `--open false` (para não abrir outra janela), em vez de `npm run dashboard` e `npm run app`. O script do README roda o mesmo Vite no mesmo pacote. Não rodei `npm test`, `npm run tipos` nem `npm run build` na cópia nova.

Em 16/12/2026, com a `dev` mesclada nesta branch, rodei os três em `src/web/compartilhado`, `src/web/dashboard` e `src/web/app`, mas **numa cópia que reaproveita o `node_modules` já instalado, e não numa instalação nova**: checagem de tipos sem erro; 72 testes no compartilhado, 143 no dashboard e 39 no app passaram; o build do dashboard (4,2 s) e do app (1,2 s) terminou sem erro. Ficam de fora o `npm run testar` do banco e os scripts que usam o `.env`, porque falam com o banco real.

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

## 4. Fora do escopo de aceite deste MR (16/12/2026)

* **CA01, execução por uma pessoa externa: pendente.** Só o autor seguiu os passos do README. O critério **não é cumprido por este MR** e fica fora do aceite dele. Para cumpri-lo, uma pessoa que não montou o projeto segue o README (e o manual) numa máquina dela e anota onde travou; o resultado entra aqui.
* **README renderizado no GitLab:** não conferido. Só os links locais e as âncoras foram conferidos por script.
* **Links externos:** em 16/12/2026, todos os links externos dos READMEs e deste registro responderam 200, menos os perfis do LinkedIn, que o site bloqueia para consulta automática (código 999), e `http://localhost:5174`, que só existe com o app rodando.
