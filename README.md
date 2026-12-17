# Inteli - Instituto de Tecnologia e Liderança 

<p align="center">
<a href= "https://www.inteli.edu.br/"><img src="assets/inteli.png" alt="Inteli - Instituto de Tecnologia e Liderança" border="0" width=40% height=40%></a>
</p>

<br>

# Solaris

## Ampareli

## 👨‍🎓 Integrantes: 
- <a href="https://www.linkedin.com/in/ana-alicia-medina/">Ana Alícia Medina Santos da Rocha Nunes</a>
- <a href="https://www.linkedin.com/in/arthur-proen%C3%A7a-87522b355/">Arthur Augusto Proença Gonçalves</a>
- <a href="https://www.linkedin.com/in/gabriel-gomes-pimentel/">Gabriel Gomes Pimentel</a>
- <a href="https://www.linkedin.com/in/kaylan-alexandre/">Kaylan Alexandre de Paula Sathler</a>
- <a href="https://www.linkedin.com/in/marianamoussa/">Mariana Pires de Carvalho Moussa</a>
- <a href="https://www.linkedin.com/in/vito-bertolai-b88260206/">Vito Giuliano Martins Pinheiro</a>
- <a href="https://www.linkedin.com/in/william-maia-95785b323/">William Junior dos Santos Maia</a>

## 👩‍🏫 Professores:
### Orientador(a)
- <a href="https://www.linkedin.com/in/marcelo-gon%C3%A7alves-phd/">Marcelo Gonçalves</a>
### Instrutores
- <a href="https://www.linkedin.com/in/bruno-grandchamp-rodilha/">Bruno Grandchamp Rodilha</a>
- <a href="https://www.linkedin.com/in/profclaudioandre/">Claudio Fernando André</a>
- <a href="https://www.linkedin.com/in/luciano-galdino-26191b36/">Luciano Galdino</a>
- <a href="https://www.linkedin.com/in/pedroteberga/">Pedro Teberga</a>
- <a href="https://www.linkedin.com/in/tiago-demay/">Tiago Demay</a>

## 📜 Descrição

O **Solaris** é a solução de Internet das Coisas (IoT) que o grupo Ampareli desenvolve com o Serviço Municipal de Saneamento Ambiental de Santo André (SEMASA) para monitorar o conforto térmico dos refúgios climáticos do município.

Santo André enfrenta ondas de calor cada vez mais frequentes e intensas, que ameaçam sobretudo idosos, crianças, pessoas com doenças crônicas e trabalhadores que ficam ao ar livre. Para proteger essa população, o município amplia Pontos de Sombra, pontos de hidratação e outros espaços que funcionam como refúgios climáticos. A efetividade desses espaços, porém, depende de conhecer as condições de cada um, e hoje as estações meteorológicas da cidade não medem o que acontece dentro dos refúgios.

O Solaris é um dispositivo instalado em cada refúgio que mede de forma contínua a temperatura e a umidade do ar e as traduz em um nível de conforto térmico: confortável, atenção ou grave. A informação chega a dois públicos. No próprio refúgio, a população vê a condição do ambiente por uma sinalização simples, com display e LEDs, sem precisar de celular ou cadastro. Em um painel em nuvem, o SEMASA acompanha cada ponto, forma o histórico de cada refúgio e identifica os dispositivos com falha ou sem comunicação para a manutenção. Um aplicativo opcional da população complementa a sinalização: tudo funciona sem ele, e ele existe para orientar quem quiser achar o refúgio mais próximo.

A solução respeita os limites definidos pelo parceiro: não coleta dados pessoais, não aciona a reposição de água e não substitui os alertas oficiais da Defesa Civil. No protótipo atual, um ESP32 mede o ambiente com o sensor AHT10 e mostra o nível em um display LCD, em um display OLED e em três LEDs, que acendem quando o sensor ultrassônico percebe alguém por perto. As leituras seguem por MQTT ao servidor do Solaris, que as guarda no banco de dados. O painel mostra essas leituras e avisa a manutenção por e-mail e notificação push quando um dispositivo para de enviar dados ou tem falha no sensor. O histórico de lançamentos, mais abaixo, resume o que cada sprint acrescentou, e a documentação completa está em [document/documentacao.md](document/documentacao.md).

<b>Link para o vídeo demonstrativo:</b> <a href="https://drive.google.com/file/d/1o9LwJmja-XkhLnHq3XgKK4eaM0lNWKAo/view?usp=sharing">vídeo do dispositivo e do painel do Solaris</a>

O vídeo foi gravado em 17/12/2026 com o protótipo físico e o firmware sprint-05_esp32_v05, ligado ao refúgio de teste do painel. Ele mostra o dispositivo passando de confortável para atenção e grave, o alerta chegando ao painel e as telas de refúgios, ocorrências, dispositivos, relatório semanal, cadastro e usuários. Para provocar a mudança de nível, o sensor foi aquecido com a mão, e por isso as temperaturas do vídeo não representam um refúgio real. O GPS e o app da população não aparecem no vídeo.


## 📁 Estrutura de pastas

Visão geral do que há na raiz do projeto:

```text
.
├── assets/                    arquivos gerais do projeto
│   ├── inteli.png               logo do Inteli
│   └── design/                  telas do Figma (app e dashboard), ícones e vídeos dos fluxos
├── document/
│   ├── documentacao.md        documentação completa do projeto (seções 1 a 6)
│   ├── ManualDeInstrucoes.md  manual de instruções do dispositivo
│   ├── ManualDeInstrucoes.pdf  manual de instruções no padrão do template do Módulo 4
│   ├── assets/                figuras da documentação e do manual, por assunto
│   │   ├── negocio/             cinco forças, SWOT, matriz de riscos e VPCs
│   │   ├── usuario/             personas, jornadas e storyboard
│   │   ├── arquitetura/         diagramas de blocos da solução e do protótipo
│   │   ├── prototipo-fisico/    esquemas, fotos, capturas do Wokwi e vídeos dos testes
│   │   ├── dashboard/           capturas do dashboard
│   │   ├── modelos-3D/          modelos 3D dos componentes e da montagem
│   │   ├── circuito-rc/         fotos e vídeos da montagem do circuito RC
│   │   └── anexos/              esquema e gráficos do circuito RC (Seção 6)
│   └── outros/                levantamentos, planejamento de testes, decisões e materiais de apoio
│       ├── prototipos/          especificações do design e checklist de consistência
│       ├── circuito-rc/         protocolo, dados e scripts da análise do circuito RC
│       └── evidencias/          registros dos testes (protótipo web, protótipo físico, banco e alerta)
├── src/
│   ├── README.md              guia dos protótipos: como rodar, instalar o app, regras e testes
│   ├── firmware/
│   │   └── versoes/             código do dispositivo, uma pasta por versão (sprint-01_wokwi_v01 a sprint-05_esp32_v05)
│   ├── servidor/              servidor do Solaris: broker MQTT, gravação das leituras e aviso de manutenção
│   ├── banco/                 banco de dados PostgreSQL no Supabase: scripts SQL, migrações, testes e README próprio
│   └── web/                   protótipos web: app/, dashboard/ e compartilhado/ (e os arquivos do npm)
└── README.md                  este arquivo
```

- <i>assets</i>: os arquivos gerais do projeto: o logo e, em <i>design</i>, as exportações das telas do Figma, os ícones e os vídeos dos fluxos.

- <i>document</i>: os documentos do projeto. A <i>documentacao.md</i> é o documento principal, e o <i>ManualDeInstrucoes.md</i> explica como montar, instalar, configurar, operar e descartar o dispositivo (também em PDF, no <i>ManualDeInstrucoes.pdf</i>, com uma cópia no <a href="https://drive.google.com/file/d/12nCjutMAfBeUMUHQV4rioERbgagfBq-c/view?usp=drivesdk">Google Drive</a>). A pasta <i>assets</i> guarda as figuras dos dois documentos organizadas por assunto, e a pasta <i>outros</i> reúne os documentos complementares, as especificações de design e as evidências dos testes.

- <i>src</i>: todo o código fonte, separado pelas partes da arquitetura: <i>firmware</i> do dispositivo, <i>servidor</i> que recebe as leituras por MQTT, <i>banco</i> de dados e <i>web</i> (os dois protótipos web com o pacote que eles compartilham). O guia está em [src/README.md](src/README.md).

- <i>README.md</i>: o guia geral sobre o projeto (o mesmo que você está lendo agora).

## 🔧 Instalação

Os protótipos web (dashboard e app) rodam com [Node.js](https://nodejs.org) 20.19 ou mais novo, com dados simulados e sem backend:

```bash
cd src/web
npm install
npm run dashboard    # http://localhost:5173
npm run app          # http://localhost:5174
```

O passo a passo, as contas de demonstração do dashboard e o [instalador Android de teste do app](src/README.md#21-baixar-o-app-para-android) (versão de depuração, sem assinatura de release) estão em [src/README.md](src/README.md). O protótipo inicial do dispositivo roda no simulador Wokwi (Seção 3.4.1 da documentação).

O [Manual de Instruções](document/ManualDeInstrucoes.md) explica como montar o dispositivo, gravar o firmware, configurar a rede e o servidor, operar o Solaris e descartar o dispositivo. Há também a [versão em PDF](document/ManualDeInstrucoes.pdf), no padrão do template do Módulo 4 (cópia no [Google Drive](https://drive.google.com/file/d/12nCjutMAfBeUMUHQV4rioERbgagfBq-c/view?usp=drivesdk)).

### Firmware do dispositivo (ESP32)

O firmware fica em `src/firmware/versoes/`, uma pasta por versão. A versão entregue é a `sprint-05_esp32_v05`, que tem a mesma montagem da v04 e calcula o nível pelo índice de calor da RN02. Para compilar e gravar:

1. Instale o **Arduino IDE 2** (ou o `arduino-cli`).
2. Instale o pacote de placas **esp32**, da Espressif Systems (testado com a **3.3.12**), e escolha a placa **ESP32 Dev Module** (`esp32:esp32:esp32`).
3. Instale as bibliotecas abaixo pelo Gerenciador de Bibliotecas, com as versões testadas. `WiFi`, `Wire` e `time` já vêm com o pacote esp32.

| Biblioteca | Autor | Versão testada |
|---|---|---|
| Adafruit AHTX0 (com Adafruit BusIO e Adafruit Unified Sensor) | Adafruit | 2.0.6 (BusIO 1.17.4, Unified Sensor 1.1.15) |
| Adafruit SSD1306 | Adafruit | 2.5.17 |
| Adafruit GFX Library | Adafruit | 1.13.0 |
| LiquidCrystal I2C | Frank de Brabander | 1.1.2 |
| TinyGPSPlus | Mikal Hart | 1.0.3 |
| PubSubClient | Nick O'Leary | 2.8 |

4. Para o dispositivo falar com o servidor, entre na pasta da versão, copie `mqtt_config.example.h` para `mqtt_config.h` e preencha a rede Wi-Fi, o endereço do servidor, o identificador (`RC-NN`) e a chave do dispositivo. O Git ignora o `mqtt_config.h`: **nunca** o envie ao repositório.
5. Abra o `.ino`, clique em **Verificar** e depois em **Carregar**. Sem o `mqtt_config.h` o firmware também compila, mas fica sem MQTT (só lê o sensor e mostra nas telas).

Com o `arduino-cli`, a verificação é:

```bash
arduino-cli compile --fqbn esp32:esp32:esp32 src/firmware/versoes/sprint-05_esp32_v05
```

As outras versões compilam do mesmo jeito, com as mesmas bibliotecas (a v02 não usa a PubSubClient). A `sprint-01_wokwi_v01` é do simulador Wokwi: ela lê um sensor DHT22 e pede a biblioteca "DHT sensor library for ESPx" (versão testada 1.19.0, de beegee_tokyo), que fornece o `DHTesp.h`, além da LiquidCrystal I2C. O passo a passo com figuras (instalação do IDE, driver USB e gravação) está na Seção 3 do [Manual de Instruções](document/ManualDeInstrucoes.md).

### Servidor e banco

O servidor (`src/servidor`) recebe as leituras por MQTT, grava no banco e avisa a manutenção, e o banco (`src/banco`) é um PostgreSQL no Supabase. Os dois precisam de um arquivo `.env` com os segredos do grupo, que não vai para o Git. Como configurar e subir cada um está em [src/servidor/README.md](src/servidor/README.md) e em [src/banco/README.md](src/banco/README.md). Sem isso, o dashboard e o app rodam com dados simulados, como acima.

## 🧰 Tecnologias utilizadas

| Parte | Tecnologias |
|---|---|
| Dispositivo | ESP32 (C++ com Arduino), sensor AHT10, telas LCD 16×2 e OLED, GPS NEO-6M, sensor de presença HC-SR04 (ultrassônico) |
| Comunicação | Wi-Fi e MQTT (cliente PubSubClient no dispositivo, broker Aedes no servidor) |
| Servidor | Node.js 20.19 ou mais novo, Aedes e supabase-js |
| Banco | PostgreSQL no Supabase |
| Avisos de manutenção | Resend (e-mail) e ntfy (push) |
| Dashboard e app | TypeScript, React 18, Vite, Leaflet, MapLibre GL JS e Capacitor 7 (instalador Android); a lista completa está em [src/README.md](src/README.md#52-stack) |
| Testes | Vitest (web) e `node --test` (servidor) |
| Segurança das dependências | `npm audit --omit=dev` dá 0 avisos em produção; os 4 avisos do `npm install` vêm da ferramenta de build do Android (`@capacitor/cli`), e o tratamento está em [execucao-do-zero.md](document/outros/evidencias/publicacao/execucao-do-zero.md) |
| Design | Figma |


## 🗃 Histórico de lançamentos

* 0.5.0 - 17/12/2026 (Sprint 5)
    * Firmware sprint-05_esp32_v05, com a mesma montagem da v04 e o nível de conforto calculado pelo índice de calor do NWS: atenção a partir de 80 °F (26,7 °C) e grave a partir de 90 °F (32,2 °C).
    * Vídeo demonstrativo do dispositivo e do painel, com o link no início deste README.
* 0.4.0 - 05/12/2026 (Sprint 4)
    * Protótipo físico online com o firmware sprint-04_esp32_v04: sensor AHT10, sensor ultrassônico HC-SR04, que acende as telas e os LEDs quando alguém se aproxima, display LCD 16x2, display OLED, três LEDs de nível, botão de envio imediato, botão de reinício e GPS NEO-6M, com a situação mostrada no Monitor Serial.
    * Servidor e broker MQTT do grupo, com a confirmação de cada leitura para a placa, e aviso de manutenção por e-mail e notificação push quando um dispositivo fica sem comunicação ou com falha no sensor.
    * Dashboard com as leituras reais do protótipo, novo visual, relatório com exportação em CSV, gestão de usuários e endereço no cadastro. App com a identidade do Solaris, tema escuro e instalador Android 1.1.
    * Manual de Instruções com componentes, montagem, instalação do firmware, configuração da rede e do broker e operação.
    * Documentação: arquitetura do protótipo (Seção 3.3.6), novas User Stories, atualização dos requisitos, das regras de negócio, dos requisitos não funcionais e da matriz de rastreabilidade e casos de teste do protótipo online em diagramas de sequência UML (Seção 3.4.4).
* 0.3.0 - 20/11/2026 (Sprint 3)
    * Firmware sprint-03_esp32_v03 com Wi-Fi, horário obtido pela rede e envio das leituras por MQTT ao servidor do Solaris, que só aceita a chave emitida pelo SEMASA. O dispositivo recebe a confirmação de cada leitura, e o botão envia a leitura na hora.
    * Banco de dados PostgreSQL no Supabase, com esquema, visões, regras de acesso, dados iniciais e testes. O app e o dashboard passaram a ler o banco a cada 10 s.
    * Primeira versão do Manual de Instruções.
    * Documentação: arquitetura da solução (Seção 3.3.5), revisão dos requisitos funcionais, das regras de negócio, dos requisitos não funcionais e da matriz de rastreabilidade, casos de uso e de teste do protótipo com MQTT e I2C (Seção 3.4.3), lista de materiais com o AHT10, o OLED e a bateria 18650 e análise experimental de um circuito RC (Seção 6.1).
    * Nova organização das pastas e dos arquivos de imagem do repositório.
* 0.2.0 - 06/11/2026 (Sprint 2)
    * Protótipos web com dados simulados: o <b>dashboard</b> do SEMASA (login e perfis, visão geral, refúgios com mapa e mapa de calor, histórico em gráficos, dispositivos, manutenção, cadastro e perfil) e o <b>app da população</b> (refúgios por proximidade, localização só no aparelho ou escolha do bairro, detalhe com nível de conforto e orientações, estados sem conexão e telas Sobre, Instalar e Compartilhar).
    * Instalador Android de teste do app (.apk, gerado com o Capacitor), em versão de depuração e sem assinatura de release.
    * Protótipos e especificações de design no Figma, com os tokens, os ícones e o checklist de consistência.
    * Casos de teste automatizados dos dois protótipos e conferências à mão do app com capturas de tela.
    * Documentação: jornada do usuário e storyboard, requisitos não funcionais (ISO/IEC 25010), requisitos e regras do app, matriz de rastreabilidade, política de privacidade com o app e o protótipo físico offline (componentes, pinagem e casos de teste).
* 0.1.0 - 23/10/2026 (Sprint 1)
    * Contexto de negócio: setor, análise SWOT, matriz de riscos, Value Proposition Canvas e lista de materiais (BOM).
    * Personas, requisitos funcionais, regras de negócio e política de privacidade de acordo com a LGPD.
    * Protótipo inicial no simulador Wokwi (ESP32, sensor de temperatura e umidade, display, LEDs e buzzer), com os casos de teste.

## 📋 Licença/License

<p xmlns:cc="http://creativecommons.org/ns#" xmlns:dct="http://purl.org/dc/terms/"><a property="dct:title" rel="cc:attributionURL" href="https://git.inteli.edu.br/graduacao/2026-2b/t28/g03">Solaris</a> by <a rel="cc:attributionURL dct:creator" property="cc:attributionName" href="https://www.inteli.edu.br/">Inteli</a>, Ampareli (<a href="https://www.linkedin.com/in/ana-alicia-medina/">Ana Alícia Medina Santos da Rocha Nunes</a>, <a href="https://www.linkedin.com/in/arthur-proen%C3%A7a-87522b355/">Arthur Augusto Proença Gonçalves</a>, <a href="https://www.linkedin.com/in/gabriel-gomes-pimentel/">Gabriel Gomes Pimentel</a>, <a href="https://www.linkedin.com/in/kaylan-alexandre/">Kaylan Alexandre de Paula Sathler</a>, <a href="https://www.linkedin.com/in/marianamoussa/">Mariana Pires de Carvalho Moussa</a>, <a href="https://www.linkedin.com/in/nicolasdely/">Nicolas Brosse Dely</a>, <a href="https://www.linkedin.com/in/vito-bertolai-b88260206/">Vito Giuliano Martins Pinheiro</a>, <a href="https://www.linkedin.com/in/william-maia-95785b323/">William Junior dos Santos Maia</a>) is licensed under <a href="https://creativecommons.org/licenses/by/4.0/?ref=chooser-v1" target="_blank" rel="license noopener noreferrer" style="display:inline-block;">CC BY 4.0<img style="height:22px!important;margin-left:3px;vertical-align:text-bottom;" src="https://mirrors.creativecommons.org/presskit/icons/cc.svg?ref=chooser-v1" alt=""><img style="height:22px!important;margin-left:3px;vertical-align:text-bottom;" src="https://mirrors.creativecommons.org/presskit/icons/by.svg?ref=chooser-v1" alt=""></a></p>
