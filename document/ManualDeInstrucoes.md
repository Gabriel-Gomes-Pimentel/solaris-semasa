<a id="manual-de-instruções--solaris"></a>

# MANUAL DE INSTRUÇÕES: SOLARIS
<br><br>
**Parceiro de Negócio:** Serviço Municipal de Saneamento Ambiental de Santo André (SEMASA)<br>
**Grupo:** Ampareli <br>
**Instituição:** Inteli - Instituto de Tecnologia e Liderança<br>
**Versão em PDF:** [ManualDeInstrucoes.pdf](ManualDeInstrucoes.pdf) ([cópia no Google Drive](https://drive.google.com/file/d/12nCjutMAfBeUMUHQV4rioERbgagfBq-c/view?usp=drivesdk))
<br><br>
---

## 📋 Controle do Documento & Histórico de Revisões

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
| 30/11/2026 | 0.14 | Kaylan Alexandre de Paula Sathler | Inclusão do sensor ultrassônico HC-SR04 (item 20) na Tabela 1 e nos textos da Seção 1.1 |
| 30/11/2026 | 0.15 | Arthur Augusto Proença Gonçalves | Passo a passo numerado da montagem do circuito na Seção 2.4, com as fotos das etapas ainda pendentes |
| 30/11/2026 | 0.16 | Arthur Augusto Proença Gonçalves | Conferência da montagem, teste inicial e orientações em caso de falha na Seção 2.5, com o resultado esperado a confirmar na bancada |
| 01/12/2026 | 0.17 | Arthur Augusto Proença Gonçalves | Dois botões do programa v04 (envio no GPIO 27 e reinício no GPIO 14, ligados ao 3V3) na Tabela 1, na Tabela 4, no passo a passo e na verificação da Seção 2, com o teste inicial ajustado ao v04 |
| 01/12/2026 | 0.18 | Arthur Augusto Proença Gonçalves | Como ligar e desligar o dispositivo, significado das luzes (Tabela 5) e ações em caso de erro na Seção 5; as tabelas seguintes foram renumeradas (as antigas Tabelas 5, 6 e 7 passam a ser 6, 7 e 8) |
| 02/12/2026 | 0.19 | Arthur Augusto Proença Gonçalves | Uso dos botões de envio e de reinício (Tabela 6) e o que cada tela mostra (Tabela 7 e Figuras 3 e 4) na Seção 5; as tabelas seguintes foram renumeradas (as antigas Tabelas 6, 7 e 8 passam a ser 8, 9 e 10) |
| 03/12/2026 | 0.20 | Arthur Augusto Proença Gonçalves | Leitura do dashboard (Tabela 8 e Figuras 5 e 6) e alertas do sistema com o que fazer (Tabela 9 e Figura 7) na Seção 5; as tabelas seguintes foram renumeradas (as antigas Tabelas 8, 9 e 10 passam a ser 10, 11 e 12) |
| 03/12/2026 | 0.21 | Kaylan Alexandre de Paula Sathler | Especificações técnicas (tensão, interface e faixa de medição) e fotos dos componentes externos na Seção 1.1, com a Figura 8 do sensor ultrassônico |
| 03/12/2026 | 0.22 | Kaylan Alexandre de Paula Sathler | Seção 3.1: preparação do computador (Arduino IDE, pacote esp32, driver USB e bibliotecas do firmware) |
| 03/12/2026 | 0.23 | Kaylan Alexandre de Paula Sathler | Seção 3.2: download do firmware v04, arquivo de configuração, gravação no ESP32, conferência no Monitor Serial e erros comuns de gravação |
| 03/12/2026 | 0.24 | Kaylan Alexandre de Paula Sathler | Seção 4.1: servidor do Solaris como broker, chave do dispositivo, preenchimento do `mqtt_config.h` (Wi-Fi, endereço, porta e tópicos) e confirmação da conexão |
| 04/12/2026 | 0.25 | Arthur Augusto Proença Gonçalves | Problemas comuns na operação, com causa provável e solução (Tabela 10), e quando chamar a equipe na Seção 5; as tabelas seguintes foram renumeradas (as antigas Tabelas 10, 11 e 12 passam a ser 11, 12 e 13); as figuras foram renumeradas em sequência depois da inclusão das Figuras 3 e 4 na Seção 1.1 (as da Seção 5 passam a ser 5 a 9) |
| 04/12/2026 | 0.26 | Arthur Augusto Proença Gonçalves | Revisão de figuras, tabelas e referências: citação no texto das Figuras 7, 8 e 9 e remoção do nome de usuário das imagens do dashboard |
| 04/12/2026 | 0.27 | Mariana Pires de Carvalho Moussa | Separação da montagem demonstrada por USB das alimentações ainda não testadas e correção da quantidade de protoboards |
| 04/12/2026 | 0.28 | Equipe Solaris | Card #274, US #109. Revisão da montagem, da instalação, das telas e do inventário de descarte para a v04. |
| 04/12/2026 | 0.29 | Equipe Solaris | Card #274, US #109. Atualização do download da v04, dos alertas, da operação por presença e das referências de solução de problemas. |
| 04/12/2026 | 0.30 | Equipe Solaris | Card #274, US #109. Registro da compilação de conferência da v04 e das versões usadas. |
| 04/12/2026 | 0.31 | William Junior dos Santos Maia | Identificação da Figura 9 como mockup simulado e orientação para localizar o diagnóstico atual na ficha do dispositivo. |
| 05/12/2026 | 0.32 | Equipe Solaris | Card #274, US #109. Distinção entre o tempo de publicação e o intervalo cadastrado, atualização do estado dos alertas e registro das decisões pendentes de instalação. Remoção das notas internas de cronograma. |
| 15/12/2026 | 0.33 | Kaylan Alexandre de Paula Sathler | Correções do feedback do Artefato 13: procedimento de conferência do pull-up do LCD; HC-SR04 fora da montagem de bancada, com testes de presença na Sprint 5; esquema de ligação, tabela de pinos e fotos por grupo de passos na Seção 2; tensão do OLED na Seção 2.3; nomes unificados (sensor de presença e botão de envio); remissões a casos de teste, cards e regras trocadas por texto explicativo; na Seção 6, critérios de troca, passo a passo de descarte e base legal (Decreto nº 10.240/2020 e Resolução CONAMA nº 401/2008); responsável pelo Solaris na Seção 5.8 |
| 14/12/2026 | 0.34 | Arthur Augusto Proença Gonçalves | Card #311. Situação de cada componente na Tabela 1 (instalado, com teste pendente ou apenas previsto), nomes da legenda da Figura 1 alinhados à tabela e nota sobre a quantidade de fios jumper. |
| 14/12/2026 | 0.35 | Arthur Augusto Proença Gonçalves | Card #312. Revisão da Seção 2: figuras citadas na montagem, diferenças em relação ao esquema elétrico, tensão e função da tela OLED e mensagens do GPS conforme o firmware v04. |
| 15/12/2026 | 0.36 | Arthur Augusto Proença Gonçalves | Card #314. Revisão da Seção 4: separação entre configuração obrigatória e opcional, campos opcionais do servidor, códigos de recusa MQTT e mensagens do servidor conforme o código atual. |
| 15/12/2026 | 0.37 | Arthur Augusto Proença Gonçalves | Card #315. Revisão da Seção 5: diferença entre falha de sensor e perda de comunicação, regras dos avisos automáticos, envio pelo botão sem conexão, códigos de recusa MQTT, alerta de bateria e exportação do histórico. |
| 16/12/2026 | 0.38 | Arthur Augusto Proença Gonçalves | Card #316. Revisão da Seção 6: itens da bancada conferidos com a Tabela 1, passo a passo de desmontagem com todas as peças e diferença entre prazo documentado, envelhecimento documentado e prazo desconhecido. |
| 16/12/2026 | 0.39 | Arthur Augusto Proença Gonçalves | Card #317. Conferência de figuras, tabelas, links e histórico: citação das Figuras 6 a 12 nos passos da montagem, posição e legenda da Figura 6 e correção de três remissões. |
| 16/12/2026 | 0.40 | Kaylan Alexandre de Paula Sathler | Revisão do feedback do manual: configuração única do kit (placa ESP32 DevKit ESP-32U e cabo USB) no começo da Seção 1.1; Tabela 1 separada em montagem demonstrada por USB e itens previstos, sem renumerar itens; contagem pendente dos jumpers também na Tabela 4; registro da montagem feita por quem desenvolveu o protótipo, com a revisão por pessoa de fora do projeto pendente. |
| 17/12/2026 | 0.41 | Ana Alícia Medina Santos da Rocha Nunes | Seção 5.2 e Seção 3.2: nota sobre a versão sprint-05_esp32_v05, que classifica o nível pelo índice de calor proposto na RN02 e ainda não foi testada na placa. |
| 17/12/2026 | 0.42 | Vito Giuliano Martins Pinheiro | Fechamento da versão final: teste de bancada de 16/12 registrado no painel, no app e no protótipo (Figura 24, com os três estados do app); Seção 2.6 (case de MDF) com o sensor de presença; aviso para só ligar o ECHO ao GPIO 26 com o divisor de tensão conferido; alimentação alinhada ao esquema v4 (diodo 1N4007, fonte WHZ Led e duas baterias 18650 com step-down), receptáculo removido e itens da Tabela 1 renumerados. |
| 17/12/2026 | 0.43 | Vito Giuliano Martins Pinheiro | Versão em PDF do manual, gerada a partir deste arquivo no padrão do template do Módulo 4 (capa, controle do documento, índice e Seções 1 a 7), em `document/ManualDeInstrucoes.pdf`. |
| 17/12/2026 | 0.44 | William Junior dos Santos Maia | Especificação de que os limites de 26,7 °C e 32,2 °C da v05 se aplicam ao índice de calor, e não à temperatura do ar. |

---

## 1. Componentes e Recursos

### 1.1. Componentes Externos

Configuração deste manual: placa ESP32 DevKit com o módulo ESP-32U (item 1), alimentada somente pelo cabo USB (item 10). A lista de materiais (Seção 3.1.7 da documentação) e o esquema elétrico v4 ainda descrevem outra configuração, com peças de alimentação por rede e bateria, como mostram a Tabela 1 e o texto "Diferenças entre a montagem, o esquema e a lista de materiais", no fim desta seção. A correção desses dois documentos está fora desta revisão do manual.

Esta seção identifica os componentes visíveis no protótipo físico, os itens previstos no esquema elétrico e o sensor de presença previsto no firmware v05. A **Figura 1** mostra a montagem fotografada, com cada peça identificada por um número. A **Tabela 1** descreve os itens numerados, suas quantidades e funções; ela também indica quando um item aparece apenas no esquema ou não consta na lista de materiais. A presença no esquema não comprova que a função elétrica foi testada. A **Tabela 2** lista os recursos externos necessários, e a **Tabela 3** os programas, serviços e equipamentos usados para acompanhar as leituras.

O Solaris mede a temperatura e a umidade do ar em um refúgio climático, diz se o ambiente está confortável, em atenção ou grave, e mostra isso no próprio dispositivo (telas e luzes) e, pela internet, no painel da prefeitura e no aplicativo da população. Na versão v04 do programa, as telas e as luzes só ligam quando alguém chega perto, percebido pelo sensor de presença (item 20).

A configuração reproduzida na bancada usa alimentação pelo cabo USB. O kit dessa configuração é formado pela placa ESP32 DevKit com módulo ESP-32U, AHT10, GPS em caráter experimental, LCD 16×2, OLED, sensor de presença HC-SR04, três LEDs, três resistores de 220 Ω, duas protoboards de tamanho completo, cerca de vinte jumpers, cabo micro-USB e antena Wi-Fi. A versão v04 também documenta dois botões, de envio e de reinício, testados em 30/11, conforme os registros da Seção 3.4.3 da documentação. O sensor de presença HC-SR04 está ligado na montagem de bancada (confirmação da equipe em 16/12/2026) e aparece nas Figuras 3 e 18, mas o teste da detecção de presença ainda não tem registro. A fonte ligada à rede, as baterias, o comutador e os componentes associados à alimentação alternativa continuam separados como proposta ainda não validada.

> ⚠️ **Aviso de segurança.** A configuração demonstrada usa somente o cabo USB. A entrada de 220 V e as baterias de lítio pertencem à configuração prevista no esquema e ainda não foram testadas. Não conecte nem manuseie essa parte sem validação prévia e supervisão de uma pessoa habilitada. Antes de qualquer intervenção na configuração demonstrada, desconecte o cabo USB. Esta lista descreve as peças para você reconhecê-las, e não é instrução para abrir, ligar ou modificar a parte elétrica.

> ⚠️ **Ajuste o módulo step-down antes de ligá-lo (item 14).** O módulo LM2596 tem um potenciômetro e não vem garantido em 5 V: se a saída estiver acima do que a placa aceita, ela pode ser danificada. Quando a alimentação por bateria for montada por uma pessoa habilitada: (1) com a saída ainda **desligada** da placa e dos demais módulos, ligue só a entrada, IN+ no positivo e IN− no negativo das duas baterias em série (cerca de 8 V; 7,9 V na prática), conferindo a polaridade; (2) meça a saída (OUT+ e OUT−) com um multímetro; (3) gire o potenciômetro até ler 5,0 V (aceitável de 4,75 a 5,25 V); (4) desligue a entrada e só então ligue a saída ao módulo X801. Nunca gire o potenciômetro com a saída ligada à placa. Esse procedimento ainda não foi testado com as baterias.

*Figura 1: Componentes do protótipo físico, numerados como na Tabela 1. O firmware lê o GPS pela UART, mas os testes registrados ainda não demonstraram uma posição válida. Os botões (item 19) e o sensor de presença (item 20) não estão visíveis nesta fotografia. A fonte, as baterias 18650 e a chave ON-OFF do esquema elétrico também não aparecem nesta foto (veja a Figura 2). A foto é de uma versão anterior do programa: o OLED aparece com texto, e na v04 ele mostra só o rosto (item 5). Em 16/12/2026 o regulador WS 78L05 (item 14) foi trocado por um módulo step-down LM2596 e o diodo (item 13) passou a ser o 1N4007, mas a foto ainda mostra o regulador antigo.*
![Figura 1 - Componentes do kit do dispositivo, numerados de 1 a 15](assets/prototipo-fisico/fotos/figura-1-componentes-do-kit.jpeg)
*Fonte: Autoria própria (2026), com fotografia do protótipo físico e marcações numéricas.*

Os números de 1 a 15 da Tabela 1 são os mesmos da Figura 1. Os itens 16 a 18 aparecem no esquema elétrico, mas não na fotografia; a **Figura 2** mostra ilustrações genéricas desses componentes. Na **Figura 3**, aparece o sensor de presença (item 20) encaixado na protoboard. A **Figura 4** mostra o botão de envio (item 19). A coluna "Na lista de materiais" indica como cada item aparece na configuração planejada da Seção 3.1.7 da [documentação do projeto](documentacao.md).

A coluna "Especificações" traz, quando se aplicam, três informações de cada peça:

* **Tensão:** a força da energia elétrica que a peça usa, medida em volts (V). Ligar uma peça na tensão errada pode danificá-la.
* **Interface:** o jeito como a peça se liga à placa e troca informação com ela. **I²C** e **UART** são tipos de ligação por poucos fios; **GPIO** é um pino de entrada ou saída da placa, indicado pelo número.
* **Faixa de medição:** os valores mínimo e máximo que um sensor consegue medir.

A coluna "Situação" separa o que está montado do que é apenas previsto:

* **Instalado:** a peça está na montagem alimentada por USB, confirmada por foto ou por teste.
* **Instalado; teste pendente:** a peça aparece na bancada, mas a função dela ainda não foi demonstrada em teste.
* **Previsto; pendente:** a peça está no esquema elétrico, e a sua instalação no protótipo não foi confirmada.

As linhas da Tabela 1 estão em dois grupos. O primeiro, "Montagem demonstrada por USB", reúne as peças da configuração deste manual. O segundo, "Previstos, ainda não testados", reúne as peças da alimentação por rede e bateria. Não combine peças dos dois grupos na montagem. Os números dos itens continuam os mesmos, por isso a ordem dos números muda entre os grupos.

**Tabela 1: Componentes do protótipo físico e itens previstos no esquema elétrico**

| Item | Componente | Qtd. | Situação | Para que serve | Especificações | Na lista de materiais |
| :---: | :--- | :---: | :---: | :--- | :--- | :--- |
| | **Montagem demonstrada por USB** | | | | | |
| **1** | Placa ESP32 DevKit, com o módulo ESP-32U | 1 | **Instalado** | É o "cérebro" do dispositivo: lê o sensor, decide o nível de conforto, comanda as telas e as luzes e envia os dados pelo Wi-Fi. | **Tensão:** recebe 5 V pelo cabo USB (item 10) e trabalha com 3,3 V por dentro; o módulo ESP-32U aceita de 3,0 V a 3,6 V. **Interface:** Wi-Fi de 2,4 GHz (padrões 802.11 b/g/n); pinos de entrada e saída (GPIO), I²C e UART para falar com as outras peças; micro-USB para gravar o programa. Tem conector para antena externa (item 15). | PRT-101 (a lista base prevê a ESP32-S3, SEM-102) |
| **2** | Sensor AHT10 | 1 | **Instalado** | Mede a temperatura e a umidade do ar. | **Tensão:** 3,3 V (o sensor aceita de 1,8 V a 3,6 V). **Interface:** I²C, no endereço 0x38, pelos GPIO 22 e 23. **Faixa de medição:** de −40 °C a +85 °C (erro de ±0,3 °C) e de 0 % a 100 % de umidade (erro de ±2 %). | SEM-115 |
| **3** | Módulo GPS GY-GPS6MV2, com antena | 1 | **Instalado; teste pendente** | Pode fornecer a localização do dispositivo. O firmware lê os dados pela UART, mas os testes registrados ainda não demonstraram uma posição válida. | Chip NEO-6M; antena de cerâmica quadrada ligada ao módulo. **Tensão:** 3,3 V (o chip aceita de 2,7 V a 3,6 V). **Interface:** UART a 9600 baud (a velocidade da ligação), pelos GPIO 19 (a placa recebe) e 18 (a placa envia). | OPC-102 (opcional na lista) |
| **4** | Tela LCD 16×2 | 1 | **Instalado** | Escreve a temperatura, a umidade e o nível em texto (por exemplo, "CONFORTAVEL"). | 16 colunas e 2 linhas, fundo azul. **Tensão:** 5 V, ligada ao pino 5V da placa (o esquema elétrico v4 desenha 3,3 V, mas a montagem usa 5 V). **Interface:** I²C, por um pequeno módulo de 4 fios, no endereço 0x27 ou 0x3F, pelos GPIO 22 e 23 (os mesmos do sensor AHT10). | PRT-102 |
| **5** | Tela OLED 0,96″ | 1 | **Instalado** | Mostra somente o rosto associado ao nível. Em falha do AHT10, os olhos ficam em X. O LCD é a tela que mostra as leituras e o nome do nível. | 128 × 64 pontos; módulo de 4 pinos. **Tensão:** 3,3 V, ligada ao pino 3V3 da placa, como no esquema elétrico v4. **Interface:** I²C, no endereço 0x3C ou 0x3D, pelos GPIO 16 e 17. | SEM-116 |
| **6** | LEDs de 5 mm: verde, amarelo e vermelho | 3 (1 de cada) | **Instalado** | São as luzes de aviso: **verde** = confortável, **amarelo** = atenção (pisca quando o sensor falha) e **vermelho** = grave. | 5 mm. **Tensão:** acesos pela placa com 3,3 V, cada um com um resistor (item 7) no caminho. **Interface:** um pino de saída para cada cor: verde no GPIO 4, amarelo no GPIO 2 e vermelho no GPIO 15. | SEM-111 |
| **7** | Resistores de 220 Ω | 3 | **Instalado** | Protegem os LEDs: cada resistor limita a corrente de um LED para ele não queimar. | 220 ohms (Ω), ¼ W (o quanto de calor o resistor aguenta). Não tem interface: só fica no caminho da corrente de cada LED. | SEM-103 |
| **8** | Protoboards | 2 | **Instalado** | Placas cheias de furos onde as peças são encaixadas e ligadas sem solda. | Duas unidades de tamanho completo, com 63 colunas numeradas, unidas na montagem fotografada. Não têm tensão própria: apenas levam energia e sinais entre as peças. | PRT-103 (a lista base prevê uma placa de circuito impresso, SEM-101) |
| **9** | Fios jumper | cerca de 20 | **Instalado** | Fios com ponta de encaixe que ligam as peças entre si e à protoboard. A quantidade corresponde à montagem da Figura 1; os fios dos botões (item 19) são adicionais, e a contagem final está pendente. | Dois tipos: macho-macho e macho-fêmea. Não têm tensão própria: levam a energia e os sinais. | PRT-104 e PRT-105 |
| **10** | Cabo USB (micro-USB) | 1 | **Instalado** | Alimenta a placa com 5 V e permite gravar o programa e ver as mensagens no computador. | **Tensão:** 5 V, vindos do computador. **Interface:** USB, com ponta micro-USB na placa; as mensagens do dispositivo chegam ao computador a 115200 baud. | PRT-106 |
| **15** | Antena Wi-Fi de 2,4 GHz | 1 | **Instalado** | Melhora o sinal de Wi-Fi para o dispositivo enviar os dados. | Haste preta com conector SMA, ligada ao conector de antena da placa por um cabo fino. Funciona em 2,4 GHz, a mesma faixa do Wi-Fi da placa. Não tem tensão própria. | PRT-107 |
| **19** | Botões momentâneos: envio e reinício | 2 | **Instalado** | O botão de **envio** pede o envio imediato da leitura por MQTT, sem esperar os 30 s do envio periódico, respeitando o intervalo mínimo de 3 s entre publicações. O botão de **reinício** reinicia a placa. | **Interface:** entradas digitais no GPIO 27 (envio) e no GPIO 14 (reinício), que aceitam até 3,3 V. No firmware v04, cada botão fica entre o seu GPIO e o 3,3 V (3V3), com o resistor interno de pull-down: apertado, ele leva 3,3 V ao pino. Toques de menos de 50 ms são ignorados (debounce por software). Programa sprint-04_esp32_v04. A Figura 4 mostra o botão de envio montado na protoboard. | PRT-108 |
| **20** | Sensor de presença HC-SR04 | 1 | **Instalado** | Mede a distância até o primeiro obstáculo à frente do dispositivo. O programa v05 usa a medida só para saber se alguém está perto: com alguém a até 1 m, liga as telas e as luzes; sem ninguém por perto por cerca de 5 s, desliga. Não conta nem identifica pessoas, e a medida não é enviada ao painel. O sensor está ligado na montagem de bancada (confirmação da equipe em 16/12/2026) e aparece nas Figuras 3 e 18. Sua função de detecção de presença ainda não tem teste registrado. No case de MDF, o sensor já está encaixado na frente (Seção 2.6). | **Tensão:** 5 V (consome cerca de 15 mA). **Interface:** dois pinos digitais: disparo (TRIG) no GPIO 25 e eco (ECHO) no GPIO 26. **Faixa de medição:** de 2 cm a 4 m, com som de 40 kHz, que o ouvido não escuta, e ângulo de cerca de 15° (a v05 usa 1 m para detectar presença e 1,2 m como limite para mantê-la). O eco sai em 5 V, e o GPIO 26 aceita no máximo 3,3 V. O esquema v4 desenha uma ligação direta, que não serve, porque o ECHO envia 5 V. A proteção prevista é um divisor de tensão com resistores de 1 kΩ e 2 kΩ, ainda sem teste registrado. | PRT-109 |
| | **Previstos, ainda não testados** | | | | | |
| **11** | Conector DC fêmea (jack) | 1 | **Previsto; pendente** | É a entrada da energia que vem da fonte ligada na tomada. | Com borne de parafuso. **Tensão:** recebe a energia da fonte (item 16), conforme o esquema. O encaixe é de tamanho padrão. | PRT-110 |
| **12** | Módulo comutador X801 | 1 | **Previsto; pendente** | Está representado no esquema elétrico para selecionar entre a fonte da rede e a bateria. A comutação automática não foi testada na montagem. | Módulo azul com relé e bornes de parafuso. **Tensão:** no esquema, recebe a energia da fonte (item 16) e 5 V do módulo step-down (item 14) ligado às baterias, e entrega 5 V à placa pela chave ON-OFF (item 18). Valores impressos na etiqueta: 10 A 250 VAC e 10 A 30 VDC; 10 A 125 VAC e 10 A 28 VDC. | Não consta; a BOM prevê uma chave seletora (SEM-206) |
| **13** | Diodo retificador 1N4007 | 1 | **Previsto; pendente** | Fica na linha da bateria, entre a saída do módulo step-down (item 14) e a entrada BAT+ do módulo X801 (item 12), como no esquema v4. Saiu do esquema por pouco tempo em 16/12/2026 e voltou de forma definitiva. | Diodo de silício preto, com faixa cinza no lado do catodo. **Corrente:** até 1 A, com tensão reversa de até 1000 V e queda de cerca de 1,1 V, conforme o fabricante da série (VISHAY GENERAL SEMICONDUCTOR, [s. d.]). A queda de tensão precisa ser considerada no ajuste dos 5 V do item 14. A Figura 2 traz uma ilustração do 1N4007; a Figura 1 mostra um diodo da montagem anterior, de modelo não registrado. | PRT-112 |
| **14** | Módulo regulador step-down LM2596, ajustável | 1 | **Previsto; pendente** | Está representado no esquema para reduzir a tensão das duas baterias 18650, ligadas em série (cerca de 8 V; 7,9 V na prática), para 5 V. Substituiu o regulador WS 78L05 do esquema anterior. O funcionamento com bateria não foi testado na montagem. | Módulo azul com o chip LM2596, um indutor, dois capacitores e um potenciômetro de ajuste, com os bornes IN+, IN−, OUT+ e OUT−. **Tensão:** entrada de 4 a 40 V (aqui, cerca de 8 V das baterias) e saída ajustável de 1,2 a 37 V, até 3 A, conforme o fabricante do chip (TEXAS INSTRUMENTS, [s. d.]). **A saída precisa ser ajustada para 5 V antes de ligar à placa** (veja o segundo aviso de segurança, antes da Figura 1). A Figura 2 traz uma ilustração do módulo. É o único step-down do protótipo e serve só para baixar a tensão da bateria, de cerca de 8 V para 5 V. | PRT-111 |
| **16** | Fonte chaveada de 5 V, 2 A (WHZ Led) | 1 | **Previsto; pendente** | Está representada no esquema como alimentação pela rede, a 5 V direto, sem conversor. A operação dessa fonte na montagem não foi testada. | Fonte chaveada bivolt da marca WHZ Led, do tipo carregador de parede: liga na tomada por dois pinos e entrega 5 V por um cabo com plugue P4, que encaixa no conector DC (item 11), como o bloco "Fonte 5V" do esquema. **Tensão e corrente:** saída de 5 V, 2 A, segundo o grupo. O código do modelo, o plugue e as dimensões ainda precisam ser conferidos na etiqueta, e a referência S-360-60 do esquema anterior não foi confirmada como a peça real. | SEM-201 (preço de referência de fonte equivalente) |
| **17** | Baterias de lítio 18650 | 2 | **Previsto; pendente** | Fonte alternativa representada no esquema elétrico; o funcionamento do dispositivo alimentado por bateria ainda não foi testado. | Samsung ICR18650-22P. **Tensão:** cerca de 3,6 V cada (4,2 V quando carregada); as duas juntas dão de 7,2 V a 8,4 V, os "8 V" do esquema. **Capacidade:** cerca de 2150 mAh cada. As duas estão ligadas em série, como indica o esquema de 8 V. Elas não são recarregadas no dispositivo: quando acabam, uma pessoa as troca por células carregadas. Recarregá-las no próprio dispositivo, por exemplo com painéis solares, fica como melhoria futura. | SEM-209 (suporte de 2 células) e SEM-212 (células, a cotar) |
| **18** | Chave ON-OFF de alavanca | 1 | **Previsto; pendente** | Liga e desliga o dispositivo. | Chave de alavanca de 2 posições. No esquema, fica entre a saída de 5 V do módulo X801 (item 12) e a placa. **Valores máximos:** 6 A e 125 V, impressos na chave. | SEM-207 (chave geral ON-OFF) |

*Fonte: Autoria própria (2026), com base no protótipo físico, no esquema elétrico atualizado, no firmware v05 e na lista de materiais da Seção 3.1.7 da documentação. Tensões e faixas de medição conferidas nas folhas de dados (datasheets) dos fabricantes: ESP32-WROOM-32U (ESPRESSIF, disponível em https://www.espressif.com/sites/default/files/documentation/esp32-wroom-32d_esp32-wroom-32u_datasheet_en.pdf), AHT10 (ASAIR, 2019), módulo GPS NEO6MV2 (disponível em https://microcontroller-course.web.cern.ch/Project_Material/resources/NEO6MV2_GPS_Module_Datasheet.pdf), HC-SR04 (ELECFREAKS, disponível em https://cdn.sparkfun.com/datasheets/Sensors/Proximity/HCSR04.pdf), módulo LM2596 (TEXAS INSTRUMENTS, [s. d.]) e ICR18650-22P (SAMSUNG SDI, [s. d.]a); acesso em: 3 dez. 2026, exceto o LM2596, em 16 dez. 2026.*

*Figura 2: Ilustração genérica dos itens 13, 14 e 16 a 18 previstos no esquema elétrico. O diodo e o módulo step-down da Figura 1 são os da montagem anterior, e os demais itens estão ausentes da foto. Os desenhos são ilustrativos: o aspecto e o tamanho das peças variam conforme o fabricante. O uso da fonte da rede e das baterias não foi testado na montagem.*
![Figura 2 - Ilustração genérica do diodo 1N4007, do módulo step-down LM2596, da fonte WHZ Led, das baterias 18650 com o suporte de 2 células e da chave ON-OFF](assets/prototipo-fisico/fotos/figura-2-componentes-fora-da-foto.png)
*Fonte: Autoria própria (2026).*

*Figura 3: Sensor de presença HC-SR04 (item 20), a peça com dois cilindros de metal na parte de baixo, à direita, da protoboard. A foto foi tirada em 30/11/2026, num teste de bancada com o programa v04. Nesse teste, o sensor de temperatura foi desligado de propósito: por isso as telas mostram falha e o LED amarelo pisca.*
![Figura 3 - Montagem na protoboard com o sensor de presença HC-SR04 encaixado na parte de baixo, à direita](assets/prototipo-fisico/fotos/ct22-v04-falha-do-sensor.jpg)
*Fonte: Autoria própria (2026), registro do teste de bancada de 30/11/2026.*

*Figura 4: Botão momentâneo (item 19), ligado ao GPIO 27, montado na protoboard.*
![Figura 4 - Botão momentâneo (item 19) na protoboard](assets/prototipo-fisico/fotos/botao-gpio27.jpg)
*Fonte: Autoria própria (2026).*

*Diferenças entre a montagem, o esquema e a lista de materiais.* A Tabela 1 identifica os componentes da configuração demonstrada por USB e os itens que aparecem apenas no esquema ou no programa. A montagem fotografada na Figura 1 usa a placa ESP32 comum, o AHT10, os displays, os LEDs e duas protoboards; a alimentação demonstrada é USB. As Figuras 3 e 4 registram o sensor de presença encaixado e o botão de envio na bancada. O teste de 30/11/2026 documenta a falha do AHT10 com a versão v04, mas essa foto não comprova a função de detecção de presença do HC-SR04, que ainda não tem caso de teste executado. O módulo comutador X801, o módulo step-down LM2596 da linha da bateria, a fonte da rede e as baterias aparecem no esquema ou na fotografia, mas a alimentação por rede e bateria não foi testada. A BOM descreve outra configuração planejada, com ESP32-S3, fonte de 5 V, suporte de duas células 18650. Os itens da montagem de bancada que a BOM base não traz (placa ESP32 com ESP-32U, tela LCD, protoboards, fios jumper, cabo USB, jack, módulo step-down LM2596, diodo 1N4007, antena, botões e sensor de presença) estão na Tabela 5 da documentação, com os códigos PRT, o preço e a fonte onde foi possível cotar. Portanto, a presença de um componente na foto, no esquema ou no programa não comprova, por si só, o funcionamento da função correspondente.

**Tabela 2: O que não vem no kit**

| Item | Para que serve | Observação |
| :--- | :--- | :--- |
| Tomada da rede elétrica | Fornece a energia do dispositivo: a fonte (item 16) liga direto nela, pelos pinos. | Não vem no kit. |
| Computador com navegador de internet | Gravar o programa no dispositivo e abrir o painel da prefeitura. | Não vem no kit. |
| Celular | Usar o aplicativo da população. | Android; o aplicativo de teste é instalado por um arquivo, ou abre no navegador. |
| Rede Wi-Fi de 2,4 GHz com internet | O dispositivo envia as leituras por ela e acerta o relógio pela internet. | O dispositivo **não** usa redes de 5 GHz. |
| Gabinete (caixa) | Proteger o dispositivo. | **Em montagem:** o case de MDF já tem o projeto de corte (Seção 2.6), mas o dispositivo ainda não foi registrado dentro dele. Até lá, a montagem de bancada, na protoboard, é a que este manual demonstra. |
| Peças opcionais do projeto (sensor de pressão BME280, sensor de vazão de água e a tela TFT de 2,8″) | Possíveis acréscimos futuros. | **Não fazem parte do kit.** |

*Fonte: Autoria própria (2026).*

**Tabela 3: Programas, serviços e equipamentos complementares**

| Item | Para que serve | Observação |
| :--- | :--- | :--- |
| **Programa do dispositivo** (firmware) | Faz o dispositivo ler o sensor, mostrar o nível e enviar as leituras. É gravado na placa (item 1). | Versão sprint-05_esp32_v05. |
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

> **Estado:** materiais, ferramentas e cuidados escritos na Sprint 4; o passo a passo, a verificação, o teste inicial, o esquema de ligação, a tabela de pinos e as fotos de cada grupo de passos estão nesta seção. A montagem de bancada está documentada nesta seção; a montagem definitiva no case de MDF está em andamento: o projeto de corte está na Seção 2.6, e as fotos da montagem entram quando ela terminar.

Antes de começar a montagem, separe os materiais e as ferramentas desta seção e leia os cuidados de segurança. A montagem demonstrada usa duas protoboards de tamanho completo unidas, placas cheias de furos em que as peças são encaixadas e ligadas sem solda.

Revisão prática da montagem. A montagem do kit seguindo este manual foi feita por quem desenvolveu o protótipo, sem consultar outras pessoas, e nenhuma informação precisou ser perguntada ao grupo (registro de 16/12/2026). Como essa pessoa já conhecia a montagem, o resultado não mostra o que ainda falta para quem nunca viu o dispositivo. A revisão por uma pessoa de fora do projeto continua pendente.

### 2.1. Materiais

A **Tabela 4** lista os materiais usados para montar o dispositivo, com a quantidade e a função de cada um na montagem. Os números são os mesmos da **Tabela 1** da Seção 1.1, em que estão as especificações de cada peça. Os itens 1 a 15 aparecem na **Figura 1**, os itens 16 a 18, na **Figura 2**, o item 20, na **Figura 3**, e o botão de envio (item 19), na **Figura 4**. Os itens foram separados em duas partes: a do circuito que lê, mostra e envia as informações, e a da alimentação por tomada e bateria, que aparece no esquema elétrico e ainda não foi testada.

**Tabela 4: Materiais para a montagem do dispositivo**

| Parte | Material (item da Tabela 1) | Qtd. | Para que serve na montagem |
| :--- | :--- | :---: | :--- |
| Circuito | Placa ESP32 DevKit com o módulo ESP-32U (item 1) | 1 | Recebe as ligações das outras peças e executa o programa do dispositivo. |
| Circuito | Sensor AHT10 (item 2) | 1 | Mede a temperatura e a umidade do ar. |
| Circuito | Módulo GPS GY-GPS6MV2 com antena (item 3) | 1 | Pode enviar dados de localização à placa. Os testes ainda não demonstraram uma posição válida. |
| Circuito | Tela LCD 16×2 com módulo de 4 fios (item 4) | 1 | Escreve a temperatura, a umidade e o nível de conforto. |
| Circuito | Tela OLED 0,96″ (item 5) | 1 | Mostra o rosto associado ao nível de conforto ou à falha do sensor. As leituras e o nome do nível aparecem no LCD. |
| Circuito | LEDs de 5 mm: verde, amarelo e vermelho (item 6) | 3 (1 de cada) | Indicam o nível de conforto pela cor. |
| Circuito | Resistores de 220 Ω (item 7) | 3 | Um para cada LED, para limitar a corrente e não queimar o LED. |
| Circuito | Protoboards de tamanho completo, com 63 colunas numeradas (item 8) | 2 | Bases unidas em que as peças são encaixadas sem solda. |
| Circuito | Fios jumper macho-macho e macho-fêmea (item 9) | cerca de 20 | Ligam as peças entre si e à protoboard. Os fios dos botões são adicionais, e a contagem final está pendente, como no item 9 da Tabela 1. |
| Circuito | Cabo USB com ponta micro-USB (item 10) | 1 | Alimenta a placa com 5 V e permite gravar o programa. |
| Circuito | Antena Wi-Fi de 2,4 GHz (item 15) | 1 | É ligada ao conector de antena da placa para melhorar o sinal de Wi-Fi. |
| Circuito | Botões momentâneos (item 19) | 2 | Um pede o envio imediato de uma leitura, e o outro reinicia a placa. |
| Alimentação por tomada e bateria | Conector DC fêmea (item 11), módulo comutador X801 (item 12), diodo 1N4007 (item 13) e módulo step-down LM2596 (item 14) | 1 de cada | No esquema elétrico, o conector recebe a energia da fonte, o módulo X801 escolhe entre tomada e bateria e o módulo step-down (item 14) reduz a tensão da bateria de cerca de 8 V para 5 V. O diodo 1N4007 (item 13) fica na linha da bateria. |
| Alimentação por tomada e bateria | Fonte (item 16) e chave ON-OFF (item 18) | 1 de cada | Fazem, no esquema elétrico, a alimentação pela tomada e servem para ligar e desligar o dispositivo. |
| Alimentação por tomada e bateria | Baterias de lítio 18650 (item 17) | 2 | São a fonte alternativa representada no esquema elétrico. |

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
4. **Confira a tensão das peças principais antes de ligar** (a tensão é a força da energia elétrica, medida em volts, V): o sensor AHT10, a tela OLED e o módulo GPS usam **3,3 V**, e a tela LCD usa **5 V** (Figura 5). Todas as peças compartilham o **GND**, que é o ponto de retorno da energia. Ligar uma peça na tensão errada pode danificá-la.
5. **Não ligue um LED sem o resistor** de 220 Ω, porque ele pode queimar.
6. **Segure as placas pelas bordas** e não force os encaixes, para não entortar os pinos.
7. **Mantenha os terminais das baterias longe de objetos de metal** e não use uma bateria amassada, furada, estufada ou vazando.
8. **Confira as ligações antes de ligar a energia.** Se algo aquecer, soltar cheiro ou fumaça, desligue a energia e não volte a ligar até a causa ser encontrada.

### 2.4. Passo a passo da montagem física

> **Estado:** montagem do circuito alimentado pelo cabo USB, com os dois botões do programa sprint-05_esp32_v05. O HC-SR04 (item 20) é ligado nos passos 37 e 38. O teste inicial está na Seção 2.5. A montagem de bancada está documentada nesta seção. A montagem definitiva no case de MDF está em andamento (Seção 2.6). A montagem da alimentação por tomada e bateria não faz parte deste passo a passo.

Siga os passos na ordem. Cada passo tem uma única ação. Os pinos são os usados pelo programa do dispositivo e estão escritos na placa com o número do **GPIO** (os pinos de entrada e saída da placa). Em cada ligação, use o fio jumper com as pontas que se encaixam na peça: **macho-macho** entre furos da protoboard e **macho-fêmea** quando um dos lados é um pino solto. As peças são as da **Tabela 4**, com o número do item entre parênteses.

A **Figura 5** mostra as ligações de todos os GPIO usados. A **Tabela 5** lista, para cada GPIO, o componente ligado e os passos em que a ligação é feita.

![Figura 5 - Esquema de ligação da montagem de bancada, com os GPIO da placa ESP32 e os componentes pelo número do item da Tabela 1](assets/prototipo-fisico/esquemas/esquema-ligacao-bancada-v04.svg)

*Figura 5: Esquema de ligação da montagem de bancada com o programa sprint-05_esp32_v05, que usa as mesmas ligações da v04. A placa aparece com os pinos nos dois lados, como na placa física, e cada linha é um fio entre um GPIO e um componente. Os pontos com o mesmo nome (3V3, 5V e GND) estão ligados entre si. O HC-SR04 (item 20) não aparece no esquema, porque não é ligado nesta montagem. Fonte: elaborado pelo grupo a partir do firmware sprint-04_esp32_v04, com as mesmas ligações da sprint-05_esp32_v05.*

**Tabela 5: Tabela de pinos da placa ESP32 na montagem de bancada**

| GPIO | Componente (item da Tabela 1) | Pino do componente | Passos |
| :--- | :--- | :--- | :--- |
| GPIO 22 | Sensor AHT10 (item 2) | SDA | 10 |
| GPIO 22 | Tela LCD (item 4) | SDA (compartilha o GPIO 22 com o AHT10) | 14 |
| GPIO 23 | Sensor AHT10 (item 2) | SCL | 11 |
| GPIO 23 | Tela LCD (item 4) | SCL (compartilha o GPIO 23 com o AHT10) | 15 |
| GPIO 16 | Tela OLED (item 5) | SDA | 18 |
| GPIO 17 | Tela OLED (item 5) | SCK (ou SCL) | 19 |
| GPIO 4 | LED verde (item 6), com resistor de 220 Ω (item 7) | Perna mais longa | 21 e 22 |
| GPIO 2 | LED amarelo (item 6), com resistor de 220 Ω (item 7) | Perna mais longa | 23 e 24 |
| GPIO 15 | LED vermelho (item 6), com resistor de 220 Ω (item 7) | Perna mais longa | 25 e 26 |
| GPIO 27 | Botão de envio (item 19) | Um lado do botão | 28 e 29 |
| GPIO 14 | Botão de reinício (item 19) | Um lado do botão | 30 e 31 |
| GPIO 19 | Módulo GPS (item 3) | TX | 34 |
| GPIO 18 | Módulo GPS (item 3) | RX | 35 |

Fonte: elaborado pelo grupo a partir do firmware sprint-05_esp32_v05 e da Tabela 1.

O [esquema elétrico v4](assets/prototipo-fisico/esquemas/esquema_eletrico_completo_v4.png) mostra o circuito projetado, mas difere deste passo a passo em três pontos. **Siga o passo a passo:**

* **Tela LCD:** o esquema a alimenta com 3,3 V, e a montagem usa o pino 5V (passo 12).
* **Botões:** o esquema os liga a 5 V, o que pode danificar a placa; ligue-os à linha de 3V3 (passos 28 a 31).
* **Sensor HC-SR04:** o esquema liga o ECHO direto na placa, o que não serve: o ECHO sai com 5 V. Ligue-o só pelo divisor de 1 kΩ e 2 kΩ (passo 38). A montagem real desse divisor ainda não foi confirmada: **sem ela conferida, não conecte o ECHO**.

**Antes de começar**

1. Leia os cuidados da Seção 2.3.
2. Confira se todas as peças da parte do circuito da **Tabela 4** estão na mesa.
3. Confirme que o cabo USB está desconectado e que não há nenhuma outra fonte de energia ligada ao circuito.

**Placa e antena**

4. Encaixe a placa ESP32 (item 1) na protoboard (item 8), deixando livres furos ao lado das duas fileiras de pinos.

5. Rosqueie a antena Wi-Fi (item 15) no conector de antena da placa, sem forçar.
**Energia comum**

6. Ligue um pino **GND** da placa à linha de terra da protoboard (a linha marcada com o sinal de menos). Todos os GND das próximas peças vão para essa linha.

**Passo 6A.** Ligue o pino **3V3** da placa a outra linha da protoboard (a marcada com o sinal de mais). Será a **linha de 3V3**: cinco fios vão para ela (sensor AHT10, tela OLED, os dois botões e o módulo GPS), e a fileira do próprio pino não comporta tantos. **Nunca ligue essa linha ao pino 5V nem à linha de terra.**

A **Figura 6** mostra a placa, a antena e as duas linhas da protoboard.

![Figura 6 - Montagem da placa, da antena e das linhas de terra e 3V3, passos 4 a 6A](assets/prototipo-fisico/fotos/passos-04-06a-placa-e-antena.jpg)

*Figura 6: Placa ESP32, antena Wi-Fi e as linhas de terra e de 3V3 da protoboard, correspondentes aos passos 4 a 6A.*

**Sensor de temperatura e umidade (item 2)**

7. Encaixe o sensor AHT10 na protoboard.
8. Ligue o **VCC** do sensor à **linha de 3V3** (passo 6A).
9. Ligue o **GND** do sensor à linha de terra.
10. Ligue o **SDA** do sensor ao **GPIO 22**.
11. Ligue o **SCL** do sensor ao **GPIO 23**.

**Tela LCD (item 4)**

12. Ligue o **VCC** da tela LCD ao pino **5V** da placa.
13. Ligue o **GND** da tela LCD à linha de terra.
14. Ligue o **SDA** da tela LCD ao **GPIO 22**, o mesmo do sensor. Use um furo da mesma fileira do fio do passo 10.
15. Ligue o **SCL** da tela LCD ao **GPIO 23**, o mesmo do sensor. Use um furo da mesma fileira do fio do passo 11. A **Figura 7** mostra o sensor e o LCD ligados.

![Figura 7 - Sensor AHT10 e tela LCD ligados ao barramento I²C, passos 7 a 15](assets/prototipo-fisico/fotos/passos-07-15-sensor-e-lcd.jpg)

*Figura 7: Sensor AHT10 e tela LCD com os fios de SDA (GPIO 22) e SCL (GPIO 23), correspondentes aos passos 7 a 15.*

> ⚠️ **Atenção com a tensão do LCD:** a tela LCD é alimentada pelo **5 V** (passo 12), mas o SDA e o SCL (GPIO 22 e 23) são compartilhados com o sensor AHT10 e com a placa, que aceitam no máximo 3,3 V. Muitos módulos de LCD têm resistores de pull-up ligados ao VCC. Nesse caso, o SDA e o SCL sobem a 5 V e podem danificar a placa. **Antes de ligar o cabo USB, confira o módulo:**
>
> 1. Com a alimentação desligada, ajuste o multímetro para medir resistência (Ω).
> 2. Encoste uma ponta no pino **VCC** do módulo e a outra no pino **SDA**. Anote o valor.
> 3. Repita o passo 2 com o pino **SCL**. Anote o valor.
> 4. Se algum dos dois valores for **menor que 100 kΩ**, o módulo tem pull-up ligado ao 5 V. Retire os dois resistores de pull-up do módulo, ou use um conversor de nível bidirecional entre o LCD e os GPIO 22 e 23, antes de ligar o cabo USB.
> 5. Se os dois valores forem maiores que 100 kΩ, o módulo não tem essa ligação, e você pode seguir para o passo 16.

**Tela OLED (item 5)**

16. Ligue o **VDD** (ou VCC) da tela OLED à **linha de 3V3** (passo 6A).
17. Ligue o **GND** da tela OLED à linha de terra.
18. Ligue o **SDA** da tela OLED ao **GPIO 16**.
19. Ligue o **SCK** (ou SCL) da tela OLED ao **GPIO 17**. A **Figura 8** mostra a tela ligada.

![Figura 8 - Tela OLED ligada aos GPIO 16 e 17, passos 16 a 19](assets/prototipo-fisico/fotos/passos-16-19-tela-oled.jpg)

*Figura 8: Tela OLED com os fios de SDA (GPIO 16) e SCK (GPIO 17), correspondentes aos passos 16 a 19.*

**Luzes de aviso (itens 6 e 7)**

Cada LED tem duas pernas: a **mais longa** é a positiva e a mais curta vai para a terra.

20. Encaixe os três LEDs na protoboard, cada um com as duas pernas em fileiras diferentes.
21. Ligue um resistor de 220 Ω entre o **GPIO 4** e a perna mais longa do LED **verde**.
22. Ligue a perna mais curta do LED verde à linha de terra.
23. Ligue um resistor de 220 Ω entre o **GPIO 2** e a perna mais longa do LED **amarelo**.
24. Ligue a perna mais curta do LED amarelo à linha de terra.
25. Ligue um resistor de 220 Ω entre o **GPIO 15** e a perna mais longa do LED **vermelho**.
26. Ligue a perna mais curta do LED vermelho à linha de terra. A **Figura 9** mostra as três luzes ligadas.

![Figura 9 - Três LEDs com resistores de 220 Ω, passos 20 a 26](assets/prototipo-fisico/fotos/passos-20-26-luzes-de-aviso.jpg)

*Figura 9: Os três LEDs com seus resistores de 220 Ω, correspondentes aos passos 20 a 26.*

**Botões (item 19)**

Os botões são ligados à **linha de 3V3** (passo 6A). **Nunca ligue um botão ao pino 5V:** os pinos de entrada da placa aceitam no máximo 3,3 V, e 5 V podem danificá-la.

27. Encaixe os dois botões na protoboard, separados um do outro. Um será o de **envio** e o outro, o de **reinício**.
28. Ligue um lado do botão de **envio** à **linha de 3V3** (passo 6A).
29. Ligue o outro lado do botão de **envio** ao **GPIO 27**.
30. Ligue um lado do botão de **reinício** à **linha de 3V3** (passo 6A).
31. Ligue o outro lado do botão de **reinício** ao **GPIO 14**. A **Figura 10** mostra os dois botões ligados.

![Figura 10 - Botões de envio e de reinício, passos 27 a 31](assets/prototipo-fisico/fotos/passos-27-31-botoes.jpg)

*Figura 10: Os dois botões, de envio (GPIO 27) e de reinício (GPIO 14), correspondentes aos passos 27 a 31.*

**Módulo GPS (item 3)**

32. Ligue o **VCC** do módulo GPS à **linha de 3V3** (passo 6A).
33. Ligue o **GND** do módulo GPS à linha de terra.
34. Ligue o **TX** do módulo GPS ao **GPIO 19**.
35. Ligue o **RX** do módulo GPS ao **GPIO 18**.
36. Confira se a antena de cerâmica está presa ao módulo GPS. A **Figura 11** mostra o módulo ligado.

![Figura 11 - Módulo GPS ligado à placa, passos 32 a 36](assets/prototipo-fisico/fotos/passos-32-36-gps.jpg)

*Figura 11: Módulo GPS com a antena de cerâmica presa, ligado aos GPIO 18 e 19, correspondentes aos passos 32 a 36.*

**Sensor de presença HC-SR04 (item 20)**

37. Ligue o HC-SR04 (item 20): VCC no 5 V, GND no GND e TRIG no GPIO 25.
38. **Atenção: a montagem real do divisor de tensão ainda não foi confirmada. Enquanto ela não estiver montada e conferida, não conecte o ECHO ao GPIO 26: deixe o fio do ECHO desligado.** Sem o ECHO, o sensor fica sem uso e a v04 liga as telas depois de 30 s sem eco. Com o divisor montado e conferido, ligue o ECHO ao GPIO 26 por um resistor de 1 kΩ em série e um de 2 kΩ do GPIO 26 ao GND. Nunca ligue o ECHO direto: ele sai com 5 V e o GPIO 26 aceita no máximo 3,3 V.

**Fim da montagem**

39. Compare cada ligação com os passos acima, uma por uma, antes de ligar o cabo USB (item 10). A conferência completa e o primeiro teste estão na Seção 2.5. A **Figura 12** mostra a montagem completa.

![Figura 12 - Montagem completa da bancada, passo 39](assets/prototipo-fisico/fotos/passo-39-montagem-completa.jpg)

*Figura 12: Montagem completa da bancada com a placa, os sensores, as telas e os LEDs, correspondente ao passo 39.*

### 2.5. Verificação da montagem e teste inicial

O teste inicial abaixo usa o Monitor Serial e o aviso de falha, com o HC-SR04 ligado. As telas e os LEDs de nível dependem da presença. O teste de presença ainda não tem registro e não faz parte deste teste inicial.

#### 2.5.1. Conferência da montagem

Faça a conferência com o **cabo USB desconectado**. Marque cada item depois de seguir o fio de uma ponta à outra. O número entre parênteses é o do passo na Seção 2.4.

**Placa, antena e terra**

- [ ] A placa está bem encaixada na protoboard, sem pinos tortos (passo 4).
- [ ] A antena Wi-Fi está firme no conector da placa (passo 5).
- [ ] Um pino **GND** da placa chega à linha de terra da protoboard (passo 6).
- [ ] O pino **3V3** da placa chega à linha de 3V3 da protoboard, sem encostar na linha de terra (passo 6A).

**Sensor AHT10**

- [ ] **VCC** na **linha de 3V3** (passo 8).
- [ ] **GND** na linha de terra (passo 9).
- [ ] **SDA** no **GPIO 22** (passo 10).
- [ ] **SCL** no **GPIO 23** (passo 11).

**Tela LCD**

- [ ] **VCC** no pino **5V** (passo 12).
- [ ] **GND** na linha de terra (passo 13).
- [ ] **SDA** no **GPIO 22** (passo 14).
- [ ] **SCL** no **GPIO 23** (passo 15).

**Tela OLED**

- [ ] **VDD** (ou VCC) na **linha de 3V3** (passo 16).
- [ ] **GND** na linha de terra (passo 17).
- [ ] **SDA** no **GPIO 16** (passo 18).
- [ ] **SCK** (ou SCL) no **GPIO 17** (passo 19).

**LEDs**

- [ ] LED **verde**: resistor de 220 Ω entre o **GPIO 4** e a perna mais longa, e a perna mais curta na linha de terra (passos 21 e 22).
- [ ] LED **amarelo**: resistor de 220 Ω entre o **GPIO 2** e a perna mais longa, e a perna mais curta na linha de terra (passos 23 e 24).
- [ ] LED **vermelho**: resistor de 220 Ω entre o **GPIO 15** e a perna mais longa, e a perna mais curta na linha de terra (passos 25 e 26).

**Botões e GPS**

- [ ] Botão de **envio**: um lado na **linha de 3V3** e o outro no **GPIO 27** (passos 28 e 29).
- [ ] Botão de **reinício**: um lado na **linha de 3V3** e o outro no **GPIO 14** (passos 30 e 31).
- [ ] **Nenhum botão** está ligado ao pino **5V**.
- [ ] **VCC** do GPS na **linha de 3V3** (passo 32).
- [ ] **GND** do GPS na linha de terra (passo 33).
- [ ] **TX** do GPS no **GPIO 19** (passo 34).
- [ ] **RX** do GPS no **GPIO 18** (passo 35).
- [ ] A antena de cerâmica está presa ao módulo GPS (passo 36).

**Geral**

- [ ] Não há fio solto, nem duas pontas de metal encostando uma na outra.
- [ ] Não há nenhuma fonte de energia ligada ao circuito, nem o cabo USB.
- [ ] O HC-SR04 está ligado conforme os passos 37 e 38. O ECHO só está ligado se o divisor de tensão estiver montado e conferido; caso contrário, o fio do ECHO está desligado.

#### 2.5.2. Teste inicial

O programa **v05** precisa estar gravado na placa antes do teste. Para gravar o programa, siga a Seção 3.2. Para este teste não é preciso ter Wi-Fi nem o servidor do Solaris.

**Como ligar**

1. Com o USB desligado, confira o HC-SR04 ligado conforme os passos 37 e 38. O ECHO só pode estar ligado pelo divisor de tensão, já montado e conferido; sem o divisor, o fio do ECHO deve estar desligado.
2. Ligue o cabo USB na placa e no computador.
3. No computador, abra o **Monitor Serial** (a janela do programa de gravação que mostra as mensagens da placa) na velocidade de **115200 baud**.
4. Espere cerca de 10 segundos e compare o que aparece com o resultado esperado.

**Resultado esperado**

* **Monitor Serial, ao ligar:** aparecem, nesta ordem, a mensagem de que o LCD foi encontrado (em `0x27` ou `0x3F`), `AHT10 inicializado em 0x38.`, a de que o OLED foi encontrado (em `0x3C` ou `0x3D`), `Monitor climatico iniciado.`, `GPS UART2 configurada: RX GPIO 19 <- TX do modulo; TX GPIO 18 -> RX do modulo; 9600 baud, 8N1.`, `Sensor ultrassonico: TRIG GPIO 25, ECHO GPIO 26`, `Entrada booleana no GPIO 27` e `Botao de reset no GPIO 14`. Se a placa foi gravada sem os dados de rede, também aparece `MQTT desativado`, o que é normal neste teste. Se as mensagens do início passarem antes de o Monitor Serial abrir, aperte o botão de reinício.
* **Monitor Serial, durante o uso:** a cada 2 segundos aparece uma linha com `Temperatura`, `Umidade` e `Estado`. O estado é `CONFORTAVEL` com temperatura abaixo de 29 °C e umidade a partir de 40%, `ATENCAO` com temperatura a partir de 29 °C ou umidade abaixo de 40%, sem condição grave, e `GRAVE` com temperatura a partir de 32 °C ou umidade abaixo de 30%.
* **Sensor de presença:** com o HC-SR04 ligado, aparecem blocos `ULTRASSOM` com a distância medida. Se aparecer `Sem eco detectado` por cerca de 30 segundos, seguido de `Sem eco do sensor de presenca: displays ligados por padrao.`, confira as ligações do sensor (passos 37 e 38).
* **Telas e luzes:** ficam apagadas até alguém chegar a até 1 metro do sensor. Elas apagam cerca de 5 segundos depois que a pessoa se afasta.
* **GPS:** a cada 2 segundos aparece também um bloco `GPS`. Em ambiente fechado, ele pode mostrar `Fix GPS: ainda sem posicao valida; aguarde visao aberta do ceu.` Isso não impede o restante do teste. Uma posição válida ainda não foi demonstrada nos testes do protótipo.

Não aqueça nem molhe o sensor para forçar os outros estados.

**Teste dos botões**

1. Aperte o botão de **envio** e solte. **Esperado:** o Monitor Serial mostra `Entrada booleana estabilizada: true (pressionada)` e `Botao pressionado: envio imediato da leitura solicitado.` e, ao soltar, `Entrada booleana estabilizada: false (solta)`.
2. Aperte o botão de **reinício** uma vez. **Esperado:** aparece `Botao de reset pressionado; reiniciando o ESP32.` e, em seguida, as mensagens de quando a placa é ligada.

**Teste de falha do sensor**

1. Desligue o cabo USB.
2. Retire somente o sensor AHT10 da protoboard, sem tirar os fios que a tela LCD também usa.
3. Ligue o cabo USB de novo. **Esperado:** o Monitor Serial mostra `Falha na leitura do AHT10.` a cada 2 segundos, e o LED amarelo pisca. Os outros LEDs ficam apagados.
4. Desligue o cabo USB, encaixe o sensor no mesmo lugar e ligue de novo. **Esperado:** as linhas com `Temperatura` e `Umidade` voltam a aparecer, e o LED amarelo para de piscar.

A montagem passa neste teste quando todos os itens da conferência estão marcados e o teste inicial, o dos botões e o de falha mostram o resultado esperado. As telas e os LEDs verde e vermelho ainda não são verificados por este teste.

#### 2.5.3. Se algo falhar

**Desligue o cabo USB antes de mexer em qualquer fio.** Se uma peça aquecer, soltar cheiro ou fumaça, desligue o cabo e não volte a ligar até a causa ser encontrada.

* **Nenhuma mensagem no Monitor Serial:** confira se o cabo USB está bem encaixado nas duas pontas, teste outra porta USB e confira a porta escolhida no computador.
* **Telas apagadas:** é o esperado sem ninguém a até 1 metro do sensor. A ligação das telas é conferida pelas mensagens de que o LCD e o OLED foram encontrados.
* **Mensagem `LCD nao encontrado`:** confira os fios de SDA e SCL (passos 14 e 15) e a energia da tela (passos 12 e 13).
* **Mensagem `OLED nao encontrado`:** confira os passos 16 a 19 e veja se SDA e SCK não estão trocados.
* **`Falha na leitura do AHT10.` com o sensor encaixado:** confira os passos 8 a 11 e se o sensor está bem encaixado.
* **O LED amarelo não pisca no teste de falha:** confira se a perna mais longa está do lado do resistor, se o GPIO é o 2 e se a outra perna chega à linha de terra (passos 23 e 24).
* **Um botão não gera mensagem:** confira os passos 27 a 31 e se os dois fios estão em lados do botão que ficam separados quando ele está solto.
* **A placa reinicia sozinha ou não para de reiniciar:** desligue o cabo USB e confira o botão de reinício (passos 30 e 31). As causas mais prováveis são um **fio solto** ou encostando no **GPIO 14**, e um **curto entre a linha de 3V3 e a linha de terra**. Um botão que já está apertado ou com os dois lados unidos ao ligar a placa não reinicia sozinho, porque o programa lê o estado inicial.
* **Mensagem `UART: nenhum byte recebido desde a inicializacao.` ou `sem dados recentes`:** confira os passos 32 a 35, principalmente se o TX do módulo está no GPIO 19 e o RX no GPIO 18.
* **Letras estranhas no Monitor Serial:** confira se a velocidade está em 115200 baud.
* **O problema continua:** consulte a Seção 7 e peça ajuda à equipe responsável, informando o passo em que o problema apareceu e a mensagem do Monitor Serial.

### 2.6. Case de MDF (em montagem)

O dispositivo vai ficar dentro de uma caixa, o **case**, feita de MDF, uma chapa de madeira prensada. Hoje o case está **em montagem**, junto com a soldagem da placa. Esta seção traz o projeto de corte, um resumo de como o case é montado e duas fotos dele ainda em montagem (Figuras 13 e 14). Ela **não** traz fotos de cada passo nem do case pronto: o furo do cabo e essas fotos ainda não existem e **não fazem parte desta versão do manual**. O arquivo de corte mostra as peças e as aberturas, mas não comprova que a placa e os módulos cabem. Isso só será conferido com o case montado.

**O arquivo de corte.** O desenho está em [solaris_corte_e_gravacao.dxf](assets/prototipo-fisico/case/solaris_corte_e_gravacao.dxf), em milímetros, e uma [imagem do desenho](assets/prototipo-fisico/case/solaris_corte_e_gravacao-visualizacao.png) mostra todas as peças. As linhas da camada de **corte** separam as peças e abrem os furos. As linhas da camada de **gravação** desenham o logo do Inteli na frente e o nome "Solaris" na traseira, sem cortar a chapa. As peças que formam as paredes têm **dentes de encaixe** de 3 mm de profundidade nas bordas, que entram nos vãos da peça vizinha.

**As peças e as aberturas.** As medidas abaixo são das peças, com os dentes de encaixe.

* **Frente (170 × 180 mm).** Tem, de cima para baixo: o logo gravado; três furos de 5,2 mm para os LEDs de 5 mm; uma janela de 71,2 × 24,3 mm para o LCD; uma janela de 25 × 27 mm para o OLED; dois furos de 16 mm para os dois cilindros do sensor de presença HC-SR04 (item 20 da Tabela 1); e dois quadrados de 6 × 6 mm para o botão de envio e o botão de reinício (item 19).
* **Topo (170 × 80 mm).** Tem uma abertura quadrada de 25,1 mm para a antena de cerâmica do GPS e, ao lado dela, um furo de 6,8 mm para o conector da antena Wi-Fi.
* **Lateral do sensor de temperatura e umidade (80 × 180 mm).** Tem uma abertura de 10,6 × 15,3 mm para o AHT10.
* **Lateral da chave ON-OFF (80 × 180 mm).** Tem uma abertura de 13,1 × 8,1 mm para a alavanca da chave ON-OFF (item 18 da Tabela 1), que liga e desliga o dispositivo. Essa chave faz parte da alimentação por tomada e por bateria, que ainda não foi testada (Seção 5.1).
* **Traseira (170 × 180 mm).** Fica na face oposta à do LCD. Tem o nome "Solaris" gravado e uma abertura de 75,8 × 40,6 mm, ligada ao compartimento das baterias. Vai ganhar também um furo para a entrada do cabo de tomada, que **ainda não está no arquivo de corte**; ele ainda será feito e o arquivo, atualizado.
* **Base (170 × 80 mm).** Não tem abertura.
* **Compartimento das baterias.** Cinco peças lisas, sem dentes (duas de 20 × 40,6 mm, duas de 75,8 × 20 mm e uma de 75,8 × 40,6 mm), formam uma caixinha de 75,8 × 40,6 × 20 mm atrás da abertura da traseira. A alimentação por bateria ainda não foi testada (Seção 5.1), então esse compartimento não deve ser usado.

**Como o case é montado.** Este é um resumo do que a equipe faz, sem as fotos de cada passo:

1. Com as chapas de MDF já cortadas e gravadas a laser a partir do arquivo de corte, cole todas as partes do case, usando cola específica para MDF. Os dentes de encaixe de 3 mm entram nos vãos da peça vizinha.
2. Com o case colado, prenda o circuito dentro dele. Pode ser a placa de circuito diagramada para o dispositivo, ou os componentes listados soldados em uma placa de cobre.
3. Prenda cada componente no seu lugar de encaixe, nas aberturas da frente, do topo e das laterais descritas acima.
4. O que sobrar, como fios e módulos sem encaixe próprio, é preso por dentro com abraçadeiras de nylon (enforca-gato) ou de outra forma, conforme o espaço.

**Resultado esperado.** O case fica fechado, com o circuito preso por dentro, o LCD, o OLED, o sensor de presença e os botões encaixados na frente, os três LEDs nos furos acima do LCD e a antena Wi-Fi e o GPS no topo. Os passos de montagem com foto de cada etapa dependem do case finalizado, que ainda não foi fotografado (Figuras 13 e 14 mostram o case ainda em montagem).

![Figura 13 - Case de MDF em montagem, visto de frente e de lado, com a antena Wi-Fi no topo](assets/prototipo-fisico/case/case-em-montagem-vista-angulada.jpg)

*Figura 13: Case de MDF em montagem, visto de frente e de lado (foto de 15/12/2026). Na frente aparecem o logo gravado, os três furos dos LEDs, o LCD, o OLED, o sensor de presença e os dois botões; no topo, a abertura do GPS e a antena Wi-Fi. O case ainda não está finalizado. Fonte: registro dos autores (2026).*

![Figura 14 - Frente do case de MDF em montagem, com o LCD, o OLED, o sensor de presença e os dois botões encaixados](assets/prototipo-fisico/case/case-em-montagem-frente.jpg)

*Figura 14: Frente do case de MDF em montagem (foto de 15/12/2026), com o LCD, o OLED, o sensor de presença e os dois botões encaixados. Os três furos dos LEDs estão acima do LCD. Fonte: registro dos autores (2026).*

**O sensor de presença no case.** O sensor de presença continua no protótipo e fica na frente do case, nos dois furos de 16 mm. O sinal ECHO dele sai com 5 V, e o pino GPIO 26 da placa aceita no máximo 3,3 V (item 20 da Tabela 1). O ECHO só deve ir ao GPIO 26 pelo divisor de 1 kΩ e 2 kΩ (passo 38), e a montagem real desse divisor ainda não foi confirmada: sem ela conferida, o ECHO fica desconectado. O teste de presença ainda não tem registro.

**Cuidados.** A montagem segue a Seção 2.3: com toda a energia desligada e sem fios soltos. Não feche o case com o dispositivo ligado. A entrada do cabo de tomada e a chave ON-OFF fazem parte do projeto, mas a alimentação pela tomada e por bateria ainda não foi testada: continue ligando o dispositivo só pelo cabo USB.

**Fato, hipótese e pendência no case.** Para saber no que confiar nesta seção:

* **Fato (vem do arquivo de corte ou das fotos de 15/12/2026):** as medidas das peças e das aberturas; o logo e os furos da frente, o GPS e a antena no topo; o sensor de presença ligado na bancada.
* **Hipótese (ainda não conferida):** que a placa e os módulos cabem dentro do case; que o divisor de 1 kΩ e 2 kΩ protege o GPIO 26 (o valor é o do projeto, sem medição); a quantidade de chapas de MDF por case.
* **Pendência (falta fazer ou registrar):** o teste de presença; os testes de alimentação por tomada e por bateria; o teste contra água e poeira.
* **Fora desta versão do manual:** o furo do cabo de tomada no arquivo de corte e as fotos de cada etapa e do case pronto.

---

## 3. Guia de Instalação

Esta seção explica como preparar um computador para gravar o programa do dispositivo (o **firmware**) na placa ESP32 (item 1 da Tabela 1). Os passos valem para um computador que nunca foi usado com o Solaris. A configuração da rede Wi-Fi e do servidor fica na Seção 4.

A instalação física no refúgio continua pendente. O case de MDF da Seção 2.6 ainda está em montagem e não foi testado contra água e poeira. A [documentação do projeto](documentacao.md) prevê reutilizar o mesmo firmware em outro refúgio, com os dados da rede, o endereço do broker, a identificação e a chave do novo dispositivo. Para escolher o ponto, confira também a cobertura de Wi-Fi de 2,4 GHz segundo a Seção 1.2. A equipe precisa definir com o SEMASA o local e a altura de instalação, a forma de fixação, o gabinete, a proteção contra água e poeira e a alimentação disponível. Esses dados precisam ser validados no local antes de instalar.

### 3.1. Preparação do computador e das bibliotecas

Faça esta parte **uma vez** em cada computador que for gravar o programa.

#### O que você precisa

* Um **computador com Windows** e acesso à internet. A gravação do programa foi testada só no Windows.
* O **cabo USB** do kit (item 10 da Tabela 1). Ele precisa ser um cabo **de dados**: alguns cabos só carregam o celular e não deixam o computador "enxergar" a placa.
* A **placa ESP32** do dispositivo (item 1).

<a id="passo-1--instalar-o-arduino-ide"></a>

#### Passo 1: Instalar o Arduino IDE

O **Arduino IDE** é o programa em que o firmware é aberto e gravado na placa. O Solaris usa o **Arduino IDE 2**.

1. No navegador, abra a página oficial de downloads do Arduino: `https://www.arduino.cc/en/software`.
2. Baixe o **Arduino IDE 2** para Windows.
3. Abra o arquivo baixado e siga o instalador, aceitando as opções que já vêm marcadas.
4. Se o Windows perguntar se deseja instalar **drivers** (programas que fazem o computador reconhecer placas ligadas no USB), clique em **Instalar**.
5. Abra o Arduino IDE.

<a id="passo-2--instalar-o-suporte-à-placa-esp32"></a>

#### Passo 2: Instalar o suporte à placa ESP32

O Arduino IDE não vem pronto para a placa ESP32. É preciso instalar o **pacote de placas esp32**, da fabricante Espressif.

1. No Arduino IDE, abra **Arquivo > Preferências**.
2. No campo **URLs adicionais do Gerenciador de Placas**, cole o endereço abaixo, publicado pela Espressif, e clique em **OK**:
   `https://espressif.github.io/arduino-esp32/package_esp32_index.json`
3. Abra **Ferramentas > Placa > Gerenciador de Placas**.
4. Na busca, digite **esp32**.
5. Escolha o pacote **esp32**, de **Espressif Systems**, e clique em **Instalar**. Não confunda com o pacote "Arduino ESP32 Boards", que é de outra placa.
6. Espere a instalação terminar. Ela pode demorar alguns minutos.
7. Confira: em **Ferramentas > Placa > esp32**, deve aparecer a opção **ESP32 Dev Module**, que é a usada pelo Solaris.

<a id="passo-3--conferir-o-driver-usb-da-placa"></a>

#### Passo 3: Conferir o driver USB da placa

A placa tem um pequeno chip que faz a ponte entre o USB e a ESP32. O chip fica na placa DevKit, ao lado da entrada micro-USB. O Windows precisa de um **driver** para esse chip.

1. Ligue a placa ao computador com o cabo USB.
2. Abra o **Gerenciador de Dispositivos** do Windows (clique com o botão direito no botão Iniciar e escolha **Gerenciador de Dispositivos**).
3. Abra o grupo **Portas (COM e LPT)**. A placa deve aparecer como uma porta **COM** com um número, por exemplo **COM3**. Anote esse número: ele será usado na gravação (Seção 3.2).
4. Se nenhuma porta nova aparecer, ou se aparecer um aparelho com um triângulo amarelo:
   1. Troque o cabo por outro cabo **de dados** e tente de novo.
   2. Se continuar, instale o driver do chip **CP210x**, da Silicon Labs, baixado do site da fabricante, e reinicie o computador.

<a id="passo-4--instalar-as-bibliotecas"></a>

#### Passo 4: Instalar as bibliotecas

**Bibliotecas** são partes de programa prontas que o firmware usa para falar com cada peça. A lista abaixo saiu das linhas `#include` do firmware (`src/firmware/versoes/sprint-05_esp32_v05/sprint-05_esp32_v05.ino`).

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

O teste de bancada de 30/11/2026 registra Adafruit AHTX0 **2.0.6**. O roteiro de bancada indica **Arduino IDE 2**, o pacote **esp32** da Espressif e a placa **ESP32 Dev Module**. O patch do IDE, a versão do pacote esp32 e as versões das outras bibliotecas instaladas na gravação original não constam do registro. Ao gravar novamente, anote as versões exibidas nos gerenciadores de placas e bibliotecas junto ao resultado da compilação. Consulte o [registro da v04](outros/evidencias/prototipo-fisico/ponta-a-ponta-v04.md) e o [roteiro de bancada](../src/servidor/TESTE-COM-ESP32.md).

Em 04/12/2026, a v04 compilou para ESP32 Dev Module (esp32:esp32:esp32) com Arduino CLI 1.4.1 e pacote esp32 3.3.11. A conferência usou Adafruit AHTX0 2.0.6, Adafruit BusIO 1.17.4, Adafruit Unified Sensor 1.1.15, Adafruit GFX Library 1.13.0, Adafruit SSD1306 2.5.17, LiquidCrystal I2C 1.1.2, TinyGPSPlus 1.0.3 e PubSubClient 2.8. A LiquidCrystal I2C declarou suporte a AVR e emitiu um aviso durante a compilação para ESP32. Esta conferência foi apenas de compilação.

A gravação do programa na placa está na Seção 3.2.

### 3.2. Gravação do firmware e verificação

Esta parte grava o programa na placa ESP32 e confere, pelo computador, se ele começou a funcionar. Antes, faça a Seção 3.1 e monte o circuito como na Seção 2, ligado **só pelo cabo USB**.

<a id="passo-1--baixar-o-firmware-do-repositório"></a>

#### Passo 1: Baixar o firmware do repositório

O firmware fica no repositório do projeto, no GitLab do Inteli: `https://git.inteli.edu.br/graduacao/2026-2b/t28/g03`. A SEMASA recebe o repositório completo, com todas as versões do firmware. Use a pasta `src/firmware/versoes/sprint-05_esp32_v05/`, que é a versão descrita neste manual.

1. Abra o endereço do repositório no navegador. Se o GitLab pedir usuário e senha, peça o arquivo `.zip` do repositório à equipe e siga do item 3.
2. Para usar a versão entregue, selecione **main** e clique em **Code > Download source code > zip**. Se a v05 ainda estiver em integração e a pasta do passo 4 não aparecer, use um ZIP da v05 fornecido pela equipe ou baixe o ZIP de **dev** para testar. Em qualquer ZIP, confira a pasta indicada no passo 4.
3. Abra a pasta de downloads e extraia o arquivo `.zip` (botão direito > **Extrair tudo**).
4. Dentro da pasta extraída, abra `src/firmware/versoes/sprint-05_esp32_v05/`. Ela tem dois arquivos:
   * `sprint-05_esp32_v05.ino`: o programa;
   * `mqtt_config.example.h`: o modelo do arquivo de configuração da rede e do servidor.

Não mude o nome da pasta nem o do arquivo `.ino`: o Arduino IDE só abre o programa se os dois tiverem o mesmo nome.

A v05 tem a mesma montagem e as mesmas ligações da v04, que foi testada na placa em 30/11/2026, nos testes de bancada registrados na Seção 3.4.3 da documentação. A diferença está só no cálculo do nível, explicado na Seção 5.2. A pasta `sprint-04_esp32_v04` guarda essa versão anterior, com as faixas antigas de temperatura e umidade. A pasta `sprint-03_esp32_v03` tem uma versão mais antiga, sem o sensor de presença (item 20 da Tabela 1) e com o botão ligado ao GND. Não use essas duas pastas com este manual.

<a id="passo-2--criar-o-arquivo-de-configuração"></a>

#### Passo 2: Criar o arquivo de configuração

O programa lê o nome e a senha do Wi-Fi, o endereço do servidor e a chave do dispositivo de um arquivo chamado `mqtt_config.h`. Esse arquivo **não vem no repositório**, de propósito: ele guarda senhas e não pode ser publicado.

1. Na pasta `sprint-05_esp32_v05`, faça uma cópia do arquivo `mqtt_config.example.h`.
2. Renomeie a cópia para **`mqtt_config.h`**, exatamente assim. Se o Windows esconder o final `.h` dos nomes, ative em **Exibir > Extensões de nomes de arquivos** no Explorador de Arquivos.
3. Deixe o `mqtt_config.h` **na mesma pasta** do arquivo `.ino`.
4. Preencha os valores seguindo a **Seção 4.1**. Sem eles, o programa funciona no próprio dispositivo (telas e luzes), mas não envia as leituras.

> ⚠️ **Cuidado com as senhas.** Escreva a senha do Wi-Fi e a chave do dispositivo **só** no `mqtt_config.h`, nunca no arquivo `.ino`. Não envie o `mqtt_config.h` por mensagem nem o coloque no repositório.

<a id="passo-3--abrir-o-projeto-e-escolher-a-placa-e-a-porta"></a>

#### Passo 3: Abrir o projeto e escolher a placa e a porta

1. Ligue a placa ao computador com o cabo USB.
2. No Arduino IDE, abra **Arquivo > Abrir** e escolha o arquivo `sprint-05_esp32_v05.ino`. O Arduino IDE abre o programa, com uma aba para cada arquivo da pasta. Se a aba `mqtt_config.h` não aparecer, feche o projeto e abra de novo.
3. Em **Ferramentas > Placa > esp32**, escolha **ESP32 Dev Module**.
4. Em **Ferramentas > Porta**, escolha a porta **COM** anotada na Seção 3.1 (Passo 3).
5. Deixe as outras opções do menu **Ferramentas** como vieram.

<a id="passo-4--gravar"></a>

#### Passo 4: Gravar

1. Clique no botão **Verificar** (o sinal de "certo", no alto à esquerda). O Arduino IDE prepara o programa e mostra o andamento na área de mensagens, na parte de baixo. Espere terminar sem mensagens de erro.
2. Clique no botão **Carregar** (a seta para a direita, ao lado do Verificar). O Arduino IDE prepara o programa de novo e começa a gravar na placa.
3. Quando aparecer a mensagem `Connecting...`, a gravação está esperando a placa. Se ela ficar parada nessa mensagem, **segure o botão BOOT** da placa até a gravação começar e a porcentagem subir.
4. Espere a gravação chegar a 100 %. A placa reinicia sozinha e começa a rodar o programa.

<a id="passo-5--conferir-no-monitor-serial"></a>

#### Passo 5: Conferir no Monitor Serial

O **Monitor Serial** mostra, no computador, as mensagens que o programa escreve enquanto funciona.

1. Com a placa ainda ligada no USB, abra **Ferramentas > Monitor Serial**.
2. No canto do Monitor Serial, escolha a velocidade **115200 baud**.
3. Para ver as mensagens desde o começo, aperte uma vez o botão **EN** da placa (ou tire e ponha o cabo USB). O programa reinicia.
4. Confira as mensagens de partida. Cada peça encontrada escreve uma linha, e depois o programa mostra os pinos do sensor de presença e dos dois botões:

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

6. A cada 1,5 segundo aparece também o bloco do sensor de presença, por exemplo:

```
--------- ULTRASSOM ---------
Distancia: 85.3 cm
Faixa: ate 1 metro
Displays: LIGADOS
-----------------------------
```

As telas e as luzes começam apagadas e só ligam quando alguém fica a até 1 m do sensor. Nessa hora aparece `Presenca detectada a ate 1 m: displays ligados.`. Sem ninguém perto por cerca de 5 segundos, elas apagam e aparece `Nenhuma pessoa a ate 1 m: displays desligados.`. A exceção é a falha do sensor de temperatura: a luz amarela pisca mesmo sem ninguém perto. Com nada a menos de cerca de 1,2 m, o bloco mostra `Distancia: Sem eco detectado`, o que é normal. Se essa linha continuar com a mão parada a um palmo do sensor, confira as ligações do sensor de presença (item 20 da Tabela 1). Se o sensor não estiver ligado, como na montagem de bancada, as telas e as luzes ligam sozinhas depois de cerca de 30 segundos, com a linha `Sem eco do sensor de presenca: displays ligados por padrao.` Elas ficam ligadas até o sensor registrar o primeiro eco.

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

**O que é obrigatório e o que é opcional:**

* **Obrigatório para o dispositivo enviar leituras:** servidor do Solaris ligado, dispositivo cadastrado no painel, chave gerada, arquivo `mqtt_config.h` preenchido e conexão confirmada (Seção 4.1, Passos 1 a 4). Esse caminho foi testado com a placa, em rede local e sem conexão segura.
* **Opcional e ainda não demonstrado com a placa:** conexão segura (TLS, porta 8883) e servidor hospedado fora da rede local.
* **Opcional e testado em parte:** alerta de manutenção por e-mail e por notificação no celular, que só liga o canal que estiver configurado (Passo 1, item 3). O registro do teste está na Seção 3.4.4 da documentação.

### 4.1. Rede Wi-Fi e servidor (broker MQTT)

O **broker MQTT** é o servidor que recebe as mensagens do dispositivo. No Solaris, o broker é o próprio **servidor do Solaris** (Tabela 3). Antes de começar, confira os requisitos da rede e do broker na Seção 1.2: rede de **2,4 GHz**, com senha, sem página de login e com internet.

Separe estas informações:

* o **nome da rede Wi-Fi** (SSID) e a **senha**;
* o **endereço do broker**, que o Passo 1 mostra como descobrir;
* o **código do dispositivo**, no formato `RC-NN` (por exemplo, `RC-90`), igual ao cadastrado no painel;
* a **chave do dispositivo**, gerada no painel (Passo 2).

<a id="passo-1--ligar-o-servidor-do-solaris-equipe-técnica"></a>

#### Passo 1: Ligar o servidor do Solaris (equipe técnica)

Nesta versão, o servidor roda em modo de teste, em um computador da mesma rede do dispositivo, sem conexão segura (Seção 1.2). Este passo é feito pela equipe técnica, no computador que vai ficar com o servidor.

1. Instale o **Node.js 20.19 ou mais novo** e baixe o repositório como na Seção 3.2, Passo 1.
2. Abra o **PowerShell** na pasta `src/servidor` e rode `npm install`.
3. Copie o arquivo `.env.example` da pasta para um novo arquivo chamado `.env` e preencha:
   * `SUPABASE_URL` e `SUPABASE_SECRET_KEY`: os dados de acesso ao banco. A equipe técnica passa esses valores por um meio privado, **nunca** pelo repositório nem por grupo de mensagens;
   * `MQTT_PORTA=1883`, a porta do broker sem conexão segura;
   * `HTTP_PORTA=3000`;
   * `ACEITA_SEM_TLS=sim`, que liga o modo de teste sem conexão segura (TLS). Sem essa linha e sem os arquivos de certificado, o servidor não sobe.

   Se aparecer `Faltam SUPABASE_URL e SUPABASE_SECRET_KEY no .env`, o arquivo está vazio ou na pasta errada.

   O `.env.example` traz também campos **opcionais**, que você pode deixar em branco para conectar o dispositivo: `ORIGENS_PERMITIDAS` (endereço do painel que pode chamar a API; o padrão é `http://localhost:5173`), `TLS_CERT` e `TLS_KEY` (conexão segura), `RESEND_API_KEY` e `ALERTA_EMAIL_PARA` (alerta por e-mail) e `NTFY_TOPICO` (alerta por notificação no celular). O tópico do ntfy funciona como senha. Essas chaves e o e-mail também **nunca** vão para o repositório, para capturas de tela nem para vídeo.
4. Rode `npm run iniciar`. Devem aparecer as linhas `MQTT na porta 1883` e `API na porta 3000` (esta última seguida das origens permitidas). **Deixe essa janela aberta**: o servidor só funciona enquanto ela estiver aberta, e é nela que aparecem as conexões dos dispositivos.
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

<a id="passo-2--gerar-a-chave-do-dispositivo-no-painel"></a>

#### Passo 2: Gerar a chave do dispositivo no painel

Cada dispositivo tem uma **chave** própria, que funciona como a senha dele no servidor. Só a administração gera a chave. Os passos para acessar o painel estão na Seção 5.6.

1. No painel, confira se o dispositivo está cadastrado em **Dispositivos**. Se não estiver, cadastre o refúgio e o dispositivo em **Cadastro**, com o código do dispositivo e um **intervalo de envio cadastrado de pelo menos 30 segundos**. Esse campo define quando a leitura fica desatualizada e quando o dispositivo passa a **Sem comunicação**. A v04 publica a cada 30 segundos por configuração do firmware, independentemente do valor cadastrado. Na bancada, o RC-90 foi cadastrado com 60 segundos. Nesse caso, o estado Sem comunicação aparece depois de mais de 120 segundos sem leitura nova.
2. Abra **Dispositivos** e clique no código do dispositivo (por exemplo, `RC-90`).
3. No quadro **Credencial**, clique em **Rotacionar chave** e depois em **Confirmar**.
4. A chave aparece **uma única vez**. Clique em **Copiar chave** e cole a chave no `mqtt_config.h` (Passo 3).
5. Só depois de colar, clique em **Já guardei, fechar**.

Se a chave se perder, gere outra repetindo os passos acima. A chave anterior deixa de valer, e o dispositivo só volta a enviar depois de gravado com a chave nova.

<a id="passo-3--preencher-o-arquivo-de-configuração"></a>

#### Passo 3: Preencher o arquivo de configuração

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

<a id="passo-4--confirmar-a-conexão"></a>

#### Passo 4: Confirmar a conexão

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

   Para não esperar os 30 segundos, aperte o botão de envio (item 19 da Tabela 1): ele pede o envio na hora.

5. Confira também a janela do servidor (Passo 1): devem aparecer `RC-90 conectou` e `RC-90: leitura registrada`. A tela OLED do dispositivo mostra só o rosto do nível de conforto e não indica a conexão.

Com isso, o dispositivo está conectado. A conferência no painel está na Seção 4.2.

#### Se a conexão não acontecer

* **Depois de `Tentando conectar ao Wi-Fi...`, não aparece `Wi-Fi conectado`.** O nome ou a senha da rede estão errados, a rede é de 5 GHz ou o dispositivo está longe do roteador. Confira o `mqtt_config.h` e a Seção 1.2.
* **Aparece `Falha MQTT, codigo: -2`.** O dispositivo não encontrou o broker: endereço errado, servidor desligado, porta bloqueada no firewall ou rede que isola os aparelhos entre si. Confira o Passo 1. Se tudo estiver certo, peça à equipe de TI outra rede ou use outra rede de 2,4 GHz (Seção 1.2).
* **Aparece `Falha MQTT, codigo: 4`.** O servidor recusou o dispositivo: código ou chave errados, ou a chave foi trocada no painel. Na janela do servidor aparece `conexão recusada`. Gere uma chave nova (Passo 2) e grave de novo. Depois de 10 recusas em 5 minutos, o servidor bloqueia o endereço do dispositivo: desligue o dispositivo, corrija a chave e espere alguns minutos ou peça à equipe técnica para reiniciar o servidor.
* **Aparece `Falha MQTT, codigo: 3`.** O servidor está no ar, mas não conseguiu consultar o banco. A equipe técnica confere o acesso ao Supabase no `.env` e a internet do computador do servidor. O dispositivo tenta de novo sozinho.
* **Aparece `Publicacao MQTT aguardando sincronizacao do horario.`** O dispositivo ainda não acertou o relógio pela internet e só envia leituras com data e hora. Confira se a rede tem acesso à internet (Seção 1.2).
* **A janela do servidor não mostra nenhuma linha quando o dispositivo liga.** O dispositivo não está chegando ao computador. Confira a rede, o endereço do broker e o firewall (Passo 1).
* **A janela do servidor mostra `chave deixou de valer`.** A chave foi trocada no painel depois de o dispositivo conectar. Grave a placa com a chave nova (Passo 2).
* **A janela do servidor mostra `leitura descartada`.** O banco recusou a leitura: a data está fora do aceito ou algum valor foi recusado pelo banco. A causa mais provável é o relógio do dispositivo, que não acertou a hora. Confira o acesso à internet.

---

### 4.2. Conferência da primeira leitura no painel

Depois que o dispositivo se conectar (Passo 4 da Seção 4.1), confira no painel se a primeira leitura chegou. Use o mesmo usuário de acesso ao painel da prefeitura.

1. Abra o painel do Solaris no navegador e entre com o seu usuário.
2. Clique em **Dispositivos** no menu superior.
3. Digite o código do refúgio (por exemplo, **RC-90**) na caixa **Buscar refúgio ou código**.
4. Na linha do refúgio, confira a coluna **Status**, que deve mostrar **Online**, e a coluna **Última leitura**, que deve mostrar um horário recente, com "há" alguns segundos (Figura 15).
5. Clique no nome do refúgio para abrir o detalhe. Em **Equipamento**, confira se a **Situação do cadastro** está **Ativo** e se a **Última leitura** bate com a da lista (Figura 16).
6. Se o status estiver em **Sem comunicação**, volte ao Passo 4 da Seção 4.1, confira a conexão e siga a Seção 5.3.

![Figura 15 - Lista de dispositivos no painel, com o RC-90 em status Online e a última leitura recente](outros/evidencias/prototipo-fisico/dashboard-257-lista-de-dispositivos.jpg)

*Figura 15: Lista de dispositivos do painel com o RC-90 em status Online e última leitura recente, em teste de bancada.*

*Fonte: Autoria própria (2026), captura de tela do painel.*

![Figura 16 - Detalhe do dispositivo RC-90 no painel, com os sensores em funcionamento](outros/evidencias/prototipo-fisico/dashboard-257-dispositivo-rc90-online.jpg)

*Figura 16: Detalhe do dispositivo RC-90, com os sensores em "Funcionando" e a última leitura. O campo "Firmware" mostra 1.0.2, valor que ainda não foi conferido com a versão v04 gravada na placa.*

*Fonte: Autoria própria (2026), captura de tela do painel.*

## 5. Guia de Operação

> *Estado:* as orientações sobre a operação local consideram o programa sprint-05_esp32_v05, que tem as mesmas saídas da v04. Nos testes de 30/11/2026, feitos com a v04, foram observados os dois botões, o LED amarelo piscando e as duas telas durante a falha do sensor. A validação completa das cores dos níveis e do controle das telas por presença com essa versão ainda não está demonstrada; o teste de presença ainda não foi feito. A Figura 17 registra a falha na v04; a Figura 18 mostra o LED verde com uma versão anterior e não comprova o comportamento da v04. As Seções 5.6 e 5.7 descrevem o dashboard e os alertas a partir do código e do registro do alerta de manutenção. As imagens desta seção usam dados simulados. O registro do teste do alerta automático, vinculado na Seção 5.7, descreve a execução do alerta automático por e-mail e push com um dispositivo físico. A Seção 5.8 reúne orientações baseadas nos testes de 30/11/2026 e nos programas v04 e v05.

No dia a dia, o Solaris funciona sozinho: depois de ligado, ele mede o ar a cada 2 segundos e mostra o resultado quando alguém chega perto.

### 5.1. Como ligar e desligar o dispositivo

> ⚠️ **Ligue o dispositivo somente pelo cabo USB.** A alimentação pela tomada de 220 V e por baterias, que aparece no esquema elétrico, ainda não foi testada e não deve ser usada.

**Antes de ligar**, confira se:

* a montagem passou pela conferência da Seção 2.5.1;
* o programa **v05** está gravado na placa (a gravação é assunto da Seção 3);
* o dispositivo está em um lugar seco, sem fios soltos e sem objetos de metal sobre o circuito.

O programa v05 foi configurado para controlar as luzes de nível e as telas pelo *sensor de presença HC-SR04* (item 20). A ativação por presença ainda não tem teste registrado. Se o sensor não estiver ligado ou não responder, o programa liga as telas e as luzes depois de cerca de 30 segundos sem nenhum eco, e as mantém ligadas até o sensor registrar o primeiro eco.

**Para ligar**

1. Encaixe a ponta menor do cabo micro-USB na placa.
2. Encaixe a outra ponta em uma porta USB de um computador.
3. Fique na frente do sensor de presença, a até **1 metro** dele. Se o sensor estiver desligado ou sem resposta, espere cerca de **30 segundos**: as telas e as luzes ligam sozinhas.
4. Pelo comportamento programado, as telas ligam quando o sensor registra três medições seguidas a até 1 metro. A luz de nível indica o estado ambiental conforme a Seção 5.2.

**Luzes apagadas não significam que o ambiente está confortável.** Para ligar as telas e as luzes de nível, é preciso ter alguém a até 1 metro. Elas desligam cerca de 5 segundos depois que o sensor deixa de perceber alguém a até 1,2 metro. Mesmo apagado, o dispositivo continua medindo. A única luz que aparece sem ninguém por perto é a amarela piscando, que avisa de uma falha. Sem o sensor de presença ligado, as telas e as luzes ficam apagadas só nos primeiros 30 segundos.

**Para desligar**

1. Retire o cabo USB da porta do computador.
2. Se a placa tiver um **LED de energia**, confira se ele apagou. **Telas e luzes apagadas não confirmam o desligamento**, porque o programa já as apaga quando não há ninguém a até 1 metro. Sem o LED de energia, não é possível confirmar o desligamento pelas luzes nem pelas telas.

Esse passo vale para a montagem alimentada **somente pelo cabo USB**. Se a montagem tiver a linha de bateria, retirar o cabo USB **não desliga** o dispositivo: siga o item 1 da Seção 2.3 (tirar o cabo da tomada, desligar a chave ON-OFF e retirar as baterias). O botão de reinício **não desliga** o dispositivo: ele apenas o liga de novo desde o começo (Seção 5.4). Enquanto o dispositivo está desligado, nenhuma leitura é feita.

### 5.2. O que cada luz significa

O dispositivo tem três luzes (LEDs): **verde**, **amarela** e **vermelha**. O programa acende **no máximo uma de cada vez**. Quando as telas estão ligadas, o visor LCD também escreve o nome da situação, para que a cor não seja o único aviso (Seção 5.5). A **Tabela 6** mostra o que cada luz significa e o que fazer.

**Tabela 6: Luzes do dispositivo, significado e ação de quem está no local**

| Luz | O que significa | O que fazer |
| :--- | :--- | :--- |
| 🟢 **Verde acesa** (LCD: `CONFORTAVEL`) | Ambiente confortável: índice de calor abaixo de 80 °F (26,7 °C). | Pode ficar aqui. |
| 🟡 **Amarela acesa, sem piscar** (LCD: `ATENCAO`) | Atenção: índice de calor a partir de 80 °F (26,7 °C) e abaixo de 90 °F (32,2 °C). | Beba água. Fique na sombra. |
| 🔴 **Vermelha acesa** (LCD: `GRAVE`) | Condição grave: índice de calor a partir de 90 °F (32,2 °C). | Fique em local fresco. Passou mal? Ligue 192. |
| 🟡 **Amarela piscando** (LCD: `FALHA SENSOR`) | **Erro:** o dispositivo não está conseguindo medir o ambiente. | Não use o dispositivo para saber a condição do local e siga a Seção 5.3. |
| ⚪ **Todas apagadas** | Não há alguém perto o bastante, ou há um **erro** de energia ou no sensor de presença. | Fique a até 1 metro do sensor. Se nada acender, siga a Seção 5.3. |
| **Duas ou mais acesas ao mesmo tempo** | **Erro:** o programa não faz isso, então o problema está no circuito. | Desligue o cabo USB e avise a equipe responsável. |

*Fonte: Autoria própria (2026), com base no firmware sprint-05_esp32_v05 e nas orientações por nível usadas no aplicativo.*

Este manual descreve a classificação da v05 pelo índice de calor definido na RN02, proposta pelo grupo e ainda pendente de validação com o SEMASA. O índice do Serviço Nacional de Meteorologia dos Estados Unidos (NWS) combina a temperatura e a umidade do ar numa medida da sensação de calor. Os limites são aplicados ao índice calculado, não diretamente à temperatura do ar: atenção a partir de 26,7 °C e grave a partir de 32,2 °C. Como o painel e o aplicativo ainda usam as faixas da versão anterior, o nível exibido neles pode ser diferente do nível mostrado no dispositivo. A conferência das fronteiras do índice continua pendente.

As orientações para os três níveis são as mesmas do aplicativo. Elas ainda precisam ser validadas com o SEMASA e com a Secretaria de Saúde antes do uso em ambiente real e **não são um alerta oficial**. Quem passar mal deve procurar ajuda, qualquer que seja a cor da luz.

As Figuras 17 e 18 mostram, respectivamente, o LED amarelo durante a falha do sensor na v04 e o LED verde com uma versão anterior. Essas imagens não demonstram todas as cores dos níveis em funcionamento com a v04.

**Nenhuma luz mostra a conexão.** O programa v05 não tem luz de "conectando" nem de erro de rede, e as telas também não mostram a conexão. As luzes indicam apenas o nível do ambiente e a falha do sensor, e continuam funcionando sem Wi-Fi ou sem servidor. Por isso, uma luz verde não garante que as leituras estão chegando ao painel. A equipe responsável pode conferir a conexão pelo painel ou pelo Monitor Serial (a Seção 1.2 traz os requisitos de rede). As leituras feitas enquanto não há conexão **não são enviadas depois**.

### 5.3. O que fazer em caso de erro

**Se alguma peça aquecer, soltar cheiro ou fumaça, retire o cabo USB na hora** e não ligue de novo. Avise a equipe responsável. **Não mexa em nenhum fio com o dispositivo ligado.**

**Luz amarela piscando**

1. Não considere o que o dispositivo mostrava antes como a condição atual do local.
2. Espere cerca de 15 segundos. O dispositivo tenta voltar a usar o sensor sozinho.
3. Se continuar piscando, aperte uma vez o **botão de reinício** (Seção 5.4).
4. Se ainda continuar, retire o cabo USB e avise a equipe responsável. A equipe deve conferir o sensor AHT10 (passos 8 a 11 da Seção 2.4).

**Todas as luzes apagadas**

1. Fique parado na frente do sensor de presença, a menos de 1 metro. Se as telas ligarem sem nenhuma luz, veja o item seguinte.
2. Se nada acender, confira se o cabo USB está bem encaixado nas duas pontas e teste outra porta USB.
3. Se continuar, retire o cabo e avise a equipe responsável. A equipe deve conferir se o sensor de presença está instalado e consultar a Seção 2.5.3.

**A tela mostra um nível, mas a luz dele não acende**

O dispositivo não percebe quando uma luz está com defeito. Use o nome escrito no visor LCD, retire o cabo USB e avise a equipe responsável. A equipe deve conferir a ligação da luz (passos 21 a 26 da Seção 2.4).

**Duas ou mais luzes acesas**

Retire o cabo USB e avise a equipe responsável, que deve fazer a conferência da Seção 2.5.1 antes de ligar de novo.

Ao avisar a equipe, diga qual luz estava acesa ou piscando, o que o visor mostrava e o que você já tentou. Para outros problemas, consulte a Seção 7.

### 5.4. Como usar os botões

O dispositivo tem **dois botões**, montados nos passos 27 a 31 da Seção 2.4. Os dois funcionam com as telas ligadas ou apagadas, e **nenhuma tela ou luz muda quando um botão é apertado**. Para saber se o botão funcionou, confira o resultado descrito na **Tabela 7**.

Se os botões não tiverem etiqueta, confirme com a equipe qual é o de **envio** (ligado ao GPIO 27) e qual é o de **reinício** (ligado ao GPIO 14) antes de apertar. Não confunda com os dois botõezinhos da própria placa ESP32 (EN e BOOT), que não são usados na operação.

**Tabela 7: Botões do dispositivo, ação e resultado**

| Botão | Como apertar | O que acontece | Quando usar |
| :--- | :--- | :--- | :--- |
| **Envio** | Uma vez: apertar e soltar | O dispositivo envia a leitura atual na hora, sem esperar os 30 segundos do envio normal. | Para conferir se uma leitura nova chega ao painel, por exemplo logo depois de ligar o dispositivo. |
| **Envio** | Várias vezes seguidas | O dispositivo envia no máximo uma leitura a cada 3 segundos. Os apertos extras não se acumulam: sai uma leitura na hora e, se houve outro aperto, mais uma 3 segundos depois da primeira. | Não é preciso apertar de novo: um aperto basta. |
| **Envio** | Segurado | Sai um único envio, por mais tempo que o botão fique apertado. | Não é preciso segurar. |
| **Reinício** | Uma vez | O dispositivo reinicia: as telas e as luzes se apagam por um instante, ele volta a medir a cada 2 segundos e se conecta de novo ao Wi-Fi e ao servidor. | Quando a luz amarela continua piscando (Seção 5.3) ou quando o dispositivo parece travado. |
| **Reinício** | Segurado | Há um único reinício, por mais tempo que o botão fique apertado. | Não é preciso segurar. |

*Fonte: Autoria própria (2026), com base no firmware sprint-05_esp32_v05.*

O envio imediato só sai se o dispositivo estiver conectado ao Wi-Fi e ao servidor e com o relógio acertado. Se não estiver, o pedido fica guardado e o envio sai assim que a conexão voltar. Com o servidor inacessível, o programa para por cerca de 1 segundo a cada tentativa de conexão, e um aperto curto dentro dessa pausa ainda pode se perder. O botão de envio também não liga as telas: elas dependem só da presença de alguém a até 1 metro (Seção 5.1).

O reinício **não apaga nada configurado** no dispositivo, porque o Wi-Fi, o endereço do servidor e a chave ficam gravados no programa. Só se perdem as leituras que ainda não tinham sido enviadas. Depois de reiniciar, o envio normal acontece cerca de 30 segundos depois de ligar.

**Exemplos de uso**

* **Conferir a conexão depois de ligar o dispositivo.** Aperte o botão de envio e veja no painel se a leitura chegou. Sem o botão, seria preciso esperar até 30 segundos.
* **Luz amarela piscando que não passa.** Aperte uma vez o botão de reinício. Se a luz continuar piscando, siga os próximos passos da Seção 5.3.
* **Apertou o botão de reinício sem querer.** Espere alguns segundos: o dispositivo volta sozinho e só as leituras ainda não enviadas se perdem.

### 5.5. O que cada tela mostra

O dispositivo tem duas telas, que mostram a mesma situação de maneiras diferentes: o **visor LCD**, com texto em duas linhas, e a **tela OLED**, com um rosto. As duas ligam quando alguém chega a até 1 metro do sensor de presença e se apagam cerca de 5 segundos depois que a pessoa se afasta (Seção 5.1). Elas se atualizam a cada 2 segundos. A **Tabela 8** mostra o que cada tela exibe em cada situação, a **Figura 17** mostra as duas na falha do sensor, e a **Figura 18**, no nível confortável.

**Tabela 8: O que as telas mostram em cada situação**

| Situação | LCD, linha 1 | LCD, linha 2 | Tela OLED |
| :--- | :--- | :--- | :--- |
| Confortável | Temperatura e umidade, como `T:25.0C U:50%` | `CONFORTAVEL` | Rosto sorrindo |
| Atenção | Temperatura e umidade | `ATENCAO` | Rosto de boca reta |
| Grave | Temperatura e umidade | `GRAVE` | Rosto triste |
| Falha do sensor | `T:--.-C U:--%` | `FALHA SENSOR` | Rosto com os olhos em X |

*Fonte: Autoria própria (2026), com base no firmware sprint-05_esp32_v05.*

Na linha 1 do LCD, o `T` é a temperatura do ar em graus Celsius, com uma casa decimal, e o `U`, a umidade relativa do ar em porcentagem. O sensor pode variar em até 0,3 °C na temperatura e 2 pontos percentuais na umidade (Tabela 1, item 2). Os textos do LCD não têm acento. O símbolo `--` no lugar dos números quer dizer que **não há leitura válida**: nesse caso, não use a tela para saber a condição do local e siga a Seção 5.3.

Na versão v05, a tela OLED mostra **somente o rosto**, e as telas não mostram a conexão, a hora, a posição do GPS nem o estado dos botões. A cor da luz e o rosto da tela OLED indicam o mesmo nível, e o nome está escrito na linha 2 do LCD.

*Figura 17: Dispositivo com a versão v04 do programa na falha do sensor (teste de 30/11/2026). O LCD mostra `T:--.-C U:--%` e `FALHA SENSOR`, a tela OLED mostra o rosto com os olhos em X, e o LED amarelo aparece aceso no instante da foto, porque pisca na falha.*
![Figura 17 - Montagem com o LCD mostrando FALHA SENSOR, o OLED com o rosto de olhos em X e o LED amarelo aceso](assets/prototipo-fisico/fotos/ct22-v04-falha-do-sensor.jpg)
*Fonte: Registro dos autores (2026).*

*Figura 18: Dispositivo em nível confortável com o programa v04. O LCD mostra `T:24.3C U:60%` e `CONFORTAVEL`, o LED verde está aceso e a tela OLED mostra só o rosto sorrindo.*
![Figura 18 - Montagem energizada com o LCD mostrando T:24.3C U:60% e CONFORTAVEL, o OLED só com o rosto sorrindo e o LED verde aceso](assets/prototipo-fisico/fotos/prototipo-fisico-confortavel-v04.jpg)
*Fonte: Registro dos autores (2026).*

### 5.6. Como ler o dashboard

O dashboard é a página onde a equipe da SEMASA acompanha todos os refúgios. Para entrar, use o **e-mail e a senha fornecidos pela prefeitura**. A sessão termina sozinha depois de **30 minutos sem uso**, e a tela de entrada avisa que a sessão expirou. Há dois perfis: **Consulta**, que vê tudo, menos o cadastro e os usuários, e **Administração**, que vê tudo. Cada tela escreve no topo de onde vêm os dados (por exemplo, "Dados simulados") e a hora da última atualização. O dashboard relê o banco sozinho a cada 10 segundos, e o dispositivo envia uma leitura a cada 30 segundos, então um valor novo pode levar até cerca de 40 segundos para aparecer.

O menu lateral tem as telas da **Tabela 9**.

**Tabela 9: Telas do dashboard e como ler cada uma**

| Tela | O que mostra | Como ler |
| :--- | :--- | :--- |
| **Visão geral** | Uma linha por refúgio, com nível, status do dispositivo, temperatura no refúgio e na rua e hora da última leitura. | Comece por aqui: procure os selos **Grave**, **Atenção**, **Falha de sensor** e **Sem comunicação**. |
| **Refúgios** | A mesma informação em lista, em mapa ou em mapa de calor, com busca por nome, bairro ou endereço e filtros de nível, bairro e status do dispositivo. | Use os filtros para ver só os refúgios que precisam de atenção. Clique no nome para abrir o detalhe. |
| **Detalhe do refúgio** | Temperatura no refúgio, na rua, umidade, última leitura válida, gráfico de temperatura do dia, cadastro e dados do dispositivo. | O gráfico mostra uma **lacuna** quando não há leitura, em vez de ligar os pontos. |
| **Histórico** | Gráfico de temperatura ou de umidade de um refúgio por período (24 horas, 7 dias, 30 dias ou datas escolhidas), com médias, a lista de ocorrências de Atenção, Grave e falha de sensor e o botão **Exportar CSV**. | O período mostrado fica escrito na tela. Compare a linha do refúgio com a da rua. |
| **Dispositivos** | Lista com status, última leitura e próxima manutenção. Bateria e intensidade do Wi-Fi aparecem quando há dados disponíveis. | Se o dispositivo ficar sem comunicação, confira o horário da última leitura e siga a Seção 5.8. O estado indica ausência de mensagens recentes. |
| **Manutenção** | Os chamados abertos, com prioridade, componente, o que foi informado, prazo e equipe, e o botão **Exportar CSV**. | A lista vem da prioridade mais alta para a mais baixa (Seção 5.7). |

*Fonte: Autoria própria (2026), com base no código do dashboard.*

Os valores seguem estas regras.

* **No refúgio e Na rua** são as temperaturas do ar em graus Celsius. A **Diferença** é a temperatura do refúgio menos a da rua: um valor negativo (por exemplo, −2,0 °C) quer dizer que o refúgio está **mais fresco** que a rua, e um positivo, mais quente.
* **Umidade** é a umidade relativa do ar, em porcentagem.
* **Nível** é calculado por temperatura e umidade e aparece sempre com **cor, palavra e ícone**, para não depender só da cor: **Grave** quando a temperatura é de 32 °C ou mais, ou a umidade é menor que 30%; **Atenção** quando a temperatura é de 29 °C ou mais, ou a umidade é menor que 40%; **Confortável** nos demais casos. Esses limites são provisórios e ainda precisam ser validados pela SEMASA.
* **Sem nível** e a ausência dos números indicam que **não há leitura atual válida**: o dashboard nunca inventa um nível nem mostra um valor antigo como se fosse o de agora.
* A marca **Desatualizada** aparece quando a última coleta tem mais de **duas vezes o intervalo cadastrado**. O painel usa a hora da coleta. A checagem do servidor para disparar alertas usa a hora do recebimento no banco e o mesmo critério de duas vezes o intervalo cadastrado. A leitura antiga continua no histórico. Consulte a [regra do painel](../src/web/compartilhado/src/regras.ts) e [visão de status do banco](../src/banco/visoes.sql).

A **Figura 19** mostra a tela Refúgios em lista, e a **Figura 20**, a tela Histórico.

*Figura 19: Tela Refúgios, em lista, com o nível, as temperaturas no refúgio e na rua, a diferença e o status do dispositivo de cada refúgio. Imagem do projeto de telas, com dados simulados.*
![Figura 19 - Lista de refúgios com selos de nível, temperaturas, diferença e status do dispositivo](assets/dashboard/dashboard-lista-de-refugios.jpg)
*Fonte: Registro dos autores (2026).*

*Figura 20: Tela Histórico, com o gráfico de temperatura por hora do refúgio e da rua, as médias do período e as ocorrências de Atenção e Grave. Imagem do projeto de telas, com dados simulados.*
![Figura 20 - Histórico de um refúgio com gráfico por hora, resumo do período e lista de ocorrências](assets/dashboard/dashboard-historico.jpg)
*Fonte: Registro dos autores (2026).*

No teste de 16/12/2026, o refúgio de teste **RC-90** foi acompanhado ao mesmo tempo no painel, no aplicativo e no protótipo. As **Figuras 21 a 23** mostram o painel com o dispositivo em **Confortável**, em **Grave** e em **Sem comunicação**, e a **Figura 24**, o aplicativo em Confortável, em Grave e em Sem dado recente. O LCD e o painel podem mostrar valores um pouco diferentes: o LCD lê o sensor a cada 2 s, e o painel mostra a última leitura publicada, enviada a cada 30 s.

*Figura 21: Painel (Visão geral) e protótipo às 18:06, com o RC-90 em 24,5 °C, nível Confortável e última leitura às 18:05. No protótipo, o LCD mostra `T:24.5C U:68%` e `CONFORTAVEL`, o LED verde está aceso e o OLED mostra o rosto sorrindo.*
![Figura 21 - Painel com o RC-90 em Confortável ao lado do protótipo com o LCD em CONFORTAVEL e o LED verde aceso](outros/evidencias/prototipo-fisico/teste-16-12-confortavel-painel-e-prototipo.jpg)
*Fonte: Autoria própria (2026), foto de 16/12/2026.*

*Figura 22: Painel e protótipo às 18:08, com o sensor aquecido. O painel mostra 34,1 °C no nível Grave (última leitura publicada, às 18:08), e o LCD mostra a leitura atual, `T:37.9C U:46%` e `GRAVE`, com o LED vermelho aceso e o OLED mostrando o rosto triste.*
![Figura 22 - Painel com o RC-90 em Grave ao lado do protótipo com o LCD em GRAVE, o LED vermelho aceso e o OLED com o rosto triste](outros/evidencias/prototipo-fisico/teste-16-12-grave-painel-e-prototipo.jpg)
*Fonte: Autoria própria (2026), foto de 16/12/2026.*

*Figura 23: Painel às 18:04, com o protótipo desligado da energia (o cabo USB aparece solto) e o LCD apagado. O RC-90 aparece como Sem comunicação, com a última leitura às 17:54, há 9 min, marcada como desatualizada.*
![Figura 23 - Painel com o RC-90 em Sem comunicação ao lado do protótipo desligado](outros/evidencias/prototipo-fisico/teste-16-12-sem-comunicacao-painel-e-prototipo.jpg)
*Fonte: Autoria própria (2026), foto de 16/12/2026.*

*Figura 24: Aplicativo com o RC-90 em Confortável (24,5 °C, umidade de 68%, às 18:06), em Grave (37,6 °C, umidade de 45%, às 18:08) e em Sem dado recente (última leitura às 18:12, com a placa desligada; o aplicativo não mostra nível). Prints do celular, sem a barra de status.*
![Figura 24 - Telas do aplicativo com o RC-90 em Confortável, em Grave e em Sem dado recente](outros/evidencias/prototipo-fisico/teste-16-12-app-confortavel-grave-e-sem-dado.jpg)
*Fonte: Autoria própria (2026), prints de 16/12/2026.*

O dashboard **não é alerta oficial**: toda tela com nível de calor traz o aviso "Não é alerta oficial. Alertas: Defesa Civil."

### 5.7. Alertas do sistema e o que fazer

O sistema avisa de duas formas: **no próprio dashboard**, com selos, faixas vermelhas e a tela Manutenção, e, quando os canais automáticos estão configurados no servidor, por **e-mail e notificação no celular** da equipe de manutenção. No teste do alerta automático, os serviços aceitaram os envios. O recebimento no celular foi relatado pelo executor e não tem captura da execução. A **Tabela 10** descreve cada situação, o que ela significa e o que a pessoa deve fazer.

**Falha de sensor e sem comunicação são problemas diferentes**, e a ação muda:

* **Falha de sensor:** o dispositivo está ligado e conectado, e avisa que o AHT10 não consegue medir. O painel mostra o selo **Falha de sensor**, sem temperatura nem umidade, e a luz amarela do dispositivo pisca. A ação é no sensor: conferir o AHT10 e os fios (Seção 5.3).
* **Sem comunicação:** o painel não recebe mensagens do dispositivo, e por isso não sabe se o sensor funciona: na ficha do dispositivo, o sensor aparece como indisponível. O dispositivo pode estar até medindo e mostrando o nível no local. A ação é na energia e na rede: conferir o cabo USB, o Wi-Fi e o servidor (Seção 5.8).

**Tabela 10: Alertas do sistema, significado e ação**

| Situação | Onde aparece | Quando acontece | O que fazer |
| :--- | :--- | :--- | :--- |
| **Falha de sensor** | Selo **Falha de sensor** na Visão geral, em Refúgios e em Dispositivos; faixa vermelha no detalhe do refúgio; chamado de prioridade **Alta** em Manutenção; aviso por e-mail e push. | O dispositivo manda uma mensagem recente avisando que o sensor falhou. O nível **não é calculado** e a última leitura não é mostrada como atual. | Não use esse refúgio para saber a condição do local. Confira o dispositivo: a luz amarela piscando (Seção 5.2) confirma a falha. Aperte o botão de reinício (Seção 5.4) e, se a luz continuar piscando, siga a Seção 5.3 e acione a manutenção. |
| **Sem comunicação** | Selo **Sem comunicação**; faixa vermelha no detalhe, com a data da última mensagem; chamado de prioridade **Alta** em Manutenção; aviso por e-mail e push. | Passou de **duas vezes o intervalo cadastrado**. Com 60 segundos no cadastro, como no teste do RC-90, o estado é sinalizado depois de mais de 120 segundos sem leitura nova. A v04 continua configurada para publicar a cada 30 segundos. | Confira se o dispositivo está ligado pelo cabo USB (Seção 5.1), se há Wi-Fi e se o servidor está no ar. Reinicie o dispositivo. Se não voltar, acione a manutenção. |
| **Leitura desatualizada** | Marca **Desatualizada** ao lado da hora da última leitura. | A última coleta é mais antiga que duas vezes o intervalo cadastrado. | Não trate como a condição de agora. Espere a próxima leitura; se a marca continuar, trate como **sem comunicação**. |
| **Bateria baixa** | Chamado de prioridade **Média** em Manutenção; coluna Bateria em Dispositivos. | A bateria do dispositivo está abaixo de **20%**. A versão v05 do programa não envia o nível de bateria, e o protótipo atual é alimentado pelo cabo USB, então esse alerta só aparece quando o dado existe no cadastro. | Troque ou recarregue a bateria na próxima visita de manutenção. |
| **Nível Atenção ou Grave** | Selos **Atenção** e **Grave** nas telas de refúgios, no mapa e no histórico. | Os limites da Seção 5.6 foram atingidos. É a **leitura do refúgio**, não um alerta oficial. | **Atenção:** acompanhe o refúgio e a orientação do nível (beber água e ficar na sombra). **Grave:** a orientação é ficar em local fresco e, se alguém passar mal, ligar para o 192. Alerta oficial à população continua sendo da **Defesa Civil**. |
| **Sessão expirada** | Tela de entrada, com o aviso "Sua sessão expirou". | Passaram 30 minutos sem uso. | Entre de novo com e-mail e senha. |

*Fonte: Autoria própria (2026), com base no código do dashboard e no registro do alerta de manutenção.*

A **Figura 25** é um mockup com dados simulados. Ela ajuda a localizar o aviso e o chamado de manutenção, mas a tabela de componentes desenhada ali não representa o diagnóstico atual. Para consultar esse diagnóstico no painel, abra **Dispositivos**, selecione o aparelho e veja a tabela **Diagnóstico** na ficha do dispositivo. Ela mostra o estado informado pelo AHT10 e se o painel está recebendo mensagens.

*Figura 25: Mockup do detalhe de um refúgio com dados simulados, aviso de falha e chamado de manutenção. A tabela de componentes desenhada na imagem não representa a ficha atual; a tabela Diagnóstico fica na ficha do dispositivo.*
![Figura 25 - Detalhe de refúgio com faixa vermelha de falha de sensor, chamado de manutenção e dados do dispositivo](assets/dashboard/dashboard-detalhe-falha-de-sensor.jpg)
*Fonte: Registro dos autores (2026).*

**Aviso por e-mail e por notificação no celular.** Quando os canais estão configurados, o servidor envia um aviso de manutenção por e-mail e por push ao detectar a entrada nos estados **sem comunicação** ou **falha de sensor**. O aviso informa o refúgio, o motivo e o horário. O servidor confere os dispositivos a cada 15 segundos e avisa **quando o estado muda**: se o dispositivo já estava com problema quando o servidor foi ligado, não sai aviso, e o problema só aparece no painel. O mesmo problema no mesmo dispositivo não gera um novo aviso em menos de 10 minutos. O chamado é encerrado sozinho quando o dispositivo volta a operar. No [registro do teste do alerta automático](outros/evidencias/alerta/teste-alerta-automatico-2026-12-02.md), o servidor abriu e encerrou chamados e os serviços aceitaram envios automáticos pelos dois canais. O registro aponta atraso em uma notificação no navegador. Ao receber um aviso, ou se suspeitar de falha, confira o chamado na tela **Manutenção** do dashboard.

### 5.8. Problemas comuns e o que fazer

Antes de tudo, **desligue o cabo USB** se for mexer em algum fio. A **Tabela 11** reúne problemas observados nos testes e situações que podem ocorrer durante o uso, com possíveis causas e o que a pessoa pode conferir. As situações do dashboard estão na Seção 5.7.

**Tabela 11: Problemas comuns, causa provável e solução**

| Problema | Causa provável | O que fazer |
| :--- | :--- | :--- |
| **Telas e luzes apagadas** | Pode ser o começo: sem o sensor de presença ligado, o dispositivo leva cerca de 30 segundos para ligar as telas. Com o sensor ligado, pode não haver ninguém a até 1 metro dele. As telas só devem ligar quando há presença e devem apagar cerca de 5 segundos depois que a pessoa se afasta (Seção 5.1). Também pode faltar energia ou haver problema na ligação do HC-SR04 ou das telas. | Espere 30 segundos depois de ligar. Com o sensor ligado, fique a até 1 metro dele. Confira se o cabo USB está firme e se o LED de energia da placa, quando houver, está aceso. Se as telas continuarem apagadas, abra o Monitor Serial (Seção 2.5.2). As linhas de Temperatura e Umidade a cada 2 segundos indicam que a placa está medindo, mas não identificam a causa das telas apagadas. Se o problema persistir, desligue o USB e peça à equipe responsável para conferir as ligações do HC-SR04 e das telas. |
| **Luz amarela piscando e LCD com `FALHA SENSOR`** | O sensor de temperatura e umidade (AHT10) não respondeu: fio solto no SDA (GPIO 22) ou no SCL (GPIO 23), ou sensor mal encaixado. | Desligue o USB, confira os passos 8 a 11 da Seção 2.4 e religue. O Monitor Serial mostra `Falha na leitura do AHT10.` a cada 2 segundos enquanto a falha durar. Com o sensor firme no lugar, as leituras voltam e a luz amarela para de piscar. |
| **LCD parado, com valores antigos, ou `LCD nao encontrado`** | Fio solto no SDA ou no SCL. O LCD e o sensor usam os mesmos fios, e soltar um deles pode desligar os dois. | Desligue o USB, confira os passos 10, 11, 14 e 15 da Seção 2.4 e religue. |
| **O refúgio aparece como Sem comunicação no dashboard** | O dispositivo não está chegando ao servidor: servidor desligado, computador do servidor em outra rede, Wi-Fi errado ou porta 1883 bloqueada. No Monitor Serial, aparece `Falha MQTT, codigo: -2` a cada poucos segundos. | Confira se a janela do servidor está aberta, se o computador do servidor e o dispositivo estão na mesma rede de 2,4 GHz e se o endereço do servidor no `mqtt_config.h` é o do computador (Seção 4.1). Quando o servidor volta, o dispositivo reconecta **sem reiniciar**. |
| **A leitura no dashboard está parada ou "Desatualizada"** | O dispositivo envia a cada 30 segundos, e o dashboard relê o banco a cada 10 segundos: uma leitura nova pode levar até cerca de 40 segundos. O estado Sem comunicação usa duas vezes o intervalo cadastrado (veja a Seção 5.7). | Confira a hora da última leitura e o intervalo cadastrado na ficha do dispositivo. Aperte o botão de **envio** (Seção 5.4) e veja se a leitura aparece. No Monitor Serial, `MQTT publicado` seguido de `MQTT recebido` com `"situacao":"registrada"` mostra que a leitura chegou ao banco. |
| **Leituras faltando no histórico** | O dispositivo não guarda leituras enquanto não consegue enviar. As leituras do período em que o servidor ficou desligado **se perdem** e não são reenviadas. | Não há como recuperá-las. Ligue o servidor de novo: o envio volta ao normal. |
| **Fica em `Tentando conectar ao Wi-Fi...`** | Nome ou senha da rede errados, rede de 5 GHz ou dispositivo longe do roteador. O dispositivo não tem luz nem tela que mostre a falta de Wi-Fi. | Confira o `mqtt_config.h` e a Seção 1.2 e use uma rede de 2,4 GHz. Para ver essa mensagem, use o Monitor Serial. |
| **`Falha MQTT, codigo: -2`** | O dispositivo não encontrou o servidor: servidor desligado, endereço errado, porta bloqueada ou outra rede. | Confira se a janela do servidor está aberta e se o computador e o dispositivo estão na mesma rede (Seção 4.1). O dispositivo tenta de novo sozinho. |
| **`Falha MQTT, codigo: 4`** | O servidor recusou o dispositivo: código ou chave errados, ou a chave foi trocada no painel. | Gere uma chave nova no painel, grave de novo (Seção 4.1) e espere alguns minutos se houve muitas recusas seguidas, porque o servidor bloqueia o endereço depois de 10 recusas em 5 minutos. |
| **`Falha MQTT, codigo: 3`** | O servidor recebeu o dispositivo, mas não conseguiu consultar o banco. | Não há o que corrigir no dispositivo: ele tenta de novo sozinho. Avise a equipe técnica para conferir o banco e a internet do computador do servidor (Seção 4.1). |
| **O botão de envio não parece funcionar** | O dispositivo não mostra nada nas telas ao apertar o botão. O envio só sai com Wi-Fi, servidor e relógio acertado. Sem conexão, o pedido fica guardado e o envio sai quando a conexão voltar, mas, com o servidor inacessível, um aperto curto ainda pode se perder. | Veja no Monitor Serial a linha `Botao pressionado: envio imediato da leitura solicitado.` Se não aparecer, aperte de novo e confira os passos 27 a 29 da Seção 2.4. |
| **A placa reinicia sozinha** | Fio solto ou encostando no GPIO 14, ou curto entre a linha de 3V3 e a de terra (Seção 2.5.3). | Desligue o USB e confira o botão de reinício e a linha de 3V3 (passos 6A, 30 e 31). |
| **GPS sem posição (`aguardando posicao valida`)** | Em ambiente fechado, o GPS pode não achar satélites. | É esperado e não impede o resto do funcionamento. Uma posição válida ainda não foi demonstrada nos testes do protótipo. |

*Fonte: Autoria própria (2026), com base nos testes do protótipo de 30/11/2026, feitos com o programa sprint-04_esp32_v04, que tem as mesmas saídas da sprint-05_esp32_v05.*

**Quando chamar a equipe.** Peça ajuda à equipe responsável pelo Solaris quando o problema continuar depois de **reiniciar o dispositivo** e de conferir a linha da Tabela 11, ou quando houver aquecimento, cheiro de queimado ou fumaça (nesse caso, desligue o cabo USB antes). Informe o **código do dispositivo**, o **horário**, o que o dashboard mostra, a **mensagem do Monitor Serial** e o que já foi conferido. **Nunca envie a senha do Wi-Fi nem a chave do dispositivo** na mensagem. O responsável pelo Solaris é o Inteli (Instituto de Tecnologia e Liderança). Para contato, procure a instituição.

---

## 6. Como Descartar Este Dispositivo

> **Estado:** esta seção vale para o protótipo final, com alimentação pela tomada e por baterias, como previsto no projeto, embora a alimentação por tomada e bateria ainda não tenha sido testada. A bancada da Sprint 4 é alimentada só pelo cabo USB e não usa os itens 11 a 14 e 16 a 18, que a Tabela 1 marca como previstos: ao desmontá-la, siga apenas as linhas da Tabela 12 das peças que estão montadas.

O dispositivo combina componentes eletrônicos, duas baterias e cabos. O case de MDF (Seção 2.6) ainda está em montagem e fica fora deste inventário até a unidade montada ser registrada; a orientação de descarte dele ainda não foi levantada pelo grupo. Esses itens não devem ser colocados juntos no lixo comum, pois precisam de formas de descarte diferentes. Alguns também podem provocar acidentes ou liberar substâncias prejudiciais ao ambiente quando são danificados ou encaminhados ao local errado. As orientações desta seção ajudam a preparar o equipamento, separar seus materiais e escolher o encaminhamento adequado para cada parte.

Antes de iniciar a desmontagem, desligue a chave ON-OFF, desconecte o cabo da tomada e retire o cabo USB. Não toque nos componentes nem remova conexões enquanto houver alimentação pela rede elétrica ou pelo USB. Depois de desconectar essas duas fontes, retire as duas baterias e mantenha os terminais delas afastados de objetos metálicos. As baterias também alimentam o circuito e, por isso, o aparelho não está seguro para desmontagem apenas por ter sido retirado da tomada e do USB.

Com todas as fontes de energia desconectadas, separe os componentes sem quebrar placas, perfurar as baterias, esmagar peças ou puxar cabos pelos fios. A Tabela 12 apresenta o encaminhamento de cada grupo de materiais do dispositivo. Caso uma peça esteja deformada, aquecida, vazando ou com sinais de dano, interrompa o manuseio e mantenha-a isolada até receber orientação do ponto de coleta responsável.

**Passo a passo para desmontar e encaminhar:**

1. Desligue a chave ON-OFF, se a montagem tiver uma, retire o cabo da tomada e o cabo USB.
2. Se houver baterias 18650, retire as duas, cubra os terminais de cada uma com fita não condutiva e guarde-as separadas do restante, para levar à Green Eletron.
3. Solte os fios, os cabos e a antena sem cortar nem puxar pelos fios, e retire as peças da protoboard sem forçar.
4. Separe o que está inteiro e funcionando para reaproveitamento: LEDs, resistores, botões, jumpers, protoboards e cabo USB; se a montagem os tiver, também a chave e o conector.
5. Coloque em um recipiente o que vai para descarte como eletroeletrônico: placa, sensores, telas, GPS, antena e as peças pequenas danificadas; se a montagem os tiver, também a fonte, o comutador e o módulo step-down e o diodo da linha da bateria. Envolva em papel o que tiver vidro trincado ou pontas expostas.
6. Entregue esse recipiente em uma Estação de Coleta do SEMASA ou no ecoponto do Atrium e, à parte, as baterias, se houver, à Green Eletron ou ao comerciante.
7. Não coloque nenhuma peça no lixo comum nem na coleta de recicláveis.

**O que vai para onde:** placas, módulos, fonte, módulo step-down e diodo vão para a Estação de Coleta do SEMASA ou ao ecoponto do Atrium; as baterias 18650 vão para a Green Eletron ou para o comerciante; os demais grupos seguem a Tabela 12.

A Tabela 12 usa os itens da Seção 1.1, incluindo componentes previstos no esquema de alimentação. Os resistores de 1 kΩ e 2 kΩ do divisor previsto para o sensor de presença seguem o mesmo encaminhamento dos resistores de 220 Ω. Nenhuma vida útil foi estimada: um número só aparece quando há fonte. A terceira coluna da Tabela 12 começa dizendo qual é o caso de cada peça:

* **Prazo documentado:** o fabricante publica uma medida de duração. Só as baterias têm, em ciclos de carga e descarga, e o número depende das condições de uso.
* **Envelhecimento documentado:** o fabricante publica quanto a leitura se desvia com o tempo, mas não por quanto tempo a peça dura. É o caso do sensor AHT10.
* **Prazo desconhecido:** o grupo não tem fonte com a duração da peça.

Nos três casos, a decisão de trocar é **por condição**, pelo critério escrito na própria linha.

<p align="center">Tabela 12: Materiais do dispositivo, vida útil e método de descarte</p>

| Grupo | Material (item da Tabela 1) | Prazo documentado, desconhecido e critério por condição | Método de descarte | Risco do descarte incorreto |
| :--- | :--- | :--- | :--- | :--- |
| Placa e módulos eletrônicos | Placa ESP32 DevKit com o módulo ESP-32U (item 1): placa de circuito com chips e pontos de solda | **Prazo desconhecido.** Troca por condição. Substituir quando a gravação do programa falhar mesmo com 3,3 V estáveis, quando o sinal Wi-Fi cair abaixo de −85 dBm a menos de 2 m do roteador ou quando a placa reiniciar sozinha ou esquentar além do normal, mesmo com a alimentação correta. | Desligar e retirar as baterias antes. Entregar desligada em ponto de recebimento de resíduos eletroeletrônicos ou devolver ao comerciante ou distribuidor, como prevê a logística reversa desses produtos (BRASIL, 2010). Não colocar no lixo comum nem na coleta de recicláveis. | É resíduo eletrônico, que pode conter substâncias perigosas, incluindo o chumbo, e liberar substâncias tóxicas quando é queimado ou desmontado de forma inadequada (WORLD HEALTH ORGANIZATION, 2024). |
| Placa e módulos eletrônicos | Sensor AHT10 (item 2): pequena placa de circuito com o sensor soldado | **Envelhecimento documentado.** O fabricante indica deriva menor que 0,5 % de umidade e 0,04 °C por ano em uso normal, e desvio maior quando o sensor fica muito tempo acima de 80 % de umidade (ASAIR, 2019). Substituir quando a leitura se afastar de um termo-higrômetro de referência mais do que a precisão indicada na Tabela 1. | Entregar como resíduo eletroeletrônico, junto com a placa do item 1. Não separar as peças nem colocar no lixo comum ou na coleta de recicláveis. | Mesmo pequeno, é resíduo eletrônico, com os mesmos riscos da placa do item 1 (WORLD HEALTH ORGANIZATION, 2024). |
| Placa e módulos eletrônicos | HC-SR04 (item 20): módulo eletrônico com placa e dois transdutores | **Prazo desconhecido.** Troca por condição. Substituir quando a leitura ficar travada em 0 cm ou acima de 400 cm diante de um obstáculo plano a 20 a 50 cm, ou quando o erro passar de 2 cm numa distância conferida com trena, depois de conferir a alimentação e as ligações. | Desligar o aparelho antes de retirar o módulo. Reaproveitar se estiver em condições de uso. Se estiver danificado, entregar inteiro com os demais resíduos eletroeletrônicos, sem desmontar a placa (SEMASA, [s.d.]a). | Terminais expostos podem perfurar a embalagem. A placa exige o mesmo encaminhamento dos demais resíduos eletrônicos. |
| Placa e módulos eletrônicos | Módulo GPS GY-GPS6MV2 com antena (item 3): placa de circuito e antena de cerâmica | **Prazo desconhecido.** Troca por condição. O módulo é experimental e ainda não tem posição válida demonstrada (Tabela 1). Substituir quando, em céu aberto, o primeiro sinal de posição demorar mais de 5 minutos ou quando a data e a hora voltarem ao início a cada desligamento (fim da bateria de reserva do módulo). Se continuar sem uso, retirar e guardar o módulo para reaproveitamento; o descarte fica para quando ele estiver danificado ou deixar de funcionar. | Entregar como resíduo eletroeletrônico, junto com a placa do item 1. Não separar as peças nem colocar no lixo comum ou na coleta de recicláveis. Manter a antena de cerâmica presa ao módulo. | Tem os mesmos riscos da placa do item 1 (WORLD HEALTH ORGANIZATION, 2024). A antena de cerâmica quebra com facilidade e pode soltar lascas. |
| Placa e módulos eletrônicos | Tela LCD 16×2 com módulo I²C (item 4): painel de cristal líquido sobre vidro, luz de fundo e placa de circuito | **Prazo desconhecido.** Troca por condição. Substituir quando a luz de fundo não acender com 5 V no módulo, quando o módulo deixar de responder no endereço 0x27 ou 0x3F numa varredura do barramento I²C, quando os caracteres ficarem ilegíveis mesmo ajustando o contraste, quando faltarem pontos nos caracteres ou quando o vidro trincar. | Entregar como resíduo eletroeletrônico, junto com a placa do item 1. Não separar as peças nem colocar no lixo comum ou na coleta de recicláveis. Se o vidro estiver trincado, envolver a tela em papel e fita antes de entregar. | O vidro corta quando quebra, e a placa tem os mesmos riscos da placa do item 1 (WORLD HEALTH ORGANIZATION, 2024). |
| Placa e módulos eletrônicos | Tela OLED 0,96″ (item 5): painel OLED sobre vidro e placa de circuito | **Prazo desconhecido.** Troca por condição. Substituir quando a tela perder brilho a ponto de não ser lida em ambiente iluminado, deixar de responder no endereço 0x3C ou 0x3D, mostrar linhas apagadas ou a imagem ficar marcada, ou quando o vidro trincar. | Entregar como resíduo eletroeletrônico, junto com a placa do item 1. Não separar as peças nem colocar no lixo comum ou na coleta de recicláveis. Se o vidro estiver trincado, envolver a tela em papel e fita antes de entregar. | O vidro corta quando quebra, e a placa tem os mesmos riscos da placa do item 1 (WORLD HEALTH ORGANIZATION, 2024). |
| Placa e módulos eletrônicos | Antena Wi-Fi de 2,4 GHz (item 15): haste plástica com condutor metálico e conector SMA | **Prazo desconhecido.** Troca por condição. Substituir quando a haste ou o conector quebrar. | Entregar como resíduo eletroeletrônico, junto com a placa do item 1, mesmo depois de desconectada. | O risco é menor que o das placas, mas, no lixo comum, o metal e o plástico deixam de ser reaproveitados e passam a ocupar espaço em aterro. |
| Alimentação pela tomada e pelo USB | Fonte chaveada (item 16), descrita na Tabela 1 | **Prazo desconhecido.** Troca por condição. Substituir quando a saída da fonte ficar fora da tensão indicada para ela com o dispositivo ligado, aquecer além do normal ou tiver a carcaça danificada. Para fontes chaveadas fechadas, como esta, o fabricante orienta que só um técnico qualificado examine uma falha (MEAN WELL, [s.d.]). | Desconectar a fonte da tomada e garantir que ela não seja religada por engano (MEAN WELL, [s.d.]). Não abrir a carcaça. Entregar a fonte inteira como resíduo eletroeletrônico (BRASIL, 2010), sem colocar no lixo comum nem na coleta de recicláveis. | O fabricante desse tipo de fonte alerta para risco de choque elétrico e de energia e pede que a carcaça não seja aberta por quem não é técnico (MEAN WELL, [s.d.]). Aberta ou quebrada, expõe a placa interna, que tem os mesmos riscos da placa do item 1 (WORLD HEALTH ORGANIZATION, 2024). |
| Alimentação pela tomada e pelo USB | Conector DC fêmea com borne (item 11): corpo plástico e contatos metálicos | **Prazo desconhecido.** Troca por condição. Substituir quando o encaixe ficar frouxo, os contatos oxidarem ou o borne deixar de prender o fio. | Com o dispositivo sem energia, soltar o fio do borne sem cortá-lo. Se a peça estiver em bom estado, guardá-la para reaproveitamento; se não, entregar como resíduo eletroeletrônico, junto com a placa do item 1 (BRASIL, 2010). | Os contatos metálicos podem perfurar sacos e machucar no manuseio. No lixo comum, o metal e o plástico deixam de ser reaproveitados. |
| Alimentação pela tomada e pelo USB | Módulo comutador X801 (item 12): placa de circuito com relé e bornes de parafuso | **Prazo desconhecido.** Troca por condição. Substituir quando o relé deixar de comutar entre a tomada e as baterias ou quando a placa tiver marcas de aquecimento. A comutação automática ainda não foi testada na montagem (Tabela 1). | Desconectar a tomada, o USB e as baterias antes de soltar os fios dos bornes. Entregar o módulo inteiro como resíduo eletroeletrônico, junto com a placa do item 1 (BRASIL, 2010). Não colocar no lixo comum nem na coleta de recicláveis. | Como está ligado à tomada e às baterias, pode continuar energizado se uma das fontes não for desconectada. É uma placa eletrônica, com os mesmos riscos da placa do item 1 (WORLD HEALTH ORGANIZATION, 2024). |
| Alimentação pela tomada e pelo USB | Chave ON-OFF de alavanca (item 18): corpo plástico e contatos metálicos | **Prazo desconhecido.** Troca por condição. Substituir quando a alavanca não firmar a posição ou quando a chave deixar de ligar e desligar o dispositivo. | Com o dispositivo sem energia, soltar os fios da chave. Guardar a chave em bom estado para reaproveitamento; se estiver danificada, entregar como resíduo eletroeletrônico, junto com a placa do item 1 (BRASIL, 2010). | Os terminais podem perfurar sacos. No lixo comum, o metal e o plástico deixam de ser reaproveitados. |
| Alimentação pela tomada e pelo USB | Cabo USB micro-USB (item 10): fios de cobre com capa plástica | **Prazo desconhecido.** Troca por condição. Substituir quando a capa rasgar, o fio ficar exposto ou o conector ficar frouxo ou deixar de carregar e transmitir dados. | Reaproveitar o cabo em bom estado. Se estiver danificado, entregar inteiro como resíduo eletroeletrônico (BRASIL, 2010), sem cortar nem queimar a capa para retirar o metal. | Queimar cabos para retirar o metal libera fumaça tóxica: a queima a céu aberto é considerada a atividade mais perigosa no tratamento do resíduo eletrônico (WORLD HEALTH ORGANIZATION, 2024). |
| Baterias e linha da bateria | Baterias de lítio 18650 Samsung ICR18650-22P (item 17, 2 unidades): células de íon de lítio com invólucro metálico | **Prazo documentado, em ciclos.** A especificação da célula registra pelo menos 70% da capacidade nominal depois de 700 ciclos em sua condição de ensaio e pelo menos 80% depois de 300 ciclos em uma condição de carga e descarga mais intensa (SAMSUNG SDI, [s.d.]a). Na prática, substituir as duas células juntas quando a autonomia cair de forma significativa ou quando houver aquecimento anormal, vazamento, deformação, descoloração ou dano no revestimento (SAMSUNG SDI, [s.d.]b). | Desligar o dispositivo, desconectar a alimentação pela tomada e retirar as duas células sem abrir, perfurar ou amassar. Cobrir separadamente os terminais de cada célula com fita não condutiva, mantendo os rótulos legíveis, ou colocar cada uma em um saco plástico separado. Não colocar no lixo comum nem na coleta de recicláveis. Levar a um ponto da Green Eletron indicado pelo SEMASA para a logística reversa de pilhas e baterias (SEMASA, [s.d.]b; UNITED STATES ENVIRONMENTAL PROTECTION AGENCY, 2026). Se alguma célula estiver danificada, deformada, aquecida ou vazando, não reutilizar nem transportar junto com as demais; pedir ao ponto de recebimento orientação para o acondicionamento. | O contato dos terminais com metal ou com outra bateria pode provocar curto-circuito, aquecimento e incêndio, inclusive durante a coleta e a triagem. Impactos, perfurações e esmagamento também podem causar incêndio ou explosão. O conteúdo de uma célula danificada pode irritar ou queimar a pele e os olhos, e o descarte comum impede a recuperação de materiais como lítio e cobalto (SAMSUNG SDI, [s.d.]b; UNITED STATES ENVIRONMENTAL PROTECTION AGENCY, 2026). |
| Baterias e linha da bateria | Módulo regulador step-down LM2596 (item 14): placa de circuito com chip, indutor, capacitores e potenciômetro, e diodo 1N4007 (item 13) | **Prazo desconhecido.** Troca por condição. Substituir quando a placa estiver danificada, com capacitor estufado ou vazando, aquecer além do normal ou deixar de manter a saída entre 4,75 e 5,25 V, depois de ajustada e com as conexões corretas. | Retirar primeiro as baterias e entregar o módulo e o diodo junto com os demais resíduos eletroeletrônicos. Não colocar no lixo comum nem na coleta de recicláveis e não tentar abrir os capacitores. | Se permanecer ligado a uma bateria, pode manter partes do circuito energizadas. No lixo comum, a placa e os capacitores podem ser quebrados ou queimados e deixam de seguir o tratamento próprio dos resíduos eletrônicos (WORLD HEALTH ORGANIZATION, 2024). |
| Sinalização, montagem e botão | LEDs de 5 mm verde, amarelo e vermelho (item 6): componentes eletrônicos com corpo de resina | **Prazo desconhecido.** Troca por condição. Enquanto funcionarem, podem ser reaproveitados. Substituir o LED que não acender, ficar com menos da metade do brilho original ou piscar de forma irregular depois de verificar seu resistor e suas conexões. | Guardar os LEDs que ainda funcionarem como peças de reposição. Quando não puderem ser reutilizados, manter os terminais protegidos e entregar como resíduos eletroeletrônicos em uma Estação de Coleta do SEMASA. Não colocar no lixo comum nem na coleta de recicláveis (SEMASA, [s.d.]a). | Os terminais podem perfurar sacos e machucar durante o manuseio. Se forem queimados, quebrados ou tratados de forma inadequada junto com outros resíduos eletrônicos, podem contribuir para a liberação de substâncias prejudiciais à saúde e ao ambiente (WORLD HEALTH ORGANIZATION, 2024). |
| Sinalização, montagem e botão | Resistores de 220 Ω (item 7): componentes eletrônicos com terminais metálicos | **Prazo desconhecido.** Troca por condição. Enquanto permanecerem próximos do valor nominal e não apresentarem trincas, corrosão ou sinais de queimadura, podem ser reaproveitados. Substituir o resistor quando estiver danificado, apresentar circuito aberto ou tiver um valor muito diferente dos 220 Ω indicados na Tabela 1. | Guardar os resistores em bom estado como peças de reposição. Quando estiverem danificados, proteger os terminais e entregar com os demais resíduos eletroeletrônicos em uma Estação de Coleta do SEMASA. Não colocar no lixo comum nem na coleta de recicláveis (SEMASA, [s.d.]a). | Os terminais podem perfurar embalagens e machucar. O descarte no lixo comum também mistura metal e outros materiais eletrônicos aos resíduos que não recebem tratamento próprio (WORLD HEALTH ORGANIZATION, 2024). |
| Sinalização, montagem e botão | Protoboard (item 8): base plástica com contatos metálicos internos | **Prazo desconhecido.** Troca por condição. Reutilizar enquanto a base estiver inteira e os contatos prenderem os componentes com firmeza. Substituir quando houver rachadura, deformação, marca de aquecimento, oxidação ou contato frouxo que cause falhas na montagem. | Retirar todos os componentes e fios sem forçar os contatos. Se a protoboard ainda estiver firme, guardá-la para outras montagens. Quando não puder ser reutilizada, entregá-la inteira como resíduo eletroeletrônico em uma Estação de Coleta do SEMASA; não separar os contatos metálicos nem colocar a peça no lixo comum ou na coleta de recicláveis (SEMASA, [s.d.]a). | Uma protoboard danificada pode causar mau contato durante o uso. Se for quebrada no descarte, libera peças plásticas e contatos metálicos pequenos, que podem se perder no ambiente ou provocar cortes. |
| Sinalização, montagem e botão | Fios jumper (item 9): fios de cobre com capa plástica e pontas metálicas | **Prazo desconhecido.** Troca por condição. Reutilizar enquanto a capa estiver inteira, as pontas permanecerem firmes e houver continuidade elétrica. Substituir o fio quando a capa estiver cortada, o condutor estiver exposto, a ponta estiver solta ou não houver continuidade. | Separar os jumpers que ainda funcionam para reaproveitamento. Juntar e prender os fios sem cortar nem retirar a capa. Quando não puderem ser reutilizados, entregar como resíduos eletroeletrônicos em uma Estação de Coleta do SEMASA. Não colocar no lixo comum nem na coleta de recicláveis (SEMASA, [s.d.]a). | Pontas soltas podem perfurar embalagens e a capa rompida deixa o condutor exposto. A queima ou a desmontagem inadequada dos fios pode liberar substâncias prejudiciais e impede o reaproveitamento do cobre (WORLD HEALTH ORGANIZATION, 2024). |
| Sinalização, montagem e botão | Botão momentâneo (item 19): corpo plástico e contatos metálicos | **Prazo desconhecido.** Troca por condição. Reutilizar enquanto o botão voltar à posição normal e produzir uma mudança estável de estado. Substituir quando travar, quebrar, medir mais de 100 Ω com o contato fechado ou continuar falhando depois de conferir a ligação ao GPIO 27 (envio) ou ao GPIO 14 (reinício) e o funcionamento do firmware. | Guardar o botão funcional como peça de reposição. Quando estiver danificado, proteger seus terminais e entregar com os demais resíduos eletroeletrônicos em uma Estação de Coleta do SEMASA. Não abrir o corpo do botão nem colocá-lo no lixo comum ou na coleta de recicláveis (SEMASA, [s.d.]a). | Os terminais podem perfurar embalagens. Quando quebrado, o botão solta pequenas partes de plástico e metal, e o descarte comum impede que esses materiais sigam o tratamento destinado aos resíduos eletrônicos. |

<p align="center">Fonte: Autoria própria (2026), com base na Tabela 1 da Seção 1.1 deste manual e nas fontes citadas.</p>

A Tabela 13 resume os riscos que exigem mais atenção durante a retirada e o descarte dos materiais. Ela complementa a Tabela 12 ao relacionar cada situação de descarte incorreto com uma consequência compreensível, sem substituir as orientações específicas de acondicionamento e entrega.

<p align="center">Tabela 13: Riscos do descarte incorreto dos materiais do dispositivo</p>

| Nível de atenção | Materiais relacionados | Situação de descarte incorreto | Possível consequência |
| :--- | :--- | :--- | :--- |
| Maior | Duas baterias de lítio 18650 | Deixar os terminais em contato com metais, misturar as células soltas com outros resíduos, perfurar, esmagar ou transportar uma bateria danificada sem orientação do ponto de recebimento. | Pode ocorrer curto-circuito, aquecimento, incêndio ou explosão. O contato com o conteúdo de uma célula danificada também pode irritar ou queimar a pele e os olhos. O descarte comum ainda impede a recuperação de materiais como lítio e cobalto (SAMSUNG SDI, [s.d.]b; UNITED STATES ENVIRONMENTAL PROTECTION AGENCY, 2026). |
| Maior | ESP32, AHT10, HC-SR04, GPS, telas, placas da fonte e do comutador, módulo step-down e diodo | Jogar no lixo comum, quebrar, queimar ou desmontar de forma inadequada para separar as peças. | Resíduos eletrônicos podem liberar substâncias perigosas, incluindo chumbo, e contaminar o ar, o solo e a água. A exposição a essas substâncias pode prejudicar a saúde, especialmente quando há queima ou processamento informal (WORLD HEALTH ORGANIZATION, 2024). |
| Maior durante o manuseio | Fonte chaveada, conector, comutador e chave ON-OFF | Soltar fios, abrir a fonte ou manusear as peças enquanto a tomada, o USB ou as baterias ainda estiverem conectados. | Partes do dispositivo podem permanecer energizadas e provocar choque elétrico ou outro acidente. A fonte deve ser desconectada de modo que não possa ser religada por engano e uma falha interna deve ser examinada por pessoa qualificada (MEAN WELL, [s.d.]). |
| Atenção | Telas LCD e OLED, LEDs, resistores, fios, conectores, chave e botão | Colocar peças com vidro trincado ou terminais expostos soltas em sacos e recipientes. | O vidro pode causar cortes, e os terminais podem perfurar embalagens e machucar quem manuseia ou transporta o resíduo. |
| Ambiental e material | Antena, cabo USB, protoboard, fios jumper, LEDs, resistores e botão | Descartar no lixo comum, queimar cabos para retirar o cobre ou jogar fora componentes que ainda funcionam. | A queima pode liberar substâncias tóxicas, enquanto o descarte comum impede o reaproveitamento de cobre, metais, plástico e componentes funcionais (WORLD HEALTH ORGANIZATION, 2024). |

<p align="center">Fonte: Autoria própria (2026), com base em Samsung SDI ([s.d.]b), United States Environmental Protection Agency (2026), World Health Organization (2024) e Mean Well ([s.d.]).</p>

Em Santo André, o destino de cada parte depende do grupo de material da Tabela 12. Os resíduos eletroeletrônicos reúnem os grupos Placa e módulos eletrônicos, Alimentação pela tomada e pelo USB e Sinalização, montagem e botão, além do módulo step-down LM2596 (item 14) e do diodo (item 13). Eles podem ser entregues nas Estações de Coleta do SEMASA ou no ecoponto exclusivo para resíduos eletrônicos do Atrium Shopping, na Rua Giovanni Battista Pirelli, 155, Vila Homero Thon (SEMASA, [s.d.]a).

Esse encaminhamento segue a logística reversa prevista na Política Nacional de Resíduos Sólidos (BRASIL, 2010), regulamentada para os produtos eletroeletrônicos de uso doméstico e seus componentes pelo Decreto nº 10.240/2020 (BRASIL, 2020). Para pilhas e baterias, a Resolução CONAMA nº 401/2008 estabelece os critérios e padrões para o gerenciamento ambientalmente adequado (CONSELHO NACIONAL DO MEIO AMBIENTE, 2008).

As baterias seguem outro caminho. Desde 1º de outubro de 2018, as Estações de Coleta do SEMASA não recebem pilhas e baterias, que devem ser levadas aos postos da Green Eletron, entidade dos fabricantes que recebe esse material gratuitamente na cidade (SEMASA, [s.d.]b). Os dois tipos de resíduo também podem ser devolvidos ao comerciante ou ao distribuidor, que, com os fabricantes e os importadores, deve manter a logística reversa de pilhas, baterias e produtos eletroeletrônicos (BRASIL, 2010). Como os pontos de recebimento podem mudar, confira os endereços e os horários nas páginas do SEMASA e da Green Eletron antes de sair com o material.

Com este plano, a equipe do SEMASA consegue retirar um dispositivo de operação sem deixá-lo energizado e sabe para onde levar cada parte dentro da rede de coleta do próprio município. O plano evita que as baterias de lítio cheguem ao lixo comum, onde podem causar incêndio no transporte, em aterros e na reciclagem (UNITED STATES ENVIRONMENTAL PROTECTION AGENCY, 2026), e que as placas eletrônicas sejam queimadas ou desmontadas de forma inadequada, o que libera substâncias tóxicas (WORLD HEALTH ORGANIZATION, 2024). Ao separar o que ainda funciona para reaproveitamento, o plano também pode reduzir a compra de peças nas próximas manutenções.

---

## 7. Troubleshooting

Use a **Tabela 14** para achar o problema pelo que você vê e ir direto à solução. Cada linha aponta a seção do manual com o procedimento completo, e a Seção 5.8 (Tabela 11) detalha as causas dos sinais do dispositivo. Antes de mexer em qualquer fio, **retire o cabo USB**. Se alguma peça aquecer, soltar cheiro ou fumaça, siga a Seção 5.3.

<p align="center">Tabela 14: Problemas comuns e soluções</p>

| # | Problema | O que você vê | O que fazer | Onde ver mais |
| :---: | :--- | :--- | :--- | :--- |
| **1** | O computador não reconhece a placa | O menu **Ferramentas > Porta** do Arduino IDE está vazio ou cinza. | Troque o cabo por um cabo USB de dados e instale o driver CP210x, se o Windows não o reconheceu. | Seção 3.1, Passo 3 |
| **2** | A gravação não conecta | A gravação fica parada em `Connecting...` e depois dá erro. | Segure o botão **BOOT** da placa enquanto a gravação tenta se conectar. | Seção 3.2, "Erros comuns na gravação" |
| **3** | O Verificar acusa arquivo `.h` ausente | Mensagem como `PubSubClient.h: No such file or directory`. | Instale a biblioteca citada na mensagem e clique em Verificar de novo. | Seção 3.1, Passo 4 |
| **4** | O dispositivo não liga | Nenhuma tela, nenhuma luz e o LED de energia da placa, se houver, apagado. | Confira se o cabo USB está firme. A alimentação pela tomada e por bateria ainda não foi testada e não deve ser usada. | Seção 5.1 |
| **5** | Telas e luzes apagadas | Nada aceso depois de ligar, mas o Monitor Serial mostra as medidas. | Espere 30 segundos: sem o sensor de presença ligado, as telas ligam sozinhas. Com o sensor ligado, fique a até 1 metro dele. | Seções 5.1 e 5.8 |
| **6** | Falha do sensor de temperatura e umidade | Luz amarela piscando e `FALHA SENSOR` no LCD. | Retire o USB e confira os fios do AHT10 (SDA no GPIO 22 e SCL no GPIO 23). Se continuar, aperte o botão de reinício. | Seções 5.3 e 5.8 |
| **7** | LCD parado ou não encontrado | Valores antigos na tela ou `LCD nao encontrado` no Monitor Serial. | Retire o USB e confira o SDA e o SCL: o LCD e o AHT10 usam os mesmos fios. | Seção 5.8 |
| **8** | A placa reinicia sozinha | O dispositivo desliga e volta a ligar sem ninguém apertar o botão de reinício. | Retire o USB e confira se há fio solto no GPIO 14 ou curto entre a linha de 3V3 e a de terra. | Seções 2.5.3 e 5.8 |
| **9** | Não conecta ao Wi-Fi | O Monitor Serial fica em `Tentando conectar ao Wi-Fi...`. | Confira o nome e a senha no `mqtt_config.h` e use uma rede de 2,4 GHz, perto do roteador. | Seção 4.1 |
| **10** | Não encontra o servidor | `Falha MQTT, codigo: -2` no Monitor Serial. | Confira o endereço e a porta do servidor, se ele está ligado e se a rede não bloqueia a porta 1883. | Seção 4.1 |
| **11** | O servidor recusa o dispositivo | `Falha MQTT, codigo: 4` ou `5`. | Gere uma chave nova no painel e grave o programa de novo. | Seção 4.1 |
| **12** | A leitura é descartada | A janela do servidor mostra `leitura descartada`. | Confira o acesso do dispositivo à internet: a causa mais provável é o relógio, que não acertou a hora. | Seção 4.1 |
| **13** | O refúgio aparece como Sem comunicação | O painel mostra **Sem comunicação** ou a leitura **Desatualizada**. | Confira se o servidor está ligado e a conexão do dispositivo (linhas 9 a 11). Uma leitura nova pode levar até cerca de 40 segundos para aparecer. | Seções 4.2 e 5.8 |
| **14** | Faltam leituras no histórico | Faltam leituras no histórico do painel. | As leituras do período em que o servidor ficou desligado se perdem e não são reenviadas. Não há como recuperá-las. | Seção 5.8 |
| **15** | O GPS não dá posição | `Fix GPS: ainda sem posicao valida; aguarde visao aberta do ceu.` no Monitor Serial. | É esperado em ambiente fechado e não impede o resto do funcionamento. Uma posição válida ainda não foi demonstrada nos testes. | Seção 5.8 |

*Fonte: Autoria própria (2026), com base nos testes do protótipo de 30/11/2026, nos ensaios com o servidor, feitos com o programa sprint-04_esp32_v04, e no programa sprint-05_esp32_v05.*

---

## Referências

ASAIR. *AHT10 technical manual*: temperature and humidity sensor. Versão 1.1. [S. l.]: Aosong Electronics, 2019. Disponível em: https://narodmon.ru/img/sens/AHT10.pdf. Acesso em: 25 nov. 2026.

BRASIL. *Lei nº 12.305, de 2 de agosto de 2010*. Institui a Política Nacional de Resíduos Sólidos; altera a Lei nº 9.605, de 12 de fevereiro de 1998; e dá outras providências. Brasília, DF: Presidência da República, 2010. Disponível em: https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2010/lei/l12305.htm. Acesso em: 25 nov. 2026.

BRASIL. *Decreto nº 10.240, de 12 de fevereiro de 2020*. Regulamenta o inciso VI do caput do art. 33 e o art. 56 da Lei nº 12.305, de 2 de agosto de 2010, e complementa o Decreto nº 9.177, de 23 de outubro de 2017, quanto à implementação de sistema de logística reversa de produtos eletroeletrônicos e seus componentes de uso doméstico. Brasília, DF: Presidência da República, 2020. Disponível em: https://www.lexml.gov.br/urn/urn:lex:br:federal:decreto:2020-02-12;10240. Acesso em: 15 dez. 2026.

CONSELHO NACIONAL DO MEIO AMBIENTE (Brasil). *Resolução nº 401, de 4 de novembro de 2008*. Estabelece os limites máximos de chumbo, cádmio e mercúrio para pilhas e baterias comercializadas no território nacional e os critérios e padrões para o seu gerenciamento ambientalmente adequado, e dá outras providências. Brasília, DF: CONAMA, 2008. Disponível em: https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=570. Acesso em: 15 dez. 2026.

MEAN WELL. *Installation manual*: enclosed type switching power supply. [S. l.]: Mean Well, [s. d.]. Disponível em: https://www.meanwell.com/Upload/PDF/Enclosed_Type_EN.pdf. Acesso em: 26 nov. 2026.

SAMSUNG SDI. *Specification of product for lithium-ion rechargeable cell: ICR18650-22P*. [S. l.]: Samsung SDI, [s. d.]a. Disponível em: https://www.akumulator.si/img/upload/attachments/07042021151704_T9-04-ICR18650-22P_ICR18650-22P-Samsung.pdf. Acesso em: 25 nov. 2026.

SAMSUNG SDI. *Safety information and precautions*. [S. l.]: Samsung SDI, [s. d.]b. Disponível em: https://www.samsungsdi.com/business/isi.html. Acesso em: 25 nov. 2026.

SEMASA. *Eletroeletrônicos*. Santo André: Serviço Municipal de Saneamento Ambiental de Santo André, [s. d.]a. Disponível em: https://portais.santoandre.sp.gov.br/semasa/residuos/residuos-perigosos-e-outros/eletroeletronicos/. Acesso em: 26 nov. 2026.

SEMASA. *Pilhas e baterias*. Santo André: Serviço Municipal de Saneamento Ambiental de Santo André, [s. d.]b. Disponível em: https://portais.santoandre.sp.gov.br/semasa/residuos/residuos-perigosos-e-outros/pilhas-e-baterias/. Acesso em: 25 nov. 2026.

TEXAS INSTRUMENTS. *LM2596 SIMPLE SWITCHER power converter 150-kHz 3-A step-down voltage regulator: datasheet (Rev. G)*. [S. l.]: Texas Instruments, [s. d.]. Disponível em: https://www.ti.com/lit/ds/symlink/lm2596.pdf. Acesso em: 16 dez. 2026.

UNITED STATES ENVIRONMENTAL PROTECTION AGENCY. *Frequent questions on lithium-ion batteries*. Washington, DC: EPA, 2026. Disponível em: https://www.epa.gov/recycle/frequent-questions-lithium-ion-batteries. Acesso em: 25 nov. 2026.

VISHAY GENERAL SEMICONDUCTOR. *1N4001 thru 1N4007: general purpose plastic rectifier*. [S. l.]: Vishay, [s. d.]. Disponível em: https://www.vishay.com/docs/88503/1n4001.pdf. Acesso em: 16 dez. 2026.

WORLD HEALTH ORGANIZATION. *Electronic waste (e-waste)*. Geneva: WHO, 2024. Disponível em: https://www.who.int/news-room/fact-sheets/detail/electronic-waste-%28e-waste%29. Acesso em: 25 nov. 2026.

<br><br>
