# MANUAL DE INSTRUÇÕES — SOLARIS
<br><br>
**Parceiro de Negócio:** Serviço Municipal de Saneamento Ambiental de Santo André (SEMASA)<br>
**Grupo:** Ampareli <br>
**Instituição:** Inteli - Instituto de Tecnologia e Liderança
<br><br>
---

## 📋 Controle do Documento & Histórico de Revisões

> **Orientação:** Esta tabela deve ser atualizada ao longo de todo o módulo a cada revisão realizada pelo grupo.

| Data | Versão | Autor | Resumo da Atividade / Alterações |
| :---: | :---: | :--- | :--- |
| 18/11/2026 | 0.1 | Vito Giuliano Martins Pinheiro | Criação do manual a partir do template, com as Figuras 1 e 2, a Seção 1.1 (componentes do kit, o que não vem no kit e softwares) e a revisão contra o protótipo físico e a lista de materiais (Sprint 3) |
| 20/11/2026 | 0.2 | William Junior dos Santos Maia | Atualização da lista para incluir a entrada booleana GPIO 27 e ajuste da descrição do GPS conforme o firmware e as evidências registradas |
| 20/11/2026 | 0.3 | William Junior dos Santos Maia | Correção da função do botão e distinção entre componentes montados, previstos no esquema e ainda não testados |
| 24/11/2026 | 0.4 | Gabriel Gomes Pimentel | Montagem da Tabela 4 da Seção 6 com os materiais da montagem atual, agrupados para o plano de descarte |
| 25/11/2026 | 0.5 | Mariana Pires de Carvalho Moussa | Inclusão da abertura da Seção 6 e dos cuidados para desconectar todas as fontes de energia antes do descarte |
| 25/11/2026 | 0.6 | Gabriel Gomes Pimentel | Preenchimento do grupo Placa e módulos eletrônicos da Tabela 4 e criação da seção de Referências |
| 25/11/2026 | 0.7 | Mariana Pires de Carvalho Moussa | Preenchimento do grupo Baterias e linha da bateria da Tabela 4, com vida útil, descarte seguro e riscos |
| 26/11/2026 | 0.8 | Mariana Pires de Carvalho Moussa | Preenchimento do grupo Sinalização, montagem e botão da Tabela 4 e registro da situação do gabinete |
| 26/11/2026 | 0.9 | Gabriel Gomes Pimentel | Preenchimento do grupo Alimentação pela tomada e pelo USB da Tabela 4 |
| 27/11/2026 | 0.10 | Gabriel Gomes Pimentel | Inclusão dos pontos de descarte em Santo André e do fechamento da Seção 6 |
| 27/11/2026 | 0.11 | Mariana Pires de Carvalho Moussa | Inclusão da Tabela 5 com o quadro de riscos do descarte incorreto na Seção 6 |
| 26/11/2026 | 0.12 | Kaylan Alexandre de Paula Sathler | Requisitos de rede Wi-Fi e de acesso ao broker MQTT na Seção 1.2, no lugar do rascunho da Sprint 3; porta, TLS e tópicos ficam para o card #208 |
| 30/11/2026 | 0.13 | Arthur Augusto Proença Gonçalves | Materiais, ferramentas e cuidados antes da montagem na Seção 2; as tabelas seguintes foram renumeradas (as antigas Tabelas 4, 5 e 6 passam a ser 5, 6 e 7) |
| 30/11/2026 | 0.14 | Kaylan Alexandre de Paula Sathler | Inclusão do sensor ultrassônico HC-SR04 (item 21) na Tabela 1 e nos textos da Seção 1.1 |
| 03/12/2026 | 0.16 | Kaylan Alexandre de Paula Sathler | Seção 3.1: preparação do computador (Arduino IDE, pacote esp32, driver USB e bibliotecas do firmware) |
| 03/12/2026 | 0.17 | Kaylan Alexandre de Paula Sathler | Seção 3.2: download do firmware v03, arquivo de configuração, gravação no ESP32, conferência no Monitor Serial e erros comuns de gravação |
| 03/12/2026 | 0.18 | Kaylan Alexandre de Paula Sathler | Seção 4.1: servidor do Solaris como broker, chave do dispositivo, preenchimento do `mqtt_config.h` (Wi-Fi, endereço, porta e tópicos) e confirmação da conexão |

---

## 1. Componentes e Recursos

> 📌 **Cronograma de Preenchimento:**
> * **Rascunho / Planejamento:** Sprint 3 — Definição dos componentes, sensores e arquitetura de rede.
> * **Entrega Oficial e Consolidada:** Sprint 4.
> * **Refinamento Final:** Sprint 5.

### 1.1. Componentes Externos

Esta seção identifica os componentes visíveis no protótipo físico, os itens previstos no esquema elétrico e o sensor de distância previsto no firmware v04. A **Figura 1** mostra a montagem fotografada, com cada peça identificada por um número. A **Tabela 1** descreve os itens numerados, suas quantidades e funções; ela também indica quando um item aparece apenas no esquema ou não consta na lista de materiais. A presença no esquema não comprova que a função elétrica foi testada. A **Tabela 2** lista os recursos externos necessários, e a **Tabela 3** os programas, serviços e equipamentos usados para acompanhar as leituras.

O Solaris mede a temperatura e a umidade do ar em um refúgio climático, diz se o ambiente está confortável, em atenção ou grave, e mostra isso no próprio dispositivo (telas e luzes) e, pela internet, no painel da prefeitura e no aplicativo da população. Na versão v04 do programa, as telas e as luzes só ligam quando alguém chega perto, percebido por um sensor de distância (item 21).

> ⚠️ **Aviso de segurança.** O dispositivo tem entrada de **220 V** da tomada e **baterias de lítio**. **Desconecte a alimentação** (tire o cabo da tomada, desligue a chave ON-OFF e retire as baterias) **antes de manusear o circuito**. **Não altere as ligações da rede elétrica nem das baterias** sem a orientação de uma pessoa habilitada. Esta lista descreve as peças para você reconhecê-las, e não é instrução para abrir, ligar ou modificar a parte elétrica.

*Figura 1: Componentes do protótipo físico, numerados como na Tabela 1. O firmware lê o GPS pela UART, mas os testes registrados ainda não demonstraram uma posição válida. A legenda incorporada à fotografia que diz que o GPS está “ainda sem função” é anterior à versão atual do firmware. A entrada booleana (item 20) e o sensor ultrassônico (item 21) não estão visíveis nesta fotografia. A fonte de 5 V, o receptáculo de 220 V, as baterias 18650 e a chave ON-OFF do esquema elétrico também não aparecem nesta foto (veja a Figura 2).*
![Figura 1 - Componentes do kit do dispositivo, numerados de 1 a 15](assets/prototipo-fisico/fotos/figura-1-componentes-do-kit.jpeg)
*Fonte: Autoria própria (2026), com fotografia do protótipo físico e marcações numéricas.*

Os números de 1 a 15 da Tabela 1 são os mesmos da Figura 1. Os itens 16 a 19 aparecem no esquema elétrico, mas não na fotografia; a **Figura 2** mostra ilustrações genéricas desses componentes. A coluna "Na lista de materiais" indica como cada item aparece na configuração planejada da Seção 3.1.7.

**Tabela 1 – Componentes do protótipo físico e itens previstos no esquema elétrico**

| Item | Componente | Qtd. | Para que serve | Especificações | Na lista de materiais |
| :---: | :--- | :---: | :--- | :--- | :--- |
| **1** | Placa ESP32 DevKit, com o módulo ESP-32U | 1 | É o "cérebro" do dispositivo: lê o sensor, decide o nível de conforto, comanda as telas e as luzes e envia os dados pelo Wi-Fi. | Wi-Fi de 2,4 GHz; funciona com 5 V; tem conector para antena externa (item 15). | SEM-102, mas a lista prevê outra placa (ESP32-S3) |
| **2** | Sensor AHT10 | 1 | Mede a temperatura e a umidade do ar. | De −40 °C a +85 °C (erro de ±0,3 °C) e de 0 % a 100 % de umidade (erro de ±2 %); 3,3 V. | SEM-115 |
| **3** | Módulo GPS GY-GPS6MV2, com antena | 1 | Pode fornecer a localização do dispositivo. O firmware lê os dados pela UART, mas os testes registrados ainda não demonstraram uma posição válida. | Chip NEO-6M; antena de cerâmica quadrada ligada ao módulo; 3,3 V. | OPC-102 (opcional na lista) |
| **4** | Tela LCD 16×2 | 1 | Escreve a temperatura, a umidade e o nível em texto (por exemplo, "CONFORTAVEL"). | 16 colunas e 2 linhas, fundo azul; ligada por um pequeno módulo de 4 fios (I²C). | Não consta |
| **5** | Tela OLED 0,96″ | 1 | Mostra a temperatura, a umidade, o nível e um rosto (sorriso, neutro ou triste). | 128 × 64 pontos; módulo de 4 pinos (I²C). | SEM-116 |
| **6** | LEDs de 5 mm: verde, amarelo e vermelho | 3 (1 de cada) | São as luzes de aviso: **verde** = confortável, **amarelo** = atenção (pisca quando o sensor falha) e **vermelho** = grave. | 5 mm. | SEM-111 |
| **7** | Resistores de 220 Ω | 3 | Protegem os LEDs: cada resistor limita a corrente de um LED para ele não queimar. | 220 ohms (Ω), ¼ W. | SEM-103 |
| **8** | Protoboard | 1 | Placa cheia de furinhos onde as peças são encaixadas e ligadas **sem solda**. | Tamanho normal. | Não consta (a lista prevê uma placa de circuito impresso) |
| **9** | Fios jumper | cerca de 20 | Fios com ponta de encaixe que ligam as peças entre si e à protoboard. | Dois tipos: macho-macho e macho-fêmea. | Não consta |
| **10** | Cabo USB (micro-USB) | 1 | Alimenta a placa com 5 V e permite gravar o programa e ver as mensagens no computador. | Ponta micro-USB na placa. | Não consta |
| **11** | Conector DC fêmea (jack) | 1 | É a entrada da energia que vem da fonte ligada na tomada. | Com borne de parafuso. | Não consta |
| **12** | Módulo comutador X801 | 1 | Está representado no esquema elétrico para selecionar entre a fonte da rede e a bateria. A comutação automática não foi testada na montagem. | Módulo azul com relé e bornes de parafuso. | Não consta; a BOM prevê chave seletora e módulo carregador JL-1P |
| **13** | Diodo zener | 1 | Está representado na linha da bateria no esquema elétrico. A função exata não está documentada. | O modelo e a tensão não estão registrados. | Não consta |
| **14** | Regulador T8L05, saída de 5 V | 1 | Está representado no esquema para reduzir a tensão da bateria de cerca de 8 V para 5 V. O funcionamento com bateria não foi testado na montagem. | Módulo de três terminais, conforme o esquema. | Não consta |
| **15** | Antena Wi-Fi de 2,4 GHz | 1 | Melhora o sinal de Wi-Fi para o dispositivo enviar os dados. | Haste preta com conector SMA. | Não consta |
| **16** | Fonte de 5 V | 1 | Está representada no esquema como alimentação pela rede. A operação dessa fonte na montagem não foi testada. | Referência S-360-60 no esquema elétrico. | SEM-201, mas a BOM atual prevê fonte de 12 V e conversor |
| **17** | Receptáculo de entrada da rede | 1 | Recebe o cabo de alimentação da tomada, conforme o esquema. A ligação à rede ainda não foi testada. | O esquema mostra 220 V~, mas a representação do receptáculo está marcada como 120 V; tensão e modelo precisam ser confirmados antes de energizar. | SEM-204 (entrada C14) |
| **18** | Baterias de lítio 18650 | 2 | Fonte alternativa representada no esquema elétrico; o funcionamento do dispositivo alimentado por bateria ainda não foi testado. | Samsung ICR18650-22P, 3,7 V cada (cerca de 8 V no conjunto). | A BOM prevê uma célula 18650 no módulo carregador JL-1P |
| **19** | Chave ON-OFF de alavanca | 1 | Liga e desliga o dispositivo. | Chave de alavanca de 2 posições. | SEM-207 (chave geral ON-OFF) |
| **20** | Botão momentâneo | 1 | Ao ser pressionado, pede o envio imediato da leitura por MQTT, sem esperar os 30 s do envio periódico. O envio respeita o intervalo mínimo de 3 s entre publicações. | Ligado entre GPIO 27 e GND; pull-up interno; debounce por software, com 50 ms estáveis. | Não consta na lista de materiais |
| **21** | Sensor ultrassônico HC-SR04 | 1 | Mede a distância até o primeiro obstáculo à frente do dispositivo. O programa v04 usa a medida só para saber se alguém está perto: com alguém a até 1 m, liga as telas e as luzes; sem ninguém por perto por cerca de 5 s, desliga. Não conta nem identifica pessoas, e a medida não é enviada ao painel. Esse programa ainda não tem teste registrado, e o sensor não aparece na montagem fotografada. | Mede de 2 cm a 4 m (o programa usa até cerca de 1,2 m); 5 V; disparo no GPIO 25 e eco no GPIO 26. O eco sai em 5 V e a entrada da placa aceita 3,3 V: o programa indica usar um divisor de tensão, mas essa ligação não está documentada. | Não consta |

*Fonte: Autoria própria (2026), com base no protótipo físico, no esquema elétrico atualizado, no firmware v04 e na lista de materiais da Seção 3.1.7 da documentação.*

*Figura 2: Ilustração genérica dos itens 16 a 19 previstos no esquema elétrico e ausentes da foto da Figura 1. Os desenhos são ilustrativos: o aspecto e o tamanho das peças variam conforme o fabricante. O uso da fonte da rede e das baterias não foi testado na montagem.*
![Figura 2 - Ilustração genérica da fonte de 5 V, do receptáculo de 220 V, das baterias 18650 e da chave ON-OFF](assets/prototipo-fisico/fotos/figura-2-componentes-fora-da-foto.png)
*Fonte: Autoria própria (2026).*

**Diferenças entre a montagem, o esquema e a lista de materiais.** A Tabela 1 identifica os componentes visíveis na montagem e os itens que aparecem apenas no esquema. A montagem fotografada usa a placa ESP32 comum, o AHT10, os displays, os LEDs e a protoboard; a alimentação demonstrada na foto é USB. O módulo comutador X801, o regulador T8L05, o diodo zener, a fonte da rede e as baterias aparecem no esquema ou na fotografia, mas a alimentação por rede e bateria não foi testada. A BOM descreve outra configuração planejada, com ESP32-S3, fonte de 12 V, conversor LM2596, célula 18650 e módulo carregador JL-1P. A tela LCD 16×2, a protoboard, os fios jumper, o cabo USB, a antena e o sensor ultrassônico HC-SR04 não constam na BOM. O HC-SR04 vem do firmware v04, que ainda não tem teste registrado. Portanto, a presença de um componente na foto ou no esquema não comprova o funcionamento da alimentação correspondente.

**Tabela 2 – O que não vem no kit**

| Item | Para que serve | Observação |
| :--- | :--- | :--- |
| Tomada de 220 V | Fornece a energia do dispositivo, pelo receptáculo do item 17. | Não vem no kit. |
| Computador com navegador de internet | Gravar o programa no dispositivo e abrir o painel da prefeitura. | Não vem no kit. |
| Celular | Usar o aplicativo da população. | Android; o aplicativo de teste é instalado por um arquivo, ou abre no navegador. |
| Rede Wi-Fi de 2,4 GHz com internet | O dispositivo envia as leituras por ela e acerta o relógio pela internet. | O dispositivo **não** usa redes de 5 GHz. |
| Gabinete (caixa) | Proteger o dispositivo. | **Ainda não existe:** hoje o dispositivo funciona montado na protoboard, sobre a bancada. |
| Peças opcionais do projeto (sensor de pressão BME280, sensor de vazão de água e a tela TFT de 2,8″) | Possíveis acréscimos futuros. | **Não fazem parte do kit.** |

*Fonte: Autoria própria (2026).*

**Tabela 3 – Programas, serviços e equipamentos complementares**

| Item | Para que serve | Observação |
| :--- | :--- | :--- |
| **Programa do dispositivo** (firmware) | Faz o dispositivo ler o sensor, mostrar o nível e enviar as leituras. É gravado na placa (item 1). | Versão da Sprint 3. Em desenvolvimento. |
| **Servidor do Solaris** | Recebe as mensagens do dispositivo e grava as leituras no banco de dados. Só aceita dispositivos cadastrados, com a chave própria de cada um. | Hoje roda **de forma local**, em um computador da mesma rede do dispositivo (Seção 1.2). |
| **Banco de dados e login (Supabase)** | Guarda as leituras e os cadastros e controla quem entra no painel. | Serviço na internet; plano gratuito de teste. |
| **Painel de acompanhamento** (dashboard) | Quem trabalha na prefeitura vê os refúgios, o histórico, os dispositivos e a manutenção. | Abre no navegador do computador, com e-mail e senha dados pela administração. |
| **Aplicativo da população** | A pessoa procura o refúgio mais próximo e vê o nível de conforto. | Abre no navegador ou é instalado no celular Android. |
| **Computador e celular** | Usar o painel e o aplicativo. | Equipamentos complementares, não incluídos no kit. |

*Fonte: Autoria própria (2026).*

### 1.2. Requisitos de Conectividade
Para enviar as leituras, o dispositivo precisa de uma rede Wi-Fi e de acesso a um broker MQTT, o servidor que recebe as mensagens do dispositivo e as registra para que apareçam no painel e no aplicativo. Confira os itens abaixo antes da instalação.

#### Rede Wi-Fi

* **Frequência:** 2,4 GHz. O dispositivo não se conecta a redes de 5 GHz.
* **Tipo de rede:** rede privada protegida por senha (WPA/WPA2-Personal), informada por nome da rede (SSID) e senha.
* **Redes não suportadas:** redes com página de login no navegador (portal cativo, comum em Wi-Fi de visitantes) e redes corporativas que pedem usuário e senha individuais (WPA2-Enterprise).
* **Alcance:** o dispositivo deve ficar dentro da área de cobertura do roteador, com sinal estável. Recomenda-se intensidade de sinal (RSSI) igual ou melhor que -70 dBm no ponto de instalação. Paredes, lajes e estruturas metálicas reduzem o alcance.
* **Roteador dual band:** se o roteador transmite 2,4 GHz e 5 GHz com o mesmo nome de rede, confirme que a faixa de 2,4 GHz está ativa. Se o dispositivo não se conectar, peça à equipe de TI uma rede separada só em 2,4 GHz.

#### Broker MQTT

* **Broker usado:** o servidor do Solaris (Tabela 3). Ele só aceita dispositivos cadastrados, com a chave própria de cada um, gerada no painel. Nesta versão, ele roda em modo de teste, em um computador da mesma rede local do dispositivo, e ainda não tem hospedagem definitiva. Esse modo de teste não usa conexão segura (TLS).
* **Endereço do broker:** é o endereço IP do computador onde o servidor do Solaris está em execução. O dispositivo é configurado com esse endereço (passo a passo na Seção 4).
* **Computador do broker:** precisa ficar ligado, com o servidor do Solaris em execução, e conectado à mesma rede local do dispositivo.
* **Comunicação entre aparelhos:** a rede precisa deixar o dispositivo alcançar o computador do broker. Redes de escola, de empresa e de visitantes costumam isolar os aparelhos entre si. Nesse caso, peça à equipe de TI que libere essa comunicação ou indique outra rede.
* **Acesso à internet:** obrigatório, mesmo com o broker na rede local. O dispositivo acerta o relógio pela internet, nos servidores de horário pool.ntp.org e time.google.com, e só envia leituras depois disso, porque cada leitura leva a data e a hora da coleta. O servidor do Solaris também precisa de internet para gravar as leituras no banco de dados (Tabela 3).
* **Bloqueios de rede:** firewalls ou filtros que bloqueiam conexões MQTT impedem o envio dos dados. Nesse caso, a equipe de TI precisa liberar a conexão do dispositivo ao endereço do broker, inclusive no firewall do computador que o executa.
* **Brokers públicos:** não use brokers públicos, como o da HiveMQ (broker.hivemq.com). O dispositivo até se conecta, mas as leituras não chegam ao banco de dados nem ao painel. Além disso, esses brokers são compartilhados e não exigem conta, então outras pessoas podem ler as mensagens publicadas.
* **Broker definitivo:** quando o servidor do Solaris for hospedado, na infraestrutura da SEMASA ou em outro serviço, o dispositivo será reconfigurado com o endereço fornecido pela equipe de TI da SEMASA (passo a passo na Seção 4). A hospedagem definitiva ainda não foi decidida.

---

## 2. Guia de Montagem

> **Estado:** materiais, ferramentas e cuidados escritos na Sprint 4; o esquema de ligação, o passo a passo e a verificação da montagem estão em preenchimento.

> 📌 **Cronograma de Preenchimento:**
> * **Entrega Oficial e Consolidada:** Sprint 4 — O protótipo físico estará montado e integrado.
> * **Refinamento Final:** Sprint 5.

Antes de começar a montagem, separe os materiais e as ferramentas desta seção e leia os cuidados de segurança. A montagem do protótipo é feita em uma **protoboard**, uma placa cheia de furinhos em que as peças são encaixadas e ligadas sem solda.

### 2.1. Materiais

A **Tabela 4** lista os materiais usados para montar o dispositivo, com a quantidade e a função de cada um na montagem. Os números são os mesmos da **Tabela 1** da Seção 1.1, em que estão as especificações de cada peça. Os itens 1 a 15 aparecem na **Figura 1**, e os itens 16 a 19, na **Figura 2**. Os itens foram separados em duas partes: a do circuito que lê, mostra e envia as informações, e a da alimentação por tomada e bateria, que aparece no esquema elétrico e ainda não foi testada.

**Tabela 4 – Materiais para a montagem do dispositivo**

| Parte | Material (item da Tabela 1) | Qtd. | Para que serve na montagem |
| :--- | :--- | :---: | :--- |
| Circuito | Placa ESP32 DevKit com o módulo ESP-32U (item 1) | 1 | Recebe as ligações das outras peças e executa o programa do dispositivo. |
| Circuito | Sensor AHT10 (item 2) | 1 | Mede a temperatura e a umidade do ar. |
| Circuito | Módulo GPS GY-GPS6MV2 com antena (item 3) | 1 | Pode enviar dados de localização à placa. Os testes ainda não demonstraram uma posição válida. |
| Circuito | Tela LCD 16×2 com módulo de 4 fios (item 4) | 1 | Escreve a temperatura, a umidade e o nível de conforto. |
| Circuito | Tela OLED 0,96″ (item 5) | 1 | Mostra a temperatura, a umidade, o nível e um rosto. |
| Circuito | LEDs de 5 mm: verde, amarelo e vermelho (item 6) | 3 (1 de cada) | Indicam o nível de conforto pela cor. |
| Circuito | Resistores de 220 Ω (item 7) | 3 | Um para cada LED, para limitar a corrente e não queimar o LED. |
| Circuito | Protoboard de tamanho normal (item 8) | 1 | Base em que as peças são encaixadas sem solda. |
| Circuito | Fios jumper macho-macho e macho-fêmea (item 9) | cerca de 20 | Ligam as peças entre si e à protoboard. |
| Circuito | Cabo USB com ponta micro-USB (item 10) | 1 | Alimenta a placa com 5 V e permite gravar o programa. |
| Circuito | Antena Wi-Fi de 2,4 GHz (item 15) | 1 | É ligada ao conector de antena da placa para melhorar o sinal de Wi-Fi. |
| Circuito | Botão momentâneo (item 20) | 1 | Pede o envio imediato de uma leitura. |
| Alimentação por tomada e bateria | Conector DC fêmea (item 11), módulo comutador X801 (item 12), diodo zener (item 13) e regulador T8L05 (item 14) | 1 de cada | No esquema elétrico, o conector recebe a energia da fonte, o módulo X801 escolhe entre tomada e bateria e o regulador reduz a tensão da bateria. A função do diodo zener não está documentada. |
| Alimentação por tomada e bateria | Fonte de 5 V (item 16), receptáculo de entrada da rede (item 17) e chave ON-OFF (item 19) | 1 de cada | Fazem, no esquema elétrico, a alimentação pela tomada e servem para ligar e desligar o dispositivo. |
| Alimentação por tomada e bateria | Baterias de lítio 18650 (item 18) | 2 | São a fonte alternativa representada no esquema elétrico. |

*Fonte: Autoria própria (2026), com base na Tabela 1 da Seção 1.1 deste manual.*

Para montar e testar o circuito, use somente o **cabo USB** como fonte de energia. A alimentação por tomada e bateria usa a rede elétrica de **127 V ou 220 V** e **baterias de lítio**, ainda não foi testada e só deve ser montada por uma pessoa habilitada.

### 2.2. Ferramentas

O encaixe na protoboard não exige solda. Separe:

* **Chave de fenda pequena:** para apertar os bornes de parafuso (os pontos em que o fio é preso por um parafuso) do conector DC e do módulo X801, na parte de alimentação, que só deve ser montada por uma pessoa habilitada.
* **Computador com porta USB:** para gravar o programa na placa, alimentar o circuito durante a montagem e ler as mensagens que o dispositivo envia. O computador não vem no kit (Tabela 2).

### 2.3. Cuidados antes de começar

> ⚠️ **Aviso de segurança.** Nunca coloque, tire ou troque um fio com o dispositivo ligado.

1. **Desligue toda a energia** antes de mexer nas ligações: tire o cabo USB, tire o cabo da tomada, desligue a chave ON-OFF e retire as baterias, quando a montagem tiver esses itens.
2. **Não mexa nas ligações da rede elétrica nem das baterias** sem a orientação de uma pessoa habilitada.
3. **Monte sobre uma mesa limpa, seca e que não conduza eletricidade**, como uma mesa de madeira, sem líquidos e sem pedaços de metal por perto.
4. **Confira a tensão das peças principais antes de ligar** (a tensão é a força da energia elétrica, medida em volts, V): o sensor AHT10 e o módulo GPS usam **3,3 V**, e a tela LCD usa **5 V**. A tensão da tela OLED ainda será confirmada no esquema de ligação. Todas as peças compartilham o **GND**, que é o ponto de retorno da energia. Ligar uma peça na tensão errada pode danificá-la.
5. **Não ligue um LED sem o resistor** de 220 Ω, porque ele pode queimar.
6. **Segure as placas pelas bordas** e não force os encaixes, para não entortar os pinos.
7. **Mantenha os terminais das baterias longe de objetos de metal** e não use uma bateria amassada, furada, estufada ou vazando.
8. **Confira as ligações antes de ligar a energia.** Se algo aquecer, soltar cheiro ou fumaça, desligue a energia e não volte a ligar até a causa ser encontrada.

### Passo a Passo para Montagem Física:

O passo a passo será escrito na Sprint 4.

---

## 3. Guia de Instalação

Esta seção explica como preparar um computador para gravar o programa do dispositivo (o **firmware**) na placa ESP32 (item 1 da Tabela 1). Os passos valem para um computador que nunca foi usado com o Solaris. A configuração da rede Wi-Fi e do servidor fica na Seção 4.

A instalação física no refúgio (posição, altura e proteção contra água e poeira) ainda não está descrita, porque o dispositivo ainda não tem gabinete (Tabela 2).

### 3.1. Preparação do computador e das bibliotecas

Faça esta parte **uma vez** em cada computador que for gravar o programa.

#### O que você precisa

* Um **computador com Windows** e acesso à internet. A gravação do programa foi testada só no Windows.
* O **cabo USB** do kit (item 10 da Tabela 1). Ele precisa ser um cabo **de dados**: alguns cabos só carregam o celular e não deixam o computador "enxergar" a placa.
* A **placa ESP32** do dispositivo (item 1).

#### Passo 1 – Instalar o Arduino IDE

O **Arduino IDE** é o programa em que o firmware é aberto e gravado na placa. O Solaris usa o **Arduino IDE 2**.

1. No navegador, abra a página oficial de downloads do Arduino: `https://www.arduino.cc/en/software`.
2. Baixe o **Arduino IDE 2** para Windows.
3. Abra o arquivo baixado e siga o instalador, aceitando as opções que já vêm marcadas.
4. Se o Windows perguntar se deseja instalar **drivers** (programas que fazem o computador reconhecer placas ligadas no USB), clique em **Instalar**.
5. Abra o Arduino IDE.

#### Passo 2 – Instalar o suporte à placa ESP32

O Arduino IDE não vem pronto para a placa ESP32. É preciso instalar o **pacote de placas esp32**, da fabricante Espressif.

1. No Arduino IDE, abra **Arquivo > Preferências**.
2. No campo **URLs adicionais do Gerenciador de Placas**, cole o endereço abaixo, publicado pela Espressif, e clique em **OK**:
   `https://espressif.github.io/arduino-esp32/package_esp32_index.json`
3. Abra **Ferramentas > Placa > Gerenciador de Placas**.
4. Na busca, digite **esp32**.
5. Escolha o pacote **esp32**, de **Espressif Systems**, e clique em **Instalar**. Não confunda com o pacote "Arduino ESP32 Boards", que é de outra placa.
6. Espere a instalação terminar. Ela pode demorar alguns minutos.
7. Confira: em **Ferramentas > Placa > esp32**, deve aparecer a opção **ESP32 Dev Module**, que é a usada pelo Solaris.

#### Passo 3 – Conferir o driver USB da placa

A placa tem um pequeno chip que faz a ponte entre o USB e a ESP32. O chip fica na placa DevKit, ao lado da entrada micro-USB. O Windows precisa de um **driver** para esse chip.

1. Ligue a placa ao computador com o cabo USB.
2. Abra o **Gerenciador de Dispositivos** do Windows (clique com o botão direito no botão Iniciar e escolha **Gerenciador de Dispositivos**).
3. Abra o grupo **Portas (COM e LPT)**. A placa deve aparecer como uma porta **COM** com um número, por exemplo **COM3**. Anote esse número: ele será usado na gravação (Seção 3.2).
4. Se nenhuma porta nova aparecer, ou se aparecer um aparelho com um triângulo amarelo:
   1. Troque o cabo por outro cabo **de dados** e tente de novo.
   2. Se continuar, instale o driver do chip **CP210x**, da Silicon Labs, baixado do site da fabricante, e reinicie o computador.

#### Passo 4 – Instalar as bibliotecas

**Bibliotecas** são partes de programa prontas que o firmware usa para falar com cada peça. A lista abaixo saiu das linhas `#include` do firmware (`src/firmware/versoes/sprint-04_esp32_v04/sprint-04_esp32_v04.ino`).

1. No Arduino IDE, abra **Ferramentas > Gerenciar Bibliotecas**.
2. Para cada biblioteca da lista, digite o nome na busca, confira o autor e clique em **Instalar**.
3. Se o Arduino IDE perguntar se deseja instalar também as **dependências** (outras bibliotecas de que ela precisa), clique em **Instalar tudo**.

| Nome para buscar | Autor | Para que serve no Solaris |
| :--- | :--- | :--- |
| Adafruit AHTX0 | Adafruit | Ler o sensor de temperatura e umidade AHT10 (item 2). Instala junto a Adafruit BusIO e a Adafruit Unified Sensor. |
| Adafruit SSD1306 | Adafruit | Desenhar na tela OLED (item 5). |
| Adafruit GFX Library | Adafruit | Desenhar letras e formas na tela OLED, junto com a anterior. |
| LiquidCrystal I2C | Frank de Brabander | Escrever na tela LCD 16×2 (item 4). |
| TinyGPSPlus | Mikal Hart | Ler as mensagens do módulo GPS (item 3). |
| PubSubClient | Nick O'Leary | Enviar as leituras ao servidor do Solaris por MQTT, o "idioma" de mensagens entre o dispositivo e o servidor. |

As bibliotecas `WiFi`, `Wire` e `time`, também usadas pelo firmware, **já vêm com o pacote esp32** do Passo 2 e não precisam ser instaladas.

Com isso, o computador está pronto. A gravação do programa na placa está na Seção 3.2.

### 3.2. Gravação do firmware e verificação

Esta parte grava o programa na placa ESP32 e confere, pelo computador, se ele começou a funcionar. Antes, faça a Seção 3.1 e monte o circuito como na Seção 2, ligado **só pelo cabo USB**.

#### Passo 1 – Baixar o firmware do repositório

O firmware fica no repositório do projeto, no GitLab do Inteli: `https://git.inteli.edu.br/graduacao/2026-2b/t28/g03`. A SEMASA recebe o repositório completo, com todas as versões do firmware. Use a pasta `src/firmware/versoes/sprint-04_esp32_v04/`, que é a versão descrita neste manual.

1. Abra o endereço do repositório no navegador. Se o GitLab pedir usuário e senha, peça o arquivo `.zip` do repositório à equipe e siga do item 3.
2. Clique no botão **Code** e, em **Download source code**, escolha **zip**.
3. Abra a pasta de downloads e extraia o arquivo `.zip` (botão direito > **Extrair tudo**).
4. Dentro da pasta extraída, abra `src/firmware/versoes/sprint-04_esp32_v04/`. Ela tem dois arquivos:
   * `sprint-04_esp32_v04.ino`: o programa;
   * `mqtt_config.example.h`: o modelo do arquivo de configuração da rede e do servidor.

Não mude o nome da pasta nem o do arquivo `.ino`: o Arduino IDE só abre o programa se os dois tiverem o mesmo nome.

A v04 foi testada na placa em 30/11/2026, nos casos CT27, CT30, CT31 e CT32 (Seção 3.4.3 da documentação). A pasta `sprint-03_esp32_v03` tem a versão anterior, sem o sensor de distância (item 21 da Tabela 1) e com o botão ligado ao GND. Não use essa pasta com este manual.

#### Passo 2 – Criar o arquivo de configuração

O programa lê o nome e a senha do Wi-Fi, o endereço do servidor e a chave do dispositivo de um arquivo chamado `mqtt_config.h`. Esse arquivo **não vem no repositório**, de propósito: ele guarda senhas e não pode ser publicado.

1. Na pasta `sprint-04_esp32_v04`, faça uma cópia do arquivo `mqtt_config.example.h`.
2. Renomeie a cópia para **`mqtt_config.h`**, exatamente assim. Se o Windows esconder o final `.h` dos nomes, ative em **Exibir > Extensões de nomes de arquivos** no Explorador de Arquivos.
3. Deixe o `mqtt_config.h` **na mesma pasta** do arquivo `.ino`.
4. Preencha os valores seguindo a **Seção 4.1**. Sem eles, o programa funciona no próprio dispositivo (telas e luzes), mas não envia as leituras.

> ⚠️ **Cuidado com as senhas.** Escreva a senha do Wi-Fi e a chave do dispositivo **só** no `mqtt_config.h`, nunca no arquivo `.ino`. Não envie o `mqtt_config.h` por mensagem nem o coloque no repositório.

#### Passo 3 – Abrir o projeto e escolher a placa e a porta

1. Ligue a placa ao computador com o cabo USB.
2. No Arduino IDE, abra **Arquivo > Abrir** e escolha o arquivo `sprint-04_esp32_v04.ino`. O Arduino IDE abre o programa, com uma aba para cada arquivo da pasta. Se a aba `mqtt_config.h` não aparecer, feche o projeto e abra de novo.
3. Em **Ferramentas > Placa > esp32**, escolha **ESP32 Dev Module**.
4. Em **Ferramentas > Porta**, escolha a porta **COM** anotada na Seção 3.1 (Passo 3).
5. Deixe as outras opções do menu **Ferramentas** como vieram.

#### Passo 4 – Gravar

1. Clique no botão **Verificar** (o sinal de "certo", no alto à esquerda). O Arduino IDE prepara o programa e mostra o andamento na área de mensagens, na parte de baixo. Espere terminar sem mensagens de erro.
2. Clique no botão **Carregar** (a seta para a direita, ao lado do Verificar). O Arduino IDE prepara o programa de novo e começa a gravar na placa.
3. Quando aparecer a mensagem `Connecting...`, a gravação está esperando a placa. Se ela ficar parada nessa mensagem, **segure o botão BOOT** da placa até a gravação começar e a porcentagem subir.
4. Espere a gravação chegar a 100 %. A placa reinicia sozinha e começa a rodar o programa.

#### Passo 5 – Conferir no Monitor Serial

O **Monitor Serial** mostra, no computador, as mensagens que o programa escreve enquanto funciona.

1. Com a placa ainda ligada no USB, abra **Ferramentas > Monitor Serial**.
2. No canto do Monitor Serial, escolha a velocidade **115200 baud**.
3. Para ver as mensagens desde o começo, aperte uma vez o botão **EN** da placa (ou tire e ponha o cabo USB). O programa reinicia.
4. Confira as mensagens de partida. Cada peça encontrada escreve uma linha, e depois o programa mostra os pinos do sensor de distância e dos dois botões:

```
LCD 16x2 encontrado em 0x27
AHT10 inicializado em 0x38.
OLED encontrado em 0x3C
Monitor climatico iniciado.
GPS configurado para 9600 baud.
Sensor ultrassonico: TRIG GPIO 25, ECHO GPIO 26
Entrada booleana no GPIO 27
Botao de reset no GPIO 14
```

O LCD também pode aparecer em `0x3F`, e o OLED em `0x3D`: o programa procura nos dois endereços.

5. Depois da partida, a cada 2 segundos aparece a leitura do sensor e a situação do GPS, por exemplo:

```
Temperatura: 23.40 C | Umidade: 58.40 % | Estado: CONFORTAVEL
GPS recebe dados, aguardando posicao valida.
```

O estado pode ser `CONFORTAVEL`, `ATENCAO` ou `GRAVE`, os mesmos níveis das telas e das luzes. Não é alerta oficial. Alertas: Defesa Civil. Como diz a Tabela 1, o GPS ainda não demonstrou uma posição válida, então a linha do GPS pode continuar como "aguardando posicao valida" ou "sem dados UART".

6. A cada 1,5 segundo aparece também o bloco do sensor de distância, por exemplo:

```
--------- ULTRASSOM ---------
Distancia: 85.3 cm
Faixa: ate 1 metro
Displays: LIGADOS
-----------------------------
```

As telas e as luzes começam apagadas e só ligam quando alguém fica a até 1 m do sensor. Nessa hora aparece `Presenca detectada a ate 1 m: displays ligados.`. Sem ninguém perto por cerca de 5 segundos, elas apagam e aparece `Nenhuma pessoa a ate 1 m: displays desligados.`. A exceção é a falha do sensor de temperatura: a luz amarela pisca mesmo sem ninguém perto. Com nada a menos de cerca de 1,2 m, o bloco mostra `Distancia: Sem eco detectado`, o que é normal. Se essa linha continuar com a mão parada a um palmo do sensor, confira as ligações do sensor de distância (item 21 da Tabela 1).

7. Se o `mqtt_config.h` ainda não foi preenchido, aparece também esta linha, e o dispositivo não envia as leituras:

```
MQTT desativado: crie o mqtt_config.h (copie o mqtt_config.example.h).
```

Com o arquivo preenchido, as linhas de conexão com o Wi-Fi e com o servidor estão explicadas na Seção 4.1.

#### Erros comuns na gravação

* **A gravação fica parada em `Connecting...` e depois dá erro.** Segure o botão **BOOT** da placa enquanto a gravação tenta se conectar, como no Passo 4.
* **O menu Ferramentas > Porta está vazio ou cinza.** O computador não reconheceu a placa. Troque o cabo por um cabo de dados e confira o driver (Seção 3.1, Passo 3).
* **O Verificar para com uma mensagem de erro que cita um arquivo terminado em `.h`** (por exemplo, `PubSubClient.h: No such file or directory`). Falta a biblioteca desse arquivo. Instale-a pela Seção 3.1, Passo 4, e clique em Verificar de novo.
* **O Monitor Serial mostra letras e símbolos sem sentido.** A velocidade está errada. Escolha **115200 baud**.
* **Aparece `MQTT desativado: crie o mqtt_config.h`, mesmo com o arquivo criado.** O arquivo está com outro nome (por exemplo, `mqtt_config.h.txt` ou `mqtt_config.example - Copia.h`), está em outra pasta ou ficou sem o SSID, o endereço do servidor ou o código do dispositivo. Confira o Passo 2 e a Seção 4.1 e grave de novo.
* **Aparece `Falha ao inicializar o AHT10.`, `LCD nao encontrado em 0x27 ou 0x3F.` ou `OLED nao encontrado em 0x3C ou 0x3D.`** A gravação deu certo, mas o programa não encontrou essa peça. Tire o cabo USB e confira as ligações da peça (Seção 2). O programa tenta encontrar a peça de novo sozinho, a cada 5 segundos.

---

## 4. Guia de Configuração

O dispositivo do Solaris **não cria uma rede Wi-Fi própria** nem tem página de configuração. O nome e a senha do Wi-Fi, o endereço do servidor e a chave do dispositivo são escritos no arquivo `mqtt_config.h` e gravados junto com o programa, pelo computador (Seção 3.2). Para mudar qualquer um desses dados, é preciso editar o arquivo e gravar a placa de novo.

### 4.1. Rede Wi-Fi e servidor (broker MQTT)

O **broker MQTT** é o servidor que recebe as mensagens do dispositivo. No Solaris, o broker é o próprio **servidor do Solaris** (Tabela 3). Antes de começar, confira os requisitos da rede e do broker na Seção 1.2: rede de **2,4 GHz**, com senha, sem página de login e com internet.

Separe estas informações:

* o **nome da rede Wi-Fi** (SSID) e a **senha**;
* o **endereço do broker**, que o Passo 1 mostra como descobrir;
* o **código do dispositivo**, no formato `RC-NN` (por exemplo, `RC-90`), igual ao cadastrado no painel;
* a **chave do dispositivo**, gerada no painel (Passo 2).

#### Passo 1 – Ligar o servidor do Solaris (equipe técnica)

Nesta versão, o servidor roda em modo de teste, em um computador da mesma rede do dispositivo, sem conexão segura (Seção 1.2). Este passo é feito pela equipe técnica, no computador que vai ficar com o servidor.

1. Instale o **Node.js 20.19 ou mais novo** e baixe o repositório como na Seção 3.2, Passo 1.
2. Abra o **PowerShell** na pasta `src/servidor` e rode `npm install`.
3. Copie o arquivo `.env.example` da pasta para um novo arquivo chamado `.env` e preencha:
   * `SUPABASE_URL` e `SUPABASE_SECRET_KEY`: os dados de acesso ao banco. A equipe técnica passa esses valores por um meio privado, **nunca** pelo repositório nem por grupo de mensagens;
   * `MQTT_PORTA=1883`, a porta do broker sem conexão segura;
   * `HTTP_PORTA=3000`;
   * `ACEITA_SEM_TLS=sim`, que liga o modo de teste sem conexão segura (TLS).
4. Rode `npm run iniciar`. Devem aparecer as linhas `MQTT na porta 1883` e `API na porta 3000`. **Deixe essa janela aberta**: o servidor só funciona enquanto ela estiver aberta, e é nela que aparecem as conexões dos dispositivos.
5. Descubra o endereço do computador na rede: em outra janela do PowerShell, rode `ipconfig` e anote o **Endereço IPv4** da rede Wi-Fi (por exemplo, `192.168.0.10`). Esse é o **endereço do broker**.
6. Libere a porta 1883 no Firewall do Windows. Abra o PowerShell **como administrador** e rode:

```powershell
New-NetFirewallRule -DisplayName "Solaris MQTT (teste)" -Direction Inbound -Protocol TCP -LocalPort 1883 -Action Allow -Profile Private
```

Se o Windows tratar a rede como **Pública**, essa regra não vale. Nesse caso, use a regra abaixo, que libera só os aparelhos da mesma rede local:

```powershell
New-NetFirewallRule -DisplayName "Solaris MQTT (teste)" -Direction Inbound -Protocol TCP -LocalPort 1883 -Action Allow -Profile Any -RemoteAddress LocalSubnet
```

Quando o servidor deixar de ser usado nesse computador, remova a regra com `Remove-NetFirewallRule -DisplayName "Solaris MQTT (teste)"`.

#### Passo 2 – Gerar a chave do dispositivo no painel

Cada dispositivo tem uma **chave** própria, que funciona como a senha dele no servidor. Só a administração gera a chave. O acesso ao painel está na Seção 4.2 (será escrita no card #216).

1. No painel, confira se o dispositivo está cadastrado em **Dispositivos**. Se não estiver, cadastre o refúgio e o dispositivo em **Cadastro**, com o código do dispositivo e um intervalo de envio de **30 segundos ou mais**.
2. Abra **Dispositivos** e clique no código do dispositivo (por exemplo, `RC-90`).
3. No quadro **Credencial**, clique em **Rotacionar chave** e depois em **Confirmar**.
4. A chave aparece **uma única vez**. Clique em **Copiar chave** e cole a chave no `mqtt_config.h` (Passo 3).
5. Só depois de colar, clique em **Já guardei, fechar**.

Se a chave se perder, gere outra repetindo os passos acima. A chave anterior deixa de valer, e o dispositivo só volta a enviar depois de gravado com a chave nova.

#### Passo 3 – Preencher o arquivo de configuração

Abra o `mqtt_config.h` criado na Seção 3.2 (Passo 2). Ele aparece como uma aba no Arduino IDE. Troque os valores **entre aspas**, mantendo as aspas. O exemplo abaixo usa **valores fictícios**:

```c
#define WIFI_SSID "minha-rede-wifi"
#define WIFI_PASSWORD "SENHA-DE-EXEMPLO"

#define MQTT_BROKER_HOST "192.168.0.10"
#define MQTT_BROKER_PORT 1883
#define MQTT_DEVICE_ID "RC-90"
#define MQTT_DEVICE_TOKEN "COLE-AQUI-A-CHAVE-DO-PAINEL"
#define MQTT_TOPIC_PREFIX "solaris/dispositivos"

#define FUSO_HORARIO "BRT3"
```

O que vai em cada linha:

* `WIFI_SSID`: o nome da rede Wi-Fi, escrito exatamente como aparece no celular, com as mesmas letras maiúsculas e minúsculas.
* `WIFI_PASSWORD`: a senha da rede Wi-Fi.
* `MQTT_BROKER_HOST`: o endereço do broker, anotado no Passo 1 (item 5).
* `MQTT_BROKER_PORT`: a porta do broker. Deixe **1883**, a mesma do `MQTT_PORTA` do servidor.
* `MQTT_DEVICE_ID`: o código do dispositivo cadastrado no painel. Ele também é o "usuário" do dispositivo no servidor.
* `MQTT_DEVICE_TOKEN`: a chave copiada no Passo 2, inteira.
* `MQTT_TOPIC_PREFIX`: o começo do nome dos **tópicos**, os "endereços" das mensagens no broker. **Não mude.**
* `FUSO_HORARIO`: o fuso de São Paulo (UTC−3). **Não mude.**

O programa monta os tópicos sozinho, a partir do prefixo e do código do dispositivo:

* publica as leituras em `solaris/dispositivos/<código>/leituras` (por exemplo, `solaris/dispositivos/RC-90/leituras`), a cada 30 segundos;
* assina `solaris/dispositivos/<código>/confirmacao`, onde o servidor avisa que gravou a leitura.

O servidor só aceita o dispositivo se o código e a chave baterem com o cadastro, e só aceita mensagens nesses dois tópicos, os do próprio dispositivo.

Salve o arquivo (**Arquivo > Salvar**) e grave a placa de novo, como na Seção 3.2 (Passos 3 e 4).

> **Broker definitivo.** Quando o servidor do Solaris for hospedado, a equipe de TI da SEMASA vai informar o novo endereço, que pode ser um nome (por exemplo, `broker.exemplo.invalid`) em vez de um número. A hospedagem ainda não foi decidida (Seção 1.2). A conexão segura (TLS, na porta 8883) também exige uma mudança no programa do dispositivo, que ainda não foi feita.

#### Passo 4 – Confirmar a conexão

1. Com a placa ligada no USB, abra o **Monitor Serial** a **115200 baud** (Seção 3.2, Passo 5) e aperte o botão **EN** da placa.
2. Depois das mensagens de partida, devem aparecer estas linhas, nesta ordem (os números do exemplo são fictícios):

```
Tentando conectar ao Wi-Fi...
Wi-Fi conectado. IP: 192.168.0.25
Sincronizacao do relogio via NTP solicitada.
Conectando ao broker MQTT 192.168.0.10:1883
Conectado ao broker MQTT.
Assinando solaris/dispositivos/RC-90/confirmacao
```

3. Confira se o endereço na linha `Conectando ao broker MQTT` é o do Passo 1. Se for outro, o programa gravado não é o que você preencheu.
4. Cerca de 30 segundos depois, o dispositivo envia a primeira leitura e recebe a confirmação do servidor:

```
MQTT publicado em solaris/dispositivos/RC-90/leituras: {"id":"RC-90","temperatura_c":23.40,"umidade_pct":58.40,"coletada_em":"2026-12-03T10:15:00-03:00","estado_operacional":"em_operacao"}
MQTT recebido em solaris/dispositivos/RC-90/confirmacao: {"situacao":"registrada","coletada_em":"2026-12-03T10:15:00-03:00"}
```

   Para não esperar os 30 segundos, aperte o botão do dispositivo (item 20 da Tabela 1): ele pede o envio na hora.

5. Confira também a janela do servidor (Passo 1): devem aparecer `RC-90 conectou` e `RC-90: leitura registrada`. A tela OLED do dispositivo mostra só o rosto do nível de conforto e não indica a conexão.

Com isso, o dispositivo está conectado. A conferência no painel está na Seção 4.2 (será escrita no card #216).

#### Se a conexão não acontecer

* **Depois de `Tentando conectar ao Wi-Fi...`, não aparece `Wi-Fi conectado`.** O nome ou a senha da rede estão errados, a rede é de 5 GHz ou o dispositivo está longe do roteador. Confira o `mqtt_config.h` e a Seção 1.2.
* **Aparece `Falha MQTT, codigo: -2`.** O dispositivo não encontrou o broker: endereço errado, servidor desligado, porta bloqueada no firewall ou rede que isola os aparelhos entre si. Confira o Passo 1. Se tudo estiver certo, peça à equipe de TI outra rede ou use outra rede de 2,4 GHz (Seção 1.2).
* **Aparece `Falha MQTT, codigo: 4` ou `Falha MQTT, codigo: 5`.** O servidor recusou o dispositivo: código ou chave errados, ou a chave foi trocada no painel. Gere uma chave nova (Passo 2) e grave de novo. Depois de 10 recusas em 5 minutos, o servidor bloqueia o endereço do dispositivo: desligue o dispositivo, corrija a chave e espere alguns minutos ou peça à equipe técnica para reiniciar o servidor.
* **Aparece `Publicacao MQTT aguardando sincronizacao do horario.`** O dispositivo ainda não acertou o relógio pela internet e só envia leituras com data e hora. Confira se a rede tem acesso à internet (Seção 1.2).
* **A janela do servidor não mostra nenhuma linha quando o dispositivo liga.** O dispositivo não está chegando ao computador. Confira a rede, o endereço do broker e o firewall (Passo 1).
* **A janela do servidor mostra `leitura descartada`.** O banco recusou a leitura: a data está fora do aceito ou algum valor foi recusado pelo banco. A causa mais provável é o relógio do dispositivo, que não acertou a hora. Confira o acesso à internet.

---

## 5. Guia de Operação

> **Estado:** orientação do template, para quem escreve; será substituída na Sprint 4.

> 📌 **Cronograma de Preenchimento:**
> * **Entrega Oficial e Consolidada:** Sprint 4.
> * **Refinamento Final:** Sprint 5.

Descreva os fluxos de operação entre interface e dispositivos IoT. Utilize fotografias, prints de tela e/ou desenhos técnicos para ilustrar os processos.

* **Leitura de Sensores:** Indique o funcionamento das telas e como fazer a leitura dos dados coletados pelos sensores em tempo real.
* **Acionamento de Atuadores:** o Solaris não tem atuadores; esta parte não se aplica.
* **Reconhecimento de Estados do Sistema:** Explique os sinalizadores do sistema (no Solaris, os LEDs verde, amarelo e vermelho indicam o nível de conforto, e o amarelo piscando indica falha do sensor).
* **Tratamento de Imprecisões e Erros:** Indique informações relacionadas à imprecisão de leituras/localizações e como o usuário deve contornar tais situações.

---

## 6. Como Descartar Este Dispositivo

> **Estado:** tabela de materiais montada na Sprint 4; vida útil, método de descarte e riscos em preenchimento.

> 📌 **Cronograma de Preenchimento:**
> * **Rascunho / Planejamento:** Sprint 3.
> * **Entrega Oficial e Consolidada:** Sprint 4 — Alinhado com os conteúdos de sustentabilidade e impacto ambiental da tecnologia (Semana 7).
> * **Refinamento Final:** Sprint 5.

O dispositivo combina componentes eletrônicos, duas baterias, cabos e, quando existir, o gabinete. Esses itens não devem ser colocados juntos no lixo comum, pois precisam de formas de descarte diferentes. Alguns também podem provocar acidentes ou liberar substâncias prejudiciais ao ambiente quando são danificados ou encaminhados ao local errado. As orientações desta seção ajudam a preparar o equipamento, separar seus materiais e escolher o encaminhamento adequado para cada parte.

Antes de iniciar a desmontagem, desligue a chave ON-OFF, desconecte o cabo da tomada e retire o cabo USB. Não toque nos componentes nem remova conexões enquanto houver alimentação pela rede elétrica ou pelo USB. Depois de desconectar essas duas fontes, retire as duas baterias e mantenha os terminais delas afastados de objetos metálicos. As baterias também alimentam o circuito e, por isso, o aparelho não está seguro para desmontagem apenas por ter sido retirado da tomada e do USB.

Com todas as fontes de energia desconectadas, separe os componentes sem quebrar placas, perfurar as baterias, esmagar peças ou puxar cabos pelos fios. A Tabela 5 apresenta o encaminhamento de cada grupo de materiais do dispositivo. Caso uma peça esteja deformada, aquecida, vazando ou com sinais de dano, interrompa o manuseio e mantenha-a isolada até receber orientação do ponto de coleta responsável.

A Tabela 5 reúne os materiais da montagem atual do Solaris, com os mesmos números de item da Tabela 1 da Seção 1.1, e os separa em quatro grupos que pedem cuidados diferentes no descarte. Para cada material, a tabela indica do que ele é feito, a vida útil estimada, o método de descarte e o risco de descartá-lo de forma incorreta.

<p align="center">Tabela 5 – Materiais do dispositivo, vida útil e método de descarte</p>

| Grupo | Material (item da Tabela 1) | Vida útil estimada | Método de descarte | Risco do descarte incorreto |
| :--- | :--- | :--- | :--- | :--- |
| Placa e módulos eletrônicos | Placa ESP32 DevKit com o módulo ESP-32U (item 1): placa de circuito com chips e pontos de solda | O fabricante não informa um prazo. Substituir quando a placa deixar de ligar, de receber o programa ou de conectar ao Wi-Fi, mesmo com a alimentação correta. | Desligar e retirar as baterias antes. Entregar desligada em ponto de recebimento de resíduos eletroeletrônicos ou devolver ao comerciante ou distribuidor, como prevê a logística reversa desses produtos (BRASIL, 2010). Não colocar no lixo comum nem na coleta de recicláveis. | É resíduo eletrônico, que pode conter substâncias perigosas, incluindo o chumbo, e liberar substâncias tóxicas quando é queimado ou desmontado de forma inadequada (WORLD HEALTH ORGANIZATION, 2024). |
| Placa e módulos eletrônicos | Sensor AHT10 (item 2): pequena placa de circuito com o sensor soldado | O fabricante indica deriva menor que 0,5 % de umidade e 0,04 °C por ano em uso normal, e desvio maior quando o sensor fica muito tempo acima de 80 % de umidade (ASAIR, 2019). Substituir quando a leitura se afastar de um termo-higrômetro de referência mais do que a precisão indicada na Tabela 1. | Entregar como resíduo eletroeletrônico, junto com a placa do item 1. Não separar as peças nem colocar no lixo comum ou na coleta de recicláveis. | Mesmo pequeno, é resíduo eletrônico, com os mesmos riscos da placa do item 1 (WORLD HEALTH ORGANIZATION, 2024). |
| Placa e módulos eletrônicos | Módulo GPS GY-GPS6MV2 com antena (item 3): placa de circuito e antena de cerâmica | O fabricante não informa um prazo. Hoje o módulo está instalado, mas ainda não fornece posição (Tabela 1). Se continuar sem uso, retirar e guardar o módulo para reaproveitamento; o descarte fica para quando ele estiver danificado ou deixar de funcionar. | Entregar como resíduo eletroeletrônico, junto com a placa do item 1. Não separar as peças nem colocar no lixo comum ou na coleta de recicláveis. Manter a antena de cerâmica presa ao módulo. | Tem os mesmos riscos da placa do item 1 (WORLD HEALTH ORGANIZATION, 2024). A antena de cerâmica quebra com facilidade e pode soltar lascas. |
| Placa e módulos eletrônicos | Tela LCD 16×2 com módulo I²C (item 4): painel de cristal líquido sobre vidro, luz de fundo e placa de circuito | O fabricante não informa um prazo. Substituir quando a luz de fundo apagar, quando faltarem pontos nos caracteres ou quando o vidro trincar. | Entregar como resíduo eletroeletrônico, junto com a placa do item 1. Não separar as peças nem colocar no lixo comum ou na coleta de recicláveis. Se o vidro estiver trincado, envolver a tela em papel e fita antes de entregar. | O vidro corta quando quebra, e a placa tem os mesmos riscos da placa do item 1 (WORLD HEALTH ORGANIZATION, 2024). |
| Placa e módulos eletrônicos | Tela OLED 0,96″ (item 5): painel OLED sobre vidro e placa de circuito | O fabricante não informa um prazo. Substituir quando a tela perder brilho, apresentar pontos apagados ou o vidro trincar. | Entregar como resíduo eletroeletrônico, junto com a placa do item 1. Não separar as peças nem colocar no lixo comum ou na coleta de recicláveis. Se o vidro estiver trincado, envolver a tela em papel e fita antes de entregar. | O vidro corta quando quebra, e a placa tem os mesmos riscos da placa do item 1 (WORLD HEALTH ORGANIZATION, 2024). |
| Placa e módulos eletrônicos | Antena Wi-Fi de 2,4 GHz (item 15): haste plástica com condutor metálico e conector SMA | O fabricante não informa um prazo. Substituir quando a haste ou o conector quebrar. | Entregar como resíduo eletroeletrônico, junto com a placa do item 1, mesmo depois de desconectada. | O risco é menor que o das placas, mas, no lixo comum, o metal e o plástico deixam de ser reaproveitados e passam a ocupar espaço em aterro. |
| Alimentação pela tomada e pelo USB | Receptáculo de entrada da rede (item 17): conector plástico com terminais metálicos | O fabricante não informa um prazo. Substituir quando o corpo trincar, os terminais ficarem frouxos ou oxidados ou aparecerem marcas de aquecimento. | Tirar o cabo da tomada antes de mexer na peça. Entregar como resíduo eletroeletrônico, junto com a placa do item 1, como prevê a logística reversa desses produtos (BRASIL, 2010). Não colocar no lixo comum nem na coleta de recicláveis. | É a peça que recebe a energia da rede: manuseá-la com o cabo na tomada traz risco de choque elétrico. No lixo comum, segue com os demais resíduos e deixa de receber o tratamento próprio do resíduo eletrônico (WORLD HEALTH ORGANIZATION, 2024). |
| Alimentação pela tomada e pelo USB | Fonte de 5 V S-360-60 (item 16): fonte chaveada com placa e componentes eletrônicos | O fabricante não informa um prazo. Substituir quando a fonte deixar de entregar 5 V, aquecer além do normal ou tiver a carcaça danificada. Para fontes chaveadas fechadas, como esta, o fabricante orienta que só um técnico qualificado examine uma falha (MEAN WELL, [s.d.]). | Desconectar a fonte da tomada e garantir que ela não seja religada por engano (MEAN WELL, [s.d.]). Não abrir a carcaça. Entregar a fonte inteira como resíduo eletroeletrônico (BRASIL, 2010), sem colocar no lixo comum nem na coleta de recicláveis. | O fabricante desse tipo de fonte alerta para risco de choque elétrico e de energia e pede que a carcaça não seja aberta por quem não é técnico (MEAN WELL, [s.d.]). Aberta ou quebrada, expõe a placa interna, que tem os mesmos riscos da placa do item 1 (WORLD HEALTH ORGANIZATION, 2024). |
| Alimentação pela tomada e pelo USB | Conector DC fêmea com borne (item 11): corpo plástico e contatos metálicos | O fabricante não informa um prazo. Substituir quando o encaixe ficar frouxo, os contatos oxidarem ou o borne deixar de prender o fio. | Com o dispositivo sem energia, soltar o fio do borne sem cortá-lo. Se a peça estiver em bom estado, guardá-la para reaproveitamento; se não, entregar como resíduo eletroeletrônico, junto com a placa do item 1 (BRASIL, 2010). | Os contatos metálicos podem perfurar sacos e machucar no manuseio. No lixo comum, o metal e o plástico deixam de ser reaproveitados. |
| Alimentação pela tomada e pelo USB | Módulo comutador X801 (item 12): placa de circuito com relé e bornes de parafuso | O fabricante não informa um prazo. Substituir quando o relé deixar de comutar entre a tomada e as baterias ou quando a placa tiver marcas de aquecimento. A comutação automática ainda não foi testada na montagem (Tabela 1). | Desconectar a tomada, o USB e as baterias antes de soltar os fios dos bornes. Entregar o módulo inteiro como resíduo eletroeletrônico, junto com a placa do item 1 (BRASIL, 2010). Não colocar no lixo comum nem na coleta de recicláveis. | Como está ligado à tomada e às baterias, pode continuar energizado se uma das fontes não for desconectada. É uma placa eletrônica, com os mesmos riscos da placa do item 1 (WORLD HEALTH ORGANIZATION, 2024). |
| Alimentação pela tomada e pelo USB | Chave ON-OFF de alavanca (item 19): corpo plástico e contatos metálicos | O fabricante não informa um prazo. Substituir quando a alavanca não firmar a posição ou quando a chave deixar de ligar e desligar o dispositivo. | Com o dispositivo sem energia, soltar os fios da chave. Guardar a chave em bom estado para reaproveitamento; se estiver danificada, entregar como resíduo eletroeletrônico, junto com a placa do item 1 (BRASIL, 2010). | Os terminais podem perfurar sacos. No lixo comum, o metal e o plástico deixam de ser reaproveitados. |
| Alimentação pela tomada e pelo USB | Cabo USB micro-USB (item 10): fios de cobre com capa plástica | O fabricante não informa um prazo. Substituir quando a capa rasgar, o fio ficar exposto ou o conector ficar frouxo ou deixar de carregar e transmitir dados. | Reaproveitar o cabo em bom estado. Se estiver danificado, entregar inteiro como resíduo eletroeletrônico (BRASIL, 2010), sem cortar nem queimar a capa para retirar o metal. | Queimar cabos para retirar o metal libera fumaça tóxica: a queima a céu aberto é considerada a atividade mais perigosa no tratamento do resíduo eletrônico (WORLD HEALTH ORGANIZATION, 2024). |
| Baterias e linha da bateria | Baterias de lítio 18650 Samsung ICR18650-22P (item 18, 2 unidades): células de íon de lítio com invólucro metálico | A especificação da célula registra pelo menos 70% da capacidade nominal depois de 700 ciclos em sua condição de ensaio e pelo menos 80% depois de 300 ciclos em uma condição de carga e descarga mais intensa (SAMSUNG SDI, [s.d.]a). Na prática, substituir as duas células juntas quando a autonomia cair de forma significativa ou quando houver aquecimento anormal, vazamento, deformação, descoloração ou dano no revestimento (SAMSUNG SDI, [s.d.]b). | Desligar o dispositivo, desconectar a alimentação pela tomada e retirar as duas células sem abrir, perfurar ou amassar. Cobrir separadamente os terminais de cada célula com fita não condutiva, mantendo os rótulos legíveis, ou colocar cada uma em um saco plástico separado. Não colocar no lixo comum nem na coleta de recicláveis. Levar a um ponto da Green Eletron indicado pelo SEMASA para a logística reversa de pilhas e baterias (SEMASA, [s.d.]b; UNITED STATES ENVIRONMENTAL PROTECTION AGENCY, 2026). Se alguma célula estiver danificada, deformada, aquecida ou vazando, não reutilizar nem transportar junto com as demais; pedir ao ponto de recebimento orientação para o acondicionamento. | O contato dos terminais com metal ou com outra bateria pode provocar curto-circuito, aquecimento e incêndio, inclusive durante a coleta e a triagem. Impactos, perfurações e esmagamento também podem causar incêndio ou explosão. O conteúdo de uma célula danificada pode irritar ou queimar a pele e os olhos, e o descarte comum impede a recuperação de materiais como lítio e cobalto (SAMSUNG SDI, [s.d.]b; UNITED STATES ENVIRONMENTAL PROTECTION AGENCY, 2026). |
| Baterias e linha da bateria | Regulador T8L05 (item 14): componente eletrônico de três terminais | O fabricante não informa um prazo. Substituir quando o componente estiver trincado, com terminais quebrados, apresentar aquecimento anormal ou deixar de manter a tensão esperada mesmo com a alimentação e as conexões corretas. | Retirar primeiro as baterias e entregar o componente junto com os demais resíduos eletroeletrônicos. Não colocar no lixo comum nem na coleta de recicláveis e não tentar abrir o encapsulamento. | Se permanecer ligado a uma bateria, pode manter partes do circuito energizadas. No lixo comum, o componente pode ser quebrado ou queimado junto com outros resíduos e deixa de seguir o tratamento próprio dos resíduos eletrônicos (WORLD HEALTH ORGANIZATION, 2024). |
| Baterias e linha da bateria | Diodo zener (item 13): componente eletrônico de dois terminais | O fabricante não informa um prazo. Substituir quando o encapsulamento ou os terminais estiverem danificados ou quando o componente deixar de limitar a tensão conforme o valor definido para o circuito. | Retirar primeiro as baterias e entregar o componente junto com os demais resíduos eletroeletrônicos. Manter os terminais protegidos para não perfurar a embalagem. Não colocar no lixo comum nem na coleta de recicláveis. | O componente pequeno pode se perder no lixo comum, ter o encapsulamento quebrado ou ser queimado com outros resíduos. O encaminhamento como resíduo eletrônico evita esse tratamento inadequado e permite recuperar parte dos materiais (WORLD HEALTH ORGANIZATION, 2024). |
| Sinalização, montagem e botão | LEDs de 5 mm verde, amarelo e vermelho (item 6): componentes eletrônicos com corpo de resina | O fabricante não informa um prazo. Enquanto funcionarem, podem ser reaproveitados. Substituir o LED que não acender, perder muito brilho ou piscar de forma irregular depois de verificar seu resistor e suas conexões. | Guardar os LEDs que ainda funcionarem como peças de reposição. Quando não puderem ser reutilizados, manter os terminais protegidos e entregar como resíduos eletroeletrônicos em uma Estação de Coleta do SEMASA. Não colocar no lixo comum nem na coleta de recicláveis (SEMASA, [s.d.]a). | Os terminais podem perfurar sacos e machucar durante o manuseio. Se forem queimados, quebrados ou tratados de forma inadequada junto com outros resíduos eletrônicos, podem contribuir para a liberação de substâncias prejudiciais à saúde e ao ambiente (WORLD HEALTH ORGANIZATION, 2024). |
| Sinalização, montagem e botão | Resistores de 220 Ω (item 7): componentes eletrônicos com terminais metálicos | O fabricante não informa um prazo. Enquanto permanecerem próximos do valor nominal e não apresentarem trincas, corrosão ou sinais de queimadura, podem ser reaproveitados. Substituir o resistor quando estiver danificado, apresentar circuito aberto ou tiver um valor muito diferente dos 220 Ω indicados na Tabela 1. | Guardar os resistores em bom estado como peças de reposição. Quando estiverem danificados, proteger os terminais e entregar com os demais resíduos eletroeletrônicos em uma Estação de Coleta do SEMASA. Não colocar no lixo comum nem na coleta de recicláveis (SEMASA, [s.d.]a). | Os terminais podem perfurar embalagens e machucar. O descarte no lixo comum também mistura metal e outros materiais eletrônicos aos resíduos que não recebem tratamento próprio (WORLD HEALTH ORGANIZATION, 2024). |
| Sinalização, montagem e botão | Protoboard (item 8): base plástica com contatos metálicos internos | O fabricante não informa um prazo. Reutilizar enquanto a base estiver inteira e os contatos prenderem os componentes com firmeza. Substituir quando houver rachadura, deformação, marca de aquecimento, oxidação ou contato frouxo que cause falhas na montagem. | Retirar todos os componentes e fios sem forçar os contatos. Se a protoboard ainda estiver firme, guardá-la para outras montagens. Quando não puder ser reutilizada, entregá-la inteira como resíduo eletroeletrônico em uma Estação de Coleta do SEMASA; não separar os contatos metálicos nem colocar a peça no lixo comum ou na coleta de recicláveis (SEMASA, [s.d.]a). | Uma protoboard danificada pode causar mau contato durante o uso. Se for quebrada no descarte, libera peças plásticas e contatos metálicos pequenos, que podem se perder no ambiente ou provocar cortes. |
| Sinalização, montagem e botão | Fios jumper (item 9): fios de cobre com capa plástica e pontas metálicas | O fabricante não informa um prazo. Reutilizar enquanto a capa estiver inteira, as pontas permanecerem firmes e houver continuidade elétrica. Substituir o fio quando a capa estiver cortada, o condutor estiver exposto, a ponta estiver solta ou não houver continuidade. | Separar os jumpers que ainda funcionam para reaproveitamento. Juntar e prender os fios sem cortar nem retirar a capa. Quando não puderem ser reutilizados, entregar como resíduos eletroeletrônicos em uma Estação de Coleta do SEMASA. Não colocar no lixo comum nem na coleta de recicláveis (SEMASA, [s.d.]a). | Pontas soltas podem perfurar embalagens e a capa rompida deixa o condutor exposto. A queima ou a desmontagem inadequada dos fios pode liberar substâncias prejudiciais e impede o reaproveitamento do cobre (WORLD HEALTH ORGANIZATION, 2024). |
| Sinalização, montagem e botão | Botão momentâneo (item 20): corpo plástico e contatos metálicos | O fabricante não informa um prazo. Reutilizar enquanto o botão voltar à posição normal e produzir uma mudança estável de estado. Substituir quando travar, quebrar ou continuar falhando depois de conferir a ligação ao GPIO 27 e o funcionamento do firmware. | Guardar o botão funcional como peça de reposição. Quando estiver danificado, proteger seus terminais e entregar com os demais resíduos eletroeletrônicos em uma Estação de Coleta do SEMASA. Não abrir o corpo do botão nem colocá-lo no lixo comum ou na coleta de recicláveis (SEMASA, [s.d.]a). | Os terminais podem perfurar embalagens. Quando quebrado, o botão solta pequenas partes de plástico e metal, e o descarte comum impede que esses materiais sigam o tratamento destinado aos resíduos eletrônicos. |
| Sinalização, montagem e botão | Gabinete (caixa): ainda não existe, conforme a Tabela 2; o material entra aqui quando for definido | Não se aplica nesta versão, pois o protótipo ainda não possui gabinete. A vida útil só poderá ser definida depois da escolha do material e da fabricação da peça. | Não há gabinete para descartar nesta versão. Quando ele for produzido, o grupo deverá identificar o material antes de escolher entre reaproveitamento, reciclagem ou outra destinação adequada. | O gabinete ausente não gera risco de descarte nesta versão. Presumir um material antes da fabricação pode levar a uma orientação de descarte incorreta. |

<p align="center">Fonte: Autoria própria (2026), com base na Tabela 1 da Seção 1.1 deste manual e nas fontes citadas.</p>

A Tabela 6 resume os riscos que exigem mais atenção durante a retirada e o descarte dos materiais. Ela complementa a Tabela 5 ao relacionar cada situação de descarte incorreto com uma consequência compreensível, sem substituir as orientações específicas de acondicionamento e entrega.

<p align="center">Tabela 6 – Riscos do descarte incorreto dos materiais do dispositivo</p>

| Nível de atenção | Materiais relacionados | Situação de descarte incorreto | Possível consequência |
| :--- | :--- | :--- | :--- |
| Maior | Duas baterias de lítio 18650 | Deixar os terminais em contato com metais, misturar as células soltas com outros resíduos, perfurar, esmagar ou transportar uma bateria danificada sem orientação do ponto de recebimento. | Pode ocorrer curto-circuito, aquecimento, incêndio ou explosão. O contato com o conteúdo de uma célula danificada também pode irritar ou queimar a pele e os olhos. O descarte comum ainda impede a recuperação de materiais como lítio e cobalto (SAMSUNG SDI, [s.d.]b; UNITED STATES ENVIRONMENTAL PROTECTION AGENCY, 2026). |
| Maior | ESP32, sensor AHT10, GPS, telas, placas da fonte e do comutador, regulador e diodo | Jogar no lixo comum, quebrar, queimar ou desmontar de forma inadequada para separar as peças. | Resíduos eletrônicos podem liberar substâncias perigosas, incluindo chumbo, e contaminar o ar, o solo e a água. A exposição a essas substâncias pode prejudicar a saúde, especialmente quando há queima ou processamento informal (WORLD HEALTH ORGANIZATION, 2024). |
| Maior durante o manuseio | Receptáculo da rede, fonte chaveada, conector, comutador e chave ON-OFF | Soltar fios, abrir a fonte ou manusear as peças enquanto a tomada, o USB ou as baterias ainda estiverem conectados. | Partes do dispositivo podem permanecer energizadas e provocar choque elétrico ou outro acidente. A fonte deve ser desconectada de modo que não possa ser religada por engano e uma falha interna deve ser examinada por pessoa qualificada (MEAN WELL, [s.d.]). |
| Atenção | Telas LCD e OLED, LEDs, resistores, fios, conectores, chave e botão | Colocar peças com vidro trincado ou terminais expostos soltas em sacos e recipientes. | O vidro pode causar cortes, e os terminais podem perfurar embalagens e machucar quem manuseia ou transporta o resíduo. |
| Ambiental e material | Antena, cabo USB, protoboard, fios jumper, LEDs, resistores e botão | Descartar no lixo comum, queimar cabos para retirar o cobre ou jogar fora componentes que ainda funcionam. | A queima pode liberar substâncias tóxicas, enquanto o descarte comum impede o reaproveitamento de cobre, metais, plástico e componentes funcionais (WORLD HEALTH ORGANIZATION, 2024). |
| Não se aplica nesta versão | Gabinete | Presumir um material e definir seu descarte antes da fabricação. | O protótipo ainda não possui gabinete. A orientação só pode ser definida depois que o material da peça for escolhido e registrado. |

<p align="center">Fonte: Autoria própria (2026), com base em Samsung SDI ([s.d.]b), United States Environmental Protection Agency (2026), World Health Organization (2024) e Mean Well ([s.d.]).</p>

Em Santo André, o destino de cada parte depende do grupo de material da Tabela 5. Os resíduos eletroeletrônicos reúnem os grupos Placa e módulos eletrônicos, Alimentação pela tomada e pelo USB e Sinalização, montagem e botão, além do regulador T8L05 e do diodo zener. Eles podem ser entregues nas Estações de Coleta do SEMASA ou no ecoponto exclusivo para resíduos eletrônicos do Atrium Shopping, na Rua Giovanni Battista Pirelli, 155, Vila Homero Thon (SEMASA, [s.d.]a).

As baterias seguem outro caminho. Desde 1º de outubro de 2018, as Estações de Coleta do SEMASA não recebem pilhas e baterias, que devem ser levadas aos postos da Green Eletron, entidade dos fabricantes que recebe esse material gratuitamente na cidade (SEMASA, [s.d.]b). Os dois tipos de resíduo também podem ser devolvidos ao comerciante ou ao distribuidor, que, com os fabricantes e os importadores, deve manter a logística reversa de pilhas, baterias e produtos eletroeletrônicos (BRASIL, 2010). Como os pontos de recebimento podem mudar, confira os endereços e os horários nas páginas do SEMASA e da Green Eletron antes de sair com o material.

Com este plano, a equipe do SEMASA consegue retirar um dispositivo de operação sem deixá-lo energizado e sabe para onde levar cada parte dentro da rede de coleta do próprio município. O plano evita que as baterias de lítio cheguem ao lixo comum, onde podem causar incêndio no transporte, em aterros e na reciclagem (UNITED STATES ENVIRONMENTAL PROTECTION AGENCY, 2026), e que as placas eletrônicas sejam queimadas ou desmontadas de forma inadequada, o que libera substâncias tóxicas (WORLD HEALTH ORGANIZATION, 2024). Ao separar o que ainda funciona para reaproveitamento, o plano também pode reduzir a compra de peças nas próximas manutenções.

---

## 7. Troubleshooting

> **Estado:** orientação do template, para quem escreve; será substituída na Sprint 4.

> 📌 **Cronograma de Preenchimento:**
> * **Entrega Oficial e Consolidada:** Sprint 4.
> * **Refinamento Final:** Sprint 5 — Atualização com base nos problemas encontrados durante os testes de guerrilha com usuários.

Liste as situações de falha mais comuns da sua solução (tais como falta de conectividade, falta de bateria, componente inoperante etc.) e indique ações para solução desses problemas.

<p align="center">Tabela 7 – Problemas comuns e soluções</p>

| # | Problema | Possível Solução |
| :---: | :--- | :--- |
| **1** | Falta de conectividade com a rede Wi-Fi | Verificar se as credenciais cadastradas estão corretas e aproximar o dispositivo do roteador. |
| **2** | Perda de comunicação com o Broker MQTT | Checar o endereço do servidor (Seção 1.2) e reiniciar o dispositivo. |
| **3** | Sensor apresentando dados zerados ou inconsistentes | Verificar se há fios jumper soltos no circuito (Seção 2, quando escrita). |
| **4** | Dispositivo não liga / Ausência de energia | Verificar a integridade dos cabos de alimentação, tomada ou nível de carga da bateria. |

---

## Referências

ASAIR. *AHT10 technical manual*: temperature and humidity sensor. Versão 1.1. [S. l.]: Aosong Electronics, 2019. Disponível em: https://narodmon.ru/img/sens/AHT10.pdf. Acesso em: 25 nov. 2026.

BRASIL. *Lei nº 12.305, de 2 de agosto de 2010*. Institui a Política Nacional de Resíduos Sólidos; altera a Lei nº 9.605, de 12 de fevereiro de 1998; e dá outras providências. Brasília, DF: Presidência da República, 2010. Disponível em: https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2010/lei/l12305.htm. Acesso em: 25 nov. 2026.

MEAN WELL. *Installation manual*: enclosed type switching power supply. [S. l.]: Mean Well, [s. d.]. Disponível em: https://www.meanwell.com/Upload/PDF/Enclosed_Type_EN.pdf. Acesso em: 26 nov. 2026.

SAMSUNG SDI. *Specification of product for lithium-ion rechargeable cell: ICR18650-22P*. [S. l.]: Samsung SDI, [s. d.]a. Disponível em: https://www.akumulator.si/img/upload/attachments/07042021151704_T9-04-ICR18650-22P_ICR18650-22P-Samsung.pdf. Acesso em: 25 nov. 2026.

SAMSUNG SDI. *Safety information and precautions*. [S. l.]: Samsung SDI, [s. d.]b. Disponível em: https://www.samsungsdi.com/business/isi.html. Acesso em: 25 nov. 2026.

SEMASA. *Eletroeletrônicos*. Santo André: Serviço Municipal de Saneamento Ambiental de Santo André, [s. d.]a. Disponível em: https://portais.santoandre.sp.gov.br/semasa/residuos/residuos-perigosos-e-outros/eletroeletronicos/. Acesso em: 26 nov. 2026.

SEMASA. *Pilhas e baterias*. Santo André: Serviço Municipal de Saneamento Ambiental de Santo André, [s. d.]b. Disponível em: https://portais.santoandre.sp.gov.br/semasa/residuos/residuos-perigosos-e-outros/pilhas-e-baterias/. Acesso em: 25 nov. 2026.

UNITED STATES ENVIRONMENTAL PROTECTION AGENCY. *Frequent questions on lithium-ion batteries*. Washington, DC: EPA, 2026. Disponível em: https://www.epa.gov/recycle/frequent-questions-lithium-ion-batteries. Acesso em: 25 nov. 2026.

WORLD HEALTH ORGANIZATION. *Electronic waste (e-waste)*. Geneva: WHO, 2024. Disponível em: https://www.who.int/news-room/fact-sheets/detail/electronic-waste-%28e-waste%29. Acesso em: 25 nov. 2026.

<br><br>
