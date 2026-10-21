# Documentação IoTDoc - Módulo 4 - Inteli

**_Os trechos em itálico servem apenas como guia para o preenchimento da seção. Por esse motivo, não devem fazer parte da documentação final_**

## Nome do Grupo

#### Nomes dos integrantes do grupo

<img src="../assets/inteli.png">

## Sumário

[1. Introdução](#c1)

[2. Metodologia](#c2)

[3. Desenvolvimento e Resultados](#c3)

[4. Conclusões e Recomendações](#c4)

[5. Referências](#c5)

<br>


# <a name="c1"></a>1. Introdução (sprint 1)

_Apresente de forma sucinta o parceiro de negócio, seu porte, local, área de atuação e posicionamento no mercado. Maiores detalhes deverão ser descritos na seção 4. Descreva resumidamente o problema a ser resolvido (sem ainda mencionar a solução)._

## 1.1 Objetivos

_Descreva os objetivos gerais e específicos do seu parceiro de negócios, sem entrar em méritos técnicos ou especificações de tecnologia. Aqui importa o objetivo em si, não os meios para se chegar até lá._

## 1.2 Proposta da solução

_Descreva resumidamente sua proposta de solução (em alto nível) e como essa solução pretende resolver o problema, atendendo os objetivos listados na seção anterior._

## 1.3 Justificativa

_Faça uma breve defesa de sua proposta de solução, escreva sobre seus potenciais, seus benefícios e como ela se diferencia._

# <a name="c2"></a>2. Metodologia (sprint 3)

_Descreva as etapas da metodologia RM-ODP que foram utilizadas para o desenvolvimento, citando o referencial teórico. Você deve apenas enunciar os métodos, sem dizer ainda como ele foi aplicado e quais resultados obtidos._

# <a name="c3"></a>3. Desenvolvimento e Resultados 

## 3.1. Domínio de Fundamentos de Negócio

_Link para os templates de negócios: https://drive.google.com/drive/folders/1lTqisJ_gxxtc5J5aXM8ula2kQ4MsII_M?usp=sharing_

### 3.1.1. Contexto da Indústria (sprint 1)	

&emsp;O SEMASA atua no setor de adaptação climática urbana e gestão ambiental municipal, em que os principais players são cidades que já protegem a população do calor e fornecedores de tecnologia de monitoramento. Barcelona mantém uma rede de refúgios climáticos com mais de 500 espaços no verão de 2026, quase cem a mais que no ano anterior, e 99,2% dos moradores têm um refúgio a até dez minutos a pé de casa. Mais de 75% são espaços fechados, como bibliotecas, centros cívicos e instalações esportivas, e há mais de 60 micro-refúgios em farmácias e lojas (AJUNTAMENT DE BARCELONA, 2026), com entrada gratuita e mapa e lista para consulta (AJUNTAMENT DE BARCELONA, [s.d.]). Belo Horizonte implantou duas unidades-piloto de Refúgios Climáticos no hipercentro, com no mínimo seis estruturas cada, entre elas pontos de hidratação, resfriamento por aspersão ou névoa, sombreamento e áreas de descanso, escolhidas por vulnerabilidade às ondas de calor, circulação de pessoas e exposição a ilhas de calor (BELO HORIZONTE, 2025). O Rio de Janeiro opera, pelo Centro de Operações e Resiliência, um sistema de cinco Níveis de Calor, que combina temperatura e duração e, nos níveis mais altos, indica ou abre equipamentos públicos como pontos de resfriamento (COR RIO, [s.d.]). No lado da tecnologia, a Libelium oferece a municípios plataformas de sensores ambientais, com até seis sensores por nó, entre eles temperatura, umidade e pressão atmosférica (LIBELIUM, 2015). O que o SEMASA se propõe a fazer difere dessas referências: nas páginas oficiais consultadas, Barcelona e Belo Horizonte descrevem a rede e a localização dos refúgios, o Rio descreve alertas para a cidade inteira, e nenhuma delas descreve medir e informar as condições ambientais de cada ponto, que é o foco do Termo de Abertura do Projeto (TAPI) (SEMASA, 2026a).

&emsp;O modelo de negócio do setor é o do serviço público: o município planeja suas ações pelo Plano Plurianual (PPA 2026-2029), que define diretrizes, objetivos e metas, e as orça pela Lei Orçamentária Anual, que traduz essas metas em orçamento anual (SANTO ANDRÉ, [s.d.]). Os municípios também recorrem a financiamento e a apoio de outras esferas. O Fundo Clima do BNDES, na linha de desenvolvimento urbano resiliente, financia até 100% dos itens financiáveis, inclusive sistemas municipais de gestão, monitoramento e operação urbana, com custo financeiro de 6,5% ao ano mais taxa do BNDES a partir de 1,2% ao ano para entes públicos, operações de R$ 20 milhões a R$ 500 milhões e prazo de até 300 meses para itens como infraestrutura verde e drenagem (BNDES, [s.d.]). O governo federal oferece, pelo AdaptaCidades, capacitação, informações de risco climático, orientação metodológica e orientação para acessar investimento e financiamento (BRASIL, [s.d.]a), e o Mutirão Global Contra o Calor Extremo promete aos municípios participantes apoio técnico e acesso a linhas de financiamento (SANTO ANDRÉ, 2025). Projetos-piloto e parcerias técnicas completam o modelo: o TAPI prevê que a solução seja desenvolvida por equipe técnica e estudantes e que os dados gerados subsidiem a expansão e o aperfeiçoamento da estratégia municipal de enfrentamento ao calor extremo (SEMASA, 2026a).

&emsp;A primeira tendência do setor é a adaptação ao calor virar política pública estruturada. O Plano Clima 2024-2035 organiza a adaptação em uma Estratégia Nacional e 16 planos setoriais e temáticos (BRASIL, [s.d.]b), o AdaptaCidades apoia estados e municípios na elaboração de planos locais (BRASIL, [s.d.]a), e Santo André integra o Mutirão Global Contra o Calor Extremo, que prevê avaliar a vulnerabilidade ao calor urbano e implementar projetos de resfriamento passivo e Soluções Baseadas na Natureza (SANTO ANDRÉ, 2025). A segunda é a ampliação dos refúgios climáticos: Barcelona expandiu a rede em quase cem espaços em um ano e a leva a bairros de menor cobertura e maior vulnerabilidade (AJUNTAMENT DE BARCELONA, 2026), e Belo Horizonte planeja distribuir os refúgios por todas as regionais (BELO HORIZONTE, 2025). A terceira é a gestão do calor por níveis de alerta, que a Organização Mundial da Saúde apoia, junto com planos de ação contra o calor (WORLD HEALTH ORGANIZATION, [s.d.]), e que o Rio adota com cinco níveis (COR RIO, [s.d.]) e Santo André adota com um protocolo de três níveis e as Hidro Estações (DEFESA CIVIL DE SANTO ANDRÉ, 2025). A quarta é o uso de dados locais e da participação da população: a Defesa Civil de Santo André mantém a Rede Cidadã de Monitoramento Climático, em que voluntários registram diariamente chuva e temperatura, e publica os dados em arquivos mensais (DEFESA CIVIL DE SANTO ANDRÉ, [s.d.]). Em conjunto, essas tendências apontam para cidades que monitoram o calor com mais detalhe e informam a população em tempo hábil, e é nesse espaço que o projeto do SEMASA se insere.

### 3.1.2. Análise SWOT (sprint 1)	

_A entrega deve ser realizada no formato de quadrante (template), semelhante ao template disponibilizado. Em forças e fraquezas considerar aspectos internos e em oportunidades e ameaças, aspectos externos. Essa análise deve ser feita com relação ao parceiro, por exemplo a Rede Gazeta._   

### 3.1.3. Descrição da Solução a ser Desenvolvida (sprint 1)	

#### 3.1.3.1 Qual é o problema a ser resolvido

#### 3.1.3.2 Qual a solução proposta (visão de negócios)

#### 3.1.3.3 Como a solução proposta deverá ser utilizada

#### 3.1.3.4 Quais os benefícios trazidos pela solução proposta

#### 3.1.3.5 Qual será o critério de sucesso e qual medida será utilizada para o avaliar
	
### 3.1.4. Value Proposition Canvas (sprint 1)	

_O Canvas da proposta de valor deve ser feito considerando a solução que vocês estão desenvolvendo. Usar o template disponível no drive da turma._     

### 3.1.5. Matriz de Riscos (sprint 1)	

_A Matriz de Risco deve ser desenhada considerando o projeto que os alunos estão criando. Deve ser entregue no template disponível no drive da turma. Os alunos devem enumerar os riscos, distribuí-los na matriz e justificar suas decisões._     

### 3.1.6. Política de Privacidade de acordo com a LGPD (sprint 1)	

_A Política de privacidade para o projeto de acordo com a LGPD deve ser escrita considerando o projeto que os alunos estão criando. Os pontos a seguir precisam ser apresentados. O aluno pode utilizar  o Gerador de Política de Privacidade (https://www.nuvemshop.com.br/ferramentas/gerador-politica-de-privacidade), criado pela Nuvemshop e, de acordo com a empresa, já adaptado a LGPD para ter uma prévia e ajustar de acordo com o seu projeto._

#### 3.1.6.1 Informações gerais sobre a empresa / organização

#### 3.1.6.2 Informações sobre o tratamento de dados

#### 3.1.6.3 Quais são os dados coletados

#### 3.1.6.4 Onde os dados são coletados 

#### 3.1.6.5 Para quais finalidades os dados serão utilizadas

#### 3.1.6.6 Onde os dados ficam armazenados 

#### 3.1.6.7 Qual o período de armazenamento dos dados (retenção)

#### 3.1.6.8 Uso de cookies e/ou tecnologias semelhantes

#### 3.1.6.9 Com quem esses dados são compartilhados (parceiros, fornecedores, subcontratados)

#### 3.1.6.10 Informações sobre medidas de segurança adotadas pela empresa

#### 3.1.6.11 Orientações sobre como a empresa/organização atende aos direitos dos usuários

#### 3.1.6.12 Informações sobre como o titular de dados pode solicitar e exercer os seus direitos

#### 3.1.6.13 Informações de contato do Data Protection Officer (DPO) ou encarregado de proteção de dados da organização


### 3.1.7. Bill of Material (BOM) (sprint 1)
_BOM (Bill of Material) pode ser definido como uma lista completa de materiais, que detalha todos os itens necessários para construir, fabricar ou reparar um produto. Deve-se preencher o template fornecido.




## 3.2. Domínio de Fundamentos de Experiência de Usuário 

### 3.2.1. Personas (sprint 1)	

_Coloque aqui suas Personas (seguindo as instruções na descrição do artefato)_

### 3.2.2. Jornada do Usuário e Storyboard (sprint 2)	

_Coloque aqui seu Mapa de Jornada do Usuário (seguindo as instruções na descrição do artefato)_

_Coloque aqui seu Storyboard (seguindo as instruções na descrição do artefato)_

## 3.3. Solução Técnica	

_Nesta seção, detalhe a especificação da solução, de acordo com o disposto nas subseções._

### 3.3.1. Requisitos Funcionais (sprint 1, refinar e atualizar até sprint 5)

*Liste os RF numerados de forma objetiva e verificável. Cada RF deve poder ser convertido em caso de teste.*

| ID    | Descrição | Prioridade | Status       |
|-------|-----------|------------|--------------|
| RF001 | ...       | Alta       | Implementado |
| RF002 | ...       | Média      | Planejado    |

### 3.3.2. Regras de Negócio (sprint 1, refinar até sprint 5)

*Numere e redija as RN de forma implementável e testável. Toda RN deve ter pelo menos um teste automatizado associado a partir da sprint 3.*

| ID   | Descrição | RF associado |
|------|-----------|--------------|
| RN01 | ...       | RF001        |
| RN02 | ...       | RF001        |

### 3.3.3. Requisitos Não Funcionais — 8 Eixos ISO/IEC 25010 (sprints 2 a 5)

*Preencha os 8 eixos. Cada eixo deve ter ao menos um RNF verificável (com métrica, limite ou critério concreto) ou justificativa explícita de ausência. Evolua do conceitual (sprint 2) ao técnico mensurável (sprint 5).*

| Eixo                     | Requisito | Métrica / Critério | Justificativa |
|--------------------------|-----------|--------------------|---------------|
| USAB — Usabilidade       | ...       | ...                | ...           |
| CONF — Confiabilidade    | ...       | ...                | ...           |
| DES — Desempenho         | ...       | p95 < X ms         | ...           |
| SUP — Suportabilidade    | ...       | ...                | ...           |
| SEG — Segurança          | ...       | ...                | ...           |
| CAP — Capacidade         | ...       | ...                | ...           |
| REST — Restrições Design | ...       | ...                | ...           |
| ORG — Organizacionais    | ...       | ...                | ...           |


### 3.3.4. Matriz de Rastreabilidade (RTM) (sprints 1 a 5)

_A RTM consolida a rastreabilidade completa do sistema. Um elo quebrado invalida toda a cadeia — mantenha-a atualizada a cada sprint. Referencie os casos de testes a partir das tabelas definidas na seção 3.4.x_

| Persona | RF    | RN   | Caso de Teste | Evidência        |
|---------|-------|------|---------------|------------------|
| ...     | RF001 | RN01 | CT02  | print, log, relatório de cobertura |


### 3.3.5. Arquitetura da Solução (sprint 3)

_Vídeo de explicação sobre a arquitetura da solução: (coloque aqui o link do vídeo)_

_Descreva a arquitetura técnica da solução de forma detalhada (visão de arquitetura).

Justifique como a arquitetura suporta os requisitos funcionais e não funcionais.

O diagrama de arquitetura deve:_
- _Mostrar microcontroladores, incluindo descrições de sua função no sistema (por exemplo: "Irá processar o sinal dos sensores a cada X minutos")_
- _Mostrar sensores, incluindo descrição de função e especificações técnicas do tipo de informação que será coletada_
- _Mostrar apresentadores de informação (displays), incluindo descrição de que tipo de informação será apresentada (por exemplo, "Mostrar temperatura dos sensores")_
- _Mostrar atuadores, caso existam na solução, incluindo descrições do que irão acionar (por exemplo, "Ligar motor de irrigação durante x minutos")_
- _Mostrar o broker MQTT e o dashboard que é a interface do usuário_
- _Mostrar ligações entre os elementos (com fio ou sem fio) – incluindo conexões com sensores e atuadores, conexão com WiFi, entre outros_


### 3.3.6. Arquitetura do Protótipo(sprint 4)	

_Vídeo de explicação sobre a arquitetura do protótipo físico: (coloque aqui o link do vídeo)_

_Descreva as tecnologias utilizadas de forma detalhada (visão de tecnologia).

Descreva a arquitetura usando um diagrama de blocos similar à visão anterior, porém especificando as tecnologias utilizadas. O diagrama de arquitetura deve:_
- _Mostrar microcontroladores, incluindo descrições de sua função no sistema (por exemplo: "Irá processar o sinal dos sensores a cada X minutos")_
- _Mostrar sensores, incluindo descrição de função e especificações técnicas do tipo de informação que será coletada_
- _Mostrar apresentadores de informação (displays), incluindo descrição de que tipo de informação será apresentada (por exemplo, "Mostrar temperatura dos sensores")_
- _Mostrar atuadores, caso existam na solução, incluindo descrições do que irão acionar (por exemplo, "Ligar motor de irrigação durante x minutos")_
- _Mostrar o broker MQTT e o dashboard que é a interface do usuário_
- _Mostrar ligações entre os elementos (com fio ou sem fio) – incluindo conexões com sensores e atuadores, conexão com WiFi, entre outros._
_Faça uma tabela dos possíveis componentes utilizados. Todos os componentes devem estar presentes na arquitetura._

| **Componente** | **Descrição** | **Tipo** | 
|----------|----------|----------|
|E.g. ESP32 WROOM 32 Devkit|E.g. Trata-se de um microcontrolador amplamente usado na indústria e em projetos educacionais, que possui interfaces mais amigáveis para conexão de componentes diversos...|E.g. Microcontrolador|
|E.g. sensor XPTO|E.g. Este sensor mede o sinal de XYZ em unidades q/s, e possui tolerância de abcd...|E.g. Sensor|

### 3.3.7. Arquitetura Refinada da Solução (sprint 5)	

_Descreva a revisão da arquitetura técnica da solução de forma detalhada (visão de arquitetura). <br>

Justifique como a arquitetura suporta os requisitos funcionais e não funcionais. <br>

A revisão deverá incluir comentários sobre cada ponto levantado, mostrando como os ajustes foram realizados, além da descrição da arquitetura revisada._


## 3.4. Resultados	

_Nesta seção, detalhe os resultados obtidos com a implementação, de acordo com o disposto nas subseções._

### 3.4.1.Protótipo Inicial do Projeto usando o Simulador Wokwi (sprint 1)

_Preencha aqui o link para o protótipo inicial no Wokwi_

_Abaixo você deve registrar diversas situações de teste, indicando exemplos de leitura (entrada) e escrita (saída) apresentadas pelo seu sistema no simulador. Estes registros serão utilizados para testar seus componentes, portanto, descreva várias situações, incluindo não apenas casos de sucesso, mas também de possíveis falhas nas leituras de entradas e saídas. <br>
Siga as nomenclaturas e convenções já utilizadas anteriormente, e não se esqueça dos alinhamentos de negócios e experiência do usuário para pensar em situações representativas. Inclua figuras do simulador e descreva os testes realizados para ilustrar o funcionamento do protótipo simulado. A tabela a seguir serve como exemplo._

**CT#** | **Bloco** | **Componente de entrada** | **Leitura da entrada** | **Componente de saída** | **Leitura da saída** | **Descrição**
|----------|----------|----------|----------|----------|----------|----------|
|CT01|ex. medidor de umidade relativa do ar|ex. “sensor de umidade XPTO”| < 100 | ex. led amarelo | piscante em intervalo de 1s | quando a umidade está baixa, o led amarelo pisca

### 3.4.2. Protótipo Físico do Projeto (offline) (sprint 2)	

_Aqui você deve registrar diversas situações de teste, indicando exemplos de leitura (entrada) e escrita (saída) apresentadas pelo seu sistema físico. Estes registros serão utilizados para testar seus componentes, portanto, descreva várias situações, incluindo não apenas casos de sucesso, mas também de possíveis falhas nas leituras de entradas e saídas. <br>
Siga as nomenclaturas e convenções já utilizadas anteriormente, e não se esqueça dos alinhamentos de negócios e experiência do usuário para pensar em situações representativas. Inclua figuras do protótipo físico e descrições dos testes realizados para ilustrar o funcionamento do protótipo. Continue a numeração de CT a partir da tabela anterior. A tabela a seguir serve como exemplo._

**CT#** | **Descrição** | **Pré-condição** | **Procedimento de teste** | **Pós-condição/Resultado esperado** | **Observações** (opcional)
|----------|----------|----------|----------|----------|----------|
|CT11|ex. Verificação de conexão de rede bem-sucedida. | ex. O dispositivo está desligado.| ex. Ligue o dispositivo, aguarde alguns segundos e verifique se ele estabelece uma conexão bem-sucedida com a rede Wi-Fi. | ex. O LED verde indicador de conexão acende de forma contínua, sinalizando uma conexão bem-sucedida à rede. |

### 3.4.3. Protótipo do Projeto com MQTT e I2C (sprint 3)	

_Aqui você deve registrar diversas situações de uso de seu sistema como um todo, indicando exemplos de ação do usuário e resposta do sistema, apontando como o ambiente deverá estar configurado para receber a ação e produzir a resposta. Estes registros serão utilizados para testar seu sistema, portanto, descreva várias situações, incluindo não apenas casos de sucesso, mas também de falha nos comportamentos do sistema. <br>
Siga as nomenclaturas e convenções já utilizadas anteriormente, e não se esqueça dos alinhamentos de negócios e experiência do usuário para pensar em situações representativas. Inclua figuras do protótipo físico e dashboards, além de descrições dos testes realizados para ilustrar o funcionamento do protótipo. Continue a numeração de CT a partir da tabela anterior. A tabela a seguir serve como exemplo._

**CT#** | **Configuração do ambiente** | **Ação do usuário** | **Resposta esperada do sistema** 
|----------|----------|----------|----------|
|CT21|ex. precisa de um computador conectado na interface, dois ou mais dispositivos que simulem o posicionamento de um item X no espaço físico etc. | ex. usuário logado busca a localização do item X, que está ativo e operando normalmente | ex. interface do sistema acessa os dados da última localização registrada do item X e apresenta, constando local e horário de última atualização | 

### 3.4.4. Protótipo Físico do Projeto (online) (sprint 4)	

_Aqui você deve registrar diversas situações de uso de seu sistema como um todo, indicando exemplos de ação do usuário e resposta do sistema, apontando como o ambiente deverá estar configurado para receber a ação e produzir a resposta. Estes registros serão utilizados para testar seu sistema, portanto, descreva várias situações, incluindo não apenas casos de sucesso, mas também de falha nos comportamentos do sistema. <br>
**Desta vez, utilize diagramas de sequência UML para descrever os fluxos de teste do sistema.** <br>
Siga as nomenclaturas e convenções já utilizadas anteriormente, e não se esqueça dos alinhamentos de negócios e experiência do usuário para pensar em situações representativas. Inclua figuras do protótipo físico e dashboards, além de descrições dos testes realizados para ilustrar o funcionamento do protótipo._

### 3.4.5. Protótipo Final do Projeto (sprint 5)	

_Registre as situações de uso do sistema revisadas utilizando a modelagem UML para descrever os fluxos de teste. <br>
Também inclua figuras da versão final do protótipo físico e dashboards, além de descrições dos testes realizados para ilustrar o funcionamento do protótipo._

## <a name="c4"></a>4. Conclusões e Recomendações

_Escreva, de forma resumida, sobre os principais resultados do seu projeto e faça recomendações formais ao seu parceiro de projeto em relação ao uso dessa solução. Você pode aproveitar este espaço para comentar sobre possíveis materiais extras._

## <a name="c5"></a>5. Referências

AJUNTAMENT DE BARCELONA. **Climate Shelters Network**. Barcelona: Ajuntament de Barcelona, [s.d.]. Disponível em: https://www.barcelona.cat/barcelona-pel-clima/en/specific-actions/climate-shelters-network. Acesso em: 21 out. 2026.

AJUNTAMENT DE BARCELONA. Over 500 climate shelters to beat the heat this summer. **Info Barcelona**, Barcelona, 16 jun. 2026. Disponível em: https://www.barcelona.cat/infobarcelona/en/tema/climate-emergency/mes-de-500-refugis-climatics-per-combatre-la-calor-aquest-estiu-2026_1646096.html. Acesso em: 21 out. 2026.

BELO HORIZONTE (Município). Secretaria Municipal de Meio Ambiente. **Refúgios climáticos**. Belo Horizonte: PBH, 2025. Disponível em: https://prefeitura.pbh.gov.br/meio-ambiente/refugios-climaticos. Acesso em: 21 out. 2026.

BNDES. **Fundo Clima – Desenvolvimento Urbano Resiliente e Sustentável**. Rio de Janeiro: BNDES, [s.d.]. Disponível em: https://www.bndes.gov.br/wps/portal/site/home/financiamento/produto/fundo-clima/fundo-clima-desenvolvimento-urbano-resiliente-sustentavel. Acesso em: 21 out. 2026.

BRASIL. Ministério do Meio Ambiente e Mudança do Clima. **AdaptaCidades**. Brasília: MMA, [s.d.]a. Disponível em: https://www.gov.br/mma/pt-br/composicao/smc/adaptacidades-1. Acesso em: 21 out. 2026.

BRASIL. Ministério do Meio Ambiente e Mudança do Clima. **Plano Clima**. Brasília: MMA, [s.d.]b. Disponível em: https://www.gov.br/mma/pt-br/composicao/smc/plano-clima-1. Acesso em: 21 out. 2026.

COR RIO. **Níveis de Calor**. Rio de Janeiro: Centro de Operações e Resiliência da Prefeitura do Rio de Janeiro, [s.d.]. Disponível em: https://cor.rio/niveis-de-calor/. Acesso em: 21 out. 2026.

DEFESA CIVIL DE SANTO ANDRÉ. **Plano de Contingência para o Período de Chuvas de Verão (POCV) 2025-2026**. Santo André: Defesa Civil de Santo André, set. 2025. Disponível em: https://portais.santoandre.sp.gov.br/defesacivil/wp-content/uploads/sites/6/2025/10/Plano-de-Contigencia-Chuvas-de-Verao-2025_2026-Consulta-Publica.pdf. Acesso em: 21 out. 2026.

DEFESA CIVIL DE SANTO ANDRÉ. **Rede Cidadã de Monitoramento Climático**: dados mensais. Santo André: Defesa Civil de Santo André, [s.d.]. Disponível em: https://portais.santoandre.sp.gov.br/defesacivil/rede-cidada-de-monitoramento-climatico-2/. Acesso em: 21 out. 2026.

LIBELIUM. Libelium releases smart cities sensor platform for precise urban monitoring. **Libelium World**, 5 maio 2015. Disponível em: https://www.libelium.com/libeliumworld/new-smart-cities-platform-air-quality-dust-sound-light-precision-sensors/. Acesso em: 21 out. 2026.

SANTO ANDRÉ (Município). Prefeitura Municipal. **Consulta Pública PPA 2026-2029 / LOA 2026**. Santo André: Prefeitura Municipal de Santo André, [s.d.]. Disponível em: https://web.santoandre.sp.gov.br/consulta-publica-ppa-2026-2029/tmp/. Acesso em: 21 out. 2026.

SANTO ANDRÉ (Município). Serviço Municipal de Saneamento Ambiental. Santo André se junta a 185 cidades no Mutirão Global Contra o Calor Extremo. **Portal SEMASA**, Santo André, 21 nov. 2025. Disponível em: https://portais.santoandre.sp.gov.br/semasa/2025/11/21/santo-andre-se-junta-a-185-cidades-no-mutirao-global-contra-o-calor-extremo/. Acesso em: 21 out. 2026.

SEMASA. **Dispositivo IoT para refúgios climáticos**: Termo de Abertura do Projeto Inteli (TAPI), 1AMD4 – Solução para IoT. Santo André: SEMASA, 2026a.

WORLD HEALTH ORGANIZATION. **Climate change: heat and health**. Geneva: WHO, [s.d.]. Disponível em: https://www.who.int/news-room/fact-sheets/detail/climate-change-heat-and-health. Acesso em: 21 out. 2026.
