# Levantamento das funcionalidades para os requisitos funcionais (Seção 3.3.1)

Este levantamento reúne as funcionalidades que a solução precisa ter e serve de base para os
Requisitos Funcionais (RF) da Seção 3.3.1. As fontes são o Termo de Abertura do Projeto (TAPI) da
SEMASA, a rubrica do artefato "Requisitos Funcionais, Regras de Negócio e Matriz de
Rastreabilidade" e o circuito do protótipo no Wokwi (cards #26 e #27). Cada funcionalidade indica
a fonte, o item da rubrica que atende e o card em que vira requisito: #32 (dispositivo e WiFi),
#33 (MQTT e devices) ou #34 (dashboard).

As funcionalidades descrevem **o que** a solução faz. Limites numéricos, como as faixas de conforto
térmico, são regras de negócio (Seção 3.3.2) e não entram aqui.

## 1. Itens cobrados pela rubrica

Para o nível Avançado, os RF, as regras de negócio e a matriz RTM precisam suportar a solução
proposta ao parceiro, cobrindo itens como (INTELI, 2026):

| # | Item da rubrica |
|---|---|
| R1 | Coleta de dados via sensor |
| R2 | Formatação de dados para protocolo MQTT |
| R3 | Conexão WiFi |
| R4 | Definição de chave de identificação de usuário e acesso às plataformas de dashboard |
| R5 | Definição de devices dentro da plataforma |
| R6 | Representação gráfica dos dados coletados |

## 2. Funcionalidades candidatas a RF

### 2.1 Dispositivo no refúgio climático (card #32)

| ID | Funcionalidade | Fonte | Item da rubrica |
|---|---|---|---|
| F01 | Ler temperatura e umidade relativa do ar de forma contínua pelo sensor | TAPI: MVP e escopo macro (SEMASA, 2026); protótipo com DHT22 (#26) | R1 |
| F02 | Detectar falha de leitura do sensor e avisar no próprio dispositivo | Protótipo: botão de falha e aviso no LCD/Serial (#27) | R1 |
| F03 | Classificar as leituras em níveis de conforto térmico (conforto, atenção, calor grave) | TAPI: interface local com nível de conforto térmico (SEMASA, 2026); estados do firmware (#27) | R1 |
| F04 | Mostrar no local as leituras e o nível de conforto térmico (display e LEDs) | TAPI: interface local e MVP (SEMASA, 2026); LCD 20x4 e LEDs (#26) | R1 |
| F05 | Emitir aviso sonoro no nível grave e permitir silenciá-lo até nova ocorrência grave | Protótipo: buzzer e botão de silenciar (#27) | outro pertinente |
| F06 | Exibir orientações sobre o calor na interface local | TAPI: output esperado da interface local (SEMASA, 2026) | outro pertinente |
| F07 | Conectar o dispositivo à rede WiFi e reconectar após queda | Rubrica (INTELI, 2026); TAPI: transmissão para ambiente digital e conectividade adequada ao local (SEMASA, 2026) | R3 |
| F08 | Ler pressão atmosférica, quando houver sensor para isso (opcional) | TAPI: pressão atmosférica "quando aplicável" no dashboard (SEMASA, 2026) | R1 |

### 2.2 Transmissão e devices na plataforma (card #33)

| ID | Funcionalidade | Fonte | Item da rubrica |
|---|---|---|---|
| F09 | Formatar cada leitura em mensagem para o protocolo MQTT (tópico e payload com identificação do device, medidas e horário) | Rubrica (INTELI, 2026); TAPI: dados transmitidos para ambiente digital (SEMASA, 2026) | R2 |
| F10 | Publicar as leituras periodicamente no broker MQTT | TAPI: monitoramento contínuo e acompanhamento por ponto (SEMASA, 2026) | R2 |
| F11 | Identificar cada dispositivo por um identificador único | Rubrica (INTELI, 2026) | R5 |
| F12 | Cadastrar os devices na plataforma, cada um vinculado a um refúgio climático | Rubrica (INTELI, 2026); TAPI: acompanhamento por ponto (SEMASA, 2026) | R5 |
| F13 | Enviar o estado do device (em operação ou com falha de sensor) junto com as leituras | TAPI: mecanismo de acompanhamento da situação dos pontos (SEMASA, 2026); falha do sensor (#27) | R5 |

### 2.3 Dashboard em nuvem (card #34)

| ID | Funcionalidade | Fonte | Item da rubrica |
|---|---|---|---|
| F14 | Permitir acesso ao dashboard só a usuários da gestão identificados por chave de usuário | Rubrica (INTELI, 2026); TAPI: dashboard para a SEMASA acompanhar os pontos (SEMASA, 2026) | R4 |
| F15 | Mostrar as leituras atuais de cada refúgio | TAPI: dashboard com dados de cada refúgio (SEMASA, 2026) | R6 |
| F16 | Representar em gráficos o histórico de temperatura e umidade, por refúgio e por período | Rubrica (INTELI, 2026); TAPI: visualização e histórico (SEMASA, 2026) | R6 |
| F17 | Armazenar o histórico das leituras de cada refúgio | TAPI: dados históricos para avaliar e expandir os refúgios (SEMASA, 2026) | R6 |
| F18 | Indicar no dashboard o device sem comunicação ou com falha de sensor, para apoiar a manutenção | TAPI: entregável de acompanhamento e manutenção dos pontos (SEMASA, 2026) | R5 |

## 3. Mapa de cobertura da rubrica

| Item da rubrica | Funcionalidades | Card |
|---|---|---|
| R1 Coleta de dados via sensor | F01, F02, F03, F04, F08 | #32 |
| R2 Formatação de dados para MQTT | F09, F10 | #33 |
| R3 Conexão WiFi | F07 | #32 |
| R4 Chave de identificação de usuário e acesso ao dashboard | F14 | #34 |
| R5 Definição de devices na plataforma | F11, F12, F13, F18 | #33, #34 |
| R6 Representação gráfica dos dados | F15, F16, F17 | #34 |
| Outros pertinentes | F05, F06 | #32 |

Todos os seis itens têm pelo menos uma funcionalidade.

## 4. Funcionalidade registrada, mas não convertida em RF nesta sprint

| Funcionalidade | Fonte | Motivo |
|---|---|---|
| Indicar a disponibilidade de água e a necessidade de reabastecimento no ponto de hidratação | TAPI: funcionalidade complementar possível (SEMASA, 2026) | O TAPI pede um estudo de viabilidade desse monitoramento como entregável separado. Fica como candidata para quando o grupo decidir sobre o estudo |

## 5. Restrições do TAPI conferidas

Nenhuma funcionalidade acima fere as restrições do TAPI (SEMASA, 2026):

- **Sem dados pessoais:** o dispositivo mede só o ambiente; não identifica nem monitora quem usa o
  refúgio. A chave de usuário (F14) vale apenas para a equipe de gestão, não para a população.
- **Sem alerta oficial:** os níveis e avisos (F03 a F06) são orientativos; alertas oficiais
  continuam com a Defesa Civil.
- **Sem reposição automática de água:** nenhuma funcionalidade aciona bomba ou atuador.
- **Sem localização precisa:** o device é vinculado a um refúgio (F12), sem posicionamento indoor.

## 6. Pontos a definir

O TAPI não define os itens abaixo. Eles não entram como funcionalidade inventada e devem ser
decididos pelo grupo nos cards indicados:

| Ponto | Onde decidir |
|---|---|
| Limites das faixas de conforto térmico | Regras de negócio, Seção 3.3.2 |
| Broker MQTT, plataforma de dashboard e intervalo de envio | Card #33 e arquitetura (Seção 3.3.5) |
| Campos finais do payload MQTT | Card #33 |
| Perfis de acesso ao dashboard | Card #34 e regras de negócio |

## Referências

INTELI. **Requisitos Funcionais, Regras de Negócio e Matriz de Rastreabilidade**: enunciado da
atividade ponderada, Módulo 4 – Solução para IoT. São Paulo: Inteli, 2026. Disponível na
plataforma AdaLove. Acesso em: 19 out. 2026.

SEMASA. **Dispositivo IoT para refúgios climáticos**: Termo de Abertura do Projeto Inteli (TAPI),
1AMD4 – Solução para IoT. Santo André: SEMASA, 2026.
