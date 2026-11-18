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
| 18/11/2026 | 0.1 | Vito Giuliano Martins Pinheiro | Criação do manual a partir do template, com as seções preparatórias (Sprint 3) |

---

## 1. Componentes e Recursos

> 📌 **Cronograma de Preenchimento:**
> * **Rascunho / Planejamento:** Sprint 3 — Definição dos componentes, sensores e arquitetura de rede.
> * **Entrega Oficial e Consolidada:** Sprint 4.
> * **Refinamento Final:** Sprint 5.

### 1.1. Componentes Externos

Esta seção mostra tudo o que forma o dispositivo Solaris e o que mais você precisa para montá-lo e usá-lo. A **Figura 1** mostra o dispositivo montado, com cada peça marcada por um número. A **Tabela 1** explica, número por número, o que é cada peça, quantas vêm no kit e para que serve. A **Tabela 2** lista o que **não** vem no kit. A **Tabela 3** lista os programas, os serviços na internet e os equipamentos que você usa para acompanhar as leituras.

O Solaris mede a temperatura e a umidade do ar em um refúgio climático, diz se o ambiente está confortável, em atenção ou grave, e mostra isso no próprio dispositivo (telas e luzes) e, pela internet, no painel da prefeitura e no aplicativo da população.

*Figura 1: Componentes do kit do dispositivo no protótipo físico, numerados como na Tabela 1. O GPS está instalado, mas ainda não funciona. A fonte de 5 V, o receptáculo de 220 V, a bateria de 8 V e a chave ON-OFF do esquema elétrico não aparecem nesta foto.*
![Figura 1 - Componentes do kit do dispositivo, numerados de 1 a 15](assets/prototipo-fisico/fotos/figura-1-componentes-do-kit.jpeg)
*Fonte: Autoria própria (2026), com fotografia do protótipo físico e marcações numéricas.*

Os números de 1 a 15 da Tabela 1 são os mesmos da Figura 1. Os itens de 16 a 19 fazem parte do kit, mas ficam fora da foto. A coluna "Na lista de materiais" diz como cada item aparece na lista de materiais da documentação do projeto (Seção 3.1.7), para você conferir as quantidades.

**Tabela 1 – Componentes incluídos no kit do dispositivo**

| Item | Componente | Qtd. | Para que serve | Especificações | Na lista de materiais |
| :---: | :--- | :---: | :--- | :--- | :--- |
| **1** | Placa ESP32 DevKit, com o módulo ESP-32U | 1 | É o "cérebro" do dispositivo: lê o sensor, decide o nível de conforto, comanda as telas e as luzes e envia os dados pelo Wi-Fi. | Wi-Fi de 2,4 GHz; funciona com 5 V; tem conector para antena externa (item 15). | SEM-102, mas a lista prevê outra placa (ESP32-S3) |
| **2** | Sensor AHT10 | 1 | Mede a temperatura e a umidade do ar. | De −40 °C a +85 °C (erro de ±0,3 °C) e de 0 % a 100 % de umidade (erro de ±2 %); 3,3 V. | SEM-115 |
| **3** | Módulo GPS GY-GPS6MV2, com antena | 1 | Serve para descobrir a localização do dispositivo. **Está instalado, mas ainda não funciona.** | Chip NEO-6M; antena de cerâmica quadrada ligada ao módulo; 3,3 V. | OPC-102 (opcional na lista) |
| **4** | Tela LCD 16×2 | 1 | Escreve a temperatura, a umidade e o nível em texto (por exemplo, "CONFORTAVEL"). | 16 colunas e 2 linhas, fundo azul; ligada por um pequeno módulo de 4 fios (I²C). | Não consta |
| **5** | Tela OLED 0,96″ | 1 | Mostra a temperatura, a umidade, o nível e um rosto (sorriso, neutro ou triste). | 128 × 64 pontos; módulo de 4 pinos (I²C). | SEM-116 |
| **6** | LEDs de 5 mm: verde, amarelo e vermelho | 3 (1 de cada) | São as luzes de aviso: **verde** = confortável, **amarelo** = atenção (pisca quando o sensor falha) e **vermelho** = grave. | 5 mm. | SEM-111 |
| **7** | Resistores de 220 Ω | 3 | Protegem os LEDs: cada resistor limita a corrente de um LED para ele não queimar. | 220 ohms (Ω), ¼ W. | SEM-103 |
| **8** | Protoboard | 1 | Placa cheia de furinhos onde as peças são encaixadas e ligadas **sem solda**. | Tamanho normal. | Não consta (a lista prevê uma placa de circuito impresso) |
| **9** | Fios jumper | conforme a montagem | Fios com ponta de encaixe que ligam as peças entre si e à protoboard. | Dois tipos: macho-macho e macho-fêmea. | Não consta |
| **10** | Cabo USB (micro-USB) | 1 | Alimenta a placa com 5 V e permite gravar o programa e ver as mensagens no computador. | Ponta micro-USB na placa. | Não consta |
| **11** | Conector DC fêmea (jack) | 1 | É a entrada da energia que vem da fonte ligada na tomada. | Com borne de parafuso. | Não consta |
| **12** | Módulo comutador X801 | 1 | **Escolhe sozinho** entre a energia da tomada e a da bateria. Se a tomada estiver ligada, usa a tomada; se faltar, passa para a bateria. | Módulo azul com relé e bornes de parafuso. | Não consta (a lista prevê uma chave de troca manual) |
| **13** | Diodo zener | 1 | Peça de proteção na linha da bateria: só deixa a corrente passar em um sentido. | O modelo e a tensão não estão registrados. | Não consta |
| **14** | Transistor T8L05 (regulador de 5 V) | 1 | Reduz a tensão da bateria (8 V) para 5 V, que é a que o dispositivo usa. | Peça preta de 3 pernas. | Não consta |
| **15** | Antena Wi-Fi de 2,4 GHz | 1 | Melhora o sinal de Wi-Fi para o dispositivo enviar os dados. | Haste preta com conector SMA. | Não consta |
| **16** | Fonte de 5 V | 1 | Transforma a energia da tomada (220 V) em 5 V. | Referência S-360-60 no esquema elétrico. | SEM-201, mas a lista prevê uma fonte de 12 V |
| **17** | Receptáculo de entrada de 220 V | 1 | Recebe o cabo que vai à tomada. | 220 V em corrente alternada. | SEM-204 (entrada C14) |
| **18** | Bateria de 8 V | 1 | Mantém o dispositivo funcionando quando falta energia na tomada. | 8 V. | A lista prevê uma bateria de lítio 18650 |
| **19** | Chave ON-OFF de alavanca | 1 | Liga e desliga o dispositivo. | Chave de alavanca de 2 posições. | SEM-207 (chave geral ON-OFF) |

*Fonte: Autoria própria (2026), com base no protótipo físico, no esquema elétrico atualizado e na lista de materiais da Seção 3.1.7 da documentação.*

**As diferenças em relação à lista de materiais.** A lista de materiais da documentação descreve o produto planejado, e a Tabela 1 descreve o que está **montado no protótipo**. As diferenças são: (1) a placa montada é a ESP32 comum, e a lista prevê a ESP32-S3; (2) o sensor é o AHT10 (o DHT22 da primeira versão saiu da lista); (3) a tela LCD 16×2 está montada e não consta na lista; (4) a alimentação montada usa o módulo comutador X801, o transistor T8L05, o diodo zener, o conector DC e uma bateria de 8 V, enquanto a lista prevê uma fonte de 12 V, um conversor, uma bateria de lítio 18650 e um carregador; e (5) a protoboard, os fios jumper, o cabo USB e a antena não constam na lista, que prevê uma placa de circuito impresso. Nesses casos, vale o que está na Tabela 1.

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
*Liste as redes, protocolos de comunicação (ex.: Wi-Fi 2.4GHz, MQTT, ESP-NOW, Bluetooth, HTTP/REST), portas e especificações de back-end/broker necessários para o funcionamento contínuo da solução.*

* **Protocolos de Rede:** Wi-Fi 802.11 b/g/n, na faixa de 2,4 GHz (rascunho da Sprint 3)
* **Protocolos de Aplicação:** MQTT 3.1.1, com mensagens em JSON (rascunho da Sprint 3)
* **Especificações do Back-end / Broker:** servidor do Solaris, que hoje roda de forma local, na rede do computador que o hospeda, na porta 1883 e sem TLS. A hospedagem definitiva ainda não foi decidida (rascunho da Sprint 3)

---

## 2. Guia de Montagem

> **Estado:** texto-guia do template. O preenchimento está previsto para a Sprint 4.

> 📌 **Cronograma de Preenchimento:**
> * **Entrega Oficial e Consolidada:** Sprint 4 — O protótipo físico estará montado e integrado.
> * **Refinamento Final:** Sprint 5.

Descreva passo a passo como montar fisicamente os dispositivos IoT de sua solução, mencionando os componentes listados na Seção 1. Utilize diagramas, esquemáticos elétricos (Fritzing/Wokwi) e fotografias para ilustrar o processo de montagem. Liste também todas as ferramentas necessárias.

*Figura 2: Representação das ferramentas e insumos necessários para a montagem, não incluídos no kit (Sprint 4).*

**Tabela de Ferramentas e Insumos Exclusos (Exemplo de Preenchimento):**

| Item | Ferramenta / Insumo | Quantidade Recomendada | Aplicação no Processo de Montagem |
| :---: | :--- | :---: | :--- |
| **1** | Furadeira Elétrica | 1x | Perfuração da superfície para fixação das bases. |
| **2** | Buchas de Fixação | Conforme necessidade | Suporte de fixação em paredes ou pisos rígidos. |
| **3** | Parafusos Phillips | Conforme necessidade | Fixação física do suporte. |
| **4** | Lápis de Marcação | 1x | Demarcação dos pontos de furação na superfície. |
| **5** | Chave de Fenda Plana ($\ominus$) | 1x | Ajuste e aperto de parafusos de fenda simples. |
| **6** | Chave de Fenda Cruzada ($\oplus$ / Phillips) | 1x | Ajuste de parafusos de cabeça cruzada. |
| **7** | Punção / Perfurador Guia | 1x | Marcação inicial de centro antes de furar. |

### Passo a Passo para Montagem Física:
1. **Etapa 1:** Marque o local de fixação utilizando o lápis de marcação.
2. **Etapa 2:** Realize a perfuração na superfície com a furadeira e insira as buchas de fixação.
3. **Etapa 3:** Fixe a base circular alinhando os parafusos e utilizando a chave de fenda adequada ($\oplus$ ou $\ominus$).
4. **Etapa 4:** Faça as conexões elétricas e encaixe os módulos nos divisores de sinal/alimentação.

---

## 3. Guia de Instalação

> **Estado:** texto-guia do template. O preenchimento está previsto para a Sprint 4.

> 📌 **Cronograma de Preenchimento:**
> * **Entrega Oficial e Consolidada:** Sprint 4.
> * **Refinamento Final:** Sprint 5.

Descreva passo a passo como instalar os dispositivos IoT no espaço físico adequado, conectando-os à rede, de acordo com o que foi levantado com seu parceiro de projeto.

* **Posicionamento e Alcance:** Especifique propriedades, limites e alcance do dispositivo em relação ao espaço destinado (ex.: distância máxima do roteador, altura de fixação).
* **Grau de Proteção e Ambiente:** Especificações de proteção elétrica/invólucro (ex.: grau IP contra água e poeira em ambiente externo).
* **Instalação do Firmware/Software:** Especifique como gravar ou atualizar os softwares no microcontrolador/dispositivo.

---

## 4. Guia de Configuração

> **Estado:** texto-guia do template. O preenchimento está previsto para a Sprint 4.

> 📌 **Cronograma de Preenchimento:**
> * **Entrega Oficial e Consolidada:** Sprint 4.
> * **Refinamento Final:** Sprint 5.

Descreva passo a passo como configurar os dispositivos IoT utilizando os equipamentos devidos (ex.: smartphone/computador acessando o servidor embarcado ou a página na nuvem). Utilize fotografias, prints de tela e/ou desenhos técnicos para ilustrar o processo de configuração.

1. **Passo 1:** Energizar o dispositivo no local de instalação.
2. **Passo 2:** Conectar-se ao Access Point gerado pelo dispositivo (ex.: via Wi-Fi Manager).
3. **Passo 3:** Inserir credenciais da rede local Wi-Fi e configurações do Broker MQTT (Endereço, Porta, Tópicos).
4. **Passo 4:** Validar o recebimento dos primeiros pacotes no Dashboard/Servidor NUVEM.

---

## 5. Guia de Operação

> **Estado:** texto-guia do template. O preenchimento está previsto para a Sprint 4.

> 📌 **Cronograma de Preenchimento:**
> * **Entrega Oficial e Consolidada:** Sprint 4.
> * **Refinamento Final:** Sprint 5.

Descreva os fluxos de operação entre interface e dispositivos IoT. Utilize fotografias, prints de tela e/ou desenhos técnicos para ilustrar os processos.

* **Leitura de Sensores:** Indique o funcionamento das telas e como fazer a leitura dos dados coletados pelos sensores em tempo real.
* **Acionamento de Atuadores:** Descreva como disparar ações no ambiente através dos atuadores (ex.: botões no dashboard, regras automáticas).
* **Reconhecimento de Estados do Sistema:** Explique os sinalizadores do sistema (ex.: LEDs de status indicando conexão Wi-Fi, erros ou transmissão de dados).
* **Tratamento de Imprecisões e Erros:** Indique informações relacionadas à imprecisão de leituras/localizações e como o usuário deve contornar tais situações.

---

## 6. Como Descartar Este Dispositivo

> **Estado:** texto-guia e tabela de exemplo do template. O plano de descarte será escrito na Sprint 3 (rascunho) e na Sprint 4 (entrega).

> 📌 **Cronograma de Preenchimento:**
> * **Rascunho / Planejamento:** Sprint 3.
> * **Entrega Oficial e Consolidada:** Sprint 4 — Alinhado com os conteúdos de sustentabilidade e impacto ambiental da tecnologia (Semana 7).
> * **Refinamento Final:** Sprint 5.

Posicione aqui seu plano de descarte, relacionando instruções, cuidados ao manipular e listando cada grupo de componentes com uma maneira adequada de descarte consciente.

| Grupo de Componentes | Tipo de Material | Instrução de Descarte Consciente |
| :--- | :--- | :--- |
| **Placas Eletrônicas / ESP32 / Sensores** | Lixo Eletrônico (E-lixo) | Encaminhar a pontos de coleta específicos (Ecopontos) para reciclagem de placas eletrônicas. |
| **Baterias / Acumuladores / Pilhas** | Resíduo Químico / Perigoso | Entrega em postos de logística reversa de pilhas e baterias conforme legislação ambiental. |
| **Estrutura / Case 3D / Cabos** | Plásticos / Polímeros | Separar conforme a resina sintética utilizada (ex.: PLA, ABS, PVC) e encaminhar para reciclagem plástica. |

---

## 7. Troubleshooting

> **Estado:** texto-guia do template. O preenchimento está previsto para a Sprint 4.

> 📌 **Cronograma de Preenchimento:**
> * **Entrega Oficial e Consolidada:** Sprint 4.
> * **Refinamento Final:** Sprint 5 — Atualização com base nos problemas encontrados durante os testes de guerrilha com usuários.

Liste as situações de falha mais comuns da sua solução (tais como falta de conectividade, falta de bateria, componente inoperante etc.) e indique ações para solução desses problemas.

| # | Problema | Possível Solução |
| :---: | :--- | :--- |
| **1** | Falta de conectividade com a rede Wi-Fi | Verificar se as credenciais cadastradas estão corretas e aproximar o dispositivo do roteador. |
| **2** | Perda de comunicação com o Broker MQTT | Checar o endereço e porta do servidor broker na Seção 4 e reiniciar o microcontrolador. |
| **3** | Sensor apresentando dados zerados ou inconsistentes | Verificar se há jumpers soltos no circuito conforme o Guia de Montagem (Seção 2). |
| **4** | Atuador não responde aos comandos da interface | Confirmar se a alimentação do módulo atuador está ligada e se os tópicos MQTT estão alinhados. |
| **5** | Dispositivo não liga / Ausência de energia | Verificar a integridade dos cabos de alimentação, tomada ou nível de carga da bateria. |

<br><br>