# Documentação IoTDoc - Módulo 4 - Inteli

## Solaris

### Ampareli

#### Integrantes

- [Ana Alícia Medina Santos da Rocha Nunes](https://www.linkedin.com/in/ana-alicia-medina/)
- [Arthur Augusto Proença Gonçalves](https://www.linkedin.com/in/arthur-proen%C3%A7a-87522b355/)
- [Gabriel Gomes Pimentel](https://www.linkedin.com/in/gabriel-gomes-pimentel/)
- [Kaylan Alexandre de Paula Sathler](https://www.linkedin.com/in/kaylan-alexandre/)
- [Mariana Pires de Carvalho Moussa](https://www.linkedin.com/in/marianamoussa/)
- [Vito Giuliano Martins Pinheiro](https://www.linkedin.com/in/vito-bertolai-b88260206/)
- [William Junior dos Santos Maia](https://www.linkedin.com/in/william-maia-95785b323/)

<img src="../assets/inteli.png">

## Histórico de revisões

| Data | Referência | Alteração |
|---|---|---|
| 16/12/2026 | Feedback do grupo sobre as personas | Tabelas 6 e 7 na Seção 3.2.1 (campos do template e desejos ligados ao RF018 e ao RF019), com a renumeração das tabelas seguintes; ajuste da justificativa da Dona Cida e das limitações das fichas. |
| 16/12/2026 | #296 | Revisão da Seção 3.3.7: registro do CT12 no RNF01 da Tabela 26 e casos físicos sem registro preservado nas Tabelas 25 e 26. |
| 15/12/2026 | #295 | Registro do ponto da avaliação da arquitetura da Sprint 4 na Tabela 23 da Seção 3.3.7, com a origem de cada ponto e o ajuste feito. |
| 14/12/2026 | #294 | Limites conhecidos da arquitetura final, como a ligação MQTT sem cifra, e mudanças pendentes por requisito não funcional na Seção 3.3.7. |
| 14/12/2026 | #294 | Requisitos não funcionais por decisão da arquitetura final na Seção 3.3.7 (Tabela 26), com a renumeração das tabelas seguintes. |
| 11/12/2026 | #293 | Cobertura dos requisitos funcionais pelos blocos da arquitetura final e requisitos ainda sem evidência na Seção 3.3.7. |
| 11/12/2026 | #293 | Requisitos funcionais por bloco da arquitetura final na Seção 3.3.7 (Tabela 25), com a renumeração das tabelas seguintes. |
| 10/12/2026 | #292 | Tabela das ligações da arquitetura final na Seção 3.3.7 (Tabela 24), com a renumeração das tabelas seguintes. |
| 10/12/2026 | #292 | Descrição dos blocos da arquitetura final na Seção 3.3.7. |
| 10/12/2026 | #292 | Correção da função da API do servidor nas Tabelas 14 e 19 da Seção 3.3.6, que cria, altera e exclui as contas do painel. |
| 09/12/2026 | #291 | Diagrama de blocos da arquitetura final na Seção 3.3.7 (Figura 14), com a renumeração das figuras seguintes. |
| 08/12/2026 | #290 | Abertura da Seção 3.3.7 e registro dos pontos da avaliação da arquitetura da Sprint 3, com a renumeração das tabelas seguintes. |
| 05/12/2026 | #274, #109 | Registro das versões da compilação de conferência na visão de tecnologia, separado da gravação original da v04. |
| 05/12/2026 | #274, #109 | Alinhamento dos CT36 a CT42 com a RTM e revisão das evidências de recuperação do RC-90 e do alerta de manutenção. |
| 05/12/2026 | #274, #109 | Reavaliação dos CT36 a CT42 com a leitura do banco, o código do painel e os limites das evidências existentes. |
| 04/12/2026 | #274, #109 | Identificação da versão do diagnóstico na Figura 26 e dos dados simulados da Figura 40. |
| 04/12/2026 | #274, #109 | Inclusão do vídeo adicional do CT27, com os limites do que a gravação permite confirmar. |
| 04/12/2026 | #274, #109 | Atualização do vídeo do CT25 e distinção entre a gravação atual e o trecho anterior do Monitor Serial. |
| 04/12/2026 | #274, #109 | Conferência da Figura 13, da rastreabilidade e dos exemplos MQTT da v04 com os registros de teste. |
| 04/12/2026 | #274, #109 | Visão de tecnologia da v04 e síntese dos ensaios da Sprint 4. |

## Sumário

- [1. Introdução](#c1)
  - [1.1. Objetivos](#s1-1)
  - [1.2. Proposta da solução](#s1-2)
  - [1.3. Justificativa](#s1-3)
- [2. Metodologia](#c2)
- [3. Desenvolvimento e Resultados](#c3)
  - [3.1. Domínio de Fundamentos de Negócio](#s3-1)
    - [3.1.1. Contexto da Indústria](#s3-1-1)
    - [3.1.2. Análise SWOT](#s3-1-2)
    - [3.1.3. Descrição da Solução a ser Desenvolvida](#s3-1-3)
      - [3.1.3.1. Qual é o problema a ser resolvido](#s3-1-3-1)
      - [3.1.3.2. Qual a solução proposta (visão de negócios)](#s3-1-3-2)
      - [3.1.3.3. Como a solução proposta deverá ser utilizada](#s3-1-3-3)
      - [3.1.3.4. Quais os benefícios trazidos pela solução proposta](#s3-1-3-4)
      - [3.1.3.5. Qual será o critério de sucesso e qual medida será utilizada para o avaliar](#s3-1-3-5)
    - [3.1.4. Value Proposition Canvas](#s3-1-4)
    - [3.1.5. Matriz de Riscos](#s3-1-5)
    - [3.1.6. Política de Privacidade de acordo com a LGPD](#s3-1-6)
      - [3.1.6.1. Informações gerais sobre a empresa / organização](#s3-1-6-1)
      - [3.1.6.2. Informações sobre o tratamento de dados](#s3-1-6-2)
      - [3.1.6.3. Quais são os dados coletados](#s3-1-6-3)
      - [3.1.6.4. Onde os dados são coletados](#s3-1-6-4)
      - [3.1.6.5. Para quais finalidades os dados serão utilizadas](#s3-1-6-5)
      - [3.1.6.6. Onde os dados ficam armazenados](#s3-1-6-6)
      - [3.1.6.7. Qual o período de armazenamento dos dados (retenção)](#s3-1-6-7)
      - [3.1.6.8. Uso de cookies e/ou tecnologias semelhantes](#s3-1-6-8)
      - [3.1.6.9. Com quem esses dados são compartilhados (parceiros, fornecedores, subcontratados)](#s3-1-6-9)
      - [3.1.6.10. Informações sobre medidas de segurança adotadas pela empresa](#s3-1-6-10)
      - [3.1.6.11. Orientações sobre como a empresa/organização atende aos direitos dos usuários](#s3-1-6-11)
      - [3.1.6.12. Informações sobre como o titular de dados pode solicitar e exercer os seus direitos](#s3-1-6-12)
      - [3.1.6.13. Informações de contato do Data Protection Officer (DPO) ou encarregado de proteção de dados da organização](#s3-1-6-13)
    - [3.1.7. Bill of Material (BOM)](#s3-1-7)
  - [3.2. Domínio de Fundamentos de Experiência de Usuário](#s3-2)
    - [3.2.1. Personas](#s3-2-1)
    - [3.2.2. Jornada do Usuário e Storyboard](#s3-2-2)
  - [3.3. Solução Técnica](#s3-3)
    - [3.3.1. Requisitos Funcionais](#s3-3-1)
    - [3.3.2. Regras de Negócio](#s3-3-2)
    - [3.3.3. Requisitos Não Funcionais segundo a ISO/IEC 25010](#s3-3-3)
    - [3.3.4. Matriz de Rastreabilidade (RTM)](#s3-3-4)
    - [3.3.5. Arquitetura da Solução](#s3-3-5)
    - [3.3.6. Arquitetura do Protótipo](#s3-3-6)
    - [3.3.7. Arquitetura Refinada da Solução](#s3-3-7)
  - [3.4. Resultados](#s3-4)
    - [3.4.1. Protótipo Inicial do Projeto usando o Simulador Wokwi](#s3-4-1)
    - [3.4.2. Protótipo Físico do Projeto (offline)](#s3-4-2)
    - [3.4.3. Protótipo do Projeto com MQTT e I2C](#s3-4-3)
    - [3.4.4. Protótipo Físico do Projeto (online)](#s3-4-4)
    - [3.4.5. Protótipo Final do Projeto](#s3-4-5)
    - [3.4.6. Protótipos digitais do dashboard e do app](#s3-4-6)
- [4. Conclusões e Recomendações](#c4)
- [5. Referências](#c5)
- [6. Anexos](#c6)
  - [6.1. Análise experimental de um circuito RC](#s6-1)
    - [6.1.1. Fundamentação teórica](#s6-1-1)
    - [6.1.2. Constante de tempo e seu significado físico](#s6-1-2)
  - [6.2. Projeto e cálculo do circuito](#s6-2)
    - [6.2.1. Resistência equivalente e constante de tempo desejada](#s6-2-1)
    - [6.2.2. Cálculo do valor de R2](#s6-2-2)
    - [6.2.3. Escolha do R2 entre os valores disponíveis](#s6-2-3)
    - [6.2.4. Constante de tempo teórica do circuito](#s6-2-4)
  - [6.3. Montagem do protótipo](#s6-3)
  - [6.4. Coleta de dados experimentais](#s6-4)
  - [6.5. Gráfico experimental](#s6-5)
  - [6.6. Análise comparativa](#s6-6)
  - [6.7. Interpretação e conclusão](#s6-7)
  - [6.8. Vídeo demonstrativo](#s6-8)

<br>


# <a name="c1"></a>1. Introdução (sprint 1)

&emsp;O parceiro deste projeto é o Serviço Municipal de Saneamento Ambiental de Santo André (SEMASA), autarquia vinculada à administração municipal de Santo André, no estado de São Paulo (SEMASA, [s.d.]a). Segundo o Censo 2022, o município tem 748.919 habitantes em 175,8 km², o que dá 4.260,5 habitantes por km² (IBGE, 2022a). Cerca de 121 mil moradores (16,2%) têm até 14 anos e cerca de 101 mil (13,6%) têm 65 anos ou mais (IBGE, 2022b), duas das faixas que o Termo de Abertura do Projeto (TAPI) cita entre as mais vulneráveis ao calor (SEMASA, 2026a).

&emsp;O SEMASA foi criado em 1969 e adota o nome atual desde 1998. Suas competências mudaram ao longo do tempo, com a gestão de resíduos sólidos incorporada em 1999, a transferência dos serviços de água e esgoto à Sabesp em 2019 e a drenagem, que saiu da autarquia em 2021 e voltou em 2025. Hoje o SEMASA responde pela gestão de resíduos sólidos, pela gestão ambiental e pela drenagem urbana (SEMASA, [s.d.]a).

&emsp;O porte do SEMASA aparece em seus números. No ano base 2025, coletou 228.145,92 toneladas de lixo úmido e 13.364,84 toneladas de lixo seco, operou 30 ecopontos e 114 pontos de entrega voluntária e manteve uma rede de drenagem de 449,68 km, com 37.899 bocas de lobo (SEMASA, [s.d.]b).

&emsp;O posicionamento do parceiro está na agenda climática do município. Desde a Lei nº 10.819/2024, que criou a Secretaria de Meio Ambiente e Mudanças Climáticas, o SEMASA é submetido tecnicamente a ela (SEMASA, [s.d.]a), e o município desenvolve o programa Santo André pelo Clima, que reúne ações de sensibilização, adaptação e qualificação dos espaços urbanos diante do calor extremo (SEMASA, 2026a). Em novembro de 2025, durante a COP30, Santo André aderiu ao Mutirão Global Contra o Calor Extremo, que reúne 185 cidades, e foi a única cidade do ABC a fazê-lo. Entre os compromissos do mutirão estão avaliar a vulnerabilidade ao calor urbano, implementar Soluções Baseadas na Natureza e integrar essas ações aos planos climáticos municipais (SANTO ANDRÉ, 2025).

&emsp;O problema que motiva o projeto é a exposição da população ao calor extremo. A Organização Mundial da Saúde estima cerca de 489 mil mortes por ano relacionadas ao calor entre 2000 e 2019, e a mortalidade de pessoas com mais de 65 anos associada ao calor aumentou cerca de 85% entre 2000-2004 e 2017-2021. Trabalhadores ao ar livre e pessoas com doenças crônicas também estão entre os mais vulneráveis, e a incapacidade do corpo de regular a temperatura eleva o risco de exaustão e de insolação, esta uma emergência médica com alta letalidade (WORLD HEALTH ORGANIZATION, [s.d.]). No Brasil, um estudo do Ministério da Ciência, Tecnologia e Inovação, com a Fiocruz e o Instituto de Saúde Coletiva da UFBA, estimou cerca de 120 mil mortes associadas a ondas de calor entre 2000 e 2019, e cerca de 80% delas foram de pessoas com 65 anos ou mais (ISC/UFBA, 2026).

&emsp;Em Santo André, a Defesa Civil registrou calor de 37,9 °C em 16 de fevereiro de 2026 e umidade relativa mínima de 19,63% em 21 de fevereiro (DEFESA CIVIL DE SANTO ANDRÉ, 2026). O plano de contingência do município reconhece que a frequência e a intensidade das ondas de calor aumentaram e que elas ameaçam a saúde pública, sobretudo de idosos, crianças, pessoas com doenças crônicas e quem não tem acesso adequado a resfriamento (DEFESA CIVIL DE SANTO ANDRÉ, 2025). O projeto-piloto do município cruzou dados da Defesa Civil e da plataforma UrbVerde e encontrou relação direta entre baixa densidade arbórea e estresse térmico em cinco bairros: Centro, Utinga, Parque das Nações, Camilópolis e Campestre (SEMASA, 2026b). O risco é sazonal: o uso dos espaços de proteção é mais crítico no verão e em ondas de calor, quando crescem a exaustão térmica e a desidratação (SEMASA, 2026a).

&emsp;A estratégia do município é ampliar Pontos de Sombra, pontos de hidratação e outros espaços que funcionem como refúgios climáticos, mas a efetividade deles depende de identificar, comunicar e acompanhar as condições de cada local (SEMASA, 2026a). A Defesa Civil já aciona as "Hidro Estações" por limites de temperatura a partir de seus dados meteorológicos, e os alertas oficiais seguem com ela (DEFESA CIVIL DE SANTO ANDRÉ, 2025).

## <a name="s1-1"></a>1.1 Objetivos

&emsp;Os objetivos descritos nesta seção são os do SEMASA na estratégia municipal de enfrentamento ao calor extremo, que o município desenvolve no programa Santo André pelo Clima, com a participação do SEMASA e da Secretaria de Meio Ambiente e Mudanças Climáticas (SEMASA, 2026a). Essa estratégia combina ações que vão do mapeamento dos espaços com potencial para funcionar como refúgios climáticos à arborização urbana, à infraestrutura verde e à participação social (SEMASA, 2026c). O objetivo geral e os objetivos específicos a seguir expressam o que o parceiro pretende alcançar com essa estratégia, e não os meios técnicos para chegar lá.

**Objetivo geral**

&emsp;Promover a adaptação climática de Santo André, reduzindo os impactos do calor extremo e a intensidade das ilhas de calor, ampliando a infraestrutura verde e fortalecendo a resiliência urbana, com foco na melhoria das condições ambientais dos espaços públicos e na proteção da população (SEMASA, 2026c).

**Objetivos específicos**

- Reduzir a exposição da população ao calor extremo nos espaços públicos, com prioridade para os grupos mais vulneráveis, como idosos, crianças e trabalhadores externos (SEMASA, 2026a, 2026c);
- Ampliar e qualificar a rede de refúgios climáticos do município, com sombra, hidratação e infraestrutura verde (SEMASA, 2026a, 2026c);
- Ampliar o acesso da população à informação sobre a localização, as condições ambientais e o conforto térmico dos refúgios climáticos (SEMASA, 2026a, 2026c);
- Acompanhar as condições de cada refúgio climático, para apoiar a gestão e a manutenção desses espaços (SEMASA, 2026a);
- Avaliar os refúgios climáticos ao longo do tempo e reunir subsídios para expandir e aperfeiçoar a estratégia municipal de enfrentamento ao calor extremo (SEMASA, 2026a).

## <a name="s1-2"></a>1.2 Proposta da solução

&emsp;A proposta do grupo é um dispositivo instalado em Pontos de Sombra e em outros espaços que funcionam como refúgios climáticos, que mede de forma contínua a temperatura e a umidade do ar no próprio local e as traduz em informação de conforto térmico. Essa informação chega a dois públicos. No refúgio, quem está ali vê a condição do ambiente naquele momento por meio de uma sinalização simples no próprio dispositivo, sem precisar de celular ou de cadastro. Um aplicativo opcional da população complementa a sinalização: tudo funciona sem ele, e ele existe apenas para orientar quem quiser encontrar o refúgio mais próximo e ver como ele está. Em um painel em nuvem (dashboard), o SEMASA acompanha cada ponto, forma o histórico de cada refúgio e usa esses dados na gestão e na avaliação dos espaços (SEMASA, 2026a).

&emsp;Assim, a proposta responde à lacuna apresentada na Introdução, a de identificar, comunicar e acompanhar as condições de cada local, e aos objetivos específicos da Seção 1.1. A sinalização no refúgio amplia o acesso da população à informação sobre o conforto térmico e ajuda quem está mais exposto, como idosos, crianças e trabalhadores externos, a reduzir a exposição ao calor. O painel permite acompanhar as condições de cada refúgio e apoiar a gestão desses espaços. O histórico de cada ponto mostra se o refúgio de fato oferece conforto térmico, o que ajuda a avaliar e qualificar a rede ao longo do tempo e reúne subsídios para expandir a estratégia municipal de enfrentamento ao calor extremo.

&emsp;O MVP (produto mínimo viável) é um protótipo funcional que mede temperatura e umidade, comunica o conforto térmico e transmite os dados ao painel. A partir dele, a solução pode evoluir para acompanhar a situação de cada ponto, como um dispositivo que deixou de enviar leituras, o que apoia a manutenção dos refúgios, e para um estudo de viabilidade do monitoramento da água nos pontos de hidratação (SEMASA, 2026a).

&emsp;A proposta também tem limites definidos pelo TAPI: não identifica nem acompanha pessoas e não coleta dados pessoais, não aciona a reposição de água, não oferece localização em ambientes internos e não emite alertas oficiais, que continuam sob responsabilidade da Defesa Civil (SEMASA, 2026a).

## <a name="s1-3"></a>1.3 Justificativa

&emsp;A solução se justifica por uma lacuna que a análise SWOT (Seção 3.1.2) apontou. O SEMASA conta com estrutura e dados para enfrentar o calor extremo, mas não tem informação sobre o que acontece dentro de cada refúgio climático e, por isso, não consegue comprovar que esses espaços cumprem o seu papel (informação verbal)[^kickoff]. Medir as condições no próprio refúgio ajuda a preencher essa lacuna, e o ganho é diferente para cada público. Para a população usuária, o que muda é a decisão de permanecer ou seguir: no verão e nas ondas de calor, quando crescem os riscos de exaustão térmica e desidratação, saber se o refúgio oferece conforto térmico ajuda a reduzir a exposição justamente de quem está mais vulnerável (SEMASA, 2026a). Para o SEMASA, o que muda é a base das decisões: definir onde manter, qualificar ou abrir refúgios passa a contar com evidência de cada ponto, o que subsidia a expansão e o aperfeiçoamento da estratégia municipal de enfrentamento ao calor extremo (SEMASA, 2026a).

&emsp;Além do MVP, a solução tem potencial para crescer junto com a rede de refúgios. Acompanhar a situação de cada ponto, como um dispositivo que deixou de enviar leituras, pode apoiar a gestão e a manutenção dos refúgios (SEMASA, 2026a). Os dados de temperatura e umidade coletados nos pontos podem complementar os estudos do SEMASA sobre as ilhas de calor e apoiar o mapeamento das áreas mais sujeitas a esse efeito (SEMASA, 2026a). O TAPI também prevê um estudo de viabilidade do monitoramento da água nos pontos de hidratação e a documentação técnica do protótipo, com as possibilidades de evolução e replicação (SEMASA, 2026a), o que permite levar a solução a novos refúgios à medida que o município amplia a rede.

&emsp;O que diferencia a solução é medir e informar as condições de cada refúgio, e não da cidade como um todo. A Defesa Civil de Santo André monitora o município com 26 estações meteorológicas automáticas e aciona as Hidro Estações e os Refúgios de Calor por limiares de temperatura (DEFESA CIVIL DE SANTO ANDRÉ, 2025), mas essas estações ficam em outros pontos, e a própria Defesa Civil reconhece que uma estação não capta microclimas, em uma cidade onde as médias de temperatura diferem em até 7,5 °C entre o ponto mais quente e o mais frio (DIÁRIO DO GRANDE ABC, 2026c). Como a análise do setor (Seção 3.1.1) mostra, as iniciativas de outras cidades também não descrevem a medição por ponto. A solução se diferencia ainda na forma de informar: em vez de exigir que a população procure a informação em plataformas como o SIGA, que a equipe do SEMASA considera pouco usável (informação verbal)[^kickoff], ela mostra a condição do refúgio no próprio local. O aplicativo opcional da população ajuda apenas quem quiser a encontrar o refúgio mais próximo, e a sinalização no refúgio funciona sem ele. Esse diferencial complementa, e não substitui, as estações da Defesa Civil e a Rede Cidadã de Monitoramento Climático (DEFESA CIVIL DE SANTO ANDRÉ, 2025, [s.d.]), e os alertas meteorológicos e de emergência continuam com a Defesa Civil, como o TAPI estabelece (SEMASA, 2026a). Em conjunto, os benefícios para a população e para o SEMASA, o potencial de crescer com a rede de refúgios e a medição no próprio ponto justificam a proposta: ela dá ao SEMASA a informação que falta para saber se cada refúgio oferece conforto térmico a quem o procura.

# <a name="c2"></a>2. Metodologia (sprint 3)

&emsp;A metodologia mostra ao SEMASA como o grupo organiza a descrição do Solaris, que reúne um dispositivo instalado no refúgio, a comunicação sem fio, uma plataforma em nuvem e as telas usadas pela gestão e pela população. Um sistema com essas partes é distribuído: os componentes ficam em lugares diferentes, podem falhar de forma independente e usam tecnologias distintas, características que a norma de referência aponta como as dificuldades típicas desse tipo de sistema (INTERNATIONAL TELECOMMUNICATION UNION, 1997, seção 6.1). Para descrever cada parte sem misturar assuntos, o grupo adota o Modelo de Referência para Processamento Distribuído Aberto, conhecido pela sigla RM-ODP, do inglês *Reference Model of Open Distributed Processing*.

&emsp;O RM-ODP é padronizado em conjunto pela União Internacional de Telecomunicações, nas recomendações ITU-T X.901 a X.904, e pela ISO/IEC, na série 10746 (INTERNATIONAL TELECOMMUNICATION UNION, 1997, introdução). A recomendação X.901, equivalente à ISO/IEC 10746-1, é a visão geral do modelo e apresenta o objetivo e os conceitos principais. Segundo essa recomendação, o modelo não impõe uma ordem de projeto: ele oferece uma estrutura para especificar o sistema por partes, que podem ser trabalhadas separadamente quando são independentes, e deixa claro onde uma decisão limita outra (INTERNATIONAL TELECOMMUNICATION UNION, 1997, seções 8.1 e 8.1.1).

&emsp;A estrutura central do RM-ODP é o ponto de vista, definido como uma subdivisão da especificação do sistema completo que reúne as informações ligadas a uma área de interesse do projeto. A norma define cinco pontos de vista, escolhidos para serem simples e, em conjunto, cobrirem todos os aspectos da arquitetura: empresa, informação, computação, engenharia e tecnologia (INTERNATIONAL TELECOMMUNICATION UNION, 1997, seções 6.2.2 e 8.1.1). Eles não formam camadas nem seguem uma sequência fixa, e cada um se relaciona com os demais, porque todos descrevem o mesmo sistema. Para o SEMASA, essa divisão faz com que cada tipo de decisão tenha um lugar definido na documentação: o objetivo e as regras do serviço, os dados tratados, as funções do sistema, a comunicação entre as partes e os componentes escolhidos.

&emsp;O ponto de vista de empresa trata do propósito, do escopo e das políticas que governam as atividades do sistema dentro da organização da qual ele faz parte (INTERNATIONAL TELECOMMUNICATION UNION, 1997, seção 6.2.2). A pergunta que ele responde é para que o sistema existe e quais regras orientam o seu uso. Para isso, a especificação de empresa representa o sistema dentro de uma comunidade, formada pelos papéis envolvidos, como os usuários, os proprietários e os fornecedores da informação, e registra em contratos as obrigações de cada papel. Quando necessário, ela também indica quem é dono de cada recurso e quem responde pelo pagamento de cada serviço, o que depois restringe os mecanismos de contabilização e de segurança (INTERNATIONAL TELECOMMUNICATION UNION, 1997, seção 8.2). Separar esse conteúdo em um ponto de vista próprio permite fixar os objetivos do sistema sem decidir ainda como ele será construído, e os outros quatro pontos de vista precisam refletir os papéis, as atividades e as políticas definidos aqui (INTERNATIONAL TELECOMMUNICATION UNION, 1997, seção 8.7.1).

&emsp;O ponto de vista de informação trata dos tipos de informação que o sistema manipula e das restrições sobre o uso e a interpretação dessa informação (INTERNATIONAL TELECOMMUNICATION UNION, 1997, seção 6.2.2). A pergunta que ele responde é o que o sistema sabe e quais regras esses dados obedecem. Essa preocupação vem da distribuição: as partes do sistema só se comportam como esperado se interpretam da mesma forma a informação que trocam, e por isso o significado dos dados é especificado sem depender de como o processamento será implementado. A especificação descreve objetos de informação, que representam entidades do mundo real, com suas relações e seu comportamento, organizados em três esquemas. O esquema invariante reúne as relações que devem ser verdadeiras em qualquer momento. O esquema estático registra o que vale em um instante determinado, como o estado inicial de um objeto. O esquema dinâmico define as mudanças de estado permitidas durante a operação, e nenhuma delas pode violar o esquema invariante (INTERNATIONAL TELECOMMUNICATION UNION, 1997, seção 8.3).

&emsp;Os dois pontos de vista se conectam. Uma atividade descrita no ponto de vista de empresa pode aparecer no de informação como o processamento que muda o estado de um dado, e os esquemas dinâmicos precisam obedecer às políticas definidas no ponto de vista de empresa (INTERNATIONAL TELECOMMUNICATION UNION, 1997, seções 8.3 e 8.7.1). Para o SEMASA, isso significa que as regras do serviço e as regras sobre os dados ficam registradas em lugares separados, mas uma não pode contradizer a outra.

&emsp;O ponto de vista de computação trata da decomposição funcional do sistema em objetos que interagem por meio de interfaces, o que permite distribuir o sistema (INTERNATIONAL TELECOMMUNICATION UNION, 1997, seção 6.2.2). A pergunta que ele responde é quais funções o sistema executa e como as partes que executam essas funções conversam entre si. A especificação de computação divide o sistema em objetos, cada um responsável por uma função, e define a forma das interfaces, os tipos de interação que acontecem nelas e as ações que cada objeto pode realizar. Esse ponto de vista indica onde a distribuição é possível, mas não descreve os mecanismos de comunicação que a tornam real. Como as restrições ficam associadas às interfaces, a configuração do hardware pode mudar sem grande impacto no software, desde que essas restrições sejam respeitadas (INTERNATIONAL TELECOMMUNICATION UNION, 1997, seção 8.4).

&emsp;O ponto de vista de engenharia trata da infraestrutura necessária para sustentar a distribuição do sistema (INTERNATIONAL TELECOMMUNICATION UNION, 1997, seção 6.2.2). A pergunta que ele responde é como as partes do sistema se comunicam e quais recursos essa comunicação exige. A norma resume a diferença em relação ao ponto de vista anterior: o de computação trata de quando e por que os objetos interagem, e o de engenharia trata de como eles interagem. Por isso, cada objeto de computação aparece na especificação de engenharia como um objeto de engenharia, e cada ligação entre objetos aparece como um canal de comunicação ou como uma ligação local. A especificação também agrupa os objetos em nós, que representam sistemas de computação gerenciados de forma independente e localizados fisicamente (INTERNATIONAL TELECOMMUNICATION UNION, 1997, seções 8.5 e 8.5.1).

&emsp;O ponto de vista de tecnologia trata da escolha das tecnologias que implementam o sistema (INTERNATIONAL TELECOMMUNICATION UNION, 1997, seção 6.2.2). A pergunta que ele responde é com quais componentes de hardware e de software o sistema é construído. A especificação de tecnologia descreve a implementação como uma configuração de objetos de tecnologia, que são os produtos de hardware e de software, e essa escolha é limitada pelo custo e pela disponibilidade desses produtos. Ela também lista os padrões adotados e identifica os pontos do sistema real em que um teste pode observar o comportamento esperado (INTERNATIONAL TELECOMMUNICATION UNION, 1997, seção 8.6). A diferença em relação ao ponto de vista de engenharia está no nível da decisão: a engenharia define a estrutura de comunicação e de recursos sem nomear produtos, e a tecnologia define quais produtos concretos ocupam essa estrutura. A escolha tecnológica tem consequências nos outros pontos de vista, porque determina o custo de desempenho das interações e, assim, a qualidade de serviço que o sistema consegue oferecer (INTERNATIONAL TELECOMMUNICATION UNION, 1997, seção 8.6).

&emsp;Os cinco pontos de vista são complementares. Eles descrevem um único sistema, não são independentes entre si e se ligam por relações entre os termos de cada especificação, de modo que o comportamento observado nos componentes escolhidos no ponto de vista de tecnologia possa ser comparado aos requisitos definidos nos demais (INTERNATIONAL TELECOMMUNICATION UNION, 1997, seção 8.7). Duas ligações são as mais fortes. Os objetivos e as políticas do ponto de vista de empresa valem para os outros quatro, e cada objeto de computação é realizado por um ou mais objetos de engenharia, enquanto um mesmo objeto de engenharia não representa mais de um objeto de computação (INTERNATIONAL TELECOMMUNICATION UNION, 1997, seções 8.7 e 8.7.1).

# <a name="c3"></a>3. Desenvolvimento e Resultados 

## <a name="s3-1"></a>3.1. Domínio de Fundamentos de Negócio

### <a name="s3-1-1"></a>3.1.1. Contexto da Indústria (sprint 1)	

&emsp;O SEMASA atua no setor de adaptação climática urbana e gestão ambiental municipal, em que os principais players são cidades que já protegem a população do calor e fornecedores de tecnologia de monitoramento. Barcelona mantém uma rede de refúgios climáticos com mais de 500 espaços no verão de 2026, quase cem a mais que no ano anterior, e 99,2% dos moradores têm um refúgio a até dez minutos a pé de casa. Mais de 75% são espaços fechados, como bibliotecas, centros cívicos e instalações esportivas, e há mais de 60 micro-refúgios em farmácias e lojas (AJUNTAMENT DE BARCELONA, 2026), com entrada gratuita e mapa e lista para consulta (AJUNTAMENT DE BARCELONA, [s.d.]). Belo Horizonte implantou duas unidades-piloto de Refúgios Climáticos no hipercentro, com no mínimo seis estruturas cada, entre elas pontos de hidratação, resfriamento por aspersão ou névoa, sombreamento e áreas de descanso, escolhidas por vulnerabilidade às ondas de calor, circulação de pessoas e exposição a ilhas de calor (BELO HORIZONTE, 2025). O Rio de Janeiro opera, pelo Centro de Operações e Resiliência, um sistema de cinco Níveis de Calor, que combina temperatura e duração e, nos níveis mais altos, indica ou abre equipamentos públicos como pontos de resfriamento (COR RIO, [s.d.]). Entre os fornecedores de tecnologia, a Libelium oferece a cidades soluções de IoT para monitoramento ambiental, como qualidade do ar e ruído (LIBELIUM, [s.d.]). O que o SEMASA se propõe a fazer difere dessas referências: nas páginas oficiais consultadas, Barcelona e Belo Horizonte descrevem a rede e a localização dos refúgios, o Rio descreve alertas para a cidade inteira, e nenhuma delas descreve medir e informar as condições ambientais de cada ponto, que é o foco do Termo de Abertura do Projeto (TAPI) (SEMASA, 2026a).

&emsp;O modelo de negócio do setor é o do serviço público: o município planeja suas ações pelo Plano Plurianual (PPA 2026-2029), que define diretrizes, objetivos e metas, e as orça pela Lei Orçamentária Anual, que traduz essas metas em orçamento anual (SANTO ANDRÉ, [s.d.]). Os municípios também recorrem a financiamento e a apoio de outras esferas. O Fundo Clima do BNDES, na linha de desenvolvimento urbano resiliente, financia até 100% dos itens financiáveis, inclusive sistemas municipais de gestão, monitoramento e operação urbana, com custo financeiro de 6,5% ao ano mais taxa do BNDES a partir de 1,2% ao ano para entes públicos, operações de R$ 20 milhões a R$ 500 milhões e prazo de até 300 meses para itens como infraestrutura verde e drenagem (BNDES, [s.d.]). O governo federal oferece, pelo AdaptaCidades, capacitação, informações de risco climático, orientação metodológica e orientação para acessar investimento e financiamento (BRASIL, [s.d.]a), e o Mutirão Global Contra o Calor Extremo promete aos municípios participantes apoio técnico e acesso a linhas de financiamento (SANTO ANDRÉ, 2025). Projetos-piloto e parcerias técnicas completam o modelo: o TAPI prevê que a solução seja desenvolvida por equipe técnica e estudantes e que os dados gerados subsidiem a expansão e o aperfeiçoamento da estratégia municipal de enfrentamento ao calor extremo (SEMASA, 2026a).

&emsp;A primeira tendência do setor é a adaptação ao calor virar política pública estruturada. O Plano Clima 2024-2035 organiza a adaptação em uma Estratégia Nacional e 16 planos setoriais e temáticos (BRASIL, [s.d.]b), o AdaptaCidades apoia estados e municípios na elaboração de planos locais (BRASIL, [s.d.]a), e Santo André integra o Mutirão Global Contra o Calor Extremo, que prevê avaliar a vulnerabilidade ao calor urbano e implementar projetos de resfriamento passivo e Soluções Baseadas na Natureza (SANTO ANDRÉ, 2025). A segunda é a ampliação dos refúgios climáticos: Barcelona expandiu a rede em quase cem espaços em um ano e a leva a bairros de menor cobertura e maior vulnerabilidade (AJUNTAMENT DE BARCELONA, 2026), e Belo Horizonte planeja distribuir os refúgios por todas as regionais (BELO HORIZONTE, 2025). A terceira é a gestão do calor por níveis de alerta, que a Organização Mundial da Saúde apoia, junto com planos de ação contra o calor (WORLD HEALTH ORGANIZATION, [s.d.]), e que o Rio adota com cinco níveis (COR RIO, [s.d.]) e Santo André adota com um protocolo de três níveis e as Hidro Estações (DEFESA CIVIL DE SANTO ANDRÉ, 2025). A quarta é o uso de dados locais e da participação da população: a Defesa Civil de Santo André mantém a Rede Cidadã de Monitoramento Climático, em que voluntários registram diariamente chuva e temperatura, e publica os dados em arquivos mensais (DEFESA CIVIL DE SANTO ANDRÉ, [s.d.]). Em conjunto, essas tendências apontam para cidades que monitoram o calor com mais detalhe e informam a população em tempo hábil, e é nesse espaço que o projeto do SEMASA se insere.

&emsp;Para avaliar a pressão competitiva no setor do parceiro, aplicou-se o modelo das cinco forças de Porter ao SEMASA e à sua estratégia de refúgios climáticos. Como o SEMASA é uma autarquia municipal (SEMASA, [s.d.]a) e não vende ao mercado, as forças foram adaptadas: os concorrentes são os governos e as soluções que atendem à mesma necessidade, os clientes são o município, que contrata e decide e do qual o SEMASA faz parte, e a população, que usa os espaços, e os fornecedores são quem entrega tecnologia, dados e apoio operacional. Cada força recebeu um nível baixo, médio ou alto de pressão, e a Figura 1 resume o resultado.

<div align="center">
  <sub>Figura 1 – Cinco forças de Porter aplicadas ao SEMASA</sub><br>
  <img src="assets/negocio/cinco-forcas-semasa.png" width="100%" alt="Diagrama das cinco forças de Porter do SEMASA, com a rivalidade entre concorrentes no centro e, ao redor, fornecedores, novos entrantes, clientes e substitutos, cada um com seu nível e três evidências"><br>
  <sup>Fonte: Autoria própria, adaptado do template da turma, com base nas referências citadas nesta seção.</sup>
</div>

&emsp;Os parágrafos a seguir detalham o nível, a justificativa e as fontes de cada força.

&emsp;**1. Rivalidade entre concorrentes (baixa).** O SEMASA atende apenas o território de Santo André, com 748.919 habitantes em 175,8 km² (IBGE, 2022a), e não há outro órgão disputando esse público. As referências do setor são outras cidades que atendem os próprios moradores: Barcelona mantém mais de 500 refúgios climáticos (AJUNTAMENT DE BARCELONA, 2026), Belo Horizonte implantou unidades-piloto no hipercentro (BELO HORIZONTE, 2025), o Rio de Janeiro opera cinco níveis de calor (COR RIO, [s.d.]) e São Paulo mantém desde 20 de setembro de 2023 a Operação Altas Temperaturas, acionada a partir de 32 °C, com tendas de sombra abertas das 10h às 16h (SÃO PAULO, [s.d.]). Essas cidades são parâmetros de comparação e não rivais e, nas páginas consultadas, nenhuma descreve medir as condições de cada ponto. A rivalidade que existe é por recursos: Santo André integra o Mutirão Global Contra o Calor Extremo, iniciativa que reúne 185 cidades (SANTO ANDRÉ, 2025), e os municípios recorrem às mesmas fontes de apoio, como o Fundo Clima do BNDES (BNDES, [s.d.]) e o AdaptaCidades (BRASIL, [s.d.]a). Por isso a força é baixa, e não nula.

&emsp;**2. Poder dos fornecedores (média).** Há três grupos de fornecedores. O primeiro é o de hardware e nuvem. A lista de materiais da seção 3.1.7 prevê uma unidade montada com componentes comuns de varejistas nacionais, como a ESP32-S3, o sensor AHT10 de temperatura e umidade, os displays e os LEDs, com subtotal de R$ 278,47 para os itens já cotados entre 22 de outubro e 16 de dezembro de 2026. A placa de circuito, a fiação e as células de lítio 18650 ainda aguardam cotação (Tabela 4), e o display TFT saiu da configuração base e ficou entre os opcionais, como alternativa ao OLED ainda sujeita à confirmação do controlador e da compatibilidade (Tabela 5). Plataformas prontas também existem, como a da Libelium, que oferece a municípios até seis sensores por nó, entre eles temperatura e umidade (LIBELIUM, 2015). O TAPI prevê ainda entregáveis como o painel em nuvem (SEMASA, 2026a), cuja hospedagem ainda não consta na lista de materiais. O segundo é o de dados oficiais: a Defesa Civil se apoia em dados do INMET e do CEMADEN, em imagens de satélite e no radar do SAISP (DEFESA CIVIL DE SANTO ANDRÉ, 2025). O terceiro é o de apoio operacional aos refúgios: no protocolo de calor, a Sabesp garante o fornecimento contínuo de água potável e a CPTM facilita a montagem das estações em áreas sob sua administração (DEFESA CIVIL DE SANTO ANDRÉ, 2025), e a Sabesp assumiu os serviços de água e esgoto do município em 2019 (SEMASA, [s.d.]a). Há um contrapeso: o TAPI prevê que a solução seja desenvolvida por equipe técnica e estudantes, com a documentação técnica entre as entregas (SEMASA, 2026a), o que reduz a dependência de uma plataforma proprietária. O nível é médio porque a dependência de componentes, de nuvem e do apoio de terceiros é real, e os itens sem cotação mostram que a cadeia de suprimento ainda não está fechada.

&emsp;**3. Ameaça de novos entrantes (média).** A porta de entrada é jurídica e técnica. A Lei nº 14.133/2021 prevê o pregão e a concorrência, e o pregão é adotado quando o objeto tem padrões de desempenho e qualidade definidos objetivamente pelo edital (BRASIL, 2021b). O marco legal das startups vai além: permite à administração pública, inclusive à municipal, contratar o teste de soluções inovadoras em licitação de modalidade especial, cujo escopo pode se restringir ao problema e aos resultados esperados, sem descrever a solução técnica (BRASIL, 2021a, arts. 12 e 13). Como fornecedores como a Libelium já vendem soluções prontas de monitoramento ambiental (LIBELIUM, [s.d.]), a barreira técnica para um entrante é baixa. O que limita a ameaça são as condições do projeto: o TAPI exclui localização indoor, atuador de reposição de água, monitoramento individual e alerta oficial (SEMASA, 2026a), e o município já tem uma rede própria de 26 estações meteorológicas automáticas e a Rede Cidadã de Monitoramento Climático (DEFESA CIVIL DE SANTO ANDRÉ, 2025, [s.d.]), de modo que um entrante precisaria oferecer algo que essas redes não oferecem.

&emsp;**4. Poder dos clientes (alta).** O cliente é o município, que define o problema, as restrições e os stakeholders do projeto, entre eles a Defesa Civil, a Secretaria de Saúde e as equipes de manutenção urbana (SEMASA, 2026a), e que controla o orçamento: o planejamento vem do PPA 2026-2029 e da Lei Orçamentária Anual (SANTO ANDRÉ, [s.d.]). Na operação, a Secretaria de Meio Ambiente e Mudanças Climáticas lidera as Hidro Estações e a Defesa Civil coordena a comunicação de risco (DEFESA CIVIL DE SANTO ANDRÉ, 2025). Os beneficiários finais são os munícipes, dos quais 13,6% têm 65 anos ou mais e 16,2% têm até 14 anos (IBGE, 2022b), faixas que o TAPI cita entre as mais vulneráveis ao calor (SEMASA, 2026a), e eles não pagam pelo serviço: as Hidro Estações oferecem água potável gratuita (DEFESA CIVIL DE SANTO ANDRÉ, 2025). Sem um usuário pagante para equilibrar a relação, o poder de decisão fica concentrado no contratante público, e o projeto deve responder a ele. Como o SEMASA faz parte do município, esse poder é interno ao setor do parceiro.

&emsp;**5. Ameaça de substitutos (média).** O município já tem formas de decidir e comunicar sem o dispositivo. A Defesa Civil monitora as condições com 26 estações meteorológicas automáticas, câmeras e outros recursos, e adota um protocolo em que as Hidro Estações são ativadas com temperatura de 31 °C ou mais por, no mínimo, 3 dias consecutivos e os Refúgios de Calor com 35 °C ou mais (DEFESA CIVIL DE SANTO ANDRÉ, 2025). Voluntários da Rede Cidadã registram chuva e temperatura diariamente (DEFESA CIVIL DE SANTO ANDRÉ, [s.d.]). Na esfera federal, o Defesa Civil Alerta envia alertas por SMS, WhatsApp, Telegram, Alertas Públicos do Google e TV por assinatura (BRASIL, 2026), e o INMET emite avisos de onda de calor quando as máximas devem ficar 5 °C acima da média por dois a três dias consecutivos (INMET, 2023). Também há soluções sem sensor, como o sombreamento e as Soluções Baseadas na Natureza previstas no Mutirão (SANTO ANDRÉ, 2025). Essas alternativas descrevem a cidade ou a região, e as fontes consultadas não descrevem a medição das condições de cada refúgio, que é o foco do TAPI (SEMASA, 2026a). O nível é médio porque elas cobrem parte da necessidade, a de decidir quando agir e avisar, mas não a de acompanhar cada ponto.

&emsp;O Quadro 1 reúne o nível, a principal evidência e a implicação de cada força para o projeto.

<div align="center">
  <sub>Quadro 1 – Síntese das cinco forças e implicações para o projeto</sub>

| Força | Nível | Principal evidência | Implicação para o projeto |
|---|---|---|---|
| Rivalidade entre concorrentes | Baixa | Sem disputa por público; cidades-referência não descrevem medição por ponto | Posicionar a medição por refúgio como diferencial |
| Poder dos fornecedores | Média | Componentes de varejistas nacionais com itens ainda sem cotação, dados oficiais e apoio da Sabesp e da CPTM | Fechar as cotações pendentes e documentar a arquitetura (seção 3.1.7) |
| Ameaça de novos entrantes | Média | Lei nº 14.133/2021 e LC nº 182/2021 abrem a contratação; barreira técnica baixa | Delimitar o escopo e cumprir as restrições do TAPI |
| Poder dos clientes | Alta | Município define requisitos, orçamento e uso dos dados | Priorizar as necessidades do SEMASA e dos stakeholders |
| Ameaça de substitutos | Média | 26 estações, protocolo de 31 °C e 35 °C, Rede Cidadã e avisos federais | Complementar, e não substituir, as fontes oficiais |

  <sup>Fonte: Autoria própria, com base nas referências citadas nesta seção.</sup>
</div>

&emsp;Em conjunto, a análise mostra um ambiente de baixa rivalidade e de cliente com muito poder de decisão. Para a solução, isso significa que o ponto mais importante é atender às necessidades e às restrições definidas pelo SEMASA, e não competir por mercado. O diferencial está em medir e informar as condições de cada refúgio, algo que as redes e os alertas existentes não descrevem, e a solução deve se posicionar como complemento dos dados da Defesa Civil e da Rede Cidadã, sem emitir alerta oficial. Para reduzir a pressão de fornecedores e de novos entrantes, convém manter a documentação técnica e a lista de materiais em dia, de modo que o município possa manter e evoluir a solução sem depender de um único fornecedor.

### <a name="s3-1-2"></a>3.1.2. Análise SWOT (sprint 1)	

&emsp;A análise SWOT, chamada em português de análise FOFA (forças, oportunidades, fraquezas e ameaças), organiza o que favorece e o que limita o SEMASA no enfrentamento do calor extremo. Para o parceiro, ela mostra em que a solução pode se apoiar e qual lacuna precisa preencher. A **Figura 2** resume a análise. Forças e fraquezas são fatores internos, que dependem da própria autarquia. Oportunidades e ameaças são fatores externos, que o SEMASA não controla.

<div align="center">
  <sub>Figura 2 – Análise FOFA (SWOT) do SEMASA</sub><br>
  <img src="assets/negocio/fofa-semasa.png" width="100%" alt="Quadrante FOFA do SEMASA com quatro forças, três fraquezas, cinco oportunidades e cinco ameaças, entre elas a dependência da Sabesp para a água dos pontos de hidratação"><br>
  <sup>Fonte: Autoria própria, adaptado do template da turma, com base nas referências citadas nesta seção.</sup>
</div>

&emsp;Entre as forças, o SEMASA reúne drenagem, resíduos e gestão ambiental numa só autarquia (DIÁRIO DO GRANDE ABC, 2026b) e já executa Soluções Baseadas na Natureza no Centro (DIÁRIO DO GRANDE ABC, 2026a). Conta ainda com diagnóstico próprio das ilhas de calor, que cruzou dados da Defesa Civil e da plataforma UrbVerde (SEMASA, 2026b), e com a rede municipal de dados, formada por estações meteorológicas, câmeras e o SIGA (informação verbal)[^kickoff].

&emsp;A principal fraqueza é que essa rede não mede o microclima dos refúgios: as estações ficam em outros pontos, e a própria Defesa Civil reconhece que uma estação não capta microclimas (DIÁRIO DO GRANDE ABC, 2026c). A diferença de até 7,5 °C entre pontos da cidade, citada na mesma fonte, justifica medir cada refúgio, e não a cidade como um todo. Sem essa medição, o SEMASA não tem indicadores que comprovem a efetividade dos refúgios, e as ferramentas que já oferece à população, como o SIGA, são pouco usáveis (informação verbal)[^kickoff].

&emsp;No ambiente externo, as oportunidades são institucionais e de infraestrutura: a adesão ao Mutirão Global contra o Calor Extremo (SANTO ANDRÉ, 2025), o programa Santo André pelo Clima (DIÁRIO DO GRANDE ABC, 2026a), o Wi-Fi público em 50 pontos (ABC DO ABC, 2026), refúgios já adotados em Barcelona e Belo Horizonte (AJUNTAMENT DE BARCELONA, 2026; BELO HORIZONTE, 2025) e canais de dados abertos e de escuta da população, como a plataforma UrbVerde, da USP (JORNAL DA USP, 2025), e o aplicativo Colab, já usado pela Prefeitura em consulta sobre os parques (DIÁRIO DO GRANDE ABC, 2025b). As ameaças combinam clima e operação: ondas de calor associadas a cerca de 120 mil mortes no Brasil entre 2000 e 2019 (ISC/UFBA, 2026), o verão 2026/2027 sob El Niño (ABC AGORA, 2026), furto de equipamentos públicos (DIÁRIO DO GRANDE ABC, 2025a), conectividade irregular na periferia (informação verbal)[^kickoff] e a dependência da Sabesp para a água dos pontos de hidratação, que opera o abastecimento desde 2019 (ABC DO ABC, 2019).

&emsp;Como ganho, a análise FOFA mostrou que o SEMASA tem mandato, diagnóstico e rede de dados, mas não mede o que acontece dentro dos refúgios nem comprova a efetividade deles. Essa lacuna define o foco do dispositivo, e as ameaças de furto e de conectividade passam a ser tratadas na Matriz de Riscos (Seção 3.1.5).

[^kickoff]: Informação fornecida pela equipe do SEMASA na reunião de kickoff do projeto com o Inteli, em São Paulo, em outubro de 2026. Não há registro escrito dessa informação.

### <a name="s3-1-3"></a>3.1.3. Descrição da Solução a ser Desenvolvida (sprint 1)	

#### <a name="s3-1-3-1"></a>3.1.3.1 Qual é o problema a ser resolvido

&emsp;O problema a ser resolvido não é a falta de refúgios, mas a falta de informação sobre eles. O município amplia Pontos de Sombra, pontos de hidratação e outros espaços para proteger a população do calor extremo, e a efetividade desses espaços depende de identificar, comunicar e acompanhar as condições de cada um (SEMASA, 2026a). Hoje isso não acontece. Quem procura um refúgio não sabe se o ambiente oferece conforto térmico naquele momento. A gestão do SEMASA não tem dados contínuos nem histórico de cada ponto para mantê-lo e avaliá-lo. E o município não consegue comprovar que cada refúgio cumpre o seu papel, o que dificulta decidir onde ampliar a rede (informação verbal)[^kickoff]. As estações da Defesa Civil medem a cidade, e não o microclima de cada refúgio (Seção 3.1.2), e o risco é maior no verão e nas ondas de calor, quando atinge sobretudo idosos, crianças e trabalhadores externos (SEMASA, 2026a).

#### <a name="s3-1-3-2"></a>3.1.3.2 Qual a solução proposta (visão de negócios)

&emsp;Do ponto de vista de negócios, a solução é um sistema de IoT que o SEMASA instala em cada refúgio e opera por um painel em nuvem. Cada unidade mede a temperatura e a umidade do ar no local, informa o nível de conforto térmico a quem está ali e envia as leituras ao painel, onde a gestão forma o histórico de cada refúgio. O MVP é o protótipo funcional que mede, comunica o conforto e transmite os dados ao painel, como a Proposta descreve (Seção 1.2). Os demais entregáveis do TAPI são o painel com o histórico de cada refúgio, o acompanhamento da situação dos pontos, o estudo de viabilidade do monitoramento da água e a documentação técnica do protótipo (SEMASA, 2026a).

&emsp;O custo cresce com o número de refúgios, porque cada um recebe uma unidade. Na lista de materiais (Seção 3.1.7), a configuração base soma R$ 278,47 por unidade nos itens cotados entre 22 de outubro e 16 de dezembro de 2026, a placa de circuito, a fiação e as células de lítio 18650 ainda aguardam cotação, e frete e montagem não estão incluídos. Como referência ilustrativa, dez refúgios somariam R$ 2.784,70 só nesses itens, e esses valores seguem a revisão da lista de materiais. No modelo do setor público, a compra e a instalação seriam financiadas pelo município, pelo Plano Plurianual e pela Lei Orçamentária Anual (SANTO ANDRÉ, [s.d.]), ou com apoio de outras esferas, como o Fundo Clima do BNDES, que financia sistemas municipais de gestão, monitoramento e operação urbana (BNDES, [s.d.]). A fonte de recursos deste projeto ainda não está definida e deve ser confirmada com o SEMASA. A solução não substitui as estações nem os alertas da Defesa Civil: ela completa essas fontes com um dado que elas não têm, a condição de cada refúgio (Seção 3.1.1).

#### <a name="s3-1-3-3"></a>3.1.3.3 Como a solução proposta deverá ser utilizada

&emsp;O **Quadro 2** descreve o uso da solução, da instalação à manutenção, com o que cada público faz e com os requisitos da Seção 3.3 que sustentam cada etapa. Das etapas, as de medição e de uso no refúgio (2 e 3) já estão no protótipo do simulador, as de envio e de acompanhamento (4 e 5) estão planejadas para as próximas sprints, e a de manutenção e água (6) é evolução.

<div align="center">
  <sub>Quadro 2 – Como a solução é utilizada, da instalação à manutenção</sub>

| Etapa | Quem | O que acontece | Referência |
|---|---|---|---|
| 1. Instalação e cadastro | SEMASA e equipe técnica | O município define os locais. O dispositivo é instalado em um Ponto de Sombra, de preferência em área coberta e com tomada (R3), aberta ou fechada conforme o local que o SEMASA definir (R9), com alimentação pela rede ou por bateria, e é cadastrado no painel, vinculado a um único refúgio. | TAPI; RF011; RN07; Seção 3.1.5 (R3 e R9); Seção 3.1.7 |
| 2. Medição contínua | Dispositivo | Lê a temperatura e a umidade a cada ciclo (2 s no protótipo) e classifica o nível de conforto. Se o sensor falha, o display mostra `--` e nenhum dado errado é apresentado. | RF001 a RF004; RN01; Seção 3.4.1 |
| 3. Uso no refúgio | Munícipes | A pessoa lê o nível no display e nos LEDs (verde, amarelo e vermelho), sem celular nem cadastro, e tudo funciona sem o aplicativo, que existe só para orientar quem quiser achar o refúgio mais próximo. As orientações curtas estão planejadas. | RF005 e RF006; RN03; aplicativo opcional: RF026 a RF032 |
| 4. Envio dos dados | Dispositivo | Publica as leituras por WiFi, em MQTT. Sem rede, continua medindo e comunicando no local. | RF008 a RF010; RN20 |
| 5. Acompanhamento | Gestão do SEMASA | Entra no painel com login, vê a última leitura de cada refúgio, marcada como desatualizada se a mensagem não chega, e o histórico em gráficos, com filtro de período. | RF014 a RF017; RN05; RN12 |
| 6. Manutenção e água (evolução) | Equipes de manutenção | Veem o status de cada dispositivo e os que falharam ou ficaram sem comunicação. O monitoramento da água é um estudo de viabilidade. | RF018 e RF019; RF020 a RF025; RN11 |

  <sup>Fonte: Autoria própria, com base no TAPI (SEMASA, 2026a) e nas Seções 3.3.1 e 3.3.2.</sup>
</div>

#### <a name="s3-1-3-4"></a>3.1.3.4 Quais os benefícios trazidos pela solução proposta

&emsp;Os benefícios para cada público estão detalhados na Justificativa (Seção 1.3). O **Quadro 3** liga cada um aos objetivos específicos da Seção 1.1 e diz se ele chega com o MVP ou com a evolução da solução.

<div align="center">
  <sub>Quadro 3 – Benefícios da solução, objetivos que atendem e momento em que chegam</sub>

| Benefício | Para quem | Objetivo da Seção 1.1 | Quando |
|---|---|---|---|
| Saber, no refúgio, se o espaço oferece conforto térmico naquele momento | População, em especial idosos, crianças e trabalhadores externos | Reduzir a exposição ao calor extremo; ampliar o acesso à informação sobre os refúgios | MVP |
| Ter a leitura atual de cada refúgio | Gestão do SEMASA | Acompanhar as condições de cada refúgio | MVP |
| Ter o histórico de cada refúgio para avaliar se ele cumpre o seu papel | Gestão e estratégia municipal | Avaliar os refúgios ao longo do tempo; ampliar e qualificar a rede | MVP |
| Reunir dados para expandir a estratégia e apoiar o mapeamento das ilhas de calor | Município | Reunir subsídios para expandir a estratégia municipal | MVP (histórico) e evolução (mapeamento) |
| Identificar os dispositivos com falha ou sem comunicação | Gestão e equipes de manutenção | Apoiar a gestão e a manutenção dos refúgios | Evolução |
| Acompanhar a água dos pontos de hidratação | Gestão e equipes de manutenção | Apoiar a gestão e a manutenção dos refúgios | Estudo de viabilidade |

  <sup>Fonte: Autoria própria, com base nas Seções 1.1, 1.2 e 1.3.</sup>
</div>

#### <a name="s3-1-3-5"></a>3.1.3.5 Qual será o critério de sucesso e qual medida será utilizada para o avaliar

&emsp;O critério de sucesso é que cada refúgio com a solução instalada passe a ter informação confiável, no local e no painel, e que o SEMASA consiga usá-la para avaliar o refúgio. O **Quadro 4** traduz esse critério em medidas verificáveis e diz como cada uma será obtida. Os valores que não vêm de uma fonte do projeto são propostas do grupo e estão marcados como "a validar" com o SEMASA.

<div align="center">
  <sub>Quadro 4 – Critérios de sucesso, medidas e metas propostas</sub>

| Critério de sucesso | Medida | Como obter | Meta |
|---|---|---|---|
| Cada refúgio com a solução instalada tem a condição de conforto informada no local e no painel | Refúgios instalados que mostram a leitura atual no local e no painel | Inspeção no local e no painel, com captura de tela, por refúgio instalado | Todos os refúgios instalados (proposta do grupo, a validar com o SEMASA) |
| Nenhum dado errado é exibido ou enviado quando o sensor falha | Casos de falha aprovados (CT09, CT10, CT-RN01 e CT-RN09) | Execução dos casos, com captura ou log | 100% |
| Os dados chegam ao painel | Percentual de leituras publicadas que aparecem no histórico e percentual de refúgios com status "online" (RN11) | Registro do painel durante um período de teste | Pelo menos 95% das leituras publicadas aparecem no histórico (proposta do grupo, a validar com o SEMASA) |
| A população entende o nível de conforto | Proporção dos participantes que identificam o nível e a ação indicada sem ajuda | Teste de usabilidade com usuários representativos, como idosos e trabalhadores externos | Proposta: 4 em cada 5 (a validar) |
| A gestão consegue avaliar um refúgio | Quantas perguntas de avaliação o SEMASA responde só com o painel (o refúgio ofereceu conforto no período? houve falha?) | Sessão de validação com o SEMASA | Três de três perguntas respondidas só com o painel (proposta do grupo, a validar com o SEMASA) |
| As restrições do TAPI são respeitadas | Dados pessoais coletados e alertas oficiais emitidos | Inspeção das mensagens e das interfaces (RN06 e RN18) | 0 |

  <sup>Fonte: Autoria própria, com base nas Seções 3.3.2, 3.3.4 e 3.4.1; as metas marcadas como "a validar" são propostas do grupo.</sup>
</div>

&emsp;Para o MVP, a solução é bem-sucedida se os critérios de falha e de restrições forem cumpridos nos testes, se cada refúgio instalado mostrar a condição de conforto no local e no painel, e se os critérios de chegada dos dados, de entendimento pela população e de avaliação pela gestão forem confirmados com o SEMASA. A evolução da solução acrescenta novas medidas, como os dispositivos com falha identificados no painel e a água monitorada nos pontos de hidratação.
	
### <a name="s3-1-4"></a>3.1.4. Value Proposition Canvas (sprint 1)	

&emsp;O Value Proposition Canvas foi aplicado à solução em desenvolvimento, o dispositivo instalado no refúgio com sua interface local e o painel em nuvem, e não ao SEMASA em geral. Foram feitos dois canvas, porque o TAPI define dois grupos com tarefas e dores diferentes: os munícipes e usuários dos espaços públicos, entre eles pedestres, idosos, crianças e trabalhadores externos, e o SEMASA e a gestão municipal, com as equipes de manutenção (SEMASA, 2026a). As **Figuras 3 e 4** apresentam os canvas, e os códigos de cada campo ligam as dores aos aliviadores (A1 responde a D1) e os ganhos aos criadores de ganho (C1 gera G1). Os campos foram conferidos com as personas da Seção 3.2.1, que descrevem esses usuários em detalhe.

<div align="center">
  <sub>Figura 3 – Value Proposition Canvas do segmento de munícipes e usuários dos espaços públicos</sub><br>
  <img src="assets/negocio/vpc-municipe.png" width="100%" alt="Value Proposition Canvas do segmento de munícipes e usuários dos espaços públicos, com produtos e serviços, criadores de ganho e aliviadores de dor de um lado, e ganhos, dores e tarefas do cliente do outro"><br>
  <sup>Fonte: Autoria própria, adaptado do template da turma, com base em SEMASA (2026a).</sup>
</div>

<div align="center">
  <sub>Figura 4 – Value Proposition Canvas do segmento de SEMASA e gestão municipal, com as equipes de manutenção</sub><br>
  <img src="assets/negocio/vpc-semasa.png" width="100%" alt="Value Proposition Canvas do segmento de SEMASA e gestão municipal, com produtos e serviços, criadores de ganho e aliviadores de dor de um lado, e ganhos, dores e tarefas do cliente do outro"><br>
  <sup>Fonte: Autoria própria, adaptado do template da turma, com base em SEMASA (2026a).</sup>
</div>

&emsp;Para quem procura o refúgio, o que mais pesa é a exposição ao calor, que pode levar a exaustão térmica e desidratação (D1), e a falta de uma informação que se entenda no próprio local (D2 e D3). O dispositivo responde com o nível de conforto, mostrado em três estados e cores no ponto, que explica os números de umidade e de índice de calor (A3), os quais continuam no display como apoio (A2), e indica quando buscar sombra e água (A1), o que corresponde aos requisitos RF004 a RF006 da Seção 3.3.1. O protótipo no simulador (Seção 3.4.1) já mostra a leitura e o nível no display e nos LEDs, e as orientações curtas do RF006 ainda estão planejadas. O nível e a cor do LED mostram o estado de relance, o que dá segurança para decidir se fica ou segue (C2, G2 e RF005). A medição, atualizada a cada 2 s, sustenta o ganho de uma informação simples e confiável (C1 e G1, RF001 a RF003): se o sensor falha, o display mostra -- no lugar dos valores e o LED amarelo pisca, de modo que nenhum dado errado é apresentado. Como a informação fica no dispositivo, ninguém precisa de celular, aplicativo ou cadastro (A4 e D4), e a solução não identifica quem passa nem coleta dado pessoal, o que atende a restrição do TAPI (C4 e G4) (SEMASA, 2026a). O aplicativo da população é opcional: tudo funciona sem ele, e ele existe para orientar quem quiser achar o refúgio mais próximo, sem coletar dado pessoal (RN25).

&emsp;Para o SEMASA, a dor central é a ausência de dados contínuos em cada ponto (D1) e, por consequência, a falta de histórico para mostrar se um refúgio reduz a exposição ao calor (D2). A leitura contínua enviada ao painel, com a última leitura de cada refúgio, responde à primeira (A1, RF015), e o histórico armazenado e exibido em gráficos, com filtro de período, responde à segunda (A2, RF016 e RF017). Esse histórico também cria o ganho principal: a série de cada refúgio permite avaliar e aprimorar os pontos e reúne informação para expandir a estratégia municipal de enfrentamento ao calor extremo (C1, C2, G1 e G2) (SEMASA, 2026a). O acesso ao painel é restrito à gestão, com login (C4, G4 e RF014).

&emsp;As equipes de manutenção estão no mesmo segmento, como o TAPI as define, e a dor delas aparece em D3: sem acompanhamento contínuo, o defeito de um ponto tende a ser percebido tarde. Aqui é preciso separar o que é MVP do que é evolução, como a Proposta da solução (Seção 1.2) já faz. O MVP é um protótipo que mede temperatura e umidade, comunica o conforto térmico no local e transmite os dados ao painel, e por isso cobre a comunicação local do canvas dos munícipes e os aliviadores A1 e A2 do SEMASA. O acompanhamento da situação de cada ponto, com o status de cada dispositivo e o destaque dos que falharam ou deixaram de se comunicar (A3, C3, RF018 e RF019), e o estudo de viabilidade da água nos pontos de hidratação, com o sensor de vazão previsto como expansão na BOM (A4, RF020 a RF025) são evolução, e por isso aparecem nos canvas com as marcas (evolução) e (estudo).

&emsp;Os canvas respeitam as restrições do TAPI: não prometem alerta oficial, que continua com a Defesa Civil, nem identificação ou monitoramento de pessoas, dado pessoal, reposição automática de água ou localização em ambientes internos (SEMASA, 2026a). Dentro desses limites, o valor da solução está em dois lados que se complementam: a população passa a ter, no próprio refúgio, uma informação simples sobre o conforto do local, e o SEMASA passa a ter dados contínuos e histórico por refúgio para decidir onde manter, avaliar e expandir a sua rede.

### <a name="s3-1-5"></a>3.1.5. Matriz de Riscos (sprint 1)	

&emsp;A Matriz de Riscos antecipa o que pode impedir o dispositivo de funcionar nos refúgios e define como o grupo vai responder. Para o SEMASA, ela mostra quais falhas ameaçam a medição contínua que a autarquia ainda não tem e quais oportunidades podem favorecer o projeto. A **Figura 5** posiciona quinze ameaças (R1 a R15) e quatro oportunidades (OP1 a OP4) no template da turma, e as **Tabelas 1 e 2** justificam cada posição.

<div align="center">
  <sub>Figura 5 – Matriz de Riscos do projeto</sub><br>
  <img src="assets/negocio/matriz-riscos.png" width="100%" alt="Matriz de Riscos com as ameaças R1 a R15 e as oportunidades OP1 a OP4 posicionadas por probabilidade e impacto"><br>
  <sup>Fonte: Autoria própria, no template da turma.</sup>
</div>

<div align="center"><sub>Tabela 1 – Ameaças ao projeto, da zona vermelha para a amarela e, dentro de cada zona, por exposição</sub></div>

| # | Ameaça | Probabilidade | Impacto | Zona | Justificativa | Plano de resposta |
|---|---|:---:|:---:|:---:|---|---|
| R1 | Furto ou depredação do dispositivo | 70% | Muito alto | Vermelha | Santo André lidera o ABC em furto de cabos (DIÁRIO DO GRANDE ABC, 2025a), e as estações de coleta sofrem invasões noturnas (informação verbal)[^kickoff] | Mitigar: instalar em próprios públicos com servidor presente, como já faz a Defesa Civil, em invólucro fechado e fixado. Em praças, sem servidor presente, essa mitigação pode não valer, e o risco segue na zona vermelha |
| R3 | Falta de energia no ponto externo | 70% | Alto | Vermelha | Refúgios em área aberta podem não ter tomada (informação verbal)[^kickoff] | Mitigar: priorizar área coberta com tomada e avaliar bateria com painel solar |
| R5 | Leitura distorcida pelo sol | 70% | Alto | Vermelha | Sensor sem abrigo mede a radiação, e não a temperatura do ar (WORLD METEOROLOGICAL ORGANIZATION, 2024) | Mitigar: abrigo ventilado e calibração contra uma estação de referência |
| R2 | Interrupção da série de temperatura e umidade | 50% | Muito alto | Vermelha | É o que o parceiro pediu para não parar; sem série não há indicador (informação verbal)[^kickoff] | Mitigar: guardar as leituras no dispositivo e avisar no painel quando o ponto parar de enviar |
| R4 | Perda de conectividade | 50% | Alto | Vermelha | A cobertura é irregular em áreas periféricas (informação verbal)[^kickoff] | Mitigar: reenviar as leituras ao reconectar e usar o Wi-Fi público, presente em 50 pontos (ABC DO ABC, 2026) |
| R6 | Interface difícil para a população | 50% | Alto | Vermelha | A população tem dificuldade com o SIGA (informação verbal)[^kickoff] | Mitigar: cor acompanhada de palavra e teste com a persona do munícipe |
| R11 | Superaquecimento do dispositivo | 50% | Alto | Vermelha | O dispositivo fica exposto ao calor extremo que mede, de preferência em área externa (informação verbal)[^kickoff], e um invólucro ao sol aquece acima do ar (WORLD METEOROLOGICAL ORGANIZATION, 2024) | Mitigar: invólucro claro e ventilado, instalado à sombra |
| R8 | Coleta indevida de dado pessoal | 30% | Muito alto | Vermelha | O TAPI veda identificar usuários (SEMASA, 2026a), e a LGPD se aplica ao poder público (BRASIL, 2018) | Evitar: não coletar identificação (Seção 3.1.6) |
| R12 | Choque ou incêndio pela alimentação de 220 V em espaço público | 30% | Muito alto | Vermelha | Estimativa do grupo: a alimentação pela rede de 220 V é prevista na Seção 3.1.7, e uma falha elétrica expõe pessoas e o equipamento | Mitigar: instalação por profissional habilitado, com disjuntor e dispositivo DR na entrada, e fusível na alimentação |
| R10 | Aumento de escopo | 70% | Moderado | Amarela | O kickoff trouxe pedidos novos, como jardim de chuva, integração com a Defesa Civil e refúgios noturnos (informação verbal)[^kickoff] | Aceitar: registrar como evolução fora do MVP, acordada com o parceiro |
| R9 | Locais de instalação indefinidos | 50% | Moderado | Amarela | O SEMASA ainda vai enviar os parques e os três pontos com hidratação (informação verbal)[^kickoff] | Aceitar: projetar para área aberta e fechada e confirmar os locais na Sprint 2 |
| R7 | Informação tomada como alerta oficial | 30% | Alto | Amarela | Alerta é atribuição da Defesa Civil e está fora do escopo (SEMASA, 2026a) | Evitar: aviso explícito na interface, remetendo à Defesa Civil |
| R13 | Bateria de 9 V sem autonomia para o uso previsto | 50% | Moderado | Amarela | Estimativa do grupo: a bateria alcalina de 9 V é prevista na Seção 3.1.7 e pode durar pouco com o display e os LEDs ligados | Aceitar e reavaliar: a fonte de energia é revista na sprint de BOM, junto com a Seção 3.1.7 |
| R14 | Incômodo do buzzer para moradores e usuários próximos | 50% | Moderado | Amarela | Estimativa do grupo: o alarme sonoro é contínuo no estado de cuidado (Seção 3.4.1) | Mitigar: alarme apenas no estado de cuidado e silenciável pelo botão, como no protótipo; volume a combinar com o SEMASA |
| R15 | Uso de rádio sem homologação da Anatel | 30% | Moderado | Amarela | A configuração base da BOM inclui um módulo LoRa de 915 MHz (Seção 3.1.7), e a Lei Geral de Telecomunicações proíbe usar no país equipamento emissor de radiofrequência sem certificação expedida ou aceita pela Anatel (ANATEL, 2020) | Evitar: comprar apenas módulos de rádio homologados pela Anatel e manter o LoRa fora de uso enquanto a comunicação for feita por Wi-Fi |

<div align="center"><sup>Fonte: Autoria própria.</sup></div>

&emsp;Nove ameaças ficaram na zona vermelha, em três grupos. O ambiente físico do refúgio reúne o furto ou a depredação (R1), a falta de energia (R3), o risco elétrico da alimentação de 220 V (R12), a leitura distorcida pelo sol (R5) e o superaquecimento do dispositivo (R11), que derrubam a medição no próprio ponto. A continuidade dos dados reúne a interrupção da série (R2), que é justamente o que o SEMASA pediu para não parar, e a perda de conectividade (R4). O uso pela população reúne a interface difícil (R6) e a coleta indevida de dado pessoal (R8), que afetam a confiança de quem usa o refúgio e a conformidade com o TAPI e a LGPD. As ameaças da zona amarela (R10, R9 e R7) dependem mais de acordo com o parceiro do que de engenharia, e as da bateria e do buzzer (R13 e R14) pedem ajuste de projeto. O R15 se resolve na compra das peças, com módulos de rádio homologados.

&emsp;As oportunidades são o inverso das ameaças: eventos que podem acontecer durante o projeto e favorecê-lo. A **Tabela 2** traz as quatro identificadas.

<div align="center"><sub>Tabela 2 – Oportunidades do projeto</sub></div>

| # | Oportunidade | Probabilidade | Impacto | Justificativa | Plano de aproveitamento |
|---|---|:---:|:---:|---|---|
| OP1 | Testar o protótipo em um refúgio real de Santo André | 50% | Alto | O SEMASA vai enviar a localização dos parques e de três pontos com hidratação (informação verbal)[^kickoff]; como esses locais ainda podem ficar indefinidos (R9), a probabilidade é a mesma |  Propor ao SEMASA um ponto com servidor presente e tomada para o primeiro teste em campo |
| OP2 | Validar as leituras com a rede de monitoramento da Defesa Civil | 50% | Alto | A Defesa Civil publica os dados da Rede Cidadã de Monitoramento Climático (DEFESA CIVIL DE SANTO ANDRÉ, [s.d.]) e reconhece que uma estação não capta microclimas (DIÁRIO DO GRANDE ABC, 2026c) | Comparar as leituras do dispositivo com a estação mais próxima para calibrar o sensor e medir a efetividade do refúgio |
| OP3 | Escalar a solução para outros refúgios e cidades | 30% | Muito alto | Santo André integra o Mutirão Global contra o Calor Extremo, que oferece apoio técnico e financiamento (SANTO ANDRÉ, 2025), e o Fundo Clima do BNDES financia sistemas municipais de monitoramento (BNDES, [s.d.]) | Documentar custo e resultado do protótipo para servir de base a uma expansão |
| OP4 | Ampliar o escopo com um mapa ou aplicativo para a população encontrar os refúgios | 50% | Moderado | O SEMASA indicou que a população precisa saber onde ficam os refúgios e quando funcionam (informação verbal)[^kickoff], e Barcelona já oferece mapa e lista dos seus refúgios (AJUNTAMENT DE BARCELONA, [s.d.]) | Registrar como evolução fora do MVP e propor um mapa dos refúgios a partir dos dispositivos cadastrados |

<div align="center"><sup>Fonte: Autoria própria.</sup></div>

&emsp;A OP4 não se confunde com o R10: o R10 trata de pedidos novos que surgem durante as sprints e ameaçam o prazo, e a OP4, de uma evolução planejada para depois do MVP. A OP4 virou escopo dos protótipos (Seção 3.4.6), e a Seção 3.1.6 foi revista: o aplicativo é opcional e nenhum dado da população é coletado.

&emsp;Como ganho, a matriz mostrou que as ameaças mais graves vêm do ambiente físico do refúgio (R1, R3, R5 e R11), da continuidade dos dados (R2 e R4) e do uso pela população (R6 e R8). Isso orienta as próximas sprints: instalar onde há servidor e tomada, proteger o sensor e o invólucro do sol, guardar as leituras quando a internet cair e manter a interface simples e sem dado pessoal. Do lado positivo, testar em um refúgio real (OP1) e validar as leituras com a Defesa Civil (OP2) são as oportunidades a buscar primeiro, porque fortalecem o protótipo antes de qualquer expansão (OP3 e OP4).

### <a name="s3-1-6"></a>3.1.6. Política de Privacidade de acordo com a LGPD (sprint 1)	

&emsp;A Política de Privacidade informa aos servidores do SEMASA e à população quais dados a solução trata, para quê e como eles são protegidos, como exige a LGPD do poder público (BRASIL, 2018). Para o parceiro, ela mostra que o monitoramento dos refúgios cumpre a restrição do TAPI de não identificar usuários (SEMASA, 2026a).

#### <a name="s3-1-6-1"></a>3.1.6.1 Informações gerais sobre a empresa / organização

&emsp;O controlador dos dados é o Serviço Municipal de Saneamento Ambiental de Santo André (SEMASA), autarquia vinculada à administração municipal, com sede na Avenida José Caballero, 143, Centro, Santo André (SP), CEP 09040-210 (SEMASA, [s.d.]a). A política vale para a solução de monitoramento dos refúgios climáticos: o dispositivo instalado em cada refúgio, o painel de gestão usado pelos servidores e o aplicativo opcional da população.

&emsp;A equipe do grupo e o Inteli participam do desenvolvimento do protótipo como parte do módulo 4 do curso. Eles não operam o painel nem decidem sobre o tratamento dos dados, que cabe ao SEMASA como controlador. Esta política não define se a equipe acessa o banco de dados durante o desenvolvimento; essa definição cabe ao SEMASA.

#### <a name="s3-1-6-2"></a>3.1.6.2 Informações sobre o tratamento de dados

&emsp;Como ente público, o SEMASA trata os dados para executar a política de enfrentamento ao calor extremo, com base no art. 7º, inciso III, e no art. 23 da LGPD, sem depender de consentimento (BRASIL, 2018). O tratamento segue os princípios da finalidade e da necessidade do art. 6º da mesma lei: só se tratam os dados indispensáveis ao controle de acesso ao painel, e o dispositivo não coleta dado pessoal. O aplicativo da população também não envia dado ao SEMASA: a posição que ele usa fica só no aparelho de quem o usa.

#### <a name="s3-1-6-3"></a>3.1.6.3 Quais são os dados coletados

&emsp;A solução foi desenhada para não coletar dado pessoal no dispositivo nem no aplicativo da população, como pede o TAPI (SEMASA, 2026a). A **Tabela 3** mapeia os dados de cada parte da solução. Os únicos dados pessoais, ou seja, informações ligadas a uma pessoa identificada ou identificável (BRASIL, 2018), ficam no painel de gestão: o login dos servidores do SEMASA, o cookie de sessão e os registros de acesso, que incluem o endereço IP, um dado que o servidor registra sozinho e que o usuário não informa. A solução não coleta a localização das pessoas que usam o refúgio (RN18). Nenhum dado da população é coletado pelo SEMASA nem pela solução: os únicos dados coletados são os dos servidores do SEMASA no painel de gestão, que pede e-mail e senha. A única parte fora do controle do SEMASA é o mapa do aplicativo, que pede as imagens ao OpenStreetMap, um serviço de terceiros: ele recebe o endereço IP e a área mostrada no mapa, nunca as coordenadas da pessoa (3.1.6.9). A sinalização no próprio dispositivo não coleta dado. O aplicativo da população é opcional: tudo funciona sem ele, e ele existe para orientar quem quiser achar o refúgio mais próximo. Para ordenar os refúgios por distância, ele pode usar a posição do aparelho, mas só depois de a pessoa permitir, uma única vez por tentativa e com precisão baixa, e essa posição fica apenas na memória do aplicativo: o SEMASA não a recebe, não a guarda e não a registra (RN25). Quem não quiser compartilhar a localização escolhe o bairro em uma lista, e o bairro também fica só na memória do aplicativo (RN26).

<div align="center"><sub>Tabela 3 – Mapa dos dados tratados pela solução</sub></div>

| Parte da solução | Dado | Dado pessoal? | Origem | Finalidade | Armazenamento | Retenção |
|---|---|:---:|---|---|---|---|
| Dispositivo | Temperatura, umidade, data e hora, identificador do dispositivo e local do refúgio | Não | Sensor | Informar o conforto térmico e formar o histórico do refúgio | Banco PostgreSQL no Supabase (nuvem) | Enquanto durar o programa (dado ambiental) |
| Painel de gestão | Nome, e-mail institucional, senha armazenada com hash, token de sessão e registros de acesso, com endereço IP | Sim | Cadastro feito pelo SEMASA (a administração informa a senha inicial, que o servidor troca no primeiro acesso) e acesso do servidor ao painel; o endereço IP é registrado automaticamente | Controle de acesso e auditoria | Banco PostgreSQL e serviço de login do Supabase (nuvem); o token fica só na aba do navegador | Cadastro: enquanto durar o vínculo do servidor; token de sessão: até fechar a aba; registros de acesso: 6 meses, prazo de referência do Marco Civil da Internet (BRASIL, 2014) |
| Aplicativo da população (opcional) | Posição do aparelho, arredondada para cerca de 100 m, ou bairro escolhido | Não é coletado: fica só no aparelho | A própria pessoa, depois de permitir a localização ou ao escolher o bairro | Ordenar os refúgios por distância | Só na memória do aplicativo, no aparelho de quem o usa; não vai para o servidor | Até a pessoa fechar o aplicativo |
| Mapa do aplicativo (OpenStreetMap, serviço de terceiros) | Endereço IP e área mostrada no mapa, nunca as coordenadas da pessoa | Sim, o endereço IP | Pedido das imagens do mapa feito pelo aplicativo e recebido pelo OpenStreetMap, sem passar pelo SEMASA | Mostrar o mapa | Com o terceiro, fora do controle do SEMASA | Definida pelo terceiro |

<div align="center"><sup>Fonte: Autoria própria.</sup></div>

&emsp;Com esse mapa, a política se limita aos dados de acesso dos servidores ao painel, sob controle do SEMASA. A posição e o bairro do aplicativo ficam no aparelho da pessoa e não chegam ao SEMASA. O mapa do aplicativo é a única parte que fala com um terceiro, o OpenStreetMap, que recebe o endereço IP e a área mostrada, nunca as coordenadas da pessoa. As subseções seguintes partem da **Tabela 3**.

#### <a name="s3-1-6-4"></a>3.1.6.4 Onde os dados são coletados 

&emsp;Os dados ambientais são coletados pelos sensores do dispositivo, no próprio refúgio. Os dados pessoais têm duas origens: o cadastro dos servidores, feito pelo SEMASA, e o acesso de cada servidor ao painel, que gera o cookie de sessão e os registros de acesso (**Tabela 3**). O SEMASA não coleta dado da população que usa o refúgio: no aplicativo, a posição e o bairro são lidos ou escolhidos no próprio aparelho, depois de a pessoa permitir ou escolher, e não são enviados.

#### <a name="s3-1-6-5"></a>3.1.6.5 Para quais finalidades os dados serão utilizadas

&emsp;Os dados ambientais servem para informar o conforto térmico no refúgio, formar o histórico de cada ponto e medir a efetividade dos refúgios. Os dados dos servidores servem apenas para controlar o acesso ao painel e auditar o seu uso. A posição e o bairro do aplicativo servem apenas para ordenar os refúgios por distância, no aparelho de quem os usa. Nenhum dado é usado para publicidade, venda ou criação de perfil de pessoas.

#### <a name="s3-1-6-6"></a>3.1.6.6 Onde os dados ficam armazenados 

&emsp;Os dados ficam em um banco de dados PostgreSQL hospedado no **Supabase**, um provedor de nuvem, sob controle do SEMASA e com acesso restrito aos servidores cadastrados. O Supabase é o provedor do MVP, e o projeto está hospedado na região us-east-2 (Ohio, Estados Unidos). Por isso, os dados dos servidores (nome, e-mail institucional, senha em hash e registros de acesso) passam por **transferência internacional de dados** (art. 33 da LGPD). Os dados ambientais dos refúgios, que não são pessoais, ficam no mesmo servidor. A base legal da transferência e as garantias exigidas (por exemplo, cláusulas contratuais padrão, conforme a regulamentação da ANPD) serão definidas com o SEMASA, e a hospedagem definitiva e a região serão confirmadas na arquitetura da solução (Seção 3.3.5), podendo migrar para uma região no Brasil. A posição e o bairro do aplicativo não ficam nesse servidor: ficam só na memória do aplicativo, no aparelho da pessoa.

#### <a name="s3-1-6-7"></a>3.1.6.7 Qual o período de armazenamento dos dados (retenção)

&emsp;Cada tipo de dado tem um prazo próprio (**Tabela 3**): o histórico ambiental, que não é dado pessoal, é mantido enquanto durar o programa; o cadastro do servidor, enquanto durar o vínculo; o cookie de sessão, até o fim da sessão; e os registros de acesso, por 6 meses, prazo usado como referência a partir do Marco Civil da Internet (BRASIL, 2014). Ao fim desses prazos, os dados pessoais são eliminados, como determina o art. 16 da LGPD (BRASIL, 2018). A posição e o bairro do aplicativo não têm prazo de retenção, porque não são guardados: somem quando a pessoa fecha o aplicativo.

#### <a name="s3-1-6-8"></a>3.1.6.8 Uso de cookies e/ou tecnologias semelhantes

&emsp;A sinalização no próprio dispositivo não usa cookies, e o aplicativo da população também não usa cookies nem grava dado da pessoa no navegador ou no aparelho: a única coisa que ele guarda no aparelho é a última lista de refúgios recebida (dado público e ambiental, sem a posição), para mostrar o último dado, como não confirmado, quando falta conexão. O painel de gestão não usa cookie: o token da sessão do servidor fica no armazenamento temporário da aba do navegador (`sessionStorage`), estritamente necessário para manter o servidor autenticado, próprio da solução e apagado ao fechar a aba, na classificação do guia da ANPD (AUTORIDADE NACIONAL DE PROTEÇÃO DE DADOS, 2022). Não há cookies de publicidade, de análise de navegação ou de terceiros.

#### <a name="s3-1-6-9"></a>3.1.6.9 Com quem esses dados são compartilhados (parceiros, fornecedores, subcontratados)

&emsp;Os dados pessoais dos servidores não são vendidos nem cedidos. Eles só passam pelo Supabase, o provedor de nuvem que hospeda a solução e o serviço de login do painel, como operador, que trata os dados segundo as instruções do SEMASA (BRASIL, 2018), ou são entregues por exigência legal ou ordem judicial. Os dados ambientais, que não são pessoais, podem ser compartilhados com a Defesa Civil e publicados para a população. O mapa do aplicativo carrega as imagens do OpenStreetMap, um serviço de terceiros: o pedido das imagens revela a esse serviço a área mostrada no mapa e o endereço IP de quem usa o aplicativo, mas não as coordenadas da pessoa, e esses dados ficam com o terceiro, fora do controle do SEMASA. Essa é uma limitação conhecida, e enquadrar o mapa só nos refúgios fica como alternativa a avaliar pelo grupo.

#### <a name="s3-1-6-10"></a>3.1.6.10 Informações sobre medidas de segurança adotadas pela empresa

&emsp;Como exige o art. 46 da LGPD (BRASIL, 2018), a solução adota senha armazenada com hash, acesso ao painel restrito a servidores cadastrados, chave própria para cada dispositivo enviar dados e registro de acessos para auditoria. O painel e o aplicativo leem o banco por HTTPS, que cifra a comunicação. A ligação MQTT entre o dispositivo e o servidor ainda não é cifrada no protótipo, e o servidor já aceita a cifra (TLS) quando recebe os certificados, como descreve a Seção 3.3.6. Essa ligação leva apenas dados ambientais e a chave do dispositivo, e não dados pessoais.

&emsp;Em caso de incidente de segurança que possa causar risco ou dano relevante aos titulares, o SEMASA comunica o fato à ANPD e aos titulares afetados, no prazo definido pela ANPD, com a descrição dos dados afetados, das medidas adotadas e dos riscos envolvidos (BRASIL, 2018, art. 48).

#### <a name="s3-1-6-11"></a>3.1.6.11 Orientações sobre como a empresa/organização atende aos direitos dos usuários

&emsp;O SEMASA garante aos titulares, que aqui são os servidores cadastrados no painel, os direitos do art. 18 da LGPD: confirmação de que há tratamento, acesso aos dados, correção, anonimização, bloqueio ou eliminação de dados desnecessários ou excessivos, portabilidade e informação sobre com quem os dados são compartilhados (BRASIL, 2018). Os direitos ligados ao consentimento, como a revogação, não se aplicam, porque o tratamento se baseia na execução de política pública, e não no consentimento. Como o SEMASA não recebe nem guarda dado de quem usa o refúgio ou o aplicativo, não há dado dela a consultar ou corrigir.

#### <a name="s3-1-6-12"></a>3.1.6.12 Informações sobre como o titular de dados pode solicitar e exercer os seus direitos

&emsp;O titular faz a solicitação pelos canais de atendimento da Prefeitura de Santo André: o e-mail psanotifica@santoandre.sp.gov.br, o telefone 156 ou 0800 019 19 44 e a Ouvidoria da Cidade (SANTO ANDRÉ, [2026]). O pedido deve identificar o servidor e o direito que ele quer exercer.

#### <a name="s3-1-6-13"></a>3.1.6.13 Informações de contato do Data Protection Officer (DPO) ou encarregado de proteção de dados da organização

&emsp;A LGPD exige que o controlador indique um encarregado e divulgue publicamente a identidade e o contato dele (BRASIL, 2018). Hoje nem o portal do SEMASA nem o da Prefeitura apresentam um encarregado (SANTO ANDRÉ, [2026]; SEMASA, [s.d.]a). Até essa indicação, as solicitações seguem os canais da subseção 3.1.6.12, e a publicação do encarregado fica como recomendação do grupo ao SEMASA.


### <a name="s3-1-7"></a>3.1.7. Bill of Material (BOM) (sprint 1)
Esta BOM descreve a composição de uma unidade do Sistema de IoT Semasa. A estrutura segue as orientações para listas de materiais (MONTEIRO, 2026): produto final, subconjuntos intermediários e componentes, identificados por código, descrição, unidade, quantidade e especificações. Os níveis 0, 1 e 2 representam, respectivamente, o produto final, os subconjuntos e seus componentes.

A **Tabela 4**, da configuração base, apresenta as quantidades necessárias para montar **uma unidade** do produto final. Linhas de subconjuntos organizam a hierarquia; os custos consolidados consideram apenas os componentes da configuração base e não somam novamente os níveis-pai. Preços e fontes foram consultados em 22/10/2026, exceto o do display OLED, consultado em 11/11/2026, o da chave KDC1101, consultado em 17/11/2026, os do suporte 18650 de 2 células e da fonte de 5 V, consultados em 16/12/2026, e o do sensor AHT10, consultado em 15/12/2026; frete e mão de obra de montagem não estão incluídos.

O subtotal conhecido da configuração base é **R&#36;&nbsp;278,47**, já incluindo o módulo LoRa conectado à ESP32-S3. Três itens aguardam cotação: a PCB personalizada, a fiação/terminais e as duas células de lítio 18650, que não vêm com o suporte. Portanto, o custo completo da configuração base permanece **a cotar**. Os itens de expansão ainda fora da configuração base estão discriminados separadamente na tabela de opcionais.

Os botões presentes no Wokwi são controles de teste da simulação da Sprint 1 (Seção 3.4.1). Eles não foram incluídos na BOM por não integrarem a configuração física considerada nesta lista.

O sensor de temperatura e umidade da configuração base passou a ser o AHT10, ligado por I²C, no lugar do DHT22 usado no Wokwi (Seção 3.4.1). O DHT22 saiu da BOM, e o código SEM-112 deixou de ser usado. O display OLED 0,96″ I²C 128×64, módulo GM009605 v4.3 com controlador SSD1306, entrou na BOM porque faz parte da montagem física da Seção 3.4.2. O resistor pull-up de 10 kΩ (SEM-104), previsto para o DHT22, também saiu da BOM. Na montagem física, o AHT10 está ligado direto ao barramento I²C, sem resistor externo (Tabelas 28 e 29), e respondeu nos casos CT11 e CT17 da Seção 3.4.2. Se o módulo AHT10 comprado para a PCB não trouxer pull-up nas linhas SDA e SCL, o resistor volta à lista.

O display TFT SPI de 2,8″ saiu da configuração base e passou para a Tabela 5 como expansão em avaliação (OPC-104). Ele seria uma alternativa ao OLED (SEM-116) da montagem física, e não um segundo display da mesma unidade, e depende da confirmação do controlador, da compatibilidade e da viabilidade de integração. Por isso, o seu custo não entra no subtotal base. No Wokwi foi usado um LCD I²C 20×4 por ser o modelo disponível no simulador. Ele permite demonstrar a interface durante os testes, mas não define o display da configuração física.

A configuração completa prevê duas formas de alimentação, ainda como proposta de projeto. Pela rede, a fonte de 5 V (WHZ Led, 2 A), do tipo carregador de parede, liga direto na tomada por dois pinos e entrega 5 V por um cabo com plugue P4, que encaixa no conector DC (PRT-110). Pela bateria, duas células 18650 em série (cerca de 8 V; 7,9 V na prática) passam pelo módulo step-down LM2596 (SEM-109), que baixa a tensão para 5 V, e pelo diodo 1N4007. A chave seletora, ligada ao módulo X801 no esquema v4, escolhe a fonte em uso, e essa ligação ainda não foi testada na montagem; até essa confirmação, a alimentação por rede e bateria não deve ser tratada como configuração operacional. As baterias não são recarregadas no dispositivo: quando acabam, uma pessoa as troca por células carregadas, e as usadas são recarregadas à parte. Um sistema que recarregue as células no próprio dispositivo, por exemplo com painéis solares, fica como melhoria futura.

<div align="center"><sub>Tabela 4 – BOM da configuração base do Sistema de IoT Semasa</sub></div>

| Escopo | Nível | Código | Item pai | Descrição do item | Qtd. por unidade do pai | Unid. | Especificações / atributos | Custo unitário | Total por unidade | Fornecedor / fonte |
|---|---:|---|---|---|---:|---|---|---:|---:|---|
| Base | 0 | SEM-001 | — | Sistema de IoT Semasa (produto final) | 1 | projeto | Uma unidade montada. Custo completo depende das cotações pendentes. | — | A cotar | — |
| Base | 1 | SEM-100 | SEM-001 | Placa eletrônica montada e periféricos | 1 | conjunto | Subconjunto intermediário; componentes SEM-101 a SEM-116, sem os códigos SEM-104, SEM-110 e SEM-112, que deixaram de ser usados, e sem o SEM-113, que passou para a Tabela 5 como OPC-104. Subtotal conhecido dos filhos: R&#36;&nbsp;194,09. | — | — | — |
| Base | 2 | SEM-101 | SEM-100 | PCB personalizada | 1 | un. | FR-4, 2 camadas, 1,6 mm; placa nua. Dimensões e lote a definir após o layout. | A cotar | A cotar | [Circuibras](https://circuibras.com.br/faq-perguntas-frequentes/) |
| Base | 2 | SEM-102 | SEM-100 | ESP32-S3 DevKitC-1 N16R8 | 1 | un. | Placa com Wi-Fi e Bluetooth, sem LoRa integrado. Revisar pinout e GPIOs 35–37 no layout final. | R&#36;&nbsp;65,48 | R&#36;&nbsp;65,48 | [Usinainfo](https://www.usinainfo.com.br/esp32/esp32-s3-devkitc-1-n16r8-16mb-flash-com-wifi-e-bluetooth-com-usb-c-9361.html) (USINAINFO, [s.d.]a) |
| Base | 2 | SEM-103 | SEM-100 | Resistor 220 Ω, ¼ W | 3 | un. | Um resistor para cada LED indicado no esquema. | R&#36;&nbsp;0,09 | R&#36;&nbsp;0,27 | [MakerHero](https://www.makerhero.com/produto/resistor-220%CF%89-1-4w/) (MAKERHERO, [s.d.]c) |
| Base | 2 | SEM-105 | SEM-100 | Barra de soquete fêmea 1×40, passo 2,54 mm | 2 | barras | Soquetes para ESP32, display e sensor, conforme o layout. | R&#36;&nbsp;1,40 | R&#36;&nbsp;2,80 | [Eletrogate](https://www.eletrogate.com/barra-de-pinos-femea-1x40-180) (ELETROGATE, [s.d.]b) |
| Base | 2 | SEM-106 | SEM-100 | Barra de pinos macho 1×40, passo 2,54 mm | 1 | barra | Para conexões soldadas entre módulos e PCB quando os pinos não vierem com os módulos. | R&#36;&nbsp;0,80 | R&#36;&nbsp;0,80 | [Eletrogate](https://www.eletrogate.com/barra-de-pinos) (ELETROGATE, [s.d.]a) |
| Base | 2 | SEM-107 | SEM-100 | Borne KRE de 2 vias, passo 5 mm | 3 | un. | Premissa para entrada 5 V, bateria 18650 e interruptor ON/OFF. | R&#36;&nbsp;0,80 | R&#36;&nbsp;2,40 | [Eletrogate](https://www.eletrogate.com/conector-borne-kre-2-vias) (ELETROGATE, [s.d.]c) |
| Base | 2 | SEM-108 | SEM-100 | Borne KRE de 3 vias, passo 5 mm | 1 | un. | Premissa para conexão da chave seletora de alimentação. | R&#36;&nbsp;1,20 | R&#36;&nbsp;1,20 | [Eletrogate](https://www.eletrogate.com/conector-borne-kre-3-vias) (ELETROGATE, [s.d.]d) |
| Base | 2 | SEM-109 | SEM-100 | Módulo step-down LM2596, ajustável | 1 | un. | Reduz as duas baterias 18650 em série (cerca de 8 V; 7,9 V na prática) para 5 V na linha da bateria, como no protótipo atual. O potenciômetro precisa ser ajustado para 5 V antes de ligar. | R&#36;&nbsp;13,89 | R&#36;&nbsp;13,89 | [Dr. Eletrônico](https://www.dreletronico.com.br/produto/modulo-regulador-de-tensao-step-down-lm2596/) (DR. ELETRÔNICO, [s.d.]) |
| Base | 2 | SEM-111 | SEM-100 | LED difuso de 5 mm: vermelho, amarelo e verde | 3 | un. | Um LED de cada cor, conforme definido pelo grupo. | R&#36;&nbsp;0,15 | R&#36;&nbsp;0,45 | [Eletrogate](https://www.eletrogate.com/led) (ELETROGATE, [s.d.]h) |
| Base | 2 | SEM-114 | SEM-100 | Módulo transceptor LoRa SX1276 de 915 MHz com antena, interface SPI | 1 | un. | Acessório de comunicação da ESP32-S3 existente; não substitui a placa. Alimentação entre 1,8 e 3,7 V; conferir pinagem, montagem, GPIOs disponíveis e homologação Anatel antes da operação. | R&#36;&nbsp;69,90 | R&#36;&nbsp;69,90 | [Smart Kits](https://www.smartkits.com.br/modulo-transceptor-lora-915mhz-sx1276-com-antena) (SMART KITS, [s.d.]b); [Anatel — base legal](https://www.gov.br/anatel/pt-br/regulado/certificacao-de-produtos/base-legal) (ANATEL, 2020) |
| Base | 2 | SEM-115 | SEM-100 | Sensor de temperatura e umidade digital I²C AHT10 | 1 | un. | Sensor da configuração base, no lugar do DHT22. Mede temperatura e umidade relativa por I²C, endereço 0x38, com lógica de 3,3 V compatível com a ESP32-S3 (Seção 3.4.2). | R&#36;&nbsp;11,90 | R&#36;&nbsp;11,90 | [Smart Kits](https://www.smartkits.com.br/modulo-sensor-de-temperatura-e-umidade-de-alta-precisao-aht10) (SMART KITS, [s.d.]a) |
| Base | 2 | SEM-116 | SEM-100 | Display OLED 0,96″ I²C 128×64, módulo GM009605 v4.3 (SSD1306) | 1 | un. | Display da montagem física (Seção 3.4.2), com interface I²C e endereço 0x3C ou 0x3D. Preço de tabela; a loja oferece R&#36;&nbsp;23,75 à vista no Pix. | R&#36;&nbsp;25,00 | R&#36;&nbsp;25,00 | [Achei Componentes](https://www.acheicomponentes.com.br/display/display-oled-0-96-i2c-128x64-branco-4-pinos) (ACHEI COMPONENTES, [s.d.]) |
| Base | 1 | SEM-200 | SEM-001 | Alimentação e comandos do painel | 1 | conjunto | Subconjunto intermediário; componentes SEM-201 a SEM-212, sem os códigos SEM-202, SEM-203, SEM-204, SEM-205 e SEM-211, que deixaram de ser usados. Subtotal conhecido dos filhos: R&#36;&nbsp;39,57, sem as células SEM-212, a cotar. | — | — | — |
| Base | 2 | SEM-201 | SEM-200 | Fonte chaveada bivolt de 5 V / 2 A, WHZ Led | 1 | un. | Alimentação pela rede, a 5 V direto, sem conversor (o step-down só serve à bateria). Preço de referência de uma fonte 5 V / 2 A bivolt equivalente, porque a loja da peça WHZ Led do protótipo não está registrada; à vista no Pix, R&#36;&nbsp;23,83. Confirmar modelo, plugue e dimensões. | R&#36;&nbsp;24,57 | R&#36;&nbsp;24,57 | [Eletro Parts](https://www.eletropartscomponentes.com.br/produto/fonte-5v-2a/) (ELETRO PARTS, [s.d.]) |
| Base | 2 | SEM-206 | SEM-200 | Chave seletora SPDT ON–ON, MTS-102 | 1 | un. | Seleção manual entre as fontes de alimentação. | R&#36;&nbsp;3,20 | R&#36;&nbsp;3,20 | [Mult Comercial](https://www.multcomercial.com.br/chave-alavanca-com-3-terminais-liga-liga-mts-102.html) (MULT COMERCIAL, [s.d.]) |
| Base | 2 | SEM-207 | SEM-200 | Chave geral ON–OFF, KCD11-101 | 1 | un. | Liga e desliga a alimentação do dispositivo. | R&#36;&nbsp;1,00 | R&#36;&nbsp;1,00 | [Eletrogate](https://www.eletrogate.com/mini-chave-gangorra-2-terminais) (ELETROGATE, [s.d.]i) |
| Base | 2 | SEM-208 | SEM-200 | Fiação interna e terminais para alimentação e painel | 1 | lote | Bitola, comprimentos, terminais e proteção da entrada de rede precisam ser especificados; não é um kit de jumpers. | A cotar | A cotar | A definir |
| Base | 2 | SEM-209 | SEM-200 | Suporte para baterias 18650, 2 células | 1 | un. | Aloja as duas células de lítio 18650 em série do protótipo (células não incluídas; ver SEM-212). Preço da variante de 2 baterias. | R&#36;&nbsp;8,90 | R&#36;&nbsp;8,90 | [MakerHero](https://www.makerhero.com/produto/suporte-bateria-18650/) (MAKERHERO, [s.d.]d) |
| Base | 2 | SEM-210 | SEM-200 | Chave liga-desliga 10 A, KDC1101 | 1 | un. | Liga e desliga a alimentação por bateria. Preço de tabela; à vista no Pix, R&#36;&nbsp;1,80. | R&#36;&nbsp;1,90 | R&#36;&nbsp;1,90 | [MakerHero](https://www.makerhero.com/produto/chave-liga-desliga-10a/) (MAKERHERO, [s.d.]a) |
| Base | 2 | SEM-212 | SEM-200 | Célula de lítio 18650 recarregável | 2 | un. | Duas células em série, como no protótipo. Não vêm com o suporte SEM-209. Item pendente de cotação: definir capacidade, proteção e fornecedor. | A cotar | A cotar | A definir |
| Base | 1 | SEM-300 | SEM-001 | Gabinete e fixação | 1 | conjunto | Subconjunto intermediário com duas alternativas de gabinete, que não se somam: caixa Patola com espaçadores e parafusos (SEM-301 a SEM-303, R&#36;&nbsp;44,81, entram no total) ou case de MDF do protótipo (SEM-304 e SEM-305, R&#36;&nbsp;11,10, fora do total). | — | — | — |
| Base | 2 | SEM-301 | SEM-300 | Caixa ABS Patola PB-114 | 1 | un. | Referência para implementação em escala real, 148 × 97 × 55 mm; material/modelo não obrigatório. Alternativa de gabinete para a escala real; entra no total da configuração base. O protótipo usa o case de MDF (SEM-304 e SEM-305). | R&#36;&nbsp;33,00 | R&#36;&nbsp;33,00 | [Só Tudo](https://www.sotudo.com.br/produto/caixa-patola-pb-114) (SÓ TUDO, [s.d.]) |
| Base | 2 | SEM-302 | SEM-300 | Espaçadores sextavados de nylon M3 × 10 mm, kit com 10 | 1 | kit | Estimativa para quatro pontos de fixação da placa na caixa Patola. No protótipo, a placa é presa com abraçadeiras (SEM-305). | R&#36;&nbsp;6,91 | R&#36;&nbsp;6,91 | [Usinainfo](https://www.usinainfo.com.br/espacador-plastico-m3/espacador-plastico-sextavado-em-nylon-m3-x-10mm-pcb-femea-x-femea-kit-com-10-unidades-5375.html) (USINAINFO, [s.d.]b) |
| Base | 2 | SEM-303 | SEM-300 | Parafusos Phillips de nylon M3 × 6 mm, kit com 10 | 1 | kit | Estimativa de oito parafusos para os quatro espaçadores, que o protótipo não usa (ver SEM-302). | R&#36;&nbsp;4,90 | R&#36;&nbsp;4,90 | [MakerHero](https://www.makerhero.com/produto/kit-de-parafusos-phillips-m3-de-nylon-6mm/) (MAKERHERO, [s.d.]b) |
| Alternativa | 2 | SEM-304 | SEM-300 | Chapa de MDF cru 3 mm, 40 × 60 cm | 1 | un. | Alternativa de gabinete do protótipo, fora do total da configuração base (substitui SEM-301 a SEM-303). Material do case: 11 peças com encaixe, cortadas e gravadas a partir do arquivo DXF, com área líquida de cerca de 0,125 m². As peças foram cortadas pelo laboratório do Inteli, que não registrou quantas chapas gastou; a estimativa de uma chapa por unidade vem da área das peças. Vendida em kit de 10 por R&#36;&nbsp;68,00, e o custo unitário é o rateio do kit. Frete não incluído. No protótipo, o MDF foi cedido pelo laboratório do Inteli, sem custo para o grupo. | R&#36;&nbsp;6,80 | R&#36;&nbsp;6,80 | [MadeiraMadeira](https://www.madeiramadeira.com.br/chapa-mdf-cru-3mm-placa-40x60cm-tacolado-10-unidades-117189716.html) (MADEIRAMADEIRA, [s.d.]) |
| Alternativa | 2 | SEM-305 | SEM-300 | Abraçadeiras de nylon tipo enforca-gato, 2,5 × 100 mm, pacote com 100 | 1 | pacote | Alternativa do protótipo, fora do total (junto com SEM-304). Prendem a placa e os módulos ao case, passando pelos furos do MDF. A quantidade usada não foi contada; um pacote é estimativa. Preço de tabela; à vista no Pix, R&#36;&nbsp;4,09. Frete não incluído. | R&#36;&nbsp;4,30 | R&#36;&nbsp;4,30 | [Unicaserv](https://www.unicaserv.com.br/infra-estrutura/abracadeiras/abracadeira-de-nylon-2-5mm-x-100mm-branca-cento) (UNICASERV, [s.d.]) |
| **Base** | — | — | — | **TOTAL CONHECIDO DA CONFIGURAÇÃO BASE** | — | — | Soma dos itens base com preço definido; PCB, fiação/terminais e células 18650 ainda aguardam cotação. | — | **R&#36;&nbsp;278,47** | — |

<div align="center"><sup>Fonte: Elaborado pelos autores (2026), com base nas fontes de preço indicadas na tabela.</sup></div>

Os componentes que não integram a configuração base, as expansões ainda em avaliação e os itens do protótipo de bancada que a BOM base não traz estão na **Tabela 5**, a seguir. Seus custos não estão somados ao subtotal base.

<div align="center"><sub>Tabela 5 – Itens opcionais, expansões avaliadas e itens do protótipo de bancada fora da BOM base</sub></div>

| Código | Item opcional / expansão | Qtd. | Unid. | Especificações / relação com a base | Custo unitário | Total | Fornecedor / fonte |
|---|---|---:|---|---|---:|---:|---|
| OPC-101 | Módulo BME280 I²C 5 V | 1 | un. | Componente físico disponível ao grupo e mantido como expansão em avaliação; mede temperatura, umidade relativa e pressão atmosférica. A integração depende de validação do módulo, da interface e do firmware. | R&#36;&nbsp;37,90 | R&#36;&nbsp;37,90 | [Smart Kits](https://www.smartkits.com.br/sensores/barometrico-pressao) (SMART KITS, [s.d.]c) |
| OPC-102 | Receptor GPS/GNSS GY-NEO6MV2 | 1 | un. | Possível geolocalização; depende da definição da função e integração futura. | R&#36;&nbsp;49,99 | R&#36;&nbsp;49,99 | [Casa da Robótica](https://www.casadarobotica.com/modulo-gps-ublox-gy-gps6mv2-gyneo6mv2-arduino-drone-pic-esp) (CASA DA ROBÓTICA, [s.d.]) |
| OPC-103 | Sensor de vazão YF-S201 | 1 | un. | Expansão para ponto de hidratação; depende de requisitos, instalação hidráulica e validação da interface. Preço no Pix. | R&#36;&nbsp;35,14 | R&#36;&nbsp;35,14 | [BR Eletrônica](https://www.breletronica.com.br/sensor-hall-fluxo-vazao-agua-yf-s201-12-30lm) (BR ELETRÔNICA, [s.d.]) |
| OPC-104 | Display TFT SPI de 2,8″ | 1 | un. | Antigo SEM-113, retirado da configuração base. Alternativa em avaliação ao OLED (SEM-116), e não display adicional; confirmar controlador, compatibilidade e viabilidade antes da compra. | R&#36;&nbsp;99,00 | R&#36;&nbsp;99,00 | [Curto Circuito](https://curtocircuito.com.br/display-tft-2-8-spi-touch-screen-st7735.html) (CURTO CIRCUITO, [s.d.]) |
| — | **TOTAL DOS ITENS OPCIONAIS** | — | — | Soma dos quatro componentes opcionais listados. | — | **R&#36;&nbsp;222,03** | — |
| PRT-101 | Placa ESP32 DevKit com módulo ESP-32U | 1 | un. | Placa usada na montagem de bancada (item 1 da Tabela 1 do manual). A BOM base usa a ESP32-S3 (SEM-102). DevKitC V4 de 38 pinos com módulo ESP32-WROOM-32U e CP2102, sem antena. Preço no cartão; no Pix, R&#36;&nbsp;72,21. | R&#36;&nbsp;76,01 | R&#36;&nbsp;76,01 | [Usinainfo](https://www.usinainfo.com.br/esp32/esp32-wroom-32u-devkitc-v4-com-wifi-bluetooth-e-cp2102-7077.html) (USINAINFO, [s.d.]d) |
| PRT-102 | Display LCD 16×2 com backlight azul e módulo I²C | 1 | un. | Tela LCD da montagem (item 4 do manual). Preço de tabela; à vista no Pix, R&#36;&nbsp;25,18. | R&#36;&nbsp;26,50 | R&#36;&nbsp;26,50 | [Eletrogate](https://www.eletrogate.com/display-lcd-16x2-i2c-backlight-azul) (ELETROGATE, [s.d.]e) |
| PRT-103 | Protoboard de 830 pontos | 2 | un. | Duas unidades de tamanho completo (item 8 do manual). Preço no cartão; no Pix, R&#36;&nbsp;12,79 cada. | R&#36;&nbsp;13,46 | R&#36;&nbsp;26,92 | [Usinainfo](https://www.usinainfo.com.br/protoboard/protoboard-830-pontos-para-montagem-de-projetos-3733.html) (USINAINFO, [s.d.]e) |
| PRT-104 | Jumpers macho-fêmea de 20 cm, kit com 40 | 1 | kit | Um dos dois tipos de fio jumper da montagem, que usa cerca de 20 fios no total (item 9 do manual). Preço de tabela; à vista no Pix, R&#36;&nbsp;9,40. | R&#36;&nbsp;9,90 | R&#36;&nbsp;9,90 | [Eletrogate](https://www.eletrogate.com/jumpers-macho-femea-40-unidades-de-20-cm) (ELETROGATE, [s.d.]f) |
| PRT-105 | Jumpers macho-macho | 1 | kit | Outro tipo de fio jumper da montagem (item 9 do manual). Preço de tabela; à vista no Pix, R&#36;&nbsp;9,40. | R&#36;&nbsp;9,90 | R&#36;&nbsp;9,90 | [Eletrogate](https://www.eletrogate.com/jumpers-macho-macho-40-unidades-de-20-cm) (ELETROGATE, [s.d.]g) |
| PRT-106 | Cabo micro-USB | 1 | un. | Alimenta a placa e permite gravar o programa (item 10 do manual). Cabo de 1 m; o modelo do protótipo não está registrado. À vista no Pix, R&#36;&nbsp;13,61. | R&#36;&nbsp;14,03 | R&#36;&nbsp;14,03 | [Eletro Parts](https://www.eletropartscomponentes.com.br/produto/cabo-micro-usb-tipo-v8/) (ELETRO PARTS, [s.d.]) |
| PRT-107 | Antena Wi-Fi de 2,4 GHz com conector SMA e cabo para a placa | 1 | un. | Haste ligada ao conector de antena da placa (item 15 do manual). Antena de 3 dBi com conector SMA e cabo IPEX/U.FL de cerca de 15 cm; o modelo do protótipo não está registrado. À vista no Pix, R&#36;&nbsp;11,30. | R&#36;&nbsp;11,90 | R&#36;&nbsp;11,90 | [Bit Maker](https://www.bitmaker.com.br/antena-externa-wifi-2-4ghz-3dbi-para-esp32-esp8266) (BIT MAKER, [s.d.]) |
| PRT-108 | Botão táctil 6 × 6 × 6 mm | 2 | un. | Botões de envio e de reinício (item 19 do manual). O modelo do protótipo não está registrado; o preço é o de um botão 6 × 6 × 6 mm de referência. À vista no Pix, R&#36;&nbsp;0,21. | R&#36;&nbsp;0,22 | R&#36;&nbsp;0,44 | [Eletrogate](https://www.eletrogate.com/push-button-chave-tactil-6x6x6mm) (ELETROGATE, [s.d.]k) |
| PRT-109 | Sensor ultrassônico HC-SR04 | 1 | un. | Sensor de presença, encaixado na frente do case (item 20 do manual). Preço de tabela; à vista no Pix, R&#36;&nbsp;8,46. | R&#36;&nbsp;8,90 | R&#36;&nbsp;8,90 | [Eletrogate](https://www.eletrogate.com/modulo-sensor-de-distancia-ultrassonico-hc-sr04) (ELETROGATE, [s.d.]j) |
| PRT-110 | Jack P4 fêmea com borne a parafuso, 2,1 × 5,5 mm | 1 | un. | Entrada da energia da fonte (item 11 do manual). Preço no cartão; no Pix, R&#36;&nbsp;6,29. | R&#36;&nbsp;6,62 | R&#36;&nbsp;6,62 | [Usinainfo](https://www.usinainfo.com.br/conectores-e-adaptadores/jack-p4-femea-com-borne-a-parafuso-21x55mm-2843.html) (USINAINFO, [s.d.]c) |
| PRT-111 | Módulo regulador step-down LM2596 ajustável | 1 | un. | Reduz as duas baterias 18650 em série (cerca de 8 V; 7,9 V na prática) para 5 V na linha da bateria (item 14 do manual). Substitui o regulador WS78L05, que saiu do esquema em 16/12/2026. O preço é o do mesmo módulo da SEM-109, como referência: a loja do módulo do protótipo não está registrada. O potenciômetro precisa ser ajustado para 5 V antes de ligar. Preço de tabela; à vista no Pix, R&#36;&nbsp;12,50. | R&#36;&nbsp;13,89 | R&#36;&nbsp;13,89 | [Dr. Eletrônico](https://www.dreletronico.com.br/produto/modulo-regulador-de-tensao-step-down-lm2596/) (DR. ELETRÔNICO, [s.d.]) |
| PRT-112 | Diodo retificador 1N4007, 1 A / 1000 V | 1 | un. | Linha da bateria (item 13 do manual). Fica entre a saída do step-down e a entrada BAT+ do módulo X801, como no esquema v4, e é definitivo. Preço do pacote com 10 unidades, das quais o protótipo usa 1; à vista no Pix, R&#36;&nbsp;1,28. | R&#36;&nbsp;1,35 | R&#36;&nbsp;1,35 | [RoboCore](https://www.robocore.net/outros-componentes-eletronicos/diodo-1n4007) (ROBOCORE, [s.d.]) |
| — | **TOTAL DOS ITENS DO PROTÓTIPO DE BANCADA** | — | — | Soma dos doze itens, com preço e fonte lidos em 15/12/2026 (o PRT-111 e o PRT-112, em 16/12/2026). O PRT-111 usa o preço de um módulo do mesmo tipo, como referência. | — | **R&#36;&nbsp;206,36** | — |

<div align="center"><sup>Fonte: Elaborado pelos autores (2026), com base nas fontes de preço indicadas na tabela.</sup></div>

Os itens PRT são os da montagem de bancada e do case que a BOM base não traz, com os números da Tabela 1 do Manual de Instruções (Seção 1.1). O total deles, **R&#36;&nbsp;206,36**, soma os 12 itens da tabela e não está somado ao subtotal base nem aos totais dos opcionais.

O gabinete tem duas alternativas, que não se somam. A configuração base soma a caixa Patola com espaçadores e parafusos (SEM-301 a SEM-303, R&#36;&nbsp;44,81), referência para a escala real: **R&#36;&nbsp;278,47**. O protótipo usa o case de MDF com abraçadeiras (SEM-304 e SEM-305, R&#36;&nbsp;11,10) no lugar delas: **R&#36;&nbsp;244,76**.

Os quatro itens opcionais — BME280, GNSS, YF-S201 e TFT de 2,8″ — somam **R&#36;&nbsp;222,03**. Somados à configuração com caixa Patola, a referência de custo passa a **R&#36;&nbsp;500,50**; somados à do protótipo, a **R&#36;&nbsp;466,79**. Esses valores são um teto, porque contam o TFT junto com o OLED; se o TFT substituir o OLED (R&#36;&nbsp;25,00), ficam em **R&#36;&nbsp;475,50** e **R&#36;&nbsp;441,79**. Esses cenários não integram o subtotal da configuração base.

A fonte de 5 V (WHZ Led, 2 A) alimenta o dispositivo direto pela rede, e o módulo step-down LM2596 reduz as duas baterias 18650 em série, de cerca de 8 V, para 5 V. O modelo exato da fonte de 5 V (WHZ Led, 2 A) precisa ser confirmado no esquema atualizado. Confirmar também a separação elétrica entre rede e baixa tensão, o pinout da ESP32-S3, a autonomia da bateria e o encaixe dos componentes. Recortes e furos são operações de fabricação e não entram na BOM.
## <a name="s3-2"></a>3.2. Domínio de Fundamentos de Experiência de Usuário 

### <a name="s3-2-1"></a>3.2.1. Personas (sprint 1)	

&emsp;As personas representam os três perfis que usam a solução no dia a dia. Dona Cida procura o Ponto de Sombra durante uma onda de calor e lê a interface local do dispositivo; Alice Nunes acompanha os dados dos pontos no painel em nuvem do SEMASA; e Willy Moussa recebe os avisos de manutenção e de reabastecimento. As **Figuras 6, 7 e 8** apresentam as fichas. Nas fichas, os estados "bom", "atenção" e "perigo" da Dona Cida correspondem aos níveis confortável, atenção e grave do RF004. O aviso no celular do Willy e a exportação de dados da Alice não têm requisito funcional na Sprint 1: são desejos dos usuários, que o painel pode atender na evolução com o status e o destaque dos dispositivos (RF018 e RF019).

&emsp;A construção seguiu quatro etapas. Primeiro, o grupo reuniu as informações do TAPI e do projeto-piloto *Santo André contra o calor extremo* (SEMASA, 2026a, 2026b): os stakeholders, os grupos mais vulneráveis ao calor, os bairros prioritários e as restrições do projeto. Depois, sintetizou esse material em [`levantamento-personas.md`](outros/levantamento-personas.md). Ali, os seis stakeholders do TAPI foram avaliados e três foram escolhidos por usarem a solução diretamente; Defesa Civil, Secretaria de Saúde e equipe técnica ficaram de fora porque fornecem dados ou constroem o sistema, mas não o operam. Em seguida, o grupo definiu um template próprio com apresentação, informações demográficas, background, dores, necessidades e desejos, cenários de interação, interesses e hábitos, letramento digital e citações. Por fim, preencheu uma ficha por perfil. Dores, necessidades e desejos foram ordenados em três níveis de importância em relação ao calor extremo (crítica, importante e desejável), e cada ficha foi conferida contra as restrições do TAPI, como a proibição de coletar dados pessoais.

&emsp;A inteligência artificial foi usada em duas etapas. Um assistente de IA apoiou a redação dos textos das fichas a partir do levantamento, e o ChatGPT gerou o layout e as imagens das personas. O grupo revisou textos e imagens e os editou no Canva, corrigindo campos e informações que não correspondiam ao levantamento. A escolha dos perfis, a hierarquia das dores e os dados de cada persona foram definidos e revisados pelo grupo.

<div align="center">
  <sub>Figura 6 – Persona 1: Dona Cida, usuária do Ponto de Sombra</sub><br>
  <img src="assets/usuario/persona-usuario.png" width="100%" alt="Ficha da persona Maria Aparecida, a Dona Cida, aposentada de 68 anos do Centro de Santo André"><br>
  <sup>Fonte: Autoria própria, com base em SEMASA (2026a, 2026b); imagem gerada com ChatGPT e editada no Canva.</sup>
</div>

<div align="center">
  <sub>Figura 7 – Persona 2: Alice Nunes, gestora ambiental do SEMASA</sub><br>
  <img src="assets/usuario/persona-gestora.png" width="100%" alt="Ficha da persona Alice Nunes, engenheira ambiental de 41 anos e gestora ambiental do SEMASA"><br>
  <sup>Fonte: Autoria própria, com base em SEMASA (2026a, 2026b); imagem gerada com ChatGPT e editada no Canva.</sup>
</div>

<div align="center">
  <sub>Figura 8 – Persona 3: Willy Moussa, técnico de manutenção urbana</sub><br>
  <img src="assets/usuario/persona-tecnico.png" width="100%" alt="Ficha da persona Willy Moussa, técnico de manutenção urbana de 34 anos da Secretaria de Obras e Serviços Urbanos"><br>
  <sup>Fonte: Autoria própria, com base em SEMASA (2026a, 2026b); imagem gerada com ChatGPT e editada no Canva.</sup>
</div>

#### Por que a Dona Cida é a persona principal

&emsp;O grupo escolheu a Dona Cida como persona principal porque a interface principal do produto para a população é a do próprio dispositivo, no refúgio: o display e os LEDs mostram o nível de conforto com cor, palavra e ícone, sem celular e sem cadastro (RF004). O painel é da gestão do SEMASA e atende a Alice e o Willy, não a ela. Os idosos estão entre os grupos que o projeto-piloto prioriza (SEMASA, 2026a). A escolha é uma decisão de projeto do grupo: esta seção não traz dado observado sobre a frequência com que cada perfil usa os refúgios. O formato do dispositivo também atende quem tem letramento digital maior (ver Tabela 6).

&emsp;Alice e Willy são personas de apoio: representam a gestão e a manutenção, que usam o painel e os avisos, e não o refúgio em si.

#### Letramento digital: base dos níveis

&emsp;Os níveis de letramento digital das fichas (Dona Cida 2 de 5; Alice Nunes 4 de 5; Willy Moussa 3 de 5) foram atribuídos pelo grupo a partir da escolaridade, da profissão e dos hábitos de cada persona. O levantamento usa o Censo 2022 e o Cidades@ (IBGE, 2022a, 2022b, [s.d.]) para idade, população e renda, mas esses dados não medem letramento digital. Por isso, os níveis são hipóteses de projeto do grupo, e não dados de pesquisa. A escolaridade e a profissão das personas (Dona Cida, ensino fundamental incompleto; Alice, pós-graduação em geoprocessamento; Willy, técnico em eletrotécnica) também são atributos definidos pelo grupo ao montar as fichas, sem fonte externa.

&emsp;O mesmo vale para as afirmações sobre calor e saúde das fichas (por exemplo, "tontura e cansaço no trajeto" e "só descobre um ponto passando na frente"): o levantamento as apoia no TAPI e no projeto-piloto (SEMASA, 2026a, 2026b), mas nenhuma fonte externa de saúde sustenta os sintomas. Elas devem ser lidas como descrição ilustrativa da persona, e não como evidência sobre os efeitos do calor na saúde de idosos.

#### Como cada campo do template sustenta uma decisão

&emsp;A Tabela 6 mostra, para cada campo do template, a decisão de projeto que ele sustenta. Os exemplos vêm das fichas e dos requisitos da Seção 3.3.1.

<p align="center"><sub>Tabela 6 – Campos do template e decisões que sustentam</sub></p>

| Campo do template | Decisão que sustenta | Exemplo nas fichas |
|---|---|---|
| Apresentação e dados demográficos (idade, profissão, bairro, renda, escolaridade) | Quem é o usuário e em qual canal ele usa o produto (dispositivo, painel ou celular); linguagem e vocabulário das telas. | Dona Cida: 68 anos, ensino fundamental incompleto, usa o dispositivo no refúgio. Alice: usa o painel em nuvem. Willy: recebe avisos no celular. |
| Background | Por que a pessoa precisa do produto e em que contexto de trabalho ou de rotina ele entra. | Alice acompanha o programa de adaptação ao calor extremo e precisa comprovar o efeito dos refúgios. |
| Dores | O problema que a funcionalidade deve resolver e a prioridade dela (crítica, importante ou desejável). | Dor crítica do Willy: só descobre o bebedouro vazio ou o sensor parado por reclamação. |
| Necessidades | O requisito funcional que atende a dor. | Alice precisa de histórico por ponto (RF016, RF017); Willy precisa de aviso com o local do ponto (RF035). |
| Desejos | O que pode entrar na evolução do produto e depende de outros requisitos. | "Chamar a manutenção antes do morador perceber" depende de RF018, RF019 e RF035 (Tabela 7). |
| Cenários de interação (onde, quando, ação) | Onde o dispositivo fica, em que momento ele é consultado e qual a ação esperada depois da leitura. | Dona Cida lê o aviso, verifica a cor e decide se descansa. Isso exige leitura imediata no local, e não no celular. |
| Interesses e hábitos | O canal e o formato dos avisos. | Willy usa o WhatsApp do setor e o aplicativo de ordem de serviço; Dona Cida usa o WhatsApp só para áudios. O canal de aviso do produto não segue esse hábito: o RF035 prevê e-mail e notificação no celular. |
| Letramento digital | O formato do aviso. Nível 2: cor, palavra e ícone no display (RF004), sem cadastro. Nível 3: aviso curto, com o local e o motivo, no celular (RF035). Nível 4: gráficos com filtro de período e exportação (RF016, RF036). | Citação da Dona Cida: "uma cor e uma palavra, tipo 'bom' ou 'perigo'". |
| Citações diretas | O texto e o tom da interface e dos avisos. | "Se o aviso chegar com o endereço do ponto, eu já saio com a peça certa." (Willy) |
| Limite do produto | O que o texto das telas não pode prometer (restrições do TAPI). | Nenhuma ficha promete alerta oficial; os alertas continuam com a Defesa Civil. |

#### Limite do produto nas três fichas

&emsp;O bloco "Limite do produto" consta na imagem da ficha da Alice (Figura 7). Para a Dona Cida e o Willy, o texto do bloco está definido na tabela abaixo, mas ainda não foi incluído nas imagens das Figuras 6 e 8. Os limites vêm das restrições do TAPI registradas no levantamento (sem dados pessoais, sem alerta oficial e sem reposição automática de água) e das Seções 3.2.2 e 3.3.1.

| Ficha | Texto do bloco "Limite do produto para ela/ele" | Consta na imagem da ficha? |
|---|---|---|
| Dona Cida | O dispositivo mostra o nível de conforto do refúgio onde está. Ele não é alerta oficial de emergência, que continua com a Defesa Civil. Não identifica quem passa e não mostra o caminho até o ponto. | Não (Figura 6) |
| Alice Nunes | O painel serve para acompanhar e avaliar os refúgios. Ele não é alerta oficial de emergência, que continua com a Defesa Civil. | Sim (Figura 7) |
| Willy Moussa | O aviso mostra qual ponto verificar. Ele não é alerta oficial, que continua com a Defesa Civil, e não repõe água nem aciona bomba. A indicação de água é estudo de viabilidade (RF020, planejado). | Não (Figura 8) |

&emsp;A frase "não mostra o caminho até o ponto" da ficha da Dona Cida vale para o dispositivo, que fica dentro do refúgio e não localiza pontos (Seção 3.2.2). A lista de refúgios por proximidade é função do aplicativo (RF026 a RF028).

#### Desejos que dependem do RF018 e do RF019

&emsp;O RF018 mostra no painel o status de cada dispositivo (online, sem comunicação ou com falha de sensor). O RF019 destaca os dispositivos com falha de sensor ou sem comunicação, para a manutenção saber quais pontos verificar. A Tabela 7 marca cada desejo e cada necessidade ligada a esses dois requisitos. Os desejos que dependem de outros requisitos aparecem com o requisito indicado.

<p align="center"><sub>Tabela 7 – Desejos e necessidades que dependem do RF018 e do RF019</sub></p>

| Persona | Desejo ou necessidade (ficha) | Depende de RF018 e RF019? | Requisito |
|---|---|---|---|
| Dona Cida | Todos os desejos (manter a rotina sem depender da filha; saber a hora de parar e beber água; sair de casa já sabendo onde vai parar) | Não | RF004 (nível de conforto) e RF003 (falha do sensor). "Sair de casa já sabendo onde vai parar" não tem requisito, porque o dispositivo fica no refúgio e não localiza pontos. |
| Alice Nunes | Desejo importante: "Chamar a manutenção antes do morador perceber" | Sim | RF018 e RF019, com o RF035 para abrir o chamado |
| Alice Nunes | Necessidade importante: "Aviso de sensor sem dados ou com leitura fora do padrão" | Em parte: o sensor sem dados, sim | RF018 e RF019 para sem comunicação e falha de sensor. A "leitura fora do padrão" não tem requisito funcional próprio na Seção 3.3.1 e permanece como necessidade da ficha, sem atendimento previsto. |
| Alice Nunes | Desejo crítico: "Mostrar à prefeitura quais refúgios funcionam" | Sim, em parte | RF018 (status online); RF015 (última leitura) |
| Alice Nunes | Necessidade desejável: "Exportar os dados" e desejo "Escolher o próximo bairro com base em dados" | Não | RF036, RF016 e RF017 |
| Willy Moussa | Desejo crítico: "Resolver antes da população sentir" | Sim | RF018 e RF019, com o RF035 |
| Willy Moussa | Necessidade crítica: "Aviso de falta de água e de sensor sem dados, com o local do ponto" | Em parte: o sensor sem dados, sim | RF018, RF019 e RF035. A falta de água é RF020 (planejado). |
| Willy Moussa | Desejo importante: "Montar a rota do dia pelo que o sistema indica" | Sim, em parte | RF019 (destaca os pontos a verificar). A "ordem de prioridade" pedida na necessidade não tem requisito funcional: o RF019 destaca os pontos, sem ordená-los. |
| Willy Moussa | Necessidade desejável: "Saber quando um dispositivo parou de transmitir de repente" | Sim | RF018 (sem comunicação) e RF019 |
| Willy Moussa | Desejo desejável: "Registrar a ocorrência com o dado em mãos" | Não, a rigor | RF035 (o chamado traz refúgio, motivo e horário) e RF017 (histórico). |

### <a name="s3-2-2"></a>3.2.2. Jornada do Usuário e Storyboard (sprint 2)	

#### Jornada atual da Dona Cida

A jornada atual acompanha Dona Cida, apresentada na Figura 6, em um trajeto a pé pelo Centro de Santo André no fim da manhã de um dia quente. Ela procura um Ponto de Sombra para fazer uma pausa antes de continuar seu caminho. O percurso começa quando percebe que precisa sair do calor e termina quando deixa o espaço e retoma o trajeto. As cinco fases mantêm a mesma ordem e os mesmos limites previstos para a comparação com a jornada futura. As situações e os pensamentos a seguir são uma representação construída a partir da persona e do contexto do parceiro, não observações ou falas coletadas diretamente com munícipes. Esta é a experiência anterior à solução: Dona Cida não dispõe de uma medição das condições dentro do refúgio para apoiar sua decisão. A Tabela 8 descreve cada fase.

<p align="center"><sub>Tabela 8 – Jornada atual da Dona Cida por fase</sub></p>

| Fase | Ação de Dona Cida | Pensamento ilustrativo | Sentimento | Ponto de contato atual |
|---|---|---|---|---|
| F01 — Percepção da necessidade de proteção | Caminha pela via pública e percebe o cansaço e o desconforto causados pelo calor. Decide procurar um lugar onde possa parar. | “Preciso sair do sol e descansar um pouco antes de seguir.” | Preocupação com o próprio bem-estar, causada pelo desconforto durante a caminhada. | Calçada por onde faz seu trajeto. |
| F02 — Busca e deslocamento até um local de proteção | Observa o entorno e segue até um Ponto de Sombra que encontra no caminho, próximo à praça da UBS. | “Será que encontro um lugar com sombra sem precisar andar muito mais?” | Insegurança durante a busca, acompanhada de expectativa ao avistar um espaço de proteção. | Percurso a pé e elementos visíveis do espaço, como a cobertura ou as árvores. |
| F03 — Chegada e avaliação do local | Entra no espaço e observa a sombra, a possibilidade de sentar e como se sente ali, comparando essas impressões com o calor da rua. | “Aqui parece melhor, mas será que o ambiente está mesmo mais agradável?” | Alívio inicial por sair do sol, seguido de dúvida por não ter uma informação sobre as condições do local. | Estrutura física do Ponto de Sombra, áreas sombreadas e bancos, quando disponíveis. |
| F04 — Permanência e decisão | Faz uma pausa na sombra, senta-se se houver lugar e considera se já está em condições de continuar. Se houver água no local, aproveita para se hidratar. | “Já descansei o suficiente ou é melhor esperar mais um pouco?” | Algum alívio durante o descanso, mas incerteza ao decidir quanto tempo permanecer. | Sombra, assento quando disponível e acesso à água quando existente. |
| F05 — Saída e continuidade do trajeto | Decide deixar o Ponto de Sombra e retoma a caminhada para seus compromissos. | “Vou seguir agora e procurar outra pausa se o calor voltar a me incomodar.” | Cautela ao voltar para a rua, pois a exposição ao calor continua no trajeto. | Saída do espaço e calçada por onde o deslocamento prossegue. |

<p align="center"><sup>Fonte: Autoria própria, com base na persona da Figura 6 e no contexto do parceiro.</sup></p>

##### Curva emocional e vales de frustração

A curva emocional usa a mesma escala qualitativa de 1 a 5 em todas as fases. O nível 1 representa uma experiência muito desconfortável; o 2, desconforto que pode ter algum alívio, mas ainda sem segurança; o 3, uma experiência mista, com alívio e dúvida; o 4, predomínio de alívio; e o 5, alívio acompanhado de confiança. Assim, F01 e F03 podem ter o mesmo nível 2 por motivos diferentes: na primeira fase predomina o calor da caminhada, enquanto na chegada há alívio parcial, mas falta informação sobre o ambiente. Os níveis indicam uma interpretação da jornada construída a partir da persona, das ações e dos sentimentos descritos acima. Não representam respostas de entrevistas nem medições feitas com munícipes. A Tabela 9 apresenta o nível de cada fase.

<p align="center"><sub>Tabela 9 – Nível emocional da jornada atual por fase</sub></p>

| Fase | Nível emocional | Relação com a experiência descrita |
|---|---:|---|
| F01 — Percepção da necessidade de proteção | 2 | O cansaço e o calor provocam preocupação, o que leva Dona Cida a procurar proteção. |
| F02 — Busca e deslocamento até um local de proteção | 1 | Ela continua exposta ao calor enquanto procura um lugar próximo para parar; a dúvida sobre encontrá-lo aumenta a insegurança. |
| F03 — Chegada e avaliação do local | 2 | Sair do sol traz alívio inicial, mas ela ainda não sabe se as condições do espaço são de fato melhores. |
| F04 — Permanência e decisão | 3 | A pausa traz algum alívio, embora permaneça a dúvida sobre quanto tempo ficar antes de seguir. |
| F05 — Saída e continuidade do trajeto | 2 | Ao voltar para a rua, ela retoma a exposição ao calor e segue com cautela. |

<p align="center"><sup>Fonte: Autoria própria, com base na Tabela 8.</sup></p>

Do início ao fim, a curva segue a sequência 2 → 1 → 2 → 3 → 2. O vale principal está em F02: o desconforto da caminhada se soma à incerteza de encontrar um local de proteção sem prolongar o trajeto. A chegada em F03 melhora a experiência, mas não elimina a dúvida sobre as condições do refúgio, por isso a recuperação é parcial. F04, no nível 3, é o ponto mais alto da jornada atual e representa o pico relativo de satisfação: a pausa traz algum alívio, ainda acompanhado da dúvida sobre quando seguir. Não é um pico de confiança plena, que corresponderia ao nível 5. A segunda queda ocorre em F05, quando Dona Cida deixa a sombra e volta a se expor ao calor. Cada mudança na curva corresponde à ação e ao sentimento registrados na mesma fase; não foram acrescentadas dificuldades apenas para acentuar os vales.

A Figura 9 reúne as cinco fases da jornada atual no modelo visual também usado na Figura 10. Nos dois mapas, o cabeçalho identifica o início e o fim da experiência, a curva usa a escala de 1 a 5 e cada fase apresenta ação, pensamento ilustrativo, sentimento, ponto de contato e oportunidade de melhoria. A cor laranja destaca os vales de cada cenário, e não um valor fixo da escala: na jornada atual, o vale principal aparece na busca pelo refúgio (F02), e a segunda queda ocorre no retorno à rua (F05). O pico relativo de F04 pode ser identificado pelo ponto mais alto da curva, embora a imagem não o nomeie. As oportunidades indicam possibilidades de aprimoramento, não funcionalidades já implementadas.

<p align="center">Figura 9 – Mapa da jornada atual da Dona Cida</p>
<p align="center"><img src="assets/usuario/jornada-atual-dona-cida.png" alt="Mapa vertical da jornada atual de Dona Cida em cinco fases, com ações, pensamentos, sentimentos, pontos de contato, oportunidades e curva emocional 2, 1, 2, 3, 2; vales em F02 e F05" width="90%"></p>
<p align="center">Fonte: Autoria própria, com base na persona da Figura 6 e na descrição desta seção.</p>

#### Jornada futura

&emsp;A jornada futura mostra ao SEMASA o que muda para quem usa o refúgio quando o Solaris está instalado e o que continua igual. Nela, a Dona Cida encontra o Solaris em cinco pontos de contato no próprio dispositivo, sem celular ou cadastro, já que a solução não coleta dados pessoais (RN18). O primeiro é o display, que mostra a temperatura, a umidade e o nível de conforto em linguagem simples (RF005 e RN03). O segundo é o LED, que acende em verde, amarelo ou vermelho conforme o nível (RF005) e permite entender a condição do refúgio sem ler os números. O terceiro são as orientações no display nos níveis de atenção e grave, como procurar sombra e se hidratar (RF006 e RN04). O quarto é a indicação de falha, em que o display mostra "--" e o LED sinaliza que a leitura não está disponível, para que nenhum dado errado seja apresentado (RF003). O quinto é complementar e vale apenas nos refúgios com ponto de hidratação e medição de água instalada: a indicação de que há água disponível para beber (RF020 e RN13). Esses pontos continuam funcionando sem internet (RN20) e não são apresentados como alerta oficial (RN06).

&emsp;A jornada futura acompanha a Dona Cida no mesmo trajeto a pé pelo Centro de Santo André, no fim da manhã de um dia quente, agora com o dispositivo do Solaris instalado no Ponto de Sombra. O início e o fim são os mesmos da jornada atual: começa quando ela percebe que precisa sair do calor e termina quando deixa o espaço e retoma o trajeto, nas mesmas cinco fases. Como na jornada atual, as situações e os pensamentos são uma representação construída a partir da persona e dos requisitos da solução, e não falas coletadas com munícipes. Na Tabela 10, a coluna "Pico ou vale" indica o momento de maior satisfação ou a frustração que ainda resta em cada fase.

<p align="center"><sub>Tabela 10 – Jornada futura da Dona Cida com o Solaris</sub></p>

| Fase | Ação de Dona Cida | Pensamento ilustrativo | Sentimento | Ponto de contato com o Solaris | Pico ou vale |
|---|---|---|---|---|---|
| F01 — Percepção da necessidade de proteção | Caminha pela via pública, sente o cansaço causado pelo calor e decide ir ao Ponto de Sombra que já conhece no caminho. | "Vou até o Ponto de Sombra; lá eu vejo se o lugar está bom para descansar." | Preocupação com o calor, atenuada por ter um destino com informação. | Nenhum: o dispositivo fica no refúgio. | Vale: o desconforto na rua continua igual ao da jornada atual. |
| F02 — Busca e deslocamento até um local de proteção | Segue até o Ponto de Sombra próximo à praça da UBS. | "Falta pouco, logo vou poder sentar na sombra." | Expectativa de chegar. | Nenhum: o dispositivo fica no refúgio. | Vale: a busca ainda depende do percurso a pé, sob o calor da rua. |
| F03 — Chegada e avaliação do local | Entra no espaço, olha o LED e o display e confere a temperatura, a umidade e o nível de conforto. | "A luz está verde, então aqui está confortável." | Alívio e confiança, porque a impressão dela é confirmada por uma medição do próprio local. | Display e LED com o nível de conforto (RF005 e RN03). | Pico: a dúvida da jornada atual dá lugar a uma informação clara e imediata. |
| F04 — Permanência e decisão | Descansa e acompanha o nível. Se o LED muda para amarelo ou vermelho, lê as orientações, bebe água se o ponto indicar água disponível e evita voltar ao sol. | "Ficou vermelho; vou ficar na sombra e esperar mais um pouco antes de sair." | Segurança para decidir quanto tempo ficar, sem o alívio completo, porque o local indica atenção ou condição grave. | Orientações no display (RF006 e RN04), LED com a cor do nível (RF005) e indicação de água, onde houver (RF020 e RN13). | Pico: a decisão de ficar ou sair passa a ter base. Vale: se o sensor falha, o display mostra "--" (RF003) e ela volta a depender da própria percepção. |
| F05 — Saída e continuidade do trajeto | Confere o display uma última vez, bebe água se o ponto tiver água disponível e retoma a caminhada. | "Descansei e conferi o local; agora sigo com mais cuidado." | Mais segurança ao sair, sabendo que voltou a ter condições de seguir. | Display e LED, consultados antes de sair (RF005). | Vale: a informação vale só para o refúgio, e o calor na rua continua. |

<p align="center"><sup>Fonte: Autoria própria, com base na persona da Figura 6 e nos requisitos das Seções 3.3.1 e 3.3.2.</sup></p>

&emsp;Comparada à jornada atual, a mudança se concentra nas fases F03 e F04, em que a Dona Cida passa da dúvida sobre as condições do refúgio para uma decisão apoiada na medição local. As fases F01, F02 e F05 continuam marcadas pelo calor na rua, porque o dispositivo atua apenas dentro do refúgio; esses vales indicam onde a experiência ainda depende de ações fora do escopo do dispositivo. O Solaris também prevê um aplicativo complementar para ajudar a população a encontrar os refúgios, mas ele não faz parte desta jornada, porque a ficha da Dona Cida registra que ela não instala aplicativos (Figura 6).

&emsp;A Figura 10 apresenta a jornada futura no mesmo modelo visual da jornada atual (Figura 9). A curva emocional fica em 2 nas fases F01 e F02, que continuam sob o calor da rua, sobe para 4 na chegada e na permanência, quando a Dona Cida decide com base na medição local, e volta a 3 na saída. A permanência não chega a 5 porque, nos níveis de atenção e grave, a informação dá segurança para decidir, mas não o alívio completo. Para cada fase, o mapa também registra uma oportunidade de melhoria que permanece mesmo com a solução. Como ganho, a jornada futura aponta ao SEMASA onde o Solaris melhora a experiência e onde ela ainda depende de ações fora do dispositivo.

<p align="center">Figura 10 – Mapa da jornada futura da Dona Cida</p>
<p align="center"><img src="assets/usuario/jornada-futura-dona-cida.png" alt="Mapa vertical da jornada futura de Dona Cida em cinco fases, com ações, pensamentos, sentimentos, pontos de contato com o Solaris, oportunidades e curva emocional com picos na chegada e na permanência no refúgio" width="90%"></p>
<p align="center">Fonte: Autoria própria, com base na persona da Figura 6, nos requisitos das Seções 3.3.1 e 3.3.2 e no modelo da Figura 9.</p>

#### Comparação fase a fase das jornadas

A comparação mantém o mesmo início, o mesmo fim e as fases F01 a F05 nas duas jornadas. Em cada fase, a Tabela 11 relaciona o que Dona Cida faz e pensa, como se sente, os pontos de contato e a mudança na curva emocional. Os valores expressam uma interpretação do grupo a partir da persona e dos requisitos; não são resultados observados com munícipes. Uma diferença causada apenas pelo cenário narrado não é atribuída ao Solaris.

<p align="center"><sub>Tabela 11 – Comparação fase a fase das jornadas atual e futura</sub></p>

| Fase | Ações e pensamentos: atual e futura | Sentimentos e curva: atual → futura | Pontos de contato, mudança e limite |
|---|---|---|---|
| F01 — Percepção da necessidade de proteção | Hoje, Dona Cida sente o calor na caminhada e pensa que precisa sair do sol para descansar. Na jornada futura, decide ir a um Ponto de Sombra que já conhece e pensa que poderá avaliar o local ao chegar. | A preocupação com o calor continua; 2 → 2. | A calçada permanece como ponto de contato. Não há interação com o Solaris nessa fase. Conhecer previamente o destino é uma premissa da cena futura, não um efeito do dispositivo. |
| F02 — Busca e deslocamento até um local de proteção | Hoje, ela observa o entorno e se pergunta se encontrará sombra sem caminhar muito mais. Na jornada futura, segue até o ponto conhecido e pensa que logo poderá sentar. | A insegurança durante a busca dá lugar à expectativa de chegada; 1 → 2. | O percurso a pé e os elementos visíveis do espaço continuam sendo os pontos de contato, sem uso do Solaris. A melhora na expectativa decorre do conhecimento prévio do destino e não de uma função de localização da solução. O calor da rua permanece. |
| F03 — Chegada e avaliação do local | Hoje, ela observa a sombra e os bancos, compara a sensação com a da rua e se pergunta se o lugar está mesmo agradável. Na jornada futura ilustrada, consulta o LED e o display, encontra a indicação de nível confortável e entende que sua impressão foi confirmada pela leitura local. | O alívio acompanhado de dúvida passa a alívio com mais confiança na avaliação; 2 → 4. | A estrutura física continua presente, mas o display e o LED acrescentam uma informação medida no próprio refúgio (RF001, RF002, RF004, RF005 e RN03). A classificação segue os parâmetros demonstrativos da RN02, ainda sujeitos a validação; a informação não significa que a instalação do dispositivo resfriou o espaço. |
| F04 — Permanência e decisão | Hoje, ela descansa e se pergunta se já pode continuar. Na jornada futura, acompanha o nível no dispositivo e, se ele indicar condição grave, pensa que é melhor esperar antes de voltar ao sol. As orientações e a indicação de água dependem das condições previstas para cada função. | O alívio com incerteza passa a uma decisão mais informada, mas sem alívio completo; 3 → 4. | Sombra e assento continuam importantes. Display e LED acrescentam informação local (RF005). As orientações do RF006 e da RN04 estão planejadas; a indicação de água do RF020 e da RN13 só cabe onde houver medição compatível. Se o sensor falhar, o RF003 impede apresentar uma leitura inválida como atual e a dúvida retorna. |
| F05 — Saída e continuidade do trajeto | Hoje, Dona Cida deixa o espaço com cautela e pensa em buscar outra pausa se o calor voltar a incomodá-la. Na jornada futura, consulta uma última vez a informação local, bebe água se ela estiver disponível no ponto e pensa que pode seguir com cuidado. | A cautela permanece, acompanhada de mais segurança sobre a decisão de sair; 2 → 3. | A saída e a calçada encerram ambas as jornadas. O display e o LED são consultados ainda no refúgio (RF005). A água pode ser consumida quando existir no ponto; sua indicação no dispositivo depende de medição compatível (RF020 e RN13). O dispositivo não informa as condições da rua nem elimina a exposição ao calor após a saída. |

<p align="center"><sup>Fonte: Autoria própria, com base nas Tabelas 8 e 10 e nas Figuras 9 e 10.</sup></p>

As mudanças atribuíveis à solução concentram-se na avaliação do refúgio e na decisão de permanecer ou sair, quando Dona Cida pode consultar a informação local. O aumento de F02 não deve ser usado como evidência de que o Solaris ajuda a encontrar um ponto, pois as duas jornadas não apresentam essa função. Em F03, F04 e F05, a curva futura descreve uma experiência esperada: depende de leitura válida, da compreensão da interface e, no caso das orientações e da água, de funções ainda planejadas ou condicionais.

#### Oportunidades de melhoria e insights da comparação

As oportunidades abaixo partem das dificuldades representadas em cada fase da jornada atual e consideram o que permanece sem solução na jornada futura. Elas indicam necessidades e direções de melhoria, não novas funções aprovadas para o Solaris. Já os insights são conclusões da comparação entre os dois cenários; os níveis emocionais são ilustrativos e ainda não foram validados com munícipes.

Em F01, Dona Cida sente o calor e o cansaço antes de saber onde poderá fazer uma pausa; o nível emocional permanece em 2 nas duas jornadas. A oportunidade é facilitar o reconhecimento de alternativas de proteção ao longo do trajeto, antes que o desconforto se agrave. Como o dispositivo fica dentro do refúgio, essa necessidade depende de comunicação e de condições do espaço urbano que vão além da leitura local.

Em F02, o vale principal da jornada atual, a busca por sombra prolonga a exposição ao calor e traz a dúvida sobre encontrar um lugar próximo. A oportunidade é tornar os refúgios mais fáceis de identificar e alcançar também para quem ainda não conhece um deles, sem depender de celular. A melhora ilustrada de 1 para 2 na jornada futura decorre do destino já conhecido por Dona Cida; não demonstra que o Solaris localiza refúgios ou reduz o percurso.

Em F03, Dona Cida chega ao ponto e vê a sombra, mas não sabe se as condições do local são mais favoráveis. A oportunidade é tornar a avaliação do ambiente compreensível e confiável logo na chegada, inclusive quando uma leitura não estiver disponível. Na jornada futura, o display e o LED oferecem uma resposta para parte dessa dúvida, representada pela passagem de 2 para 4. Ainda é necessário verificar com pessoas usuárias se elas entendem os níveis, as cores e a indicação de falha sem ajuda; a medição não altera por si só a temperatura do espaço.

Em F04, o descanso traz algum alívio, mas permanece a incerteza sobre continuar ou esperar. A oportunidade é apoiar essa decisão com informação que não gere falsa segurança nem confusão diante de uma condição grave ou de falha do sensor. A passagem ilustrativa de 3 para 4 considera que Dona Cida compreende a sinalização local; as orientações ainda estão planejadas e a indicação de água só cabe nos pontos com medição compatível. O acesso físico a sombra, assento e água, quando houver, continua relevante independentemente do dispositivo.

Em F05, o segundo vale da jornada atual, Dona Cida volta à rua e retoma a exposição ao calor. A oportunidade é ajudá-la a reconhecer que a avaliação feita no refúgio não descreve o trajeto seguinte e que outras pausas de proteção podem ser necessárias. A consulta antes da saída justifica apenas uma expectativa de decisão mais informada, de 2 para 3, não a conclusão de que o caminho esteja seguro ou tenha ficado mais fresco.

Como proposta de priorização para discussão com o grupo e o SEMASA, F03 e F04 têm prioridade alta, pois a compreensão da leitura local e da falha interfere diretamente na decisão de Dona Cida; essa oportunidade se relaciona aos RF003, RF004 e RF005. F01 e F02 têm prioridade média como frente complementar de identificação dos refúgios, sem atribuir ao dispositivo uma função de localização. Os RF026 e RF027 oferecem essa função no aplicativo para quem escolhe usá-lo, mas não atendem Dona Cida nesta jornada, pois ela não instala aplicativos. F05 também tem prioridade média: o texto preventivo do RF006 pode lembrar os limites da medição local, desde que o conteúdo seja validado e não seja apresentado como aviso oficial (RN06). Essas prioridades não representam uma decisão já validada pelo parceiro.

A comparação mostra que o maior benefício esperado do Solaris está em reduzir a incerteza *dentro* do refúgio, sobretudo na chegada e durante a permanência. Por isso, a decisão de projeto proposta é priorizar a leitura compreensível e a indicação de falha no próprio dispositivo (RF003 a RF005) antes de atribuir à solução qualquer ganho na busca pelo ponto. Conhecer previamente o destino melhora a expectativa em F02, mas não é um efeito do dispositivo. Divulgar e tornar acessíveis os refúgios permanece uma frente complementar, a discutir com o SEMASA.

Outro insight é que informação ambiental e proteção física não são equivalentes. Uma leitura válida e compreensível pode apoiar a decisão de Dona Cida, mas não resfria o espaço, garante água nem protege a caminhada após a saída. A decisão de projeto proposta é manter o RF006 como orientação preventiva local, sem prometer proteção fora do refúgio nem disponibilidade de água, conforme a RN06 e a condição do RF020. A avaliação futura da experiência deve verificar se pessoas usuárias entendem a sinalização e seus limites, além de observar a infraestrutura disponível. Esses pontos continuam como necessidades a validar, e não como resultados já observados.

#### Processo de construção da jornada atual e uso de IA

A construção da jornada atual foi conduzida por Mariana a partir da persona Dona Cida (Figura 6), do TAPI, do projeto-piloto *Santo André contra o calor extremo* (SEMASA, 2026a, 2026b) e das Seções 1.1 a 1.3. Essas bases foram reunidas no levantamento da jornada, que delimitou o início, o fim e as cinco fases F01 a F05 antes de detalhar a experiência. Ana Alícia revisou essa estrutura inicial e solicitou ajustes de linguagem e de escopo. As fases também foram compartilhadas com Gabriel, responsável pela jornada futura, para manter o mesmo recorte nas duas versões.

Depois, foram descritos para cada fase a ação, o pensamento ilustrativo, o sentimento e o ponto de contato da Dona Cida. A curva emocional foi construída na escala qualitativa de 1 a 5, com a sequência 2, 1, 2, 3 e 2, e os vales foram ligados às dificuldades já descritas. O modelo visual da Figura 9 foi composto no Figma e exportado como imagem da jornada atual. Esse modelo orientou a Figura 10, desenhada posteriormente por script, para manter o mesmo recorte das fases. Da comparação entre os mapas vieram as oportunidades de melhoria e os insights registrados acima. O cenário e os níveis emocionais são interpretações baseadas na persona e nos documentos do projeto, não relatos de entrevistas ou medições com munícipes.

Um assistente de IA foi usado em tarefas delimitadas da documentação: apoiou a redação de trechos da jornada atual, da comparação e dos insights, conferiu a correspondência entre os nomes das fases, os níveis da curva e os requisitos citados e ajudou a padronizar a linguagem. A Figura 9 partiu do trabalho no Figma descrito acima; o apoio de IA registrado para esta parte foi textual e de conferência, não de geração dessa figura. A Figura 10 e o storyboard da Figura 11 foram desenhados por scripts em Python com apoio de IA, conforme o processo descrito adiante. A IA não foi fonte de dados sobre munícipes nem substituiu a análise dos materiais do projeto.

A consistência do texto foi conferida com a persona, o levantamento, os materiais do parceiro, os requisitos das Seções 3.3.1 e 3.3.2 e os dois mapas. Essa verificação confirmou a correspondência das fases e da curva emocional, a distinção entre o conhecimento prévio do destino em F02 e os efeitos esperados do Solaris em F03 e F04, e a indicação de água apenas quando houver medição compatível. Ana Alícia revisou a estrutura da jornada. Essa conferência documental não substitui uma avaliação da experiência com munícipes.

Depois de uma validação com munícipes, a equipe deverá comparar o que as pessoas relatam em cada fase com os pensamentos e os níveis emocionais propostos aqui. Se o pico de F04, os vales ou a compreensão das cores e dos textos não corresponderem à experiência observada, a curva, os mapas e as prioridades de melhoria deverão ser revistos. Essa validação ainda não foi realizada.

#### Storyboard

&emsp;O storyboard mostra, em quadros sequenciais, como a Dona Cida, persona principal do projeto (Figura 6), usa o Solaris em um dia quente no Centro de Santo André. Ela foi escolhida porque representa a população que a solução deve proteger e porque é quem lê a interface local do dispositivo no Ponto de Sombra. Para o SEMASA, o storyboard torna concreto como o dispositivo comunica a quem está no refúgio o nível de conforto térmico (confortável, atenção ou grave, conforme o RF004) e indica os momentos em que essa sinalização precisa ser entendida sem ajuda. Cada quadro registra o ambiente e a circunstância, a ação ou decisão da Dona Cida e a reação do sistema.

&emsp;O roteiro da Tabela 12 segue a ordem das fases da jornada futura, com um quadro por fase e três na F04, porque é nela que o nível muda e que a Dona Cida decide com base na medição. O quadro 6 é uma variação do quadro 5 e mostra a falha do sensor, para que a sequência cubra todos os estados que a interface local apresenta a ela. As temperaturas e as umidades são exemplos ilustrativos, escolhidos dentro das faixas demonstrativas da RN02, e não medições reais. As reações descrevem o comportamento previsto da solução, inclusive as que ainda estão planejadas, como as orientações (RF006) e a indicação de água (RF020).

<p align="center"><sub>Tabela 12 – Roteiro do storyboard da Dona Cida</sub></p>

| Quadro | Fase | Ambiente e circunstância | Ação ou decisão da Dona Cida | Reação do sistema |
|---|---|---|---|---|
| 1 | F01 | Calçada do Centro, no fim da manhã de um dia quente. Dona Cida caminha sob o sol. | Sente o cansaço causado pelo calor e decide ir ao Ponto de Sombra que já conhece. | Nenhuma reação visível: o dispositivo fica no refúgio, onde continua medindo sem identificar quem passa (RF001, RF002 e RN18). |
| 2 | F02 | Percurso a pé até o Ponto de Sombra próximo à praça da UBS, ainda sob o calor da rua. | Segue pelo caminho até avistar o refúgio. | Nenhuma reação visível: o dispositivo não atua fora do refúgio, e a informação dele só fica disponível no local (RF005). |
| 3 | F03 | Ponto de Sombra com o dispositivo instalado; o refúgio está a 27 °C, com 45% de umidade. | Entra, olha a luz e o display e decide sentar para descansar. | O display mostra os valores e o nível confortável, e o LED acende em verde (RF004, RF005 e RN03). |
| 4 | F04 | Pouco depois, o ambiente muda para 30 °C e 38% de umidade. | Percebe a mudança de cor, lê as orientações e decide continuar na sombra; bebe água se o ponto indicar água disponível. | O nível passa a atenção, o LED acende em amarelo e o display orienta a procurar sombra e se hidratar (RF005, RF006 e RN04). Onde houver medição instalada, o dispositivo indica a água disponível (RF020 e RN13). |
| 5 | F04 | Perto do meio-dia, o refúgio chega a 33 °C, com 36% de umidade. | Olha a luz vermelha e o nível grave no display e decide esperar mais um pouco em vez de voltar ao sol. | O nível passa a grave, o LED acende em vermelho e as orientações continuam no display (RF005 e RF006). O aviso não se apresenta como alerta oficial (RN06). |
| 6 | F04 (variação) | No mesmo momento do quadro 5, o sensor deixa de retornar uma leitura válida. | Vê o "--" no display e, sem o nível, decide ficar ou sair pela própria percepção. | O display mostra "--" no lugar dos valores, o LED sinaliza a falha e nenhuma classificação é apresentada (RF003 e RN01). |
| 7 | F05 | Mais tarde, o refúgio volta a 28 °C, com 42% de umidade; na rua, o calor continua. | Confere o display uma última vez, bebe água se o ponto tiver água disponível e decide retomar o trajeto com mais cuidado. | O display mostra o nível confortável e o LED acende em verde (RF005 e RN03). |

<p align="center"><sup>Fonte: Autoria própria, com base na persona da Figura 6, na jornada futura desta seção e nos requisitos das Seções 3.3.1 e 3.3.2.</sup></p>

&emsp;A Figura 11 ilustra os sete quadros do roteiro na mesma identidade visual dos mapas das jornadas. A Dona Cida mantém os traços da persona da Figura 6, e o dispositivo aparece com o display e os três LEDs previstos nos requisitos. O display usa a organização de linhas do protótipo da Seção 3.4.1, sem acentos, com os níveis e as orientações definidos no RF004 e no RF006. A faixa de cada quadro segue a cor dos mapas: verde nos momentos em que a medição apoia a decisão e laranja naqueles em que a experiência ainda depende da própria percepção ou do calor da rua.

<p align="center">Figura 11 – Storyboard da Dona Cida com o Solaris no Ponto de Sombra</p>
<p align="center"><img src="assets/usuario/storyboard-dona-cida.png" alt="Storyboard em sete quadros: Dona Cida caminha sob o sol, segue até o Ponto de Sombra, confere o dispositivo em verde, permanece com as orientações no display com o LED amarelo aceso, decide esperar ao ver o nível grave em vermelho, vê a falha do sensor com dois traços no display e retoma o trajeto após conferir o nível" width="90%"></p>
<p align="center">Fonte: Autoria própria, com base na persona da Figura 6, no roteiro desta seção e nos requisitos das Seções 3.3.1 e 3.3.2.</p>

&emsp;Todas essas reações acontecem no próprio dispositivo e continuam sem internet (RN20). Como ganho, o roteiro define o que cada quadro da ilustração precisa mostrar e aponta ao SEMASA os dois momentos a validar com munícipes: a leitura das cores e o entendimento da falha "--".

#### Processo de construção da jornada futura e do storyboard

&emsp;Este registro mostra ao SEMASA de onde veio cada decisão da jornada futura e do storyboard e o que recebeu apoio de inteligência artificial (IA). A construção partiu de três bases: a persona da Dona Cida (Seção 3.2.1, Figura 6), as cinco fases definidas no [levantamento das jornadas](outros/levantamento-jornada-usuario.md) e os requisitos das Seções 3.3.1 e 3.3.2. O grupo manteve as fases da jornada atual para que a comparação fase a fase não dependesse de um recorte diferente.

&emsp;A ordem de trabalho seguiu essas bases. Primeiro, o grupo listou os pontos de contato, para que cada interação tivesse um requisito que a sustentasse. Depois, escreveu a tabela da jornada futura, em que a coluna "Pico ou vale" indica onde a solução muda a experiência e onde a frustração continua. O mapa da Figura 10 usa o modelo da Figura 9 e a mesma escala de 1 a 5, para que as duas curvas possam ser comparadas diretamente. Por fim, o roteiro do storyboard separou ambiente, decisão da Dona Cida e reação do sistema, para mostrar o que o dispositivo faz e o que continua sendo escolha dela, e a Figura 11 ilustrou esse roteiro.

&emsp;A IA foi usada em duas etapas. O assistente de IA Claude apoiou a redação dos textos e do roteiro a partir das bases citadas e escreveu os scripts em Python que desenharam a Figura 10 e a Figura 11, sem uso de gerador de imagens. As decisões foram do grupo: a persona principal, as fases, o modelo visual e a separação entre o que pertence ao dispositivo e o que pertence ao aplicativo. Textos e figuras foram revisados por outra integrante do grupo antes de entrarem na documentação.

&emsp;Essa revisão mudou o conteúdo em dois pontos. A primeira versão do mapa colocava a fase F04 no nível 5, que representa alívio com confiança, embora a própria fase descrevesse LED vermelho; ela também tratava a fase F02 como neutra, enquanto o texto a incluía entre os vales. Com a correção, a curva passou a 2, 2, 4, 4, 3. A água deixou de aparecer como garantida e passou a depender de o ponto ter esse recurso (RF020 e RN13). Depois, quando o grupo confirmou que o aplicativo faz parte da solução, o texto e a Figura 11 passaram a atribuir essas interações ao dispositivo, e não ao Solaris como um todo. Com a retirada do aviso sonoro (Seção 3.3.1), o texto e as Figuras 10 e 11 também deixaram de mencioná-lo.

&emsp;Como ganho, o SEMASA pode seguir cada fase, quadro e figura até a persona e o requisito de origem e saber quais partes tiveram apoio de IA e o que a revisão do grupo corrigiu.

## <a name="s3-3"></a>3.3. Solução Técnica	

### <a name="s3-3-1"></a>3.3.1. Requisitos Funcionais (sprint 1, refinar e atualizar até sprint 5)

Os requisitos funcionais (RF) descrevem o que a solução deve fazer para monitorar o conforto térmico dos refúgios climáticos do SEMASA. Eles foram definidos a partir do Termo de Abertura do Projeto (TAPI), dos itens cobrados no artefato (coleta via sensor, formatação para MQTT, conexão WiFi, chave de identificação de usuário e acesso ao dashboard, definição de devices na plataforma e representação gráfica dos dados) e do protótipo simulado no Wokwi (Seção 3.4.1). Os RF estão numerados em sequência (RF001, RF002…) e agrupados em cinco partes da solução, que são o dispositivo no refúgio, a transmissão e os devices, o dashboard em nuvem, o ponto de hidratação e o aplicativo da população. Cada RF declara uma capacidade da solução. As condições e os critérios de decisão, como quando uma leitura é inválida ou está desatualizada e as faixas de conforto térmico, são regras de negócio e ficam na Seção 3.3.2. Valores ainda não definidos aparecem nos RF como parâmetros configuráveis, e o RF descreve o resultado esperado para o valor configurado. Na Sprint 4, a descrição e o status de cada RF foram conferidos com o firmware sprint-04_esp32_v04, com o código do servidor e com os casos de teste da Seção 3.4.

O status de cada RF distingue implementação de evidência de teste. “Implementado” indica que há código correspondente; o resultado dos CTs informa o que foi demonstrado e o que ainda está pendente. O protótipo físico publica por MQTT no servidor local, que autentica o device e grava leituras no banco. O dashboard e o aplicativo podem consultar o Supabase quando configurados. Em 02/12, uma leitura do protótipo físico apareceu no dashboard com a mesma data e hora gravadas no banco, e o status sem comunicação e a marca de leitura desatualizada foram conferidos com a placa desligada. Os CT36–CT38 da Seção 3.4.4 registram esses testes do dashboard; CT39 e CT40 registram os testes físicos dos botões. No aplicativo, ainda não há evidência de leitura física exibida.

Os requisitos RF001 a RF008, o RF033 e o RF034 tratam do dispositivo instalado no refúgio climático. O RF033 e o RF034 entraram na Sprint 4 e ficam nesta tabela, embora a numeração siga a ordem em que foram criados.

| ID    | Requisito | Descrição | Prioridade | Status |
|-------|-----------|-----------|------------|--------|
| RF001 | Medir temperatura | O dispositivo deve ler a temperatura do ar no refúgio climático a cada ciclo de leitura configurado, usando o sensor de temperatura e umidade (DHT22 no Wokwi e AHT10 no protótipo físico). | Alta | Implementado (Wokwi e protótipo físico) |
| RF002 | Medir umidade relativa | O dispositivo deve ler a umidade relativa do ar no mesmo ciclo de leitura da temperatura. | Alta | Implementado (Wokwi e protótipo físico) |
| RF003 | Detectar falha de leitura do sensor | O dispositivo deve identificar quando o sensor não retornar uma leitura válida e indicar a falha no display (com "--" no lugar dos valores ou com a mensagem de falha do sensor) e por LED. O tratamento da leitura inválida segue a Seção 3.3.2. | Alta | Implementado (Wokwi e protótipo físico) |
| RF004 | Classificar o conforto térmico | O dispositivo deve classificar a condição do refúgio em um nível de conforto térmico a partir da temperatura e da umidade medidas. Os níveis (confortável, atenção e grave), as faixas de cada um e as leituras que podem ser classificadas são definidos na Seção 3.3.2. | Alta | Implementado (Wokwi), parcial no protótipo físico |
| RF005 | Exibir as leituras e o nível no local | O dispositivo deve mostrar no display (LCD 20x4 no Wokwi, LCD 16x2 e display OLED no protótipo físico) a temperatura, a umidade e o nível de conforto atual, e acender o LED correspondente ao nível (verde, amarelo ou vermelho). No Wokwi e nas versões físicas até a Sprint 3, a exibição é contínua. Na versão da Sprint 4, ela acontece enquanto houver alguém diante do dispositivo (RF033). | Alta | Implementado (Wokwi e protótipo físico). Na versão da Sprint 4, o LCD mostra a temperatura, a umidade e o nome do nível, e o OLED mostra um rosto que muda com o nível |
| RF006 | Exibir orientações sobre o calor | Nos níveis de atenção e grave, o display deve apresentar orientações curtas de proteção, como procurar sombra e se hidratar. | Média | Planejado. A Seção 3.3.6 propõe o texto da orientação para a segunda linha do LCD, que ainda não está no firmware |
| RF007 | Retirado na Sprint 2 | Identificador mantido para não alterar a numeração dos demais requisitos. O nível grave é comunicado pelo display e pelo LED vermelho (RF005). | Não se aplica | Retirado |
| RF008 | Conectar à rede WiFi | O dispositivo deve conectar-se a uma rede WiFi configurada, indicar o estado da conexão e tentar reconectar automaticamente em caso de queda. | Alta | Implementado no firmware; CT23 passou e CT29 está pendente |
| RF033 | Ligar a interface local pela presença | O dispositivo deve ligar os displays e os LEDs de nível quando detectar uma pessoa diante dele e apagá-los depois que ela se afastar, sem interromper a medição, a classificação, o envio das leituras e a indicação de falha do sensor. A distância de detecção e o tempo de espera antes de apagar são parâmetros configuráveis. | Média | Implementado no firmware sprint-04_esp32_v04, com o sensor ultrassônico HC-SR04; nenhum caso de teste executado |
| RF034 | Reiniciar o dispositivo no local | O dispositivo deve ter um botão que reinicia a placa, para que a pessoa da manutenção recupere o funcionamento no local sem desligar a alimentação. | Média | Implementado no firmware sprint-04_esp32_v04, com o botão no GPIO 14. O CT39 passou em 30/11, com um único reinício a cada acionamento; o resultado está registrado na Seção 3.4.4 e no registro do CT27 |

Os requisitos RF009 a RF013 tratam da transmissão dos dados e dos devices na plataforma.

| ID    | Requisito | Descrição | Prioridade | Status |
|-------|-----------|-----------|------------|--------|
| RF009 | Formatar as leituras para MQTT | O dispositivo deve montar cada leitura em uma mensagem para o protocolo MQTT, com tópico próprio do device e payload contendo o identificador do device, a data e hora da coleta, a temperatura, a umidade e o estado operacional. | Alta | Implementado no firmware; CT24 passou |
| RF010 | Publicar as leituras no broker | O dispositivo deve publicar as mensagens no broker MQTT no intervalo periódico configurado e também quando o botão solicitar um envio imediato, respeitando o intervalo mínimo entre publicações. | Alta | Implementado no firmware; CT24 passou, CT25 parcial, CT30 passou e CT27 (envio pelo botão) passou com a versão sprint-04_esp32_v04. Na versão da Sprint 4, o botão de envio fica entre o GPIO 27 e o 3V3 e é lido como pressionado em nível alto |
| RF011 | Cadastrar devices na plataforma | A plataforma deve permitir cadastrar cada dispositivo físico como um *device*, vinculado ao refúgio climático onde está instalado, com nome, localização descritiva e status (ativo, inativo ou em manutenção). O cadastro do refúgio deve incluir a latitude e a longitude do local, que posicionam o refúgio no mapa do dashboard e do aplicativo e devem ficar dentro de Santo André (RN29). | Alta | Implementado (protótipo web) |
| RF012 | Identificar o device por chave | A plataforma deve gerar um identificador e uma chave (token) para cada device cadastrado. O dispositivo envia os dois ao se conectar ao broker, nos campos de usuário e senha da conexão MQTT, e a plataforma usa esses dados para associar as leituras daquela conexão ao refúgio do device e recusar conexões com identificador ou chave inválidos. A chave não vai no conteúdo das mensagens. | Alta | Implementado no servidor local; CT23 passou com credencial válida, e o CT31 passou para a recusa de chave inválida, com a conferência visual das telas pendente |
| RF013 | Informar o estado operacional do device | O dispositivo deve enviar, junto com as leituras, o seu estado operacional ("em operação" ou "falha de sensor"). | Média | Implementado no firmware; CT24 passou para operação normal, e o CT32 passou para a falha de sensor |

Os requisitos RF014 a RF019, o RF035 e o RF036 tratam do dashboard em nuvem e da plataforma. O RF035 e o RF036 entraram na Sprint 4.

| ID    | Requisito | Descrição | Prioridade | Status |
|-------|-----------|-----------|------------|--------|
| RF014 | Controlar o acesso por chave de usuário | O dashboard deve exigir uma chave de identificação de usuário (login e senha) para acesso e liberar as informações apenas a usuários cadastrados da gestão do SEMASA. | Alta | Implementado (protótipo web) |
| RF015 | Exibir a última leitura por refúgio | O dashboard deve mostrar, para cada refúgio, a última leitura de temperatura e umidade com data e hora, e indicar quando ela estiver desatualizada, conforme o critério da Seção 3.3.2. | Alta | Implementado (protótipo web) |
| RF016 | Exibir o histórico em gráficos | O dashboard deve apresentar gráficos de série temporal de temperatura e umidade por refúgio, com filtro de período. | Alta | Implementado (protótipo web) |
| RF017 | Armazenar o histórico de leituras | A plataforma deve armazenar cada leitura recebida, associada ao device e à data e hora da coleta, e mantê-la disponível para consulta durante o período de retenção configurado. Uma leitura dentro desse período deve aparecer no histórico do refúgio no dashboard. | Alta | Implementado no servidor/banco; CT24 confirma registros no servidor e CT28 de consulta direta ao banco pendente |
| RF018 | Indicar o status de cada device | O dashboard deve exibir o status de cada device, que pode ser online, sem comunicação ou com falha de sensor. O critério de cada status segue a Seção 3.3.2. | Média | Implementado no protótipo web. O CT37 confirma a interrupção e a retomada no dashboard, sem registro do instante do religamento. |
| RF019 | Sinalizar a necessidade de manutenção | O dashboard deve destacar os devices com falha de sensor ou sem comunicação, para que a equipe de manutenção saiba quais pontos verificar. | Média | Implementado (protótipo web) |
| RF035 | Avisar a manutenção fora do painel | A plataforma deve abrir um chamado de manutenção e avisar a equipe por e-mail e por notificação no celular quando um dispositivo ativo passar a sem comunicação ou a com falha de sensor, com o refúgio, o motivo e o horário. O critério de cada aviso segue a Seção 3.3.2. | Média | Implementado no servidor. O CT42 ficou parcial: abertura e encerramento do chamado e aceite dos canais estão registrados. A entrega ao celular foi relatada pelo executor e segue sem captura. A falha do AHT10 foi exercitada no mesmo ensaio, conforme o registro do ensaio. |
| RF036 | Exportar o histórico de leituras | O dashboard deve permitir baixar em um arquivo CSV o histórico de leituras de um refúgio no período escolhido, com a data, a hora, a temperatura, a umidade e o estado do sensor de cada leitura. | Baixa | Implementado (protótipo web), com teste automático da montagem do arquivo; nenhum caso de teste executado com leituras do protótipo físico |

Os requisitos RF020 a RF025 tratam do ponto de hidratação, uma funcionalidade complementar.

| ID    | Requisito | Descrição | Prioridade | Status |
|-------|-----------|-----------|------------|--------|
| RF020 | Indicar disponibilidade de água | O dispositivo deve indicar se há água no ponto de hidratação e sinalizar a necessidade de reabastecimento. | Baixa | Planejado |
| RF021 | Detectar consumo de água | O dispositivo deve detectar o início e o fim de cada retirada de água no ponto de hidratação a partir do sensor instalado no ponto (o sensor de vazão YF-S201 previsto na BOM, Seção 3.1.7). | Baixa | Planejado |
| RF022 | Indicar localmente o consumo de água | Enquanto houver consumo detectado, o dispositivo deve sinalizá-lo na interface local (por exemplo, um LED próprio aceso). | Baixa | Planejado |
| RF023 | Registrar e enviar o consumo | O dispositivo deve registrar cada evento de consumo (início, fim e, quando houver sensor compatível e calibrado, o volume medido) e enviá-lo à plataforma junto às demais leituras. | Baixa | Planejado |
| RF024 | Exibir o consumo de água no dashboard | O dashboard deve mostrar, por refúgio, se a água está em uso no momento e o histórico de consumo por período (por exemplo, eventos por hora ou, quando houver medição, volume por dia). | Baixa | Planejado |
| RF025 | Sinalizar consumo anormal | O sistema deve sinalizar para manutenção o ponto de hidratação com consumo anormal (possível vazamento ou defeito), conforme os critérios da Seção 3.3.2. | Baixa | Planejado |

Os requisitos RF026 a RF032 tratam do aplicativo da população. O aplicativo é uma interface complementar e opcional. Tudo funciona sem ele, a sinalização no próprio refúgio (RF004 a RF006) continua sendo a interface que não exige celular, cadastro nem aplicativo, e o aplicativo existe para orientar quem quiser encontrar o refúgio mais próximo e ver como ele está. O código dispõe de modo com dados simulados e modo de consulta ao Supabase; falta documentar a demonstração de ponta a ponta com uma leitura real do dispositivo.

| ID    | Requisito | Descrição | Prioridade | Status |
|-------|-----------|-----------|------------|--------|
| RF026 | Listar os refúgios por proximidade | O aplicativo deve listar os refúgios do mais perto para o mais longe, a partir da posição da pessoa ou do bairro escolhido, mostrando a distância, o nível de conforto e o status de cada um (RN27). | Alta | Implementado (protótipo web) |
| RF027 | Usar a localização só no aparelho | O aplicativo deve pedir a localização somente depois de a pessoa permitir, ler a posição uma única vez por tentativa no próprio aparelho e usá-la apenas para calcular as distâncias, sem enviá-la nem guardá-la (RN25). | Alta | Implementado (protótipo web) |
| RF028 | Escolher o bairro | Quando a pessoa não permitir a localização, ou o aparelho não a fornecer, o aplicativo deve permitir escolher o bairro, e a lista passa a ser ordenada a partir dele (RN26). | Alta | Implementado (protótipo web) |
| RF029 | Exibir os refúgios no mapa e filtrar | O aplicativo deve mostrar os refúgios em um mapa e na lista, com filtro de "funcionando agora" e de tipo de refúgio (ao ar livre ou fechado) (RN31), e uma vista de mapa de calor feita só com as temperaturas atuais. | Média | Implementado (protótipo web) |
| RF030 | Detalhar o refúgio | O aplicativo deve mostrar, ao abrir um refúgio, o nome, o tipo, o bairro, a distância, o nível de conforto com a temperatura e a umidade, a data e a hora da leitura, o funcionamento e o caminho até o local (RN28). | Alta | Implementado (protótipo web) |
| RF031 | Exibir orientações no aplicativo | Nos níveis de atenção e grave, o aplicativo deve mostrar uma orientação curta de proteção (RN30), junto com o aviso de que a medição não é alerta oficial (RN06). | Média | Implementado (protótipo web) |
| RF032 | Indicar quando não há dado atual | O aplicativo deve explicar, sem mostrar nível nem temperatura, quando o refúgio está sem comunicação, sem dado recente ou com falha de sensor, e quando o aparelho está sem internet (RN28). | Alta | Implementado (protótipo web) |

A posição de quem usa o aplicativo não é coletada pelo SEMASA (RN25), e nenhum desses requisitos identifica ou acompanha quem usa o refúgio.

Um *device* é o registro do dispositivo físico dentro da plataforma, vinculado ao refúgio climático onde ele está instalado (RF011). O identificador e a chave do device (RF012) funcionam como usuário e senha do aparelho. O dispositivo os usa ao se conectar ao broker, e a plataforma associa as leituras daquela conexão ao refúgio do device e recusa conexões de dispositivos não cadastrados. A chave não vai no conteúdo das mensagens (RNF06). Já a chave de usuário do dashboard (RF014) identifica as pessoas da gestão do SEMASA; nenhum RF identifica ou acompanha quem usa o refúgio.

Os níveis e avisos do dispositivo (RF004 a RF006) são orientativos e não substituem os alertas oficiais da Defesa Civil. Os requisitos RF020 a RF025 tratam da água no ponto de hidratação, e o TAPI os coloca como funcionalidade complementar, sujeita a estudo de viabilidade. As restrições do TAPI que valem para todos os RF, como não tratar dados pessoais, não se apresentar como alerta oficial e não acionar reposição automática de água, estão nas regras de negócio da Seção 3.3.2. O protótipo atual publica periodicamente no tópico individual do device a cada 30 s; o botão pode antecipar um envio, respeitando o mínimo de 3 s entre publicações. O período de retenção e os tempos de consumo ainda precisam ser definidos.

O firmware sprint-05_esp32_v05 lê o módulo GPS, mas só escreve a posição no Monitor Serial e não a envia ao servidor. Na Seção 3.3.6, o GPS aparece como um experimento fora da configuração principal, e por isso ele não ganhou RF. A posição de cada refúgio no mapa continua vindo do cadastro (RF011). Um RF para a posição medida pelo dispositivo só faz sentido quando o grupo decidir enviá-la na mensagem MQTT.

As User Stories criadas na Sprint 4 foram conferidas com estes RF. A US-14 usa os RF020 a RF025, a US-15 usa o RF008, o RF011 e o RF012, e a US-16 usa o RF003, o RF008, o RF018 e o RF034. A US-12, o aviso de manutenção no celular, usa o RF035, com o RF018 e o RF019, e a US-13, a exportação dos dados, usa o RF036, com o RF016 e o RF017. A US-17, sobre o descarte, é atendida pelo Manual de Instruções e não descreve uma função da solução, e por isso também não ganhou RF.

Na Sprint 2, os RF deixaram de trazer critérios de qualidade, que passaram a ser medidos pelos requisitos não funcionais da Seção 3.3.3. O tempo do ciclo de leitura (2 s no protótipo) e a frequência com que o broker recebe as mensagens saíram do RF001 e do RF010 e ficam para o requisito de eficiência de desempenho. A continuidade das leituras e da exibição local durante a queda do Wi-Fi saiu do RF008 e fica para o requisito de confiabilidade, junto com a RN20. A leitura do nível de conforto sem interação de quem está no refúgio saiu do RF005 e fica para o requisito de usabilidade. Esses critérios correspondem ao RNF03, ao RNF04 e ao RNF02 da Seção 3.3.3, respectivamente. O RF007 e a RN15, que tratavam do aviso sonoro do nível grave, foram retirados, porque o nível é comunicado pelo display e pelo LED (RF005), e a montagem física da Seção 3.4.2 não tem buzzer. Os identificadores ficaram reservados para não alterar a numeração dos demais requisitos e regras. O status de cada RF considera o firmware e os resultados documentados, sem confundir implementação com teste concluído. No protótipo físico, o CT11 confirma a leitura e a exibição local (RF001, RF002 e RF005), e o CT17 confirma a indicação de falha do sensor (RF003). A classificação do RF004 está completa no Wokwi, onde os CT01 a CT06 cobrem os três níveis; no protótipo físico, o CT11 cobre o nível confortável e o CT12 registra parcialmente a transição para atenção, enquanto a execução dos CT13 a CT16 foi relatada pelo grupo, sem registros preservados. Os firmwares da Sprint 3 e da Sprint 4 usam 29 °C como limite de atenção, conforme a RN02. Nos protótipos web, o cadastro com coordenadas (RF011) passou nos CT-D10 e CT-D11, o acesso por login (RF014) nos CT-D01 a CT-D05, a última leitura e a marca de desatualizada (RF015) no CT-D06, o histórico por período (RF016) no CT-D08 e o status dos devices com o destaque para manutenção (RF018 e RF019) nos CT-D06 e CT-D07. Para comunicação, o firmware implementa Wi-Fi com reconexão (RF008), formatação (RF009 e RF013) e publicação MQTT a cada 30 s (RF010). O CT23 passou para conexão com credencial válida, e o CT24 passou para publicação e registro no servidor; o CT25 segue parcial por limitações do enquadramento, e o CT30 passou para retomada após indisponibilidade do servidor. O CT31, de credencial inválida, e o CT32, de publicação da falha do sensor, foram executados em 30/11 com a versão sprint-04_esp32_v04: o servidor recusou a chave inválida, com a conferência visual das telas pendente, e a falha foi publicada e gravada. O CT29, de indisponibilidade do Wi-Fi, permanece pendente. O CT28, que consulta diretamente a leitura no banco, também está pendente. A leitura inválida do RF003 vale para a falha simulada nos CT09 e CT10 e para a leitura inválida do AHT10 no firmware físico. As orientações do RF006 ainda não aparecem no display e seguem planejadas. O RF033 ainda não tem caso de teste, e por isso o status dele aponta só o código. O RF034 passou no teste dos botões de 30/11, registrado junto com o resultado do CT27 na Seção 3.4.3.

### <a name="s3-3-2"></a>3.3.2. Regras de Negócio (sprint 1, refinar até sprint 5)

As regras propostas a seguir traduzem as diretrizes do TAPI para o tratamento das leituras ambientais, a operação do dispositivo, a transmissão e o armazenamento dos dados, a visualização no dashboard e a comunicação local com os usuários do refúgio climático. Para permitir a verificação nesta etapa, as faixas de conforto adotam provisoriamente os mesmos parâmetros demonstrativos do protótipo Wokwi descrito na Seção 3.4.1. Esses valores não constituem critério clínico ou alerta meteorológico oficial e deverão ser validados com o SEMASA e com a Secretaria de Saúde antes do uso em ambiente real.

| ID   | Descrição | RF associado |
|------|-----------|--------------|
| RN01 | Uma leitura somente deve ser considerada válida quando o sensor retornar valores numéricos finitos dentro da faixa de medição documentada para o componente. No protótipo do Wokwi, com o DHT22, a faixa é de −40 °C a 80 °C e de 0% a 100% de umidade relativa. No protótipo físico, com o AHT10, a faixa aceita é de −40 °C a 80 °C e de 0% a 100% de umidade relativa. O componente mede até 85 °C (LCSC ELECTRONICS, [s.d.]), mas o firmware físico usa 80 °C como limite, que é mais restrito, e a regra segue o firmware. Se qualquer valor estiver ausente, não for numérico ou estiver fora desses limites, o sistema não deve calcular nem apresentar uma classificação de conforto como se fosse atual. Em uma nova troca de sensor, os limites passam a ser os do componente adotado. | RF001, RF002, RF003 e RF004 |
| RN02 | Como proposta do grupo, a validar com o SEMASA, o nível de conforto térmico deve seguir o índice de calor do Serviço Nacional de Meteorologia dos Estados Unidos (NWS), que junta a temperatura e a umidade numa só medida da sensação de calor no corpo (NATIONAL WEATHER SERVICE, [s.d.]). Com a temperatura do ar a partir de 80 °F (26,7 °C), o índice é calculado pela equação do NWS. Abaixo disso, vale a própria temperatura do ar, porque a tabela do NWS começa em 80 °F. Por isso, com a umidade muito alta, o nível passa de confortável para atenção de uma vez quando o ar chega a 26,7 °C. Com 90% de umidade, por exemplo, 26,6 °C fica confortável e 26,7 °C já tem índice de 29,9 °C. O nível é *grave* quando o índice for maior ou igual a 90 °F (32,2 °C), início da faixa em que insolação, cãibras e exaustão pelo calor são possíveis com exposição prolongada, *atenção* quando estiver entre 80 °F (26,7 °C) e 90 °F, faixa em que a fadiga é possível, e *confortável* abaixo de 80 °F. O nível confortável indica ausência de risco de calor. Frio e ar muito seco não são classificados por esta regra e ficam entre as pendências com o SEMASA. | RF004, RF029 e RF030 |
| RN03 | Para cada ciclo de medição válido, enquanto estiver ligada (RN32), a interface local deve comunicar, em linguagem simples, a temperatura, a umidade relativa e o respectivo nível de conforto térmico, sem depender da leitura exclusiva dos valores numéricos pelo usuário. | RF005 e RF033 |
| RN04 | Nos níveis de atenção e grave, a interface local deve apresentar orientações preventivas relacionadas à busca por sombra, à hidratação e à redução da exposição prolongada ao calor. O conteúdo dessas orientações deverá ser validado com o SEMASA e com a Secretaria de Saúde antes do uso em ambiente real. | RF006 e RF031 |
| RN05 | No dashboard, a última medição deve ser identificada como desatualizada quando não houver nova mensagem autenticada do dispositivo por um período superior a duas vezes o intervalo de envio configurado. Exatamente duas vezes o intervalo ainda é atual. Com o intervalo de 60 s dos dados simulados, a medição é atual até 120 s e passa a desatualizada em 121 s. Uma medição desatualizada pode permanecer disponível no histórico, mas não deve ser apresentada como condição atual do refúgio. | RF015, RF018 e RF032 |
| RN06 | As medições do protótipo podem orientar a comunicação de conforto térmico, mas não podem ser apresentadas como alerta meteorológico ou de emergência oficial. Quando houver integração com um alerta oficial, a interface deve identificar explicitamente a fonte responsável, como a Defesa Civil. | RF004, RF005, RF006 e RF031 |
| RN07 | Cada dispositivo deve possuir um identificador único e estar vinculado a apenas um refúgio climático. | RF011 e RF012 |
| RN08 | Cada registro transmitido deve conter o identificador do dispositivo, o momento da coleta, a temperatura, a umidade e o estado operacional. Quando o estado for *em operação*, a temperatura e a umidade devem conter valores válidos. Quando for *falha de sensor*, esses dois campos devem ser enviados como nulos, sem reutilizar a última medição válida como se fosse atual. Na mensagem, os dois estados são escritos como *em_operacao* e *falha_sensor* (RNF06). | RF009 e RF013 |
| RN09 | Ao obter uma leitura inválida ou indisponível de temperatura ou umidade, o dispositivo deve transmitir o registro com estado *falha de sensor* e com os dois campos de medição nulos, conforme a RN08. Esse registro não pode ser enviado como uma medição ambiental em operação. | RF003, RF009 e RF013 |
| RN10 | As medições devem ser armazenadas em ordem cronológica e separadas de acordo com o refúgio climático que as originou. | RF016 e RF017 |
| RN11 | Para determinar o status do dispositivo, o sistema deve considerar *online* aquele cuja mensagem autenticada mais recente tenha sido recebida há, no máximo, duas vezes o intervalo de envio configurado e indique operação normal, *com falha de sensor* aquele cuja mensagem mais recente, recebida dentro desse período, informe a falha, e *sem comunicação* aquele que permaneça por período superior a duas vezes o intervalo de envio sem enviar mensagem autenticada. | RF013, RF018, RF019 e RF032 |
| RN12 | O cadastro de usuários do dashboard deve ser autorizado pela gestão do SEMASA. O perfil de *consulta* pode visualizar leituras, históricos e estados dos dispositivos. O perfil de *administração* também pode cadastrar usuários e dispositivos, vinculando cada dispositivo a um refúgio existente. Cada acesso deve utilizar uma credencial institucional individual e somente usuários cadastrados podem consultar as informações administrativas. | RF011 e RF014 |
| RN13 | A disponibilidade de água somente deve ser apresentada quando houver um mecanismo compatível de medição instalado no ponto de hidratação. | RF020 |
| RN14 | O sistema não deve acionar automaticamente bombas, reposição de água ou qualquer outro mecanismo de reabastecimento. | RF020 |
| RN15 | Retirada na Sprint 2, junto com o RF007, porque o aviso sonoro do nível grave saiu da solução. O protótipo físico não tem buzzer, e o nível grave é comunicado pelo display e pelo LED vermelho (RF005 e RN03). Identificador mantido para não alterar a numeração das demais regras. | Não se aplica |
| RN16 | A plataforma somente deve incorporar ao histórico um registro com estado *em operação* quando ele contiver identificador do dispositivo, momento da coleta e valores válidos de temperatura e umidade. Um registro com estado *falha de sensor* deve conter identificador, momento da coleta e os campos de temperatura e umidade nulos. Registros que não atendam ao conjunto de campos exigido para seu estado devem ser rejeitados. | RF009, RF012 e RF017 |
| RN17 | Quando a mensagem mais recente indicar falha do sensor, o dashboard deve apresentar a falha como estado atual do dispositivo. A última leitura ambiental válida pode continuar visível com sua data e hora originais, desde que seja marcada explicitamente como desatualizada e não seja apresentada como condição atual do refúgio. | RF013, RF015, RF018, RF019 e RF032 |
| RN18 | O dispositivo e suas interfaces não devem coletar, armazenar ou transmitir dados pessoais nem informações destinadas a identificar ou acompanhar individualmente os usuários dos refúgios climáticos. No aplicativo da população, a posição lida no próprio aparelho para ordenar os refúgios por distância não pode ser enviada, gravada, registrada em log nem colocada no endereço da página, e o SEMASA não a coleta (RN25). | RF009 e RF026 a RF028 |
| RN19 | O monitoramento ambiental e a comunicação local devem permanecer ativos durante todo o ano enquanto o dispositivo estiver ligado, independentemente da estação, da existência de onda de calor ou da emissão de alerta oficial. No protótipo da Sprint 4, a comunicação local continua disponível o ano todo, mas os displays e os LEDs de nível só acendem quando alguém se aproxima do dispositivo (RN32). A medição, a classificação e o envio das leituras não param. | RF001, RF002, RF004, RF005 e RF033 |
| RN20 | Durante a indisponibilidade da rede WiFi, o dispositivo deve continuar realizando as leituras, a classificação e a comunicação local. Dados que não tenham sido recebidos pela plataforma não podem ser apresentados no dashboard como atuais; caso sejam enviados após a reconexão, devem conservar o momento original da coleta e a ordem cronológica. | RF008, RF010, RF015, RF017 e RF032 |
| RN21 | A interface acessível ao público pode apresentar medições ambientais, níveis de conforto e orientações preventivas, mas não deve expor credenciais, tokens, configurações de rede ou informações técnicas que comprometam a segurança física ou lógica dos equipamentos. | RF005, RF006, RF012, RF014 e RF030 |
| RN22 | Um consumo de água deve ser sinalizado para manutenção quando permanecer contínuo por tempo superior ao limite configurado ou quando não houver consumo durante o período configurado dentro do horário de funcionamento do refúgio. A ausência de consumo fora desse horário não deve gerar sinalização. | RF025 |
| RN23 | Um evento de consumo de água deve começar quando o sensor detectar o início do fluxo e terminar quando o fluxo cessar. O volume somente deve ser calculado e apresentado quando houver sensor compatível e calibrado; sem essa capacidade, o sistema não deve estimá-lo. | RF021, RF022, RF023 e RF024 |
| RN24 | O intervalo periódico de envio configurado em cada dispositivo deve ser de, no mínimo, 30 s. Uma solicitação de envio imediato pelo botão pode antecipar a publicação periódica, respeitando o intervalo mínimo de 3 s entre duas publicações imposto pelo limite do servidor. | RF010, RF015 e RF018 |
| RN25 | A posição de quem usa o aplicativo só pode ser lida no próprio aparelho, depois de a pessoa permitir, uma única vez por tentativa e com precisão baixa, e deve ser arredondada para cerca de 100 m. Ela deve ficar apenas na memória do aplicativo e não pode ser enviada, gravada, registrada em log nem colocada no endereço da página, e o SEMASA não a coleta. Esta regra detalha a RN18 para o aplicativo. | RF026 e RF027 |
| RN26 | Quando a pessoa não permitir a localização, ou a leitura da posição falhar, o aplicativo deve oferecer a escolha do bairro, sem mensagem técnica. O bairro escolhido vale mais que a posição do aparelho, também não é enviado nem guardado, e a distância passa a ser calculada a partir do centro aproximado do bairro. | RF027 e RF028 |
| RN27 | A lista do aplicativo deve ser ordenada pela distância, calculada no próprio aparelho, do refúgio mais perto para o mais longe, e deve mostrar a distância de cada refúgio. | RF026 |
| RN28 | No aplicativo, uma leitura desatualizada (RN05), de dispositivo sem comunicação (RN11) ou com falha de sensor (RN17), e qualquer leitura quando o aparelho estiver sem internet, nunca deve ser apresentada como condição atual. Nesses casos, o aplicativo não mostra nível nem temperatura atual e informa o motivo. Sem internet, ele avisa que os dados podem estar antigos e mostra a hora do último dado (RN20). | RF030 e RF032 |
| RN29 | A latitude e a longitude do refúgio devem ser números válidos e ficar dentro dos limites de Santo André. | RF011 |
| RN30 | As orientações do aplicativo seguem a RN04. Nos níveis de atenção e grave, elas indicam sombra, hidratação e redução da exposição ao calor e, no nível grave, citam também o 192 (SAMU) para quem passar mal. O texto deve ser validado com o SEMASA e com a Secretaria de Saúde antes do uso em ambiente real e não é alerta oficial (RN06). | RF031 |
| RN31 | O filtro "funcionando agora" do aplicativo deve considerar um refúgio aberto somente quando o horário atual de Brasília estiver dentro do funcionamento cadastrado (24 h ou dias e horários), e o filtro de tipo deve mostrar só os refúgios do tipo escolhido. A lista e o mapa devem mostrar sempre os mesmos refúgios. | RF029 |
| RN32 | A interface local deve ligar quando o sensor de presença registrar três medições seguidas a até 100 cm do dispositivo, feitas a cada 100 ms. Ela deve continuar ligada enquanto houver medição a até 120 cm e apagar 5 s depois da última medição nessa faixa. A diferença entre 100 cm e 120 cm evita que os displays pisquem quando a pessoa fica perto do limite. Com a interface apagada, a medição, a classificação e o envio continuam, e a falha do sensor segue indicada pelo LED amarelo piscando. Esses valores são do protótipo e devem ser validados no refúgio. | RF005 e RF033 |
| RN33 | O botão de reinício só deve reiniciar o dispositivo depois que o pressionamento ficar estável por 50 ms, para que um ruído elétrico no contato não reinicie a placa. O mesmo filtro de 50 ms vale para o botão de envio imediato (RN24). Depois do reinício, o dispositivo volta a medir e a enviar com a mesma configuração gravada, sem nenhuma ação na plataforma. | RF010 e RF034 |
| RN34 | Quando um dispositivo ativo passar a *sem comunicação* (RN11) ou a *com falha de sensor* (RN17), a plataforma deve abrir um chamado de manutenção e enviar um único aviso à equipe, por e-mail e por notificação no celular. A situação dos dispositivos é conferida a cada 15 s, e o mesmo problema no mesmo dispositivo não gera um novo aviso antes de 10 min. O chamado aberto pelo aviso é encerrado quando o dispositivo volta a enviar leituras e, no caso da falha, quando volta a enviar leituras válidas. O aviso é interno, vai só para os canais da equipe de manutenção, não traz dado de quem usa o refúgio (RN18) e diz que não é alerta oficial (RN06). Um problema que surge com o servidor desligado só é percebido quando ele volta, e não gera aviso. | RF018, RF019 e RF035 |

Na Sprint 2, as regras foram conferidas com os requisitos não funcionais da Seção 3.3.3. Naquela conferência, a RN24 foi a única regra nova. Ela vem do RNF03, porque os prazos da RN05 e da RN11 são calculados a partir do intervalo de envio. Com o intervalo de 60 s usado nos dados simulados dos protótipos, uma leitura passa a ser considerada desatualizada depois de 120 s sem mensagem. As demais regras mantiveram o conteúdo e a numeração. O RF associado de cada uma foi conferido com a Seção 3.3.1, e os estados da RN08 ganharam a forma usada na mensagem do RNF06. Depois dessa conferência, as regras RN25 a RN31 passaram a tratar do aplicativo da população (localização só no aparelho, escolha do bairro, ordem por distância, dado nunca apresentado como atual, orientações e filtros) e das coordenadas do refúgio, e a RN18 passou a citar o aplicativo.

Na Sprint 3, os valores das regras foram conferidos de novo com os RNF da Seção 3.3.3 e com os protótipos. O intervalo periódico mínimo de 30 s da RN24 é o mesmo atraso máximo de 30 s do RNF03, e todos os 14 dispositivos dos dados simulados usam intervalo de 60 s, acima desse mínimo. O botão do protótipo físico pode solicitar uma publicação antecipada, com pelo menos 3 s entre envios; essa exceção não altera o intervalo configurado para o envio periódico. Os prazos de duas vezes o intervalo periódico da RN05 e da RN11 partem desse mesmo intervalo, e por isso nenhum dispositivo que envia dentro do atraso do RNF03 aparece como desatualizado. As faixas da RN02 são as mesmas das leituras de fronteira do RNF01 (28,9 °C e 29 °C para a atenção, 32 °C para o grave e 40% e 30% para a umidade) e as do firmware do Wokwi. A faixa de leitura da RN01 passou a seguir o sensor de cada protótipo.

As regras descrevem o comportamento exigido da solução, e nem todo esse comportamento já foi verificado no protótipo físico. O firmware da Sprint 3 (sprint-03_esp32_v03) passou a usar as faixas da RN02, com 29 °C para a atenção, e a conferir a temperatura e a umidade antes de classificar. Ele aceita temperaturas entre −40 °C e 80 °C, e a RN01 passou a usar esse mesmo limite no protótipo físico, abaixo dos 85 °C que o AHT10 consegue medir. O envio periódico ao broker a cada 30 s respeita o mínimo da RN24; a publicação antecipada solicitada pelo botão é uma exceção, limitada a no máximo uma mensagem a cada 3 s. A conformidade do protótipo físico com a RN01 e a RN02 ainda depende de registros verificáveis dos casos de atenção e grave (CT13 a CT16) da Seção 3.4.2. A coluna de RF associado foi conferida com a Seção 3.3.1, e todas as regras citam RF existentes, nenhuma cita o RF007. Nenhuma regra nova foi criada, porque os valores dos RNF que ainda não têm regra, como os 99% de disponibilidade do RNF04 e os 30 min de instalação do RNF08, são metas de qualidade medidas em teste, e não decisões de negócio.

Na Sprint 4, os limites e os tempos das regras foram conferidos com o firmware sprint-04_esp32_v04 e com o código do servidor e dos protótipos web. As faixas da RN02 são as mesmas do firmware, com 29 °C e 32 °C para a temperatura e 40% e 30% para a umidade. O firmware publica a cada 30 s e aceita um envio pelo botão a cada 3 s, como pede a RN24, e o servidor recebe até 20 mensagens por minuto de cada dispositivo, o que corresponde a uma mensagem a cada 3 s. O prazo de duas vezes o intervalo de envio da RN05 e da RN11 é o mesmo usado pelo código dos protótipos web. A versão da Sprint 4 trouxe duas funções novas, e cada uma ganhou uma regra. A RN32 define quando a interface local liga e apaga com a presença (RF033), e a RN33 define o filtro do botão de reinício (RF034). Depois, o aviso de manutenção por e-mail e push entrou no servidor, e a RN34 registra quando ele é enviado e quando o chamado é encerrado (RF035). A RN03 e a RN19 passaram a citar a RN32, e a RN01 passou a usar o limite de 80 °C do firmware físico. Nenhuma regra existente mudou de número, e a RN15 continua reservada.

Na Sprint 5, a RN02 passou a usar o índice de calor. A primeira versão classificava a temperatura e a umidade separadas, com *ou*, como pedido na avaliação da Sprint 3: grave com 32 °C ou mais ou umidade abaixo de 30%, e atenção com 29 °C ou mais ou umidade abaixo de 40%. Com isso, um dia ameno e seco, de 25 °C e 29% de umidade, saía como grave, e um dia abafado, de 30 °C e 95%, saía só como atenção, embora o calor úmido seja o mais perigoso, porque o suor deixa de refrescar o corpo. O índice de calor resolve os dois casos com uma medida única e com fonte: 25 °C e 29% ficam confortáveis, e 30 °C e 95% chegam a um índice de 42,4 °C, que é grave. A versão sprint-05_esp32_v05 do firmware, que é a versão entregue e a do Manual de Instruções, classifica pelo índice de calor, e foi a usada no vídeo demonstrativo de 17/12/2026. O firmware sprint-04_esp32_v04, usado nos testes de 30/11/2026, segue a primeira versão, e os casos de teste executados da Seção 3.4 descrevem essa versão. O banco e os protótipos web ainda seguem a primeira versão e passam a usar o índice depois da validação com o SEMASA, por isso o nível do painel pode ser diferente do nível do dispositivo, e o CT-RN02 do [planejamento de testes](outros/planejamento-rn-rtm.md) já traz as fronteiras da regra nova.

### <a name="s3-3-3"></a>3.3.3. Requisitos Não Funcionais segundo a ISO/IEC 25010 (sprints 2 a 5)

Os requisitos não funcionais (RNF) descrevem como a solução deve funcionar, e não o que ela faz. Eles tratam de qualidades como acerto, rapidez, facilidade de uso e segurança. A organização segue as oito características de qualidade de produto da ISO/IEC 25010:2011, norma internacional que define o que observar na qualidade de um sistema (INTERNATIONAL ORGANIZATION FOR STANDARDIZATION, 2011). Cada RNF pertence a uma característica, traz uma métrica ou um critério de teste que permite dizer se ele foi atendido e uma justificativa ligada ao Termo de Abertura do Projeto (TAPI), às regras de negócio da Seção 3.3.2 ou às personas da Seção 3.2.1.

| ID | Característica da ISO/IEC 25010 | Requisito | Métrica ou critério de teste | Justificativa |
|----|---------------------------------|-----------|------------------------------|---------------|
| RNF01 | Adequação funcional, na subcaracterística correção funcional, que é entregar o resultado certo | O nível de conforto exibido pelo dispositivo deve corresponder às faixas da RN02 em toda leitura válida. Nenhum nível de conforto deve ser exibido quando a leitura for inválida, conforme a RN01. | Passa se 100% das leituras de fronteira do CT-RN02 (28,9 °C e 40%, 29 °C e 40%, 32 °C e 50%, 25 °C e 29%) e dos casos CT01 a CT06 resultarem no nível esperado, e se nenhum nível for exibido nos casos de falha do sensor (CT-RN01 e CT09). Uma única classificação errada reprova o requisito. No protótipo Wokwi, os casos CT01 a CT06 e CT09 da Seção 3.4.1 já foram executados com o resultado esperado. No protótipo físico, o CT11 da Seção 3.4.2 confirmou o nível confortável e o CT17 confirmou que nenhum nível é exibido durante a falha do AHT10, e as leituras de fronteira ainda não foram executadas. | O TAPI pede uma solução para monitorar e comunicar as condições de conforto térmico dos refúgios (SEMASA, 2026a). O nível exibido é a informação que a pessoa usa para decidir se permanece ou segue (Seção 1.3). Uma classificação errada pode levar Dona Cida a permanecer em uma condição grave acreditando que ela é confortável. |
| RNF02 | Usabilidade, nas subcaracterísticas reconhecibilidade da adequação e operabilidade, que são perceber que a interface atende à necessidade e conseguir usá-la sem ajuda | A pessoa no refúgio deve identificar o nível de conforto sem tocar no dispositivo e sem precisar interpretar os valores de temperatura e umidade. O nível deve ser comunicado pela cor do LED e pelo nome do nível no display, para que a cor não seja o único sinal. | Teste com pelo menos cinco pessoas que não participaram do projeto, sem explicação prévia e a cerca de 1 m do dispositivo. Passa se, em cada um dos três níveis (confortável, atenção e grave), pelo menos quatro das cinco pessoas identificarem o nível correto em até 10 segundos, sem interagir com o aparelho. Esta meta é uma proposta do grupo e será validada no protótipo físico. | O TAPI pede que o dispositivo ofereça informações simples, para que a população compreenda as condições de conforto térmico do local (SEMASA, 2026a). A RN03 exige comunicar o nível sem depender da leitura dos valores numéricos. Dona Cida, de 68 anos, lê a interface local durante uma onda de calor e não tem por que manusear o aparelho (Seção 3.2.1). |
| RNF03 | Eficiência de desempenho, na subcaracterística comportamento temporal, que é o tempo que o sistema leva para responder | No refúgio, o display e o LED devem mostrar o nível de conforto da nova condição em até 3 s depois que a temperatura ou a umidade mudar. No dashboard, cada leitura deve aparecer em até 30 s depois do momento da coleta registrado pelo dispositivo, com a rede WiFi disponível. Cada envio leva a leitura feita no ciclo anterior à publicação, por isso o limite vale qualquer que seja o intervalo de envio configurado. As leituras guardadas durante a falta de WiFi e enviadas depois da reconexão (RN20) ficam fora desse limite. O relógio do dispositivo é acertado pelo protocolo NTP a cada conexão à rede (MILLS et al., 2010), para que o momento da coleta e o horário do painel tenham a mesma referência. | No local, o tempo é medido do ajuste da temperatura ou da umidade no sensor até a troca do nível no display e no LED, nos casos CT01 a CT06. Passa se todos ficarem em até 3 s, valor que soma o ciclo de leitura de 2 s usado nas duas versões do firmware (Seções 3.4.1 e 3.4.2) a 1 s para a leitura do sensor e a atualização da tela. No dashboard, o tempo é a diferença entre o momento da coleta enviado na mensagem e o momento em que a leitura aparece no painel, com os dois relógios sincronizados por NTP, medida em 20 envios seguidos. Passa se pelo menos 19 dos 20 envios ficarem em até 30 s. A implementação MQTT existe, mas esse limite continua sem medição documentada de ponta a ponta entre a coleta física e a exibição no dashboard. Em 02/12, seis leituras seguidas do protótipo físico chegaram ao servidor até 1 s depois da coleta, e uma delas apareceu no dashboard com a mesma data e hora gravadas no banco. O tempo até a exibição no painel ainda não foi medido nos 20 envios do critério. | O TAPI pede o monitoramento das condições dos pontos em tempo real (SEMASA, 2026a). Quando Dona Cida chega ao refúgio, o display precisa mostrar a condição daquele momento, e não a de minutos antes. Alice Nunes acompanha vários refúgios pelo painel e precisa de leituras recentes para decidir onde agir (Seção 3.2.1). |
| RNF04 | Confiabilidade, nas subcaracterísticas disponibilidade, tolerância a falhas e recuperabilidade, que são funcionar quando necessário, continuar funcionando diante de uma falha e voltar ao normal depois dela | O dispositivo deve medir, classificar e exibir o nível de conforto de forma contínua enquanto estiver ligado, em qualquer época do ano (RN19). Sem WiFi, a medição e a exibição local devem continuar, e as leituras enviadas depois da reconexão devem manter o momento original da coleta (RN20). Depois de uma queda de energia, o dispositivo deve voltar a medir e exibir sozinho, sem que alguém precise mexer nele. | O teste roda no protótipo físico por 72 h seguidas, com o registro de cada ciclo no Monitor Serial. Passa se pelo menos 99% dos ciclos esperados tiverem leitura registrada, contando apenas o tempo em que o dispositivo está alimentado. Durante o teste, o WiFi é desligado por 30 min, e passa se nenhum ciclo deixar de atualizar o display nesse tempo e se as leituras enviadas depois mantiverem o momento da coleta. A alimentação também é cortada e religada três vezes. Esses cortes ficam fora da conta dos 99% e são avaliados à parte, e passa se em todos o display voltar a mostrar uma leitura em até 60 s, sem nenhum comando manual. As metas de 99% e de 60 s são propostas do grupo e serão validadas no protótipo físico. A recuperação depois da desconexão do sensor segue o caso CT17 da Seção 3.4.2, já executado. Nele, o display indicou a falha do AHT10 e as leituras voltaram depois que a conexão do sensor foi restabelecida. Com a versão da Sprint 4, o CT32 repetiu a falha e a volta do AHT10 sem reinício do dispositivo. No teste dos botões de 30/11, o dispositivo voltou a publicar entre 32 s e 35 s depois de cada reinício pelo botão, sem nenhuma outra ação. Esse reinício não substitui os cortes de energia do critério. O teste de 72 h, a falta de WiFi e os cortes de energia ainda não foram executados. | O TAPI prevê a instalação em espaços externos, sujeitos a sol, chuva e variações de temperatura, e pede alimentação e conectividade adequadas ao local (SEMASA, 2026a). Nessas condições, a queda de rede e de energia é esperada, e o refúgio não pode ficar sem informação por isso. A RN19 exige o monitoramento durante todo o ano, e a RN20 exige que o dispositivo continue funcionando no local sem WiFi. Para Dona Cida, o display é a única fonte de informação no refúgio. Para Alice Nunes, um dispositivo que volta sozinho evita deslocar a equipe de manutenção a cada queda de energia. |
| RNF05 | Segurança, nas subcaracterísticas confidencialidade, integridade, autenticidade e responsabilização, que são proteger os dados de quem não tem acesso, impedir alterações indevidas, confirmar a origem de cada mensagem e registrar quem fez cada acesso | A plataforma deve aceitar leituras apenas de devices cadastrados que se conectem ao broker com identificador e chave válidos (RF012). O dashboard deve abrir apenas com credencial individual de servidor cadastrado (RF014 e RN12), com a senha guardada em hash, e cada acesso deve ficar registrado. A comunicação entre dispositivo, broker, plataforma e dashboard deve ser criptografada. O dispositivo não deve coletar dado pessoal de quem usa o refúgio (RN18), e o display não deve mostrar chave, senha ou configuração de rede (RN21). | O requisito passa somente se cinco testes passarem. No primeiro, 10 conexões com chave inválida e 10 com identificador não cadastrado tentam publicar no broker, e passa se as 20 forem recusadas e nenhuma leitura entrar no histórico. No segundo, cada página do dashboard é aberta sem login, e passa se todas levarem à tela de acesso sem mostrar dados. No terceiro, o tráfego entre o dispositivo e o broker e entre o navegador e o dashboard é capturado, e passa se nenhuma leitura, chave ou senha aparecer em texto legível. No quarto, o banco de dados é consultado, e passa se nenhuma senha estiver guardada em texto puro e se cada acesso ao dashboard tiver usuário, data e hora registrados. No quinto, as mensagens do dispositivo e as telas do display são conferidas, e passa se não houver nenhum campo além dos previstos na RN08, nenhuma chave nas mensagens nem no histórico exportado (RNF06) e nenhuma chave ou configuração de rede à vista. Esses testes continuam pendentes, embora a autenticação MQTT local e o login do protótipo web estejam implementados; faltam as evidências de execução dos critérios acima. Na Sprint 4, o CT31 registrou a recusa de três conexões com chave inválida, menos que as 20 do primeiro teste. Os casos de teste do banco executados em 02/12 confirmaram que a chave do device é guardada só como hash, que o perfil de consulta não lê o hash da chave, que o app não lê o registro de acessos, que nenhuma visão do dashboard tem coluna de chave e que cada registro de acesso exige o resultado e o endereço IP. A conexão entre o dispositivo e o broker ainda usa a porta 1883, sem cifra, e por isso o terceiro teste não passaria nesta versão. | O TAPI exclui a identificação de usuários e a coleta de dados pessoais e permite restringir informações que comprometam a segurança dos equipamentos (SEMASA, 2026a). A LGPD exige medidas de segurança para proteger os dados pessoais, que nesta solução são os dos servidores cadastrados no painel (BRASIL, 2018). A Política de Privacidade da Seção 3.1.6 já prevê senha com hash, chave por dispositivo e registro de acessos, e deixa a criptografia da comunicação para este requisito. Para Alice Nunes, a chave do device garante que cada leitura do painel veio do refúgio indicado. |
| RNF06 | Compatibilidade, na subcaracterística interoperabilidade, que é trocar dados com outros sistemas e usar os dados recebidos | Dispositivo e plataforma devem trocar mensagens pelo protocolo MQTT na versão 3.1.1 (OASIS, 2014), com um tópico próprio para cada device. Cada mensagem deve ser um objeto JSON (BRAY, 2017) com cinco campos, que são o identificador do dispositivo, *temperatura_c* (número ou nulo), *umidade_pct* (número ou nulo), *coletada_em* (data e hora no formato ISO 8601, com o fuso horário) e *estado_operacional* (*em_operacao* ou *falha_sensor*). Os nomes e os tipos seguem o contrato de dados dos protótipos do dashboard e do app. A chave do device não faz parte da mensagem, porque vai na conexão (RF012), e por isso também não aparece no histórico. A plataforma deve permitir exportar o histórico no mesmo formato JSON, para uma futura integração com sistemas municipais. | Uma mensagem de cada estado (*em_operacao* e *falha_sensor*) é publicada a partir do dispositivo e lida com um cliente MQTT independente da plataforma, como o mosquitto_sub. Passa se as duas mensagens forem JSON válido, tiverem os cinco campos com os tipos previstos e trouxerem temperatura e umidade nulas no estado de falha (RN08). O histórico exportado de um refúgio é aberto em uma ferramenta comum de leitura de JSON, e passa se cada leitura tiver os mesmos cinco campos e nenhuma chave do device. CT24 registra o envio e o registro no servidor de uma mensagem em estado *em_operacao*; o CT32, em 30/11, registra o envio e o registro no servidor de uma mensagem em estado *falha_sensor*, com temperatura e umidade nulas, e os testes do mesmo dia registram no Monitor Serial a confirmação recebida pelo ESP32. A leitura independente dos dois formatos e a exportação do histórico ainda não têm evidência. Na Sprint 4, o dashboard passou a exportar o histórico em CSV (RF036), para relatórios da gestão. Esse arquivo tem outras colunas e não substitui a exportação em JSON deste requisito, que continua sem implementação. O requisito permanece pendente de conclusão. | O TAPI pede que se avalie a integração com bases de dados ou sistemas municipais existentes (SEMASA, 2026a). Um protocolo aberto e um formato de mensagem fixo deixam essa integração possível sem mudar o dispositivo. O formato único também mantém o dashboard e o app coerentes com o que o dispositivo envia, e a RN08 define os campos que cada registro precisa ter. |
| RNF07 | Manutenibilidade, nas subcaracterísticas modularidade e modificabilidade, que são separar o sistema em partes independentes e permitir mudanças sem criar defeitos | No firmware, a leitura do sensor deve ficar em um módulo próprio, separado da classificação, do display, dos avisos e do envio. Trocar o sensor de temperatura e umidade (DHT22, AHT10 ou BME280) deve exigir mudança apenas nesse módulo e nos limites de validação da RN01. Os parâmetros configuráveis (ciclo de leitura, intervalo de envio, faixas da RN02, endereço do broker e rede WiFi) devem ficar reunidos em um único arquivo de configuração. | Na troca de sensor, os arquivos alterados são contados pelo histórico do Git. Passa se a mudança ficar restrita ao módulo do sensor e ao arquivo de configuração, e se os casos CT01 a CT06 continuarem com o resultado esperado sem nenhuma outra alteração. Na troca de parâmetro, cada um dos cinco parâmetros é alterado uma vez. Passa se cada alteração exigir mudar só uma linha do arquivo de configuração e se o novo valor aparecer no comportamento do dispositivo (por exemplo, o Monitor Serial passa a registrar uma leitura a cada novo ciclo). Na troca do DHT22 do Wokwi pelo AHT10 do protótipo físico (Seção 3.4.2), o firmware passou a ser uma nova versão, com a leitura do sensor, a classificação e os displays no mesmo arquivo e os parâmetros no início dele. Essa troca, portanto, ainda não atende ao critério, que continua como meta para a próxima versão do firmware. | O TAPI pede a documentação dos sensores utilizados e das possibilidades de evolução da solução (SEMASA, 2026a). O sensor já mudou uma vez, do DHT22 para o AHT10, e o BME280 segue em avaliação na BOM (Seção 3.1.7). As faixas de conforto também devem mudar quando o SEMASA e a Secretaria de Saúde validarem a RN02. Se cada mudança dessas exigir reescrever o firmware, o risco de criar defeitos em funções que já foram testadas aumenta. |
| RNF08 | Portabilidade, nas subcaracterísticas adaptabilidade e instalabilidade, que são funcionar em outros ambientes e ser instalado com facilidade | Um novo dispositivo deve poder ser instalado em outro refúgio com o mesmo firmware, apenas com configuração (identificador, chave, rede WiFi e broker) e com o cadastro do device no painel (RF011 e RF012), sem alteração de código. O dispositivo deve funcionar com as duas fontes de alimentação previstas na BOM, que são a fonte de 5 V e a bateria de lítio 18650, com o módulo step-down LM2596 de 8 V para 5 V (Seção 3.1.7). A ligação dessa bateria com a fonte de 5 V e com a chave seletora ainda é uma proposta a validar, e por isso a alimentação por rede e bateria ainda não é a configuração em operação. | Uma pessoa que não montou o primeiro dispositivo instala um segundo seguindo o manual, do cadastro no painel até a primeira leitura no display e no dashboard. Passa se a instalação terminar em até 30 min, sem alteração de código e sem ajuda de quem desenvolveu a solução. O dispositivo também é ligado uma vez em cada fonte prevista, e passa se medir, classificar e exibir o nível com as duas. O limite de 30 min é uma meta do grupo e será validado com o protótipo físico e o manual. | O TAPI prevê a instalação em Pontos de Sombra e em outros espaços externos e pede a documentação das possibilidades de replicação (SEMASA, 2026a). O projeto-piloto *Santo André contra o calor extremo* trata de vários refúgios em bairros diferentes (SEMASA, 2026b). Se cada novo ponto exigir uma versão própria do firmware, Alice Nunes passa a depender da equipe de desenvolvimento para ampliar a rede (Seção 3.2.1). |

As oito características da ISO/IEC 25010:2011 têm um requisito cada uma, do RNF01 ao RNF08. Até a Sprint 3, partes dos critérios do RNF01, do RNF04 e do RNF06 têm resultado documentado: CT11/CT12/CT17, CT17 e CT23/CT24, respectivamente. Isso não conclui nenhum desses requisitos, cujos demais critérios permanecem pendentes. Na Sprint 4, entraram resultados parciais do RNF03, do RNF04, do RNF05 e do RNF06, com a versão sprint-04_esp32_v04, o servidor, o dashboard e o banco. Nenhum RNF foi concluído, e a tabela a seguir separa o que já foi medido da meta que ainda falta verificar. Os outros critérios dependem do protótipo físico, da plataforma ou de testes específicos, e os limites marcados como meta serão confirmados ou ajustados quando forem executados.

| RNF | Já verificado | Ainda a verificar |
|-----|---------------|-------------------|
| RNF01 | Níveis corretos nos casos CT01 a CT06 e nenhum nível na falha do sensor (CT09), no Wokwi. Nível confortável (CT11), transição relatada para atenção com limitação de enquadramento (CT12) e nenhum nível na falha do AHT10 (CT17), no protótipo físico. O CT12 registra a mudança de CONFORTAVEL para ATENCAO; o relato do CT17 descreve uma classificação CONFORTAVEL após uma leitura acima do início da faixa de atenção da RN02 atual. Os valores exatos de umidade do CT12 e de temperatura e umidade do CT17 não foram confirmados nesta revisão dos registros. | Leituras de fronteira completas do CT-RN02 com a versão do firmware identificada, complementação do CT12 com leitura e saídas no mesmo registro, e registros verificáveis dos casos CT13 a CT16 no protótipo físico. |
| RNF02 | Nada até esta etapa. | Teste com cinco pessoas nos três níveis, no protótipo físico. |
| RNF03 | Seis leituras do protótipo físico recebidas pelo servidor até 1 s depois da coleta e uma leitura física exibida no dashboard com a hora do banco, em 02/12. O tempo até a troca do nível no local ainda não foi medido. | Tempo local de até 3 s nos casos CT01 a CT06 e tempo de até 30 s até o painel, medido em 20 envios seguidos. |
| RNF04 | Volta das leituras depois da falha do AHT10 (CT17 e, com a versão da Sprint 4, CT32), no protótipo físico. Volta das publicações em até 35 s depois do reinício pelo botão, em 30/11. | Teste de 72 h, 30 min sem WiFi (CT29 pendente) e três cortes de energia. |
| RNF05 | Recusa de três conexões com chave inválida (CT31). No banco, nos casos de 02/12, chave do device guardada só como hash, hash fora do alcance do perfil de consulta, registro de acessos fora do alcance do app e nenhuma coluna de chave nas visões do dashboard. | Os cinco testes completos: 20 conexões inválidas, páginas sem login, tráfego sem texto legível (a conexão MQTT ainda não é cifrada), senha em hash e registro de cada login no dashboard. |
| RNF06 | O CT24 registra a publicação e o recebimento pelo servidor de uma leitura em operação, e o CT32, de uma leitura em falha do sensor. O código do ESP32 e do servidor implementa a assinatura restrita ao tópico de confirmação do próprio dispositivo, e a confirmação foi recebida na placa em 30/11. | Leitura independente dos dois estados e exportação do histórico em JSON. A exportação em CSV do RF036 não atende a este critério; esses pontos ainda não têm evidência. |
| RNF07 | Nada até esta etapa. A troca do DHT22 pelo AHT10 gerou uma nova versão do firmware. Na versão da Sprint 4, a rede, o broker e a chave ficam no arquivo mqtt_config.h, separado do código, mas o ciclo de leitura, o intervalo de envio e as faixas da RN02 continuam no início do arquivo do firmware, junto com o sensor, os botões e os displays. | Troca de sensor e de parâmetros na próxima versão do firmware, com a contagem dos arquivos alterados. |
| RNF08 | Nada até esta etapa. | Instalação de um segundo dispositivo seguindo o manual e uso das duas fontes de alimentação, a tomada e a bateria. |

As faixas provisórias da RN02, as metas de tempo, disponibilidade e usabilidade dos RNF e as funções complementares ainda precisam de validação com o SEMASA antes de serem tratadas como parâmetros definitivos. A RTM distingue a simulação da Sprint 1, a montagem offline da Sprint 2 e as integrações posteriores; uma evidência de uma variante não comprova automaticamente a outra. O GPS permanece experimental, sem RF de posicionamento ou diagnóstico aprovado, e os CT18, CT19 e CT22 verificam apenas o que está descrito para a montagem. A exportação em JSON do RNF06 continua sem implementação e sem teste, embora a exportação em CSV do dashboard tenha sido criada depois para outra finalidade. A lista de materiais da Seção 3.1.7 é uma configuração prevista e não deve ser confundida com a montagem alimentada por USB da Seção 3.4.2.

### <a name="s3-3-4"></a>3.3.4. Matriz de Rastreabilidade (RTM) (sprints 1 a 5)

A matriz relaciona as personas da Seção 3.2.1 aos requisitos funcionais, às regras de negócio e aos casos especificados no [planejamento de testes](outros/planejamento-rn-rtm.md). Os casos CT-RN verificam diretamente cada regra de negócio, enquanto os casos CT-RF complementam os comportamentos funcionais que não são totalmente cobertos por uma RN isolada. No protótipo Wokwi, CT01, CT03, CT07 e CT09 têm capturas nas Figuras 17 a 20; CT02, CT04, CT05, CT06, CT08 e CT10 têm resultados registrados no Monitor Serial na Seção 3.4.1. CT07 e CT08 documentam a versão da Sprint 1, que ainda incluía aviso sonoro. Os CTs físicos CT11–CT22 complementam o rastreamento na Sprint 2; CT23–CT35 descrevem a integração MQTT e suas condições de falha na Sprint 3; CT36–CT38 registram a integração das leituras físicas com o dashboard; e CT41–CT42 registram a confirmação de publicação e o alerta de dispositivo sem comunicação. Há evidências de execução física para CT11, CT12, CT17, CT19 e CT20 na Seção 3.4.2; CT13–CT16, CT18 e CT21–CT22 têm execução relatada pelo grupo, mas sem registros preservados. A matriz também mantém visível a lacuna de rastreabilidade do GPS, que está no escopo, mas ainda não tem RF específico para posição ou diagnóstico do receptor. A matriz identifica as evidências disponíveis: CT23, CT24, CT27, CT30 e CT32 passaram; CT31 passou para a recusa da chave, com a conferência visual das telas pendente; e CT25 passou parcialmente. A chegada da confirmação ao ESP32 foi registrada no Monitor Serial em 30/11, com a versão sprint-04_esp32_v04. Na Seção 3.4.4, o CT36 passou em 02/12 com amostras distintas no LCD e na captura do dashboard, sem Monitor Serial, e em 16/12 com o Serial, o servidor, o LCD, o painel e o app no mesmo ensaio. O CT37 passou: em 16/12, a ausência de comunicação e a retomada foram registradas com os horários do Serial e do servidor. O CT38 ficou parcial porque a atualização sem recarga manual foi relatada, mas não demonstrada. Os CT39 e CT40 passaram nos ensaios dos botões. O CT41 passou com confirmações registradas. O CT42 ficou parcial: há evidência do chamado e do aceite do envio, e a entrega ao celular foi relatada pelo executor, sem captura. Os demais casos continuam conforme os status registrados nas respectivas tabelas. Os requisitos não funcionais da Seção 3.3.3 aparecem em uma segunda tabela, cada um com o caso CT-RNF que verifica sua métrica. Os requisitos do aplicativo (RF026 a RF032) e os do dashboard já presentes no protótipo web (RF011, RF014, RF015, RF016, RF018 e RF019) têm como evidência os casos automatizados CT-A e CT-D, descritos em [casos-de-teste.md](outros/evidencias/prototipo-web/casos-de-teste.md). O RF007 e a RN15, retirados na Sprint 2 junto com o aviso sonoro, não aparecem na matriz, e o caso CT-RN15 também saiu do planejamento de testes. Na Sprint 4, a matriz ganhou o RF033 a RF036, ligados às RN32 a RN34 e aos casos CT-RN32 a CT-RN34 do planejamento de testes, e as linhas do dashboard passaram a citar as leituras do protótipo físico exibidas em 02/12. As novas User Stories, da US-12 à US-17, estão ligadas aos seus requisitos no [índice das novas User Stories](outros/indice-novas-user-stories.md).

| Persona | RF | RN aplicável | Caso de Teste | Evidência ou status da evidência |
|---------|----|-------------|---------------|---------------------------------|
| Dona Cida | RF001 | RN01 e RN19 | CT-RN01 e CT-RN19; Wokwi CT01 e CT09; físico CT11, CT12, CT14 e CT16; continuidade de leitura em CT18, CT19 e CT22; integração em CT36 e CT38 | Wokwi: CT01 Figura 17 e CT09 Figura 20. CT11: Figura 21 e vídeo dos CT11 e CT19 na Seção 3.4.2; estado confortável, LED verde e leituras climáticas compatíveis. CT19 registra a continuidade das leituras sem dados úteis do GPS. CT36 compara leitura física e painel; CT38 registra atualização do dashboard com novas leituras. Outros CTs físicos têm execução relatada pelo grupo, mas não têm registros preservados. |
| Dona Cida | RF002 | RN01 e RN19 | CT-RN01 e CT-RN19; Wokwi CT01 e CT09; físico CT11, CT13, CT15 e CT16; continuidade de leitura em CT18, CT19 e CT22; integração em CT36 e CT38 | Wokwi: CT01 Figura 17 e CT09 Figura 20. CT11: displays mostram aproximadamente 23,1 °C e 52% UR; o Serial registra cerca de 23,06 °C e 51,67% UR em momento próximo. CT19 registra continuidade das leituras durante ausência de dados úteis do GPS. CT36 e CT38 registram valores do AHT10 no dashboard. Outros CTs físicos têm execução relatada pelo grupo, mas não têm registros preservados. |
| Dona Cida e Willy Moussa | RF003 | RN01 e RN09 | CT-RN01 e CT-RN09; Wokwi CT09 e CT10; físico CT17 e CT32 | Wokwi: CT09 Figura 20 e CT10 registro do Monitor Serial na Seção 3.4.1. CT17: vídeo na Seção 3.4.2 registra a falha do AHT10 indicada no OLED e pelo LED amarelo, seguida pela retomada das leituras após reconexão/reinicialização. CT32, com a versão sprint-04_esp32_v04, registrou a falha nos displays e no LED amarelo e a publicação com valores nulos. |
| Dona Cida | RF004 | RN01, RN02, RN06 e RN19 | CT-RN01, CT-RN02, CT-RN06 e CT-RN19; Wokwi CT01–CT06; físico CT11–CT16; continuidade do estado climático em CT18, CT19 e CT22 | Wokwi: CT01 Figura 17; CT03 Figura 18 e log de 32,0 °C; CT02 e CT04–CT06 registros do Monitor Serial na Seção 3.4.1. CT11: Figura 21 e vídeo mostram CONFORTAVEL, LED verde e leituras na faixa esperada. CT12 registra a mudança do OLED para ATENCAO e o LED amarelo aceso, mas não mostra a umidade, o LCD e o Serial, nem identifica a versão do firmware. CT19 registra a continuidade das leituras durante a ausência de dados úteis do GPS. A classificação física permanece parcial: o firmware v02 na versão atual usa 29 °C, igual à RN02, mas CT13 a CT16 têm execução relatada pelo grupo, mas suas leituras e saídas não foram preservadas; a conferência completa das fronteiras permanece sem registro. |
| Dona Cida | RF005 | RN03, RN06, RN19, RN21 e RN32 | CT-RN03, CT-RN06, CT-RN19, CT-RN21 e CT-RN32; Wokwi CT01–CT06, CT09 e CT10; físico CT11–CT22 e integração local com dashboard em CT36–CT38 | Wokwi: CT01 Figura 17, CT09 Figura 20 e registros do Monitor Serial na Seção 3.4.1. CT11 confirma CONFORTAVEL e LED verde; CT12, CT17, CT19 e CT20 têm evidências em vídeo; CT13–CT16, CT18 e CT21–CT22 têm execução relatada pelo grupo, mas não têm registros preservados. CT20 registra OLED e LEDs operando com o LCD desconectado. CT21 verifica a sinalização por LED. CT36–CT38 registram a exibição no dashboard de leituras físicas e do estado sem comunicação; a integração da leitura física com o app permanece sem evidência. |
| Dona Cida | RF006 | RN04, RN06 e RN21 | CT-RN04, CT-RN06 e CT-RN21 | Planejada. O display do protótipo físico ainda não exibe orientações, e a orientação no aplicativo é tratada no RF031. Sem evidência disponível. |
| Dona Cida e Willy Moussa | RF008 | RN20 | CT-RN20 e CT23; CT29 | Firmware implementa conexão e reconexão; CT23 passou com credencial válida. CT29, queda do Wi-Fi, pendente. |
| Willy Moussa e Alice Nunes | RF009 | RN08, RN09, RN16 e RN18 | CT-RN08, CT-RN09, CT-RN16 e CT-RN18; CT24 e CT41 | Firmware formata a mensagem MQTT; CT24 passou com oito publicações registradas no servidor. No CT41, três publicações foram gravadas e confirmadas (Seção 3.4.4). |
| Willy Moussa e Alice Nunes | RF010 | RN20, RN24 e RN33 | CT-RN20, CT-RN24, CT-RN33 e CT-RF010; CT24, CT25, CT27, CT30, CT36, CT40 e CT41 | CT24 e CT30 passaram; CT25 permanece parcial por limitações do enquadramento; CT27, envio antecipado solicitado pelo botão, passou em 30/11 com a versão sprint-04_esp32_v04. No CT36, em 02/12, a captura do dashboard corresponde à leitura do banco das 10:37:30 e a foto do LCD registra uma amostra anterior, das 10:27; em 16/12, a leitura das 18:06:27 coincide no Serial, no servidor, no app e no LCD. Não há registro no Monitor Serial. CT40 registra os apertos repetidos e o intervalo mínimo de 3 s entre envios. CT41 registra a publicação periódica gravada e confirmada à placa (Seção 3.4.4). |
| Alice Nunes e Willy Moussa | RF011 | RN07, RN12 e RN29 | CT-RN07, CT-RN12 e CT-RN29 | Planejada para a Sprint 3 na plataforma. Protótipo web: cadastro com coordenadas em CT-D10 e CT-D11 ([casos de teste](outros/evidencias/prototipo-web/casos-de-teste.md)). |
| Alice Nunes e Willy Moussa | RF012 | RN07, RN16 e RN21 | CT-RN07, CT-RN16 e CT-RN21; CT23, CT31 e CT41 | Servidor local valida as credenciais; CT23 passou com credencial válida, e CT31 passou para a recusa de credencial inválida, com a conferência visual das telas pendente. Os casos do banco de 02/12 conferem que a chave é guardada só como hash. No CT41, a credencial do RC-90 foi aceita antes das publicações. |
| Willy Moussa e Alice Nunes | RF013 | RN08, RN09, RN11 e RN17 | CT-RN08, CT-RN09, CT-RN11 e CT-RN17; CT24 e CT32 | CT24 passou para operação normal, e CT32, para a publicação da falha do sensor. |
| Alice Nunes | RF014 | RN12 e RN21 | CT-RN12 e CT-RN21 | Os casos do banco de 02/12 conferem as permissões dos perfis de consulta e de administração ([casos do banco](outros/evidencias/banco/casos-de-teste.md)). Protótipo web: login, recusa de credencial e sessão expirada em CT-D01 a CT-D05 ([casos de teste](outros/evidencias/prototipo-web/casos-de-teste.md)). |
| Alice Nunes | RF015 | RN05, RN17, RN20 e RN24 | CT-RN05, CT-RN17, CT-RN20 e CT-RN24; CT36–CT38 | Em 02/12, uma leitura do RC-90 apareceu no dashboard com a mesma data e hora do banco, e a marca de desatualizada foi conferida com a placa desligada ([registro das leituras reais](outros/evidencias/prototipo-fisico/dashboard-257-leituras-reais.md)). O CT36 mostra uma leitura física atual no dashboard. O CT37 mostra leitura desatualizada durante a interrupção e leitura atual depois da retomada. O CT38 confirma mudanças nos valores, com atualização sem recarga relatada pelo executor. Protótipo web: última leitura e marca de desatualizada em CT-D06 ([casos de teste](outros/evidencias/prototipo-web/casos-de-teste.md)). Evidências dos CT36–CT38 na Seção 3.4.4. |
| Alice Nunes | RF016 | RN10 | CT-RN10 e CT-RF016; CT38 | Em 02/12, o histórico do dashboard mostrou as leituras do dia do RC-90 ([registro das leituras reais](outros/evidencias/prototipo-fisico/dashboard-257-leituras-reais.md)). O CT38 mostra leituras físicas no histórico do RC-90. A atualização sem recarga foi relatada pelo executor e vista na apresentação ao SEMASA, sem captura. Evidência na Seção 3.4.4. Protótipo web: histórico por período em CT-D08 ([casos de teste](outros/evidencias/prototipo-web/casos-de-teste.md)). |
| Alice Nunes | RF017 | RN10, RN16 e RN20 | CT-RN10, CT-RN16 e CT-RN20; CT24, CT28, CT36 e CT41 | O servidor local registra as mensagens no banco; CT24 passou para recebimento no servidor. CT36 confirma a leitura no banco e sua exibição no dashboard. A consulta direta ao banco prevista no CT28 permanece pendente, embora as leituras dos testes de 30/11 e 02/12 tenham sido conferidas no banco. No CT41, o banco guardou as três leituras com os valores do Monitor Serial. |
| Alice Nunes e Willy Moussa | RF018 | RN05, RN11, RN17 e RN24 | CT-RN05, CT-RN11, CT-RN17 e CT-RN24; CT37 e CT42 | O CT37 confirma perda de comunicação às 13:02 e retomada no dashboard às 13:04, sem registro do instante do religamento (Seção 3.4.4). Os CT-D06 e CT-D07 cobrem os estados sem comunicação e falha de sensor no protótipo web. O CT42 registra também a abertura do chamado e o aceite dos canais de aviso. |
| Willy Moussa e Alice Nunes | RF019 | RN11, RN17 e RN34 | CT-RN11, CT-RN17 e CT-RN34; CT37 e CT42 | Em 02/12, a tela Manutenção mostrou o chamado automático do RC-90 sem comunicação e o retirou depois do encerramento ([registro do alerta](outros/evidencias/alerta/teste-alerta-automatico-2026-12-02.md)). CT37 registra o destaque de sem comunicação com o RC-90 desligado; evidência na Seção 3.4.4. No CT42, o chamado apareceu na tela Manutenção com prioridade alta e saiu depois da volta. Protótipo web: destaque dos devices com problema em CT-D07 ([casos de teste](outros/evidencias/prototipo-web/casos-de-teste.md)).
| Dona Cida e Willy Moussa | RF020 | RN13 e RN14 | CT-RN13 e CT-RN14 | Planejada para a Sprint 4; sem evidência disponível. |
| Dona Cida e Willy Moussa | RF021 | RN23 | CT-RN23 | Planejada para a Sprint 4; sem evidência disponível. |
| Dona Cida e Willy Moussa | RF022 | RN23 | CT-RN23 e CT-RF022 | Planejada para a Sprint 4; sem evidência disponível. |
| Willy Moussa e Alice Nunes | RF023 | RN23 | CT-RN23 | Planejada para a Sprint 4; sem evidência disponível. |
| Alice Nunes e Willy Moussa | RF024 | RN23 | CT-RN23 e CT-RF024 | Planejada para a Sprint 4; sem evidência disponível. |
| Willy Moussa e Alice Nunes | RF025 | RN22 | CT-RN22 | Planejada para a Sprint 4; sem evidência disponível. |
| Dona Cida e a população em geral | RF026 | RN18 e RN27 | CT-RN27 | Protótipo web: CT-A01, CT-A02 e CT-A10 ([casos de teste](outros/evidencias/prototipo-web/casos-de-teste.md)). |
| Dona Cida e a população em geral | RF027 | RN18 e RN25 | CT-RN25 | Protótipo web: CT-A10 e CT-A11 ([casos de teste](outros/evidencias/prototipo-web/casos-de-teste.md)). A varredura de privacidade do código do app está em [localizacao.test.ts](../src/web/compartilhado/src/localizacao.test.ts). |
| Dona Cida e a população em geral | RF028 | RN18 e RN26 | CT-RN26 | Protótipo web: CT-A02, CT-A03 e CT-A11 ([casos de teste](outros/evidencias/prototipo-web/casos-de-teste.md)). |
| Dona Cida e a população em geral | RF029 | RN02 e RN31 | CT-RN31 e CT-RF029 | Protótipo web: CT-A04 e CT-A05 ([casos de teste](outros/evidencias/prototipo-web/casos-de-teste.md)). O mapa e o mapa de calor foram conferidos no navegador, sem captura. |
| Dona Cida e a população em geral | RF030 | RN02, RN21 e RN28 | CT-RN28 e CT-RF030 | Protótipo web: CT-A06 a CT-A09 ([casos de teste](outros/evidencias/prototipo-web/casos-de-teste.md)). O texto do detalhe em cada situação está em [detalhe.test.ts](../src/web/app/src/detalhe.test.ts). |
| Dona Cida e a população em geral | RF031 | RN04, RN06 e RN30 | CT-RN30 | Protótipo web: orientação de cada nível em [detalhe.test.ts](../src/web/app/src/detalhe.test.ts). O texto ainda precisa ser validado com o SEMASA. |
| Dona Cida e a população em geral | RF032 | RN05, RN11, RN17, RN20 e RN28 | CT-RN28 | Protótipo web: CT-A07 e CT-A08 ([casos de teste](outros/evidencias/prototipo-web/casos-de-teste.md)). Sem internet e dado antigo em [detalhe.test.ts](../src/web/app/src/detalhe.test.ts). |
| Dona Cida | RF033 | RN03, RN19 e RN32 | CT-RN32 | Implementado no firmware sprint-04_esp32_v04, com o sensor HC-SR04. Sem execução registrada. |
| Willy Moussa | RF034 | RN33 | CT-RN33, CT27 e CT39 | Teste dos botões de 30/11 com a versão sprint-04_esp32_v04: um único reinício a cada acionamento, também com o botão segurado, e volta das publicações sem outra ação ([registro](outros/evidencias/prototipo-fisico/ct27-v04.md)). |
| Willy Moussa e Alice Nunes | RF035 | RN06, RN11, RN17, RN18 e RN34 | CT-RN34 e CT42 | CT42 parcial: houve abertura e encerramento do chamado. O primeiro envio foi aceito pelos serviços conforme o log. A segunda medição consta no relato e nas capturas do chamado #19. A entrega ao celular foi relatada e não tem captura. O mesmo registro descreve o exercício com falha do AHT10 ([relato do chamado #19](outros/evidencias/alerta/teste-alerta-automatico-2026-12-02.md)). |
| Alice Nunes | RF036 | RN10, RN12 e RN18 | Sem caso no planejamento de testes | Protótipo web: a montagem do arquivo CSV tem teste automático em [logica.test.ts](../src/web/dashboard/src/historico/logica.test.ts). Sem execução com leituras do protótipo físico. |

| Persona | RNF | RF e RN relacionados | Caso de Teste | Evidência ou status da evidência |
|---------|-----|----------------------|---------------|---------------------------------|
| Dona Cida | RNF01 | RF004 e RF005; RN01 e RN02 | CT-RNF01; cobertura Wokwi em CT01 a CT06 e CT09; cobertura física em CT11, CT12 e CT17 | CT01: Figura 17; CT03: Figura 18; CT09: Figura 20; CT02 e CT04 a CT06: registros do Monitor Serial na Seção 3.4.1. As leituras de fronteira de CT-RN02 seguem planejadas. No protótipo físico, o CT11 (Figura 21) confirmou o nível confortável, o CT12 registrou uma transição para atenção com as limitações descritas na Seção 3.4.2, e o CT17 confirmou que nenhum nível aparece durante a falha do AHT10. |
| Dona Cida | RNF02 | RF005; RN03 | CT-RNF02 | Planejada para o protótipo físico; sem evidência disponível. |
| Dona Cida e Alice Nunes | RNF03 | RF005, RF010 e RF015; RN05 e RN24 | CT-RNF03 | Tempo local planejado para o protótipo físico. Em 02/12, seis leituras chegaram ao servidor até 1 s depois da coleta, e uma apareceu no dashboard com a hora do banco. O tempo até o painel em 20 envios ainda não foi medido. |
| Dona Cida, Alice Nunes e Willy Moussa | RNF04 | RF001, RF002, RF005, RF008 e RF010; RN19 e RN20 | CT-RNF04; recuperação do sensor em CT17 | CT17: vídeo na Seção 3.4.2 registra a volta das leituras depois da falha do AHT10. Com a versão da Sprint 4, o CT32 repetiu a volta do sensor, e o dispositivo voltou a publicar em até 35 s depois do reinício pelo botão. O teste de 72 h, a falta de WiFi e os cortes de energia seguem planejados. |
| Alice Nunes | RNF05 | RF012 e RF014; RN12, RN18 e RN21 | CT-RNF05 | Parcial. O CT31 recusou três conexões com chave inválida, e os casos do banco de 02/12 conferem a chave em hash e as permissões. A conexão MQTT ainda não é cifrada, e os cinco testes completos seguem pendentes. |
| Alice Nunes e Willy Moussa | RNF06 | RF009, RF010 e RF013; RN08 | CT-RNF06 | CT23 e CT24 registram conexão, publicação em operação e recebimento no servidor. O CT32 registra a publicação da falha, e a confirmação foi recebida na placa em 30/11. A leitura independente e a exportação do histórico em JSON continuam pendentes, e a exportação em CSV do RF036 não atende a este critério. |
| Willy Moussa | RNF07 | RF001 a RF004; RN01 e RN02 | CT-RNF07 | Na troca do DHT22 pelo AHT10 (Seção 3.4.2), o firmware virou uma nova versão, com leitura, classificação e displays no mesmo arquivo, e o critério ainda não foi atendido. Sem evidência disponível. |
| Willy Moussa e Alice Nunes | RNF08 | RF008, RF011 e RF012 | CT-RNF08 | Planejada para o protótipo físico e o manual; sem evidência disponível. |


#### Rastreabilidade reversa dos casos físicos

Cada CT físico pode ser rastreado de volta aos requisitos que ele verifica. CT11, CT12, CT17, CT19 e CT20 têm registros audiovisuais na Seção 3.4.2. A Seção 3.4.3 registra os ensaios de integração MQTT e a Seção 3.4.4 registra CT36 a CT38 no dashboard, CT39 e CT40 nos botões, e CT41 e CT42 na confirmação MQTT e nos alertas. A coluna de evidência informa o que foi observado e o que ainda precisa ser testado.

| CT físico | RF verificado | RN aplicável | Evidência / resultado observado |
|-----------|---------------|--------------|---------------------------------|
| CT11 | RF001, RF002, RF004 (só o nível confortável) e RF005 | RN02 e RN03 | Execução registrada na Figura 21 e no vídeo [CT11 e CT19](assets/prototipo-fisico/videos/CT11_CT-19.mp4): displays indicam aproximadamente 23,1 °C, 52% UR e CONFORTAVEL, com LED verde; o Serial registra cerca de 23,06 °C e 51,67% UR em momento próximo. A gravação não mostra todas as saídas simultaneamente. |
| CT12 | RF001, RF004 e RF005 | RN02 e RN03 | O registro do vídeo [CT12](assets/prototipo-fisico/videos/CT-12.mp4) descreve o OLED com 29,0 °C em CONFORTAVEL e, em seguida, 29,1 °C em ATENCAO, com o LED amarelo aceso. O valor exato da umidade não foi confirmado nesta revisão. A gravação não identifica a versão do firmware nem mostra a temperatura sem arredondamento; por isso, não comprova o limite exato de 29,0 °C. Ela alterna entre o OLED e os LEDs, sem todas as saídas no mesmo quadro. Os LEDs verde e vermelho não foram verificados, porque os outros dois LEDs parecem apagados, mas a cor de cada um não é identificável com segurança; o LCD e o Serial não aparecem no vídeo. A classificação divergente relatada no CT17 também impede usar os registros antigos como confirmação conjunta da RN02 atual. |
| CT13 | RF002, RF004 e RF005 | RN02 e RN03 | Execução e resultado esperado relatados pelo grupo; sem leituras ou imagens preservadas para conferência. |
| CT14 | RF001, RF004 e RF005 | RN02 e RN03 | Execução e resultado esperado relatados pelo grupo; sem leituras ou imagens preservadas para conferência. |
| CT15 | RF002, RF004 e RF005 | RN02 e RN03 | Execução e resultado esperado relatados pelo grupo; sem leituras ou imagens preservadas para conferência. |
| CT16 | RF001, RF002, RF004 e RF005 | RN02 e RN03 | Execução e resultado esperado relatados pelo grupo; sem leituras ou imagens preservadas para conferência. |
| CT17 | RF003 e RF005 | Não se aplica | O registro do vídeo [CT17](assets/prototipo-fisico/videos/CT-17.mp4) descreve o OLED indicando falha do AHT10 e o LED amarelo sinalizando a falha; a sequência relata a retomada das leituras após reconexão e reinicialização. A classificação CONFORTAVEL relatada para uma leitura acima do início da faixa de atenção é incompatível com a RN02 atual, mas os valores exatos não foram confirmados nesta revisão. A versão do firmware não é identificada na gravação. |
| CT18 | RF001, RF002 e RF005 para a continuidade do monitoramento; GPS sem RF específico | Não se aplica | Execução e resultado esperado relatados pelo grupo; sem sentenças recebidas ou imagens preservadas para conferência. RF de localização a formalizar. |
| CT19 | RF001, RF002 e RF005 para a continuidade do monitoramento; GPS sem RF específico | Não se aplica | Vídeo [CT11 e CT19](assets/prototipo-fisico/videos/CT11_CT-19.mp4): Serial indica “GPS sem dados UART. Caracteres recebidos: 1” enquanto temperatura, umidade, estado e sinalização climática continuam atualizados. |
| CT20 | RF005 | Não se aplica | Vídeo [CT20](assets/prototipo-fisico/videos/CT-20.mp4): LCD desconectado da placa; OLED e LEDs funcionando; Serial exibe `LCD nao encontrado em 0x27 ou 0x3F.`. |
| CT21 | RF005 | Não se aplica | Execução e resultado esperado relatados pelo grupo; sem leituras ou imagens preservadas para conferência. |
| CT22 | RF001, RF002, RF004 e RF005 para a continuidade do monitoramento; GPS sem RF específico | Não se aplica | Execução e resultado esperado relatados pelo grupo; sem coordenadas ou imagens preservadas para conferência. RF de localização a formalizar. |
| CT36 | RF001, RF002, RF009, RF010, RF015 e RF017 | RN01, RN05 e RN24 | Passou: em 16/12 a publicação das 18:06:27 (24,5 °C e 68%) aparece no Monitor Serial, no log do servidor, no app e no LCD, ao lado do painel. Em 02/12, o banco confirmou 24,7 °C e 66,3% às 10:37:30, sem Serial e com o LCD de outra leitura. Seções 3.4.4 e 3.4.5. |
| CT37 | RF015, RF018 e RF019 | RN05, RN11 e RN24 | Passou: em 16/12, com o USB desligado, o painel mostrou Sem comunicação às 18:04 (última leitura às 17:54), e a placa voltou a conectar às 18:05:57 e a publicar às 18:06:27, com Serial e log do servidor. Seções 3.4.4 e 3.4.5. |
| CT38 | RF001, RF002, RF015 e RF016 | RN01, RN03 e RN24 | Parcial: o banco e as capturas comprovam leituras variáveis e histórico, mas não demonstram, em captura, que a tela se atualizou sem recarga manual. A atualização foi vista na apresentação ao SEMASA. Seção 3.4.4, registro e capturas do ensaio. |
| CT39 | RF034 | RN33 | Passou: o botão do GPIO 14 reiniciou o ESP32 uma vez por acionamento, inclusive quando segurado; a placa reconectou ao Wi-Fi e ao broker e voltou a publicar. Seção 3.4.4 e registro dos botões de 30/11. |
| CT40 | RF010 | RN24 e RN33 | Passou: dois apertos rápidos geraram duas publicações separadas por pelo menos 3 s; manter o botão pressionado gerou uma publicação. Seção 3.4.4 e registro dos botões de 30/11. |
| CT41 | RF009, RF010, RF012 e RF017 | RN08 e RN24 | Passou em 30/11: três publicações gravadas no banco e confirmadas à placa. [Registro](outros/evidencias/prototipo-fisico/ponta-a-ponta-v04.md) e Seção 3.4.4. |
| CT42 | RF018, RF019 e RF035 | RN11, RN17 e RN34 | Parcial em 02/12: o log documenta abertura, aceite dos serviços e encerramento do chamado #17. Para o chamado #19, as capturas comprovam a abertura e a lista vazia após a volta. Os horários exatos e o aceite vêm do relato. A entrega ao celular não foi capturada. [relato do chamado #19](outros/evidencias/alerta/teste-alerta-automatico-2026-12-02.md) e Seção 3.4.4. |

CT18, CT19 e CT22 também avaliam o estado do GPS: CT18 trata da ausência de fix, CT19 da ausência de dados UART e CT22 da obtenção de fix válido. A Seção 3.3.1 não define RF de posicionamento ou diagnóstico do receptor; por isso, a matriz associa esses casos apenas à continuidade do monitoramento ambiental (RF001, RF002 e RF005), sem atribuir o comportamento de posição a um requisito que não o descreve. O RF011 trata do cadastro do dispositivo com localização descritiva e não valida a integração do GPS. Se a localização GNSS permanecer como comportamento funcional do produto, será necessário definir o RF/RN correspondente.

No CT20, o Monitor Serial registrou a ausência do LCD (`LCD nao encontrado em 0x27 ou 0x3F.`), enquanto o OLED e os LEDs continuaram funcionando. O firmware verifica a presença do módulo no barramento I2C a cada 5 s; a verificação não comprova o funcionamento de um display conectado.

### <a name="s3-3-5"></a>3.3.5. Arquitetura da Solução (sprint 3)

&emsp;A arquitetura mostra ao SEMASA como o Solaris leva a medição de cada refúgio climático até quem decide e até a população, e quais partes ficam no dispositivo instalado no local e quais ficam na rede e na plataforma. Com ela, o SEMASA sabe onde verificar quando uma leitura não aparece, quais componentes podem ser trocados sem refazer o resto e quais requisitos cada parte atende. Esta seção apresenta o diagrama de blocos, a descrição do microcontrolador e dos sensores, dos displays e dos LEDs e do broker, da plataforma, do dashboard e do app, a relação de cada bloco com os requisitos funcionais e não funcionais e as ligações entre os elementos. O protótipo físico mede e exibe as condições localmente e publica leituras por Wi-Fi e MQTT no servidor local, a cada 30 s ou antes, quando a pessoa aperta o botão de envio; o servidor valida o device, grava as mensagens no banco e devolve ao dispositivo, pelo tópico de confirmação próprio, a confirmação de que a leitura foi gravada. A Seção 3.3.6 percorre essa interação completa, do botão ao dashboard, na Tabela 23. O dashboard e o app têm modo de consulta ao banco e modo com dados simulados. Os CT36–CT38 da Seção 3.4.4 demonstram leituras físicas no dashboard; não há evidência correspondente para o app.

&emsp;O vídeo de explicação da arquitetura, com 6 minutos, percorre o diagrama de blocos, as ligações entre os elementos e a relação de cada bloco com os requisitos funcionais e não funcionais. A narração mostra a arquitetura da Figura 12, sem o botão de envio e sem o retorno da confirmação do servidor ao dispositivo; o fluxo com o botão e a confirmação está na Figura 13 e na Tabela 22, da Seção 3.3.6. O vídeo está disponível no Google Drive, com acesso por link: [vídeo da arquitetura da solução](https://drive.google.com/file/d/15xGD7f5ug-vJW3OIRrGOrwFImRabaEmQ/view?usp=sharing).

#### Diagrama de blocos

A Figura 12 apresenta a arquitetura da solução em blocos. No dispositivo, os sensores AHT10 e GPS NEO-6M enviam suas medições ao ESP32, que classifica o nível de conforto e o mostra no LCD 16×2, no OLED SSD1306 e nos LEDs. Pela rede Wi-Fi, o ESP32 publica as leituras no broker MQTT, e a plataforma as entrega ao dashboard da gestão do SEMASA e ao app de quem usa o refúgio. As linhas cheias indicam ligações com fio, e as tracejadas, ligações sem fio ou pela rede. A figura não desenha o botão de envio nem o retorno da confirmação do servidor ao ESP32; esses dois elementos estão na Figura 13 e na Tabela 22, da Seção 3.3.6, e as duas ligações também aparecem na Tabela 15.

<p align="center">Figura 12 – Diagrama de blocos da arquitetura da Sprint 3, sem o botão de envio e o retorno da confirmação (ver Figura 13)</p>
<p align="center"><img src="assets/arquitetura/diagrama-blocos-solucao.png" alt="Diagrama de blocos da arquitetura da Sprint 3, com o ESP32 ligado por fio aos sensores AHT10 e GPS NEO-6M, ao LCD 16x2, ao OLED SSD1306 e aos três LEDs; por Wi-Fi e MQTT ao broker, que alimenta a plataforma, e a plataforma ao dashboard e ao app. Não mostra o botão de envio nem o retorno da confirmação (ver Figura 13)" width="70%"></p>
<p align="center">Fonte: Autoria própria, com base na montagem da Seção 3.4.2.</p>

#### Microcontrolador e sensores

&emsp;O ESP32 é o microcontrolador do dispositivo. É um chip com processador Xtensa LX6 de 32 bits, de um ou dois núcleos, com frequência de até 240 MHz, 520 KB de SRAM e Wi-Fi 802.11 b/g/n na faixa de 2,4 GHz (ESPRESSIF SYSTEMS, 2026). No sistema, ele reúne três funções: ler os sensores, decidir o nível de conforto e comunicar o resultado. A cada 2 s, o firmware lê o AHT10, classifica a condição em confortável, atenção ou grave pelas faixas da RN02 e atualiza o LCD, o OLED e os LEDs. O GPS é lido de forma contínua pela UART, e a situação dele (com posição, recebendo dados sem posição válida ou sem dados) é informada no Monitor Serial a cada ciclo. Se o AHT10 falha, o ESP32 sinaliza a falha nas saídas e tenta reiniciar o sensor a cada 5 s. Para comunicação, conecta-se ao Wi-Fi, obtém o horário por NTP e publica mensagens MQTT autenticadas no tópico próprio do device, periodicamente a cada 30 s; o botão pode solicitar uma publicação antecipada, respeitando o mínimo de 3 s entre envios (RF008 a RF010 e RF012 a RF013). Após conectar ao broker, a única assinatura é no tópico de confirmação do próprio dispositivo. Quando recebe a confirmação de leitura registrada ou duplicada, o callback informa a resposta no Serial e mostra `SRV:OK` no OLED por 60 s. A recepção da confirmação na placa foi registrada no Monitor Serial em 30/11, com a versão sprint-04_esp32_v04, que não mostra o `SRV:OK` no OLED. A publicação periódica e a resposta do servidor são fluxos separados.

&emsp;O AHT10 é o sensor de temperatura e umidade relativa do ar. Mede de −40 °C a +85 °C, com precisão de ±0,3 °C, e de 0% a 100% de umidade relativa, com precisão de ±2% (LCSC ELECTRONICS, [s.d.]). Comunica-se com o ESP32 por I2C, no endereço 0x38 (LINUX KERNEL ORGANIZATION, [s.d.]), pelos GPIOs 22 (SDA) e 23 (SCL). O protótipo o alimenta com 3,3 V, dentro da faixa de 1,8 V a 3,6 V indicada para o componente (LCSC ELECTRONICS, [s.d.]). As leituras do AHT10 são a entrada da classificação de conforto da RN02.

&emsp;O GPS NEO-6M é o receptor de posição do dispositivo. O módulo GY-GPS6MV2 usa o chip NEO-6M, da u-blox, que tem 50 canais, usa o sinal GPS L1, atualiza a posição em até 5 Hz e tem erro horizontal de 2,5 m com bom sinal (U-BLOX, 2010). Ele informa a latitude e a longitude ao ESP32 por UART, em sentenças NMEA a 9600 baud, que é a taxa padrão do chip, pelos GPIOs 19 (RX do ESP32) e 18 (TX do ESP32); a UART não usa endereço. O chip opera de 2,7 V a 3,6 V (U-BLOX, 2010), e o protótipo o alimenta com 3,3 V. Em ambiente fechado, o receptor pode ficar sem posição, e nesse caso o monitoramento climático continua, como verificam os casos CT18 e CT19 da Seção 3.4.2. Nenhum requisito funcional usa a posição do GPS até aqui: a latitude e a longitude de cada refúgio vêm do cadastro na plataforma (RF011). Por isso, o GPS é um experimento, fora da configuração principal, como na Seção 3.3.6. A pinagem completa está na Tabela 31.

#### Displays e LEDs

&emsp;O dispositivo apresenta o nível de conforto no próprio refúgio por três saídas: o LCD 16×2, o OLED SSD1306 e os três LEDs, todos comandados pelo ESP32 a cada ciclo de 2 s. O LCD mostra, na primeira linha, a temperatura com uma casa decimal e a umidade relativa em valor inteiro, e, na segunda, o nível de conforto escrito por extenso (CONFORTAVEL, ATENCAO ou GRAVE). O OLED mostra a mesma temperatura e a mesma umidade na linha superior e o nível por extenso na parte de baixo, e acrescenta no centro um rosto desenhado que acompanha o nível: sorriso no confortável, boca reta na atenção e boca triste no grave. Assim, o nível pode ser entendido sem a leitura dos números, como pede a RN03 para o RF005.

&emsp;Cada LED corresponde a um nível. O verde (GPIO 4) acende no nível confortável, o amarelo (GPIO 2) no nível de atenção e o vermelho (GPIO 15) no nível grave, e apenas um deles fica aceso por vez. As faixas implementadas no firmware Sprint 3 são as da RN02: o nível é grave quando a temperatura é maior ou igual a 32 °C ou a umidade é menor que 30%, atenção quando, sem condição grave, a temperatura é maior ou igual a 29 °C ou a umidade é menor que 40%, e confortável nos demais casos; a condição grave prevalece sobre a de atenção. A cobertura das transições físicas ainda é parcial: o CT12 registra a passagem para atenção, enquanto CT13 a CT16 têm execução relatada pelo grupo, sem leituras e saídas preservadas para conferência.

&emsp;Quando o AHT10 não retorna uma leitura válida, o dispositivo não mostra valores falsos (RF003). O LCD exibe "--" no lugar da temperatura e da umidade e o nível FALHA SENSOR, o OLED exibe "Falha AHT10" com um rosto de olhos em X, e o LED amarelo pisca a cada 400 ms, o que diferencia a falha do nível de atenção, em que o amarelo fica aceso sem piscar. As orientações de proteção do RF006, previstas para os níveis de atenção e grave, ainda não são exibidas nas telas.

#### Broker MQTT, plataforma, dashboard e app

&emsp;O broker MQTT recebe as leituras que o ESP32 publica por Wi-Fi e as repassa à plataforma. A comunicação usa o protocolo MQTT na versão 3.1.1 (OASIS, 2014), com um tópico próprio para cada device (RF009 e RNF06). Cada mensagem é um objeto JSON (BRAY, 2017) com cinco campos: o identificador do dispositivo, a temperatura em graus Celsius, a umidade relativa em porcentagem, a data e a hora da coleta em formato ISO 8601 com fuso horário e o estado operacional, que é "em_operacao" ou "falha_sensor" (RF013). A temperatura e a umidade são nulas quando o estado é falha de sensor, o que permite enviar a falha sem apresentá-la como medição, e a última medição válida não é reaproveitada como se fosse atual (RN08). O dispositivo se identifica na conexão com o identificador e a chave do device, nos campos de usuário e senha do MQTT, e a chave não vai no conteúdo da mensagem (RF012). O broker é o do servidor do Solaris (`src/servidor`), que confere a chave do device no banco ao conectar e a cada mensagem, e o tópico de cada device é `solaris/dispositivos/<id>/leituras`: o dispositivo só publica no próprio tópico e com o próprio identificador no conteúdo. A única assinatura do dispositivo é no tópico de confirmação próprio, `solaris/dispositivos/<id>/confirmacao`, onde o servidor avisa que a leitura foi gravada no banco. No protótipo, o intervalo periódico é de 30 s, o mínimo permitido (RN24). O botão pode antecipar uma publicação, respeitando o mínimo de 3 s entre envios. O servidor ainda não está hospedado, e a conexão sem TLS só vale para teste na rede local.

&emsp;A plataforma é a parte da solução que fica entre o broker e as interfaces. Ela cadastra cada dispositivo e o vincula ao refúgio onde está instalado, com a latitude e a longitude do local (RF011), gera o identificador e a chave de cada device (RF012) e recusa conexões com identificador ou chave inválidos. Ela também guarda cada leitura recebida, associada ao device e ao momento da coleta, durante o período de retenção (RF017), e entrega os dados ao dashboard e ao app. Uma leitura que não chega a tempo é tratada como desatualizada, e não como condição atual do refúgio (RN05).

&emsp;O dashboard é a interface da gestão do SEMASA e exige login com credencial individual (RF014). Ele mostra a última leitura de cada refúgio com data e hora, o histórico de temperatura e umidade em gráficos com filtro de período, e o status de cada device (online, sem comunicação ou com falha de sensor), destacando os que precisam de manutenção (RF015, RF016, RF018 e RF019). Também permite cadastrar refúgios e dispositivos (RF011). Essas telas estão descritas na Seção 3.4.6.

&emsp;O app é a interface de quem procura um refúgio e não pede cadastro nem login. Ele lista e mostra no mapa os refúgios do mais perto para o mais longe, com o nível de conforto, a temperatura, a umidade e o horário da leitura, e mostra uma orientação curta nos níveis de atenção e grave (RF026, RF029, RF030 e RF031). Quando não há dado atual, ele explica o motivo em vez de mostrar um nível (RF032). A posição de quem usa o app é lida só no aparelho e não é enviada nem guardada (RF027 e RN25). O app também está descrito na Seção 3.4.6.

#### Requisitos funcionais por bloco

&emsp;Ligar cada bloco da Figura 12 aos requisitos funcionais da Seção 3.3.1 mostra ao SEMASA qual parte da solução responde por cada função e qual bloco verificar quando uma delas deixa de funcionar. A Tabela 13 faz essa ligação para os dez blocos do diagrama, com os mesmos nomes da figura. A rede Wi-Fi aparece na Figura 12 como ligação, e não como bloco, e por isso o RF008 está na linha do ESP32, que faz a conexão.

<p align="center">Tabela 13 – Requisitos funcionais atendidos por cada bloco da arquitetura</p>

| Bloco | Requisitos funcionais | Como o bloco atende |
|---|---|---|
| AHT10 | RF001, RF002 e RF003 | Mede a temperatura e a umidade relativa do ar e entrega as duas leituras ao ESP32 a cada ciclo de 2 s. Quando não responde ou devolve um valor inválido, é a origem da falha que o RF003 manda indicar. |
| GPS NEO-6M | Nenhum | Informa a latitude e a longitude do dispositivo, mas nenhum requisito usa essa posição, porque a localização de cada refúgio vem do cadastro na plataforma (RF011). |
| ESP32 | RF003, RF004, RF008, RF009, RF010, RF012 e RF013 | Valida cada leitura, classifica o nível pelas faixas da RN02 e passa ao estado de falha quando a leitura é inválida. Pela rede Wi-Fi, monta a mensagem MQTT com o estado operacional, conecta-se ao broker com o identificador e a chave do device, publica as leituras e assina o tópico de confirmação do próprio dispositivo. |
| LCD 16×2 | RF003, RF005 e RF006 | Mostra a temperatura, a umidade e o nível por extenso e, na falha, "--" no lugar dos valores. As orientações do RF006 ainda não aparecem. |
| OLED SSD1306 | RF003, RF005 e RF006 | Mostra as mesmas leituras e o nível, com um rosto que acompanha o nível e, na falha, "Falha AHT10". As orientações do RF006 ainda não aparecem. |
| LEDs | RF003 e RF005 | Acende uma cor por nível, verde no confortável, amarelo na atenção e vermelho no grave, e o amarelo pisca na falha. |
| Broker MQTT | RF010 e RF012 | Recebe as mensagens publicadas pelo ESP32 em uma conexão autenticada com identificador e chave do device, valida a publicação no tópico próprio e permite que esse dispositivo assine apenas o seu tópico de confirmação. Depois do registro da leitura, o servidor publica a confirmação nesse tópico. |
| Plataforma | RF011, RF012 e RF017 | Cadastra os refúgios e os devices, gera o identificador e a chave de cada device, recusa conexões inválidas e guarda o histórico das leituras. |
| Dashboard | RF011, RF014, RF015, RF016, RF018 e RF019 | Exige login da gestão do SEMASA e mostra a última leitura com data e hora, o histórico em gráficos e o status de cada device, com destaque para os que precisam de manutenção. Também tem as telas de cadastro de refúgios e devices. |
| App | RF026 a RF032 | Lista e mostra no mapa os refúgios por proximidade, a partir da posição lida só no aparelho ou do bairro escolhido, detalha cada refúgio, mostra orientações na atenção e no grave e explica quando não há dado atual. |

<p align="center">Fonte: Autoria própria, com base na Figura 12 e na Seção 3.3.1.</p>

&emsp;A Tabela 13 também mostra os requisitos que dependem de mais de um bloco. O RF003 passa pelo AHT10, que é a origem da falha, pelo ESP32, que a detecta, e pelas três saídas locais, que a indicam, e o RF005 depende do ESP32 e dessas mesmas saídas. O RF012 liga o ESP32, que envia a chave na conexão, o broker, que recebe essa conexão, e a plataforma, que valida a chave. O RF011 depende da plataforma, que guarda o cadastro, e do dashboard, que tem as telas para preenchê-lo. Os requisitos do dashboard e do app só mostram leituras reais quando a plataforma guarda o histórico (RF017), e por isso uma falha nela atinge as duas interfaces ao mesmo tempo. Os CT36–CT38 da Seção 3.4.4 demonstram a leitura física no dashboard; a exibição da leitura física no app ainda não tem evidência.

&emsp;Os requisitos RF020 a RF025, da água no ponto de hidratação, não têm bloco na Figura 12. O TAPI os coloca como funcionalidade complementar, sujeita a estudo de viabilidade (SEMASA, 2026a), e o sensor de vazão YF-S201 que eles pedem está previsto como expansão na BOM (Seção 3.1.7), fora da configuração base. Se a viabilidade for confirmada, o RF020 a RF023 passam a depender de um bloco de sensor ligado ao ESP32, e o RF024 e o RF025 usam a plataforma e o dashboard que já estão na figura. Os outros 25 requisitos ativos estão ligados a pelo menos um bloco, e o GPS NEO-6M é o único bloco sem requisito, o que é coerente com o seu papel de experimento, fora da configuração principal, como na Seção 3.3.6.

#### Requisitos não funcionais na arquitetura

&emsp;Os requisitos não funcionais da Seção 3.3.3 dizem como a solução deve funcionar, e cada um depende de uma decisão tomada na arquitetura. A Tabela 14 liga cada RNF à decisão que o sustenta e ao bloco ou à ligação da Figura 12 em que ela fica, e registra o limite dessa decisão no protótipo atual. Com isso, o SEMASA vê quais qualidades já dependem só do dispositivo instalado no refúgio e quais ainda dependem da rede e da plataforma.

<p align="center">Tabela 14 – Decisões de arquitetura que sustentam cada requisito não funcional</p>

| RNF | Decisão de arquitetura, com o bloco ou a ligação | Limite no protótipo atual |
|---|---|---|
| RNF01, correção funcional | O ESP32 aplica as faixas da RN02 a cada leitura e passa ao estado de falha quando a leitura do AHT10 é inválida, sem depender da rede nem da plataforma. | O firmware Sprint 3 usa 29 °C, conforme a RN02. O CT12 registra uma transição compatível, mas não identifica a versão do firmware; CT26 e os testes das demais fronteiras seguem pendentes. |
| RNF02, usabilidade | O nível aparece em três saídas ligadas ao ESP32: a cor dos LEDs, o nome do nível no LCD 16×2 e no OLED SSD1306 e o rosto do OLED. Assim, a cor não é o único sinal. | O teste com cinco pessoas de fora do projeto ainda não foi feito. |
| RNF03, eficiência de desempenho | O ciclo de 2 s do ESP32 atualiza o LCD, o OLED e os LEDs na mesma passagem, por I2C e pelos GPIOs, sem esperar a rede. Até o dashboard, a leitura passa pela ligação Wi-Fi e MQTT, pelo broker, pela plataforma e pela ligação HTTPS. | O limite local de 3 s ainda não foi cronometrado. O firmware publica no servidor local, e o CT36 da Seção 3.4.4 registrou uma leitura física do protótipo exibida no dashboard, com limitação. |
| RNF04, confiabilidade | A medição e a exibição ficam no dispositivo, com o sensor e as saídas ligados por fio ao ESP32, e a rede só serve ao envio. Quando o AHT10 falha, o ESP32 tenta reiniciá-lo a cada 5 s, e também confere as telas a cada 5 s. | O Wi-Fi e a reconexão automática estão no firmware; o dispositivo não mantém uma fila das leituras produzidas durante a desconexão. CT29 e o teste de 72 h não foram executados. |
| RNF05, segurança | A identidade do dispositivo vai na ligação MQTT entre o ESP32 e o broker, com identificador e chave, e o servidor local confere as credenciais. O dashboard e o app podem ler o banco por HTTPS. Nenhum bloco do dispositivo lê dado de quem usa o refúgio. | A autenticação está implementada no servidor local, e o CT31 registrou em 30/11 a recusa de uma chave inválida. A conexão MQTT do protótipo usa TCP sem TLS; TLS para produção não foi implementado nem testado no firmware. |
| RNF06, compatibilidade | A ligação entre o ESP32 e o broker usa MQTT 3.1.1 com um tópico de publicação e um tópico de confirmação por device; as mensagens de leitura têm cinco campos JSON e o servidor local grava os dados no banco, que pode ser consultado pelo dashboard e pelo app quando configurados. | CT23 e CT24 verificaram conexão válida, publicação e registro no servidor. O firmware e o servidor implementam a assinatura restrita ao tópico de confirmação do próprio dispositivo, e o Monitor Serial registrou essa resposta no ESP32 em 30/11, com a versão sprint-04_esp32_v04. A consulta direta ao banco do CT28 permanece pendente. |
| RNF07, manutenibilidade | O firmware mantém funções para leitura, classificação, telas, LEDs, GPS, conexão e publicação, além da classe `EntradaBooleana`; as constantes ficam reunidas no início do arquivo. | O firmware continua concentrado em um arquivo `.ino`, sem classes separadas para sensores, displays ou saídas. As credenciais e os parâmetros de conexão ficam em `mqtt_config.h`, fora do Git, com um exemplo versionado. |
| RNF08, portabilidade | O mesmo firmware pode ser configurado para cada device por identificador, credencial, rede e endereço do broker em `mqtt_config.h`; a localização do refúgio vem do cadastro da plataforma. | O protótipo fotografado é alimentado por USB 5 V. As fontes e a comutação por bateria previstas no esquema ainda não foram confirmadas na montagem, e a instalação em outro refúgio não foi testada. |

<p align="center">Fonte: Autoria própria, com base nas Seções 3.3.3 e 3.4.2 e no firmware do protótipo físico.</p>

&emsp;A Tabela 14 separa as decisões já implementadas das qualidades ainda sem verificação suficiente. Os CT23 e CT24 confirmam conexão MQTT válida, publicação e registro das mensagens no servidor; o CT25 permanece parcial e o CT30 passou ao verificar a continuidade da informação local durante a indisponibilidade do servidor. Em 30/11, o CT31 registrou a recusa de credencial inválida, e o CT32, a publicação da falha do sensor. Ainda faltam, entre outros, o CT28 de consulta direta ao banco, a atualização do dashboard sem recarga manual (o CT38 é parcial), a conexão com TLS e as medições de desempenho, disponibilidade e instalação previstas na Seção 3.3.3.

#### Ligações entre os elementos

&emsp;A Tabela 15 reúne cada ligação do diagrama da Figura 12 e as duas que a figura não desenha, a do botão de envio e a do retorno da confirmação, com o meio, o protocolo, os pinos ou o endereço e o que trafega por ela. As ligações com fio entre o ESP32, os sensores, os displays e os LEDs estão montadas no protótipo físico, e os pinos seguem a Tabela 31 da Seção 3.4.2. A publicação por Wi-Fi e MQTT está implementada e foi registrada nos CT23 e CT24; o CT25 permanece parcial e o CT30 passou. O CT41 registrou em 30/11 três leituras gravadas no banco e confirmadas à placa, e os CT36 a CT38 da Seção 3.4.4 registram leituras físicas no dashboard, com limitações.

<p align="center">Tabela 15 – Ligações entre os elementos da arquitetura</p>

| Ligação (origem → destino) | Meio | Protocolo | Pinos ou endereço | O que trafega |
|---|---|---|---|---|
| AHT10 → ESP32 | Com fio | I2C | GPIO 22 (SDA) e GPIO 23 (SCL); endereço 0x38 | Temperatura e umidade relativa |
| GPS NEO-6M → ESP32 | Com fio | UART, 9600 baud | GPIO 19 (RX do ESP32) e GPIO 18 (TX do ESP32) | Sentenças NMEA com latitude, longitude e a situação do receptor |
| ESP32 → LCD 16×2 | Com fio | I2C, no mesmo barramento do AHT10 | GPIO 22 e GPIO 23; endereço 0x27 ou 0x3F | Temperatura, umidade e nível de conforto |
| ESP32 → OLED SSD1306 | Com fio | I2C, em um segundo barramento | GPIO 16 (SDA) e GPIO 17 (SCL); endereço 0x3C ou 0x3D | Temperatura, umidade, nível de conforto e falha do sensor |
| ESP32 → LEDs | Com fio | GPIO, saída digital, com resistor em série | GPIO 4 (verde), GPIO 2 (amarelo) e GPIO 15 (vermelho) | Nível aceso ou apagado; amarelo piscando na falha do sensor |
| Botão de envio → ESP32 | Com fio | Entrada digital | GPIO 27 | Pedido de envio imediato da leitura |
| ESP32 → broker MQTT | Sem fio | Wi-Fi 802.11 b/g/n, 2,4 GHz, e MQTT 3.1.1 | Rede Wi-Fi configurada; tópico `solaris/dispositivos/<id>/leituras` | Mensagem JSON com identificador, temperatura, umidade, data e hora da coleta e estado operacional; identificador e chave na conexão |
| Broker/servidor local → ESP32 | Sem fio | MQTT 3.1.1 | Assinatura restrita a `solaris/dispositivos/<id>/confirmacao` | JSON com a situação (`registrada` ou `duplicada`) e `coletada_em`; quando reconhece a confirmação, o firmware registra a mensagem no Serial e mostra `SRV:OK` no OLED por 60 s. A recepção na placa foi registrada no Serial em 30/11, com a versão sprint-04_esp32_v04, que não mostra o `SRV:OK` |
| Broker MQTT/servidor local → banco | Pela rede | MQTT no recebimento e HTTPS na gravação no Supabase | Servidor local na porta MQTT 1883, sem TLS no teste; variáveis de ambiente do servidor | Leituras validadas, associadas ao device e ao horário de coleta |
| Banco → dashboard | Pela rede | HTTPS pela API do Supabase | URL e chave pública configuradas no `.env` do dashboard | Última leitura, histórico, status dos devices e cadastros |
| Banco → app | Pela rede | HTTPS pela API do Supabase | URL e chave pública configuradas no `.env` do app | Nível de conforto, temperatura, umidade e horário da leitura de cada refúgio |

<p align="center">Fonte: Autoria própria, com base na Figura 12, nas Tabelas 21, 31 e 33 e nos requisitos RF008 a RF019 e RNF06.</p>

&emsp;A alimentação do dispositivo vem de uma entrada USB de 5 V no ESP32. O pino 3V3 do ESP32 alimenta o AHT10 e o GPS com 3,3 V, o pino 5V alimenta o LCD, e todos os módulos compartilham o mesmo GND (Tabela 31).

&emsp;Quando a rede Wi-Fi cai, as ligações com fio não são afetadas: o ESP32 continua lendo o AHT10, classificando o nível de conforto e atualizando o LCD, o OLED e os LEDs, de modo que a informação local segue disponível a quem está no refúgio. O que não chega à plataforma não aparece no dashboard como condição atual, e, quando a conexão volta, as leituras enviadas depois conservam o momento original da coleta (RN20). O teste previsto para o RNF04 verifica essa continuidade com o Wi-Fi desligado por 30 min no protótipo físico.

#### Ganho para o SEMASA

&emsp;Separar o dispositivo da rede e da plataforma traz três ganhos ao SEMASA. O primeiro é que o refúgio continua informando o nível de conforto no local mesmo sem Wi-Fi, porque a medição, a classificação e as saídas ficam no ESP32. O segundo é que cada bloco tem uma função e liga a requisitos conhecidos (Tabelas 13 e 14), o que permite achar o ponto a verificar quando uma função falha e trocar um componente, como o sensor ou o display, sem alterar o restante. O terceiro é que fica claro o estágio atual: o dispositivo publica no servidor local, que registra as leituras no banco, e o dashboard e o app possuem modo de consulta ao banco, além do modo com dados simulados (Seção 3.4.6). Os CT36 a CT38 da Seção 3.4.4 registram leituras físicas no dashboard; a evidência no app ainda precisa ser registrada.

### <a name="s3-3-6"></a>3.3.6. Arquitetura do Protótipo(sprint 4)	

&emsp;Esta seção descreve o protótipo do Solaris pelo ponto de vista de tecnologia do RM-ODP, apresentado na metodologia. Esse ponto de vista trata da escolha das tecnologias que implementam o sistema (INTERNATIONAL TELECOMMUNICATION UNION, 1997, seção 6.2.2). Segundo a norma, a especificação de tecnologia descreve a implementação como uma configuração de objetos de tecnologia, que são os componentes de hardware e de software, lista os padrões usados e identifica os pontos do sistema real em que um teste pode observar o comportamento (INTERNATIONAL TELECOMMUNICATION UNION, 1997, seção 8.6). No protótipo, os objetos de tecnologia são a placa, os sensores, as telas, os LEDs, as bibliotecas do firmware, o broker, o banco e as interfaces. Os padrões são protocolos como I2C, UART, Wi-Fi e MQTT. Os pontos de observação são o Monitor Serial, as telas, os LEDs e o terminal do servidor, que os casos de teste da Seção 3.4 usam para registrar cada resultado.

&emsp;A Seção 3.3.5 mostra o que cada bloco faz e como a medição chega à gestão e à população, sem depender do modelo de cada peça. Esta seção usa os mesmos blocos e acrescenta o que só a visão de tecnologia informa, que é o modelo de cada componente, a versão de cada programa, os pinos, os endereços e os protocolos das ligações e os tempos definidos no firmware. Assim, quem precisar trocar uma peça ou repetir um teste encontra aqui o produto exato e o valor que deve conferir.

&emsp;O [vídeo da arquitetura do protótipo](https://drive.google.com/file/d/1nAD09d_67X2kKQVIpenQqaBI4ADiDa6b/view?usp=sharing) registra uma etapa anterior da explicação. Por volta de 0:50, o diagrama exibido no vídeo ainda identifica o firmware v03 no bloco do ESP32, embora a apresentação também comente mudanças da v04. A Figura 13 e as tabelas desta seção descrevem a v04 e devem ser usadas para conferir a configuração documentada. O vídeo, sem uma nova gravação, não demonstra visualmente essa versão atual do diagrama.

#### Diagrama de blocos na visão de tecnologia

&emsp;A Figura 13 mostra a arquitetura do protótipo na visão de tecnologia. Cada bloco traz o nome usado na Tabela 16, o modelo ou a tecnologia e a função no sistema, e cada ligação indica o meio, o protocolo e, quando existe, o pino ou o endereço. As linhas cheias indicam ligação física ou fluxo interno do servidor. As tracejadas indicam comunicação sem fio ou pela rede. O bloco de contorno tracejado reúne a alimentação pela tomada e pela bateria, que está no esquema elétrico, mas ainda não foi testada.

&emsp;A Figura 13 detalha a Figura 12 com os componentes e protocolos da v05, que são os mesmos da v04. A API HTTP e o broker MQTT rodam no mesmo servidor. A figura separa os fluxos de telemetria, consulta ao banco, administração e alertas.

<p align="center">Figura 13 – Diagrama de blocos da arquitetura do protótipo na visão de tecnologia</p>
<p align="center"><img src="assets/arquitetura/diagrama-blocos-tecnologia.png" alt="Arquitetura v04: ESP32 com AHT10, HC-SR04, GPS experimental, dois botões, LCD, OLED e LEDs. O servidor reúne broker MQTT, API HTTP e alertas por e-mail e push. O dashboard e o app consultam o Supabase." width="100%"></p>
<p align="center">Fonte: Autoria própria, com base no firmware sprint-04_esp32_v04, no código de src/servidor e de src/web e na Tabela 16.</p>

#### Componentes do protótipo

&emsp;A Tabela 16 reúne os componentes da Figura 13. Os dados de catálogo descrevem as peças. Os pinos, os tempos e as regras de operação descrevem a v05, que mantém os pinos e os tempos da v04.

<p align="center">Tabela 16 – Componentes do protótipo</p>

| Componente | Descrição | Tipo |
|---|---|---|
| ESP32 DevKit, com módulo ESP-32U | Executa a v05. Lê o AHT10 a cada 2 s, classifica o conforto pela RN02, com o índice de calor, comanda as saídas, recebe os botões e mede a distância com o HC-SR04. Mantém a UART do GPS e publica a última leitura por MQTT, normalmente a cada 30 s. Chip Xtensa LX6 de 32 bits, até 240 MHz, com Wi-Fi de 2,4 GHz (ESPRESSIF SYSTEMS, 2026). | Microcontrolador |
| AHT10 | Mede a temperatura e a umidade relativa do ar, que são a entrada da classificação de conforto da RN02. O ESP32 lê as duas grandezas a cada 2 s. O sensor mede de −40 °C a +85 °C, com precisão típica de ±0,3 °C e resolução de 0,01 °C, e de 0% a 100% de umidade relativa, com precisão típica de ±2% e resolução de 0,024% (ASAIR, [s.d.]). A alimentação aceita vai de 1,8 V a 3,6 V (ASAIR, [s.d.]), e o protótipo usa 3,3 V. A comunicação é por I2C, no endereço fixo 0x38 (LINUX KERNEL ORGANIZATION, [s.d.]). Quando a leitura falha, o firmware indica a falha nas saídas e tenta reiniciar o sensor a cada 5 s. | Sensor |
| GPS GY-GPS6MV2, com chip NEO-6M e antena | Recebe o sinal dos satélites e informa a latitude e a longitude do dispositivo ao ESP32. O chip tem receptor de 50 canais na frequência L1, atualiza a posição em até 5 Hz, tem precisão horizontal de 2,5 m e leva cerca de 32 s para obter a primeira posição em condições favoráveis (U-BLOX, 2010). A comunicação é por UART a 9600 baud, com mensagens de texto no padrão NMEA. O firmware aceita a posição quando ela é válida e tem menos de 5 s, e a mostra no Monitor Serial a cada 2 s. A posição não é publicada por MQTT, e a localização de cada refúgio vem do cadastro na plataforma (RF011). | Sensor em experimento |
| LCD 16×2 com módulo I2C | Mostra a medição em texto para quem está no refúgio. A primeira linha traz a temperatura, com uma casa decimal, e a umidade, sem casa decimal, no formato T:28.6C U:52%. A segunda linha traz o nível por extenso, que pode ser CONFORTAVEL, ATENCAO, GRAVE ou FALHA SENSOR. Quando a leitura do AHT10 falha, a primeira linha mostra traços no lugar dos números. A tela tem 16 colunas e 2 linhas e é atualizada a cada 2 s. Ela divide com o AHT10 o barramento I2C dos pinos GPIO 22 e 23 e responde no endereço 0x27 ou 0x3F, conforme o módulo. | Display |
| OLED de 0,96 pol. com controlador SSD1306 | Exibe só o rosto correspondente ao nível ou os olhos em X quando há falha do AHT10. Matriz de 128 × 64 pontos. Segundo I2C nos GPIO 16 e 17, endereço 0x3C ou 0x3D (SOLOMON SYSTECH, 2008). | Display |
| LEDs de 5 mm verde, amarelo e vermelho | Repetem o nível em cores. O verde acende no nível confortável, o amarelo no de atenção e o vermelho no grave. Quando a leitura do AHT10 falha, o amarelo pisca a cada 400 ms. Cada LED é ligado a uma saída digital do ESP32, nos pinos GPIO 4 (verde), 2 (amarelo) e 15 (vermelho). | Sinalização visual |
| Resistores de 220 Ω | Limitam a corrente de cada LED, com um resistor em série por LED, para proteger o LED e a saída do ESP32. | Componente passivo |
| Botões de envio e reinício | Entradas digitais, acionadas com 3,3 V, com pull-down interno e filtro de 50 ms. O GPIO 27 solicita publicação antecipada, com mínimo de 3 s entre envios. O GPIO 14 reinicia o ESP32. | Entradas digitais |
| HC-SR04 | Mede distância pelo tempo do eco para controlar a interface local (RF033 e RN32). TRIG no GPIO 25. ECHO no GPIO 26. A proteção do sinal de 5 V precisa de confirmação em bancada. | Sensor digital |
| Cabo micro-USB | Alimenta a placa com 5 V a partir do computador, grava o firmware e leva as mensagens do Monitor Serial, a 115200 baud. É a alimentação usada nos testes registrados. | Alimentação e comunicação serial |
| Alimentação pela tomada e pela bateria | Arranjo previsto com fonte de 5 V (WHZ Led, 2 A), conector DC, duas células 18650, módulo step-down LM2596 e diodo 1N4007 na linha da bateria, X801 e chave ON-OFF. A comutação e a identificação da fonte precisam de conferência. Os ensaios documentados usam USB. | Alimentação prevista |
| Protoboard e fios jumper | Sustentam e ligam os componentes sem solda. São cerca de 20 fios, dos tipos macho-macho e macho-fêmea. | Montagem |
| Antena externa de 2,4 GHz | Recebe e transmite o sinal de Wi-Fi do módulo ESP-32U, usado para publicar as leituras e acertar o relógio. Tem conector SMA. | Comunicação sem fio |
| Rede Wi-Fi de 2,4 GHz | Liga o ESP32 ao broker MQTT e aos servidores de horário pool.ntp.org e time.google.com, que fornecem a data e a hora de cada leitura. O ESP32 usa o padrão 802.11 b/g/n e não se conecta a redes de 5 GHz. Sem rede, a medição continua e a interface local segue a regra de presença. O firmware tenta reconectar a cada 10 s e não guarda as leituras desse período para envio posterior. | Rede |
| Bibliotecas do firmware | A Adafruit_AHTX0 lê o AHT10, a LiquidCrystal_I2C escreve no LCD, a Adafruit_SSD1306 e a Adafruit_GFX desenham no OLED, a TinyGPSPlus interpreta as mensagens do GPS e a PubSubClient faz a comunicação MQTT. A PubSubClient usa o MQTT 3.1.1 e só publica com QoS 0, ou seja, sem confirmação de entrega pelo próprio protocolo (O’LEARY, [s.d.]). Por isso, a confirmação de registro chega em uma mensagem própria do servidor. Consulte as versões registradas para cada etapa abaixo. | Software embarcado |
| Broker MQTT e API HTTP do Solaris | Servidor Node.js com Aedes. Autentica o ESP32, valida a telemetria e confirma a gravação. A API cria, altera e exclui as contas de acesso ao painel. A conexão MQTT usada nos ensaios foi TCP local na porta 1883. | Servidor |
| Alerta de manutenção, Resend e ntfy | O servidor consulta o estado no Supabase, abre ou encerra chamados e envia avisos por e-mail via Resend e por push via ntfy. | Notificações |
| Banco de dados Supabase | Guarda as leituras, os cadastros de refúgios e de dispositivos e as contas de acesso. Cada projeto do Supabase tem um banco PostgreSQL completo (SUPABASE, [s.d.]b). O servidor grava as leituras validadas por HTTPS, com a biblioteca supabase-js 2.119.0. | Banco de dados em nuvem |
| Dashboard | Interface web de quem trabalha na prefeitura, para acompanhar os refúgios, o histórico, os dispositivos e a manutenção, com login pelo Supabase. Usa React 18.3.1, Vite 7.3.7, TypeScript 5.9.3 e o mapa Leaflet 1.9.4. | Interface web |
| App da população | Interface de quem procura um refúgio, com o refúgio mais próximo e o nível de conforto, só com consulta aos dados. Usa React 18.3.1, Vite 7.3.7 e React Leaflet 4.2.1, e é empacotado com o Capacitor 7.6.10 para instalação no Android. | Interface móvel |

<p align="center">Fonte: Autoria própria, com base no firmware, no código de src/servidor e de src/web, na Seção 3.4.2, no Manual de Instruções e nas referências citadas.</p>

&emsp;Na **gravação original** usada nos ensaios, o CT32 registra Adafruit AHTX0 2.0.6. O roteiro indica Arduino IDE 2, o pacote esp32 da Espressif e a placa ESP32 Dev Module. A versão completa do IDE, a versão do pacote esp32 e as versões das outras bibliotecas dessa gravação não foram registradas.

&emsp;**Compilação de conferência.** Em 04/12/2026, a v04 compilou para ESP32 Dev Module (esp32:esp32:esp32) com Arduino CLI 1.4.1 e pacote esp32 3.3.11. A conferência usou Adafruit AHTX0 2.0.6, Adafruit BusIO 1.17.4, Adafruit Unified Sensor 1.1.15, Adafruit GFX Library 1.13.0, Adafruit SSD1306 2.5.17, LiquidCrystal I2C 1.1.2, TinyGPSPlus 1.0.3 e PubSubClient 2.8. A LiquidCrystal I2C declarou suporte a AVR e emitiu um aviso durante a compilação para ESP32. Esta conferência foi apenas de compilação. O passo de instalação das bibliotecas consta na Seção 3.1 do [Manual de Instruções](ManualDeInstrucoes.md).

&emsp;A placa montada é uma ESP32 DevKit com o módulo ESP-32U, e o modelo comercial exato não foi registrado. Ela é diferente da ESP32-S3 DevKitC-1 prevista na BOM (SEM-102, Seção 3.1.7). Por isso, as especificações da Tabela 16 são as da família ESP32, e não as da ESP32-S3.

&emsp;O AHT10 tem dois limites que importam para o uso em refúgios. A faixa normal de umidade vai de 0% a 80%, e a exposição prolongada acima dela pode causar desvio temporário na leitura (ASAIR, [s.d.]). O manual do sensor também restringe o trabalho a temperaturas entre −40 °C e +80 °C (ASAIR, [s.d.]), que é a faixa usada pelo firmware para aceitar uma leitura.

&emsp;O GPS montado é experimental. A configuração principal do protótipo usa o AHT10, o ESP32, o LCD, o OLED, os três LEDs, os dois botões e o cabo micro-USB. O HC-SR04 integra a v04 para controle da interface por presença, com teste físico pendente. A parte online inclui Wi-Fi, broker MQTT, API HTTP, Supabase, dashboard, app e alertas de manutenção. O cadastro da plataforma fornece a localização de cada refúgio (RF011). Quando o GPS tem posição válida, o firmware só a mostra no Monitor Serial. O CT19 registrou a ausência de dados úteis na UART com monitoramento climático mantido, e o grupo relata a execução de CT18 e CT22, mas não preservou as leituras e saídas correspondentes. A precisão de 2,5 m da Tabela 16 é um valor de catálogo, ainda não medido no protótipo. A Figura 13 identifica o bloco do GPS como experimento. Ele só passa à configuração principal se o grupo e o SEMASA decidirem usar a posição medida, por exemplo para conferir o local cadastrado, e se CT18 e CT22 tiverem resultados verificáveis.

&emsp;A Tabela 17 resume a informação coletada por sensor, com a unidade, a faixa, a precisão, o intervalo de coleta e o destino de cada dado.

<p align="center">Tabela 17 – Informação coletada pelos sensores do protótipo</p>

| Sensor | Grandeza | Unidade | Faixa | Precisão de catálogo | Coleta pelo ESP32 | Destino do dado |
|---|---|---|---|---|---|---|
| AHT10 | Temperatura do ar | °C | −40 a +85 no sensor; −40 a +80 aceita pelo firmware | ±0,3 (típica) | A cada 2 s | LCD, classificação usada no OLED e nos LEDs, e MQTT |
| AHT10 | Umidade relativa do ar | % | 0 a 100 | ±2 (típica) | A cada 2 s | LCD, classificação usada no OLED e nos LEDs, e MQTT |
| HC-SR04 | Distância pelo eco | cm | 2 a 400 no sensor. A v05 espera o eco por até 7 ms, cerca de 120 cm | Até 3 mm, de catálogo (ELECFREAKS, [s.d.]) | A cada 100 ms | Controle local de presença. Sem envio por MQTT |
| GPS NEO-6M | Latitude e longitude | Graus decimais no Monitor Serial | Não se aplica | 2,5 m na horizontal | Leitura contínua da UART; situação informada a cada 2 s | Monitor Serial |

<p align="center">Fonte: Autoria própria, com base em ASAIR ([s.d.]), U-BLOX (2010) e no firmware sprint-05_esp32_v05.</p>

&emsp;A temperatura e a umidade chegam às telas e ao broker, e só elas definem o nível de conforto. O GPS não participa da classificação, e por isso uma falha de posição não interrompe a informação mostrada a quem está no refúgio.

&emsp;O LCD mostra os valores e o nível em texto. O OLED exibe apenas o rosto. O firmware verifica a presença das telas no barramento I2C e continua a medir e publicar quando uma delas falta.

&emsp;A Figura 4 do Manual de Instruções mostra o botão de envio. Os CT39 e CT40 registram o reinício e o envio pelos botões na v04.

&emsp;A solução não tem atuador. Um atuador age sobre o ambiente, como um ventilador ou uma válvula, e nenhum componente do protótipo altera a temperatura ou a umidade do refúgio. Os LEDs, o LCD e o OLED são saídas do ESP32, mas apenas apresentam informação às pessoas. Por isso, os LEDs estão classificados como sinalização visual, e as telas, como displays. O buzzer, que dava o aviso sonoro, existiu só na simulação da Sprint 1 (Seção 3.4.1) e saiu da solução na Sprint 2, junto com o RF007.

&emsp;A Tabela 16 segue a montagem registrada no Manual de Instruções, e não a BOM da Seção 3.1.7, porque as duas descrevem configurações diferentes. O LCD 16×2, a protoboard, os fios jumper, o cabo USB e a antena não constam da BOM. Já a fonte de 5 V (SEM-201), o módulo step-down LM2596 (SEM-109), e a placa de circuito impresso (SEM-101) estão na BOM, mas não fazem parte da montagem. O módulo LoRa SX1276 (SEM-114) também fica fora da tabela, porque não tem montagem nem código.

&emsp;O dashboard e o app consultam o banco quando o endereço e a chave pública do Supabase estão configurados. Sem essa configuração, usam dados simulados. Os CT36 a CT38 registram leituras físicas e mudanças de estado no dashboard. A exibição de leitura física no app ainda não foi demonstrada.

#### Função do microcontrolador

&emsp;O ESP32 inicia os barramentos, os sensores, os botões e as saídas da v05. Depois lê sensores, monitora presença, mantém as conexões e publica por MQTT quando há rede e horário sincronizado. A Tabela 18 resume os intervalos e os testes associados.

<p align="center">Tabela 18 – Intervalos definidos no firmware do ESP32</p>

| Tarefa | Intervalo | O que acontece | Caso de teste |
|---|---|---|---|
| Ciclo de leitura | 2 s | Lê o AHT10, classifica o nível pela RN02, escreve a leitura e a situação do GPS no Monitor Serial e atualiza o LCD e o OLED | CT11 e CT17, executados |
| Sinalização da falha do sensor | 400 ms | O LED amarelo acende e apaga enquanto a leitura do AHT10 é inválida | CT17, executado |
| Nova tentativa com o AHT10 | 5 s | Reinicia o sensor enquanto ele não responde | CT17, executado |
| Presença das telas | 5 s | Procura o LCD e o OLED nos barramentos I2C | CT20, executado |
| Publicação periódica | 30 s | Publica a última leitura por MQTT, com o broker conectado e o horário sincronizado | CT24, executado |
| Envio pelo botão | Mínimo de 3 s entre envios | Antecipa a publicação depois que o botão é pressionado | CT27, executado com a v04 |
| Filtro do botão | 50 ms | Aceita a mudança do botão só depois de uma leitura estável | CT27, executado com a v04 |
| Reconexão ao Wi-Fi | 10 s | Tenta de novo a rede configurada | CT29, pendente |
| Reconexão ao broker | 5 s | Tenta de novo a conexão MQTT | CT30, executado |
| Presença | 100 ms por medição | Três leituras até 100 cm ativam a interface. Sem leitura até 120 cm por 5 s, as saídas de conforto se apagam. O LED amarelo de falha tem prioridade | RF033 e CT-RN32, sem execução registrada |
| Idade máxima da posição do GPS | 5 s | Uma posição mais antiga deixa de ser aceita | CT22, execução relatada sem coordenadas preservadas |

<p align="center">Fonte: Autoria própria, com base nas constantes do firmware sprint-05_esp32_v05, iguais às da v04, e nos casos de teste das Seções 3.4.2 e 3.4.3.</p>

&emsp;Os intervalos atendem aos dois usos do dispositivo. O ciclo de 2 s mantém as telas e os LEDs atualizados para quem está no refúgio. A publicação a cada 30 s gera duas leituras por minuto, e o botão pode antecipar no máximo uma publicação a cada 3 s, o que soma no máximo 20 mensagens por minuto, o limite do servidor. A medição e a exibição não dependem da rede. Sem Wi-Fi ou sem broker, o laço continua a ler o sensor e a atualizar as saídas conforme o estado de presença, comportamento que o CT30 registrou com o servidor desligado (Seção 3.4.3). Na repetição com a versão sprint-04_esp32_v04, em 30/11, cada tentativa de conexão a um servidor sem resposta parava o laço por cerca de 3 s, e a medição passou a uma a cada 5 s. A v04 passou a limitar essa espera a 1 s, e as medições ficaram a cada 2 a 3 s.

#### Função dos sensores

&emsp;O AHT10 é a fonte do nível de conforto. Na falha, o firmware tenta reiniciar o sensor a cada 5 s. O LED amarelo pisca mesmo sem presença. Com as telas ativas, o LCD mostra FALHA SENSOR e o OLED mostra um rosto com olhos em X (CT32).

&emsp;A publicação continua durante a falha do AHT10. A mensagem MQTT segue com a temperatura e a umidade nulas e com o estado operacional *falha_sensor*, para que a plataforma saiba que o dispositivo está ligado, mas sem medição. O CT32, executado em 30/11 com a versão sprint-04_esp32_v04, registrou esse envio e a leitura nula no banco (Seção 3.4.3).

&emsp;O NEO-6M fornece mensagens NMEA pela UART. A v05 indica no Monitor Serial se há dados recentes e posição válida. Uma posição com mais de 5 s deixa de ser aceita. O GPS não entra na classificação nem na telemetria.

&emsp;O CT19 registrou ausência de dados úteis na UART com o monitoramento climático mantido. O grupo relata a execução de CT18 e CT22, mas não preservou as sentenças nem as coordenadas obtidas (Seção 3.4.2). Por isso, não há registro verificável de uma posição válida, e a localização de cada refúgio continua vindo do cadastro na plataforma (RF011).

&emsp;Em 27 nov. 2026, o repositório recebeu a versão sprint-04_esp32_v04 do firmware, que acrescenta um sensor ultrassônico HC-SR04 nos pinos GPIO 25, de disparo, e GPIO 26, de eco. O sensor mede a distância até o primeiro obstáculo pelo tempo de ida e volta de um pulso de ultrassom de 40 kHz, de 2 cm a 4 m, com precisão de até 3 mm e ângulo de medição de 15°, e é alimentado com 5 V. O fabricante recomenda pelo menos 60 ms entre duas medições (ELECFREAKS, [s.d.]).

&emsp;Nessa versão, o firmware mede a distância a cada 100 ms para saber se há uma pessoa diante do dispositivo. Depois de três medições seguidas até 1 m, liga o LCD, o OLED e a indicação do nível ambiental. Quando passam 5 s sem nenhuma medição até 1,2 m, desliga as telas e apaga os LEDs de nível. O LED amarelo continua piscando se o AHT10 estiver em falha. A leitura do AHT10, o GPS e a publicação MQTT continuam com as telas desligadas. A espera pelo eco é limitada a 7 ms, que corresponde a cerca de 1,2 m, e por isso o firmware usa só uma parte do alcance do sensor. O pino de eco do HC-SR04 trabalha em 5 V, e o próprio código indica o uso de um divisor de tensão, porque a entrada do ESP32 trabalha em 3,3 V.

&emsp;O HC-SR04 aparece na Figura 24. A foto mostra a montagem, mas não verifica a detecção de presença nem a proteção elétrica da entrada de eco.

#### Displays e LEDs

&emsp;O LCD 16×2 exibe texto por LiquidCrystal_I2C. O OLED SSD1306 desenha um rosto com Adafruit_SSD1306 e Adafruit_GFX. A Tabela 19 separa o comportamento da v05 das evidências registradas, inclusive as de versões anteriores.

<p align="center">Tabela 19 – Conteúdo do LCD, do OLED e dos LEDs em cada nível e na falha do sensor</p>

| Situação | LCD, primeira linha | LCD, segunda linha | OLED | LEDs | Caso de teste |
|---|---|---|---|---|---|
| Confortável | Temperatura e umidade | CONFORTAVEL | Rosto sorrindo | Verde aceso com presença | Figura 24, CT36 na v04 |
| Atenção | Temperatura e umidade | ATENCAO | Rosto de boca reta | Amarelo aceso com presença | CT12, versão anterior, OLED e LED |
| Grave | Temperatura e umidade | GRAVE | Rosto triste | Vermelho aceso com presença | CT14 e CT15 com execução relatada, sem registros preservados |
| Falha do sensor | T:--.-C U:--% | FALHA SENSOR | Rosto com olhos em X | Amarelo pisca a cada 400 ms | CT32 na v04 |

<p align="center">Fonte: Autoria própria, com base no firmware v05 e nas Seções 3.4.2 a 3.4.4.</p>

&emsp;O Monitor Serial registra os botões e a confirmação do broker. Na v05, o OLED é reservado ao rosto de conforto ou falha.

&emsp;As telas e os LEDs funcionam de forma independente. O firmware procura cada tela no barramento I2C a cada 5 s e continua a medir, a acender os LEDs e a publicar quando uma delas falta, como registrou o CT20 com o LCD desconectado (Seção 3.4.2). Já a falha de um LED não é percebida pelo firmware, que só comanda a saída e não mede a corrente do LED. O CT21, que abre o circuito de cada LED para conferir as outras saídas, ainda não foi executado.

&emsp;Na v04, displays e LEDs de conforto dependem da presença. O LED amarelo de falha continua piscando sem presença. O CT32 registrou as saídas de falha com o circuito em funcionamento. A detecção de presença precisa de teste próprio.

&emsp;Hoje, a interface local informa a condição, mas não diz o que a pessoa deve fazer com ela. O LCD mostra o nome do nível, o OLED mostra o rosto e os LEDs mostram a cor, e quem não conhece a escala precisa decidir sozinho se fica, se procura água ou se pede ajuda. A RN04 pede que, nos níveis de atenção e grave, a interface local apresente orientações sobre sombra, hidratação e redução da exposição ao calor, e o RF006, que trata disso no display, continua planejado. O app já mostra uma orientação curta por nível, guardada no pacote compartilhado de src/web, com os textos "Pode ficar aqui.", "Beba água. Fique na sombra." e "Fique em local fresco. Passou mal? Ligue 192." (RN30).

&emsp;A proposta para o dispositivo é usar as mesmas orientações do app, para que a pessoa receba a mesma mensagem no refúgio e no celular. Como a segunda linha do LCD tem 16 colunas e o firmware escreve sem acentos, cada orientação foi dividida em frases de até 15 caracteres, que se alternam com o nome do nível a cada ciclo de 2 s. A Tabela 20 mostra a proposta para cada situação. Ela ainda não está no firmware, e os textos precisam ser validados com o SEMASA e com a Secretaria de Saúde antes do uso em ambiente real, como pede a RN04. A orientação não é alerta oficial (RN06).

<p align="center">Tabela 20 – Proposta de orientação na interface local por situação</p>

| Situação | O que a interface mostra hoje | Orientação proposta na segunda linha do LCD | O que se espera da pessoa |
|---|---|---|---|
| Confortável | CONFORTAVEL, rosto sorrindo e LED verde | PODE FICAR AQUI | Permanecer no refúgio sem cuidado especial |
| Atenção | ATENCAO, rosto de boca reta e LED amarelo | BEBA AGUA, alternando com FIQUE NA SOMBRA | Beber água e ficar na sombra enquanto estiver no local |
| Grave | GRAVE, rosto triste e LED vermelho | FIQUE NO FRESCO, alternando com PASSOU MAL? 192 | Procurar um lugar fresco e ligar para o SAMU se passar mal |
| Falha do sensor | FALHA SENSOR, rosto com olhos em X e LED amarelo piscando | SEM MEDICAO | Saber que o dispositivo não está medindo e não tomar a tela como condição atual |

<p align="center">Fonte: Autoria própria, com base na RN04, na RN06, na RN30, no arquivo src/web/compartilhado/src/regras.ts e na Tabela 19.</p>

&emsp;A proposta não muda o OLED nem os LEDs, que continuam a mostrar o nível pelo rosto e pela cor. Assim, a cor nunca é o único sinal, porque o nome do nível, o rosto e a orientação aparecem juntos. Quando o firmware passar a mostrar a orientação, o CT12, do nível de atenção, e o CT14 e o CT15, do nível grave, precisam registrar também o texto da segunda linha do LCD.

#### Broker MQTT

&emsp;O broker é o programa que recebe as mensagens MQTT dos dispositivos e é a entrada das leituras na plataforma. O do Solaris é um programa em Node.js, ambiente que executa JavaScript fora do navegador, construído com a biblioteca Aedes, que implementa um servidor MQTT compatível com as versões 3.1 e 3.1.1 (MOSCAJS, [s.d.]). O código de src/servidor acrescenta à Aedes as regras de acesso e de validação do Solaris, e o mesmo programa atende o painel por uma interface HTTP separada do MQTT.

&emsp;Na conexão, o dispositivo envia o identificador como usuário e a chave como senha. O identificador precisa seguir o formato RC-NN e ser igual ao identificador do cliente MQTT. O broker confere a chave no Supabase e recusa a conexão quando a chave está errada ou revogada ou quando o dispositivo está inativo, sempre com a mesma resposta, para não revelar qual dado falhou. Depois de 10 recusas em 5 min, o mesmo endereço IP deixa de ser aceito até o fim desse período. Conectado, o dispositivo só pode publicar no próprio tópico de leituras e só pode assinar o próprio tópico de confirmação.

&emsp;Cada mensagem é conferida antes de ser gravada. O broker aceita até 20 mensagens por minuto de cada dispositivo, com até 512 bytes cada uma. O conteúdo precisa ser um JSON com exatamente os cinco campos do contrato, com o mesmo identificador da conexão e com a data e a hora da coleta acompanhadas do fuso. No estado *em_operacao*, a temperatura precisa estar entre −40 °C e 80 °C e a umidade, entre 0% e 100%, e, no estado *falha_sensor*, os dois valores precisam ser nulos. Uma mensagem fora dessas regras é recusada, e a conexão é fechada. A mensagem aceita é gravada no Supabase, que confere a chave de novo, e o broker responde no tópico de confirmação se a leitura foi registrada ou se já existia, caso em que ela é tratada como duplicada e não é gravada outra vez.

&emsp;O servidor só funciona sem TLS, a camada que cifra a comunicação, quando isso é pedido de forma explícita na configuração, porque sem ela a chave do dispositivo trafega sem proteção. Com os certificados configurados, o MQTT usa a porta 8883 com TLS, e, sem eles, a porta 1883, que foi a usada nos testes na rede local. O CT23 registrou a conexão com credencial válida, e o CT24, oito publicações recebidas e registradas pelo servidor (Seção 3.4.3). A recusa de credencial inválida (CT31) e a publicação da falha do sensor (CT32) foram registradas em 30/11, e a consulta da leitura no banco (CT28) ainda não foi executada.

#### Dashboard e app

&emsp;O dashboard é a interface da gestão, e o app, a interface da população. Os dois são aplicações web escritas em TypeScript com a biblioteca React, que monta a interface a partir de partes reutilizáveis chamadas componentes (META PLATFORMS, [s.d.]). O Vite é a ferramenta que serve a aplicação durante o desenvolvimento e gera os arquivos otimizados para publicação (VOIDZERO, [s.d.]). Os mapas usam a Leaflet, biblioteca de código aberto para mapas interativos que funciona em computadores e em celulares (AGAFONKIN, [s.d.]), e o app usa a React Leaflet, versão dela para o React. O app também é empacotado com o Capacitor, que executa uma aplicação web como app instalável no Android e em outros sistemas (IONIC, [s.d.]). As regras que as duas interfaces aplicam aos dados, como o nível de conforto, o status do dispositivo e a leitura desatualizada, ficam em um pacote compartilhado de src/web, para que o dashboard e o app façam o mesmo cálculo.

&emsp;O dashboard exige login, feito pelo Supabase Auth, o serviço de autenticação do Supabase, que também permite limitar o acesso a cada linha do banco por regras chamadas Row Level Security (SUPABASE, [s.d.]a). O banco do Solaris usa essas regras nas tabelas de refúgios, dispositivos, chaves e leituras. Depois do login, o dashboard mostra os refúgios, a última leitura com data e hora, o histórico, os dispositivos e a manutenção. Cada dispositivo aparece como online, sem comunicação ou com falha de sensor. Ele passa a sem comunicação quando fica mais de duas vezes o intervalo de envio cadastrado sem mandar mensagem, e a leitura desse período deixa de ser mostrada como condição atual (RN05). O cadastro usa 60 s como intervalo padrão, enquanto o firmware publica a cada 30 s, e, com o valor padrão, o dashboard só marca o dispositivo como sem comunicação depois de 2 min sem mensagem. O app não pede login, só consulta o banco e mostra o refúgio mais próximo com o nível de conforto.

&emsp;Cada tela do dashboard informa a origem dos números, com Dados do banco ou Dados simulados. O CT24 registra o caminho do ESP32 até o banco. Os CT36 a CT38 registram leituras físicas no dashboard e a indicação de ausência de comunicação. A exibição de uma leitura física no app continua sem evidência.

#### Ligações e protocolos

&emsp;A Tabela 21 detalha as ligações da Figura 13, do circuito às interfaces web. A protoboard e os jumpers servem de suporte às ligações físicas.

<p align="center">Tabela 21 – Ligações da arquitetura do protótipo na visão de tecnologia</p>

| Ligação | Meio | Protocolo e parâmetros | Pino, endereço ou configuração | O que trafega |
|---|---|---|---|---|
| AHT10 e ESP32 | Com fio | I2C a 100 kHz, com o ESP32 no comando da troca | GPIO 22 (SDA) e GPIO 23 (SCL), endereço 0x38 | O pedido de medição, do ESP32 para o sensor, e a temperatura e a umidade, do sensor para o ESP32, a cada 2 s |
| GPS NEO-6M para o ESP32 | Com fio | UART a 9600 baud, com 8 bits de dados, sem paridade e com 1 bit de parada | Saída do módulo no GPIO 19, que recebe no ESP32, e entrada do módulo no GPIO 18, que transmite no ESP32 | Mensagens de texto NMEA com a posição e a situação do receptor, lidas de forma contínua |
| Botões de envio e reinício para o ESP32 | Com fio | Entrada digital com pull-down interno | GPIO 27 e 14. Botões acionados com 3,3 V | Nível alto quando pressionado, estável por 50 ms |
| HC-SR04 e ESP32 | Com fio | Pulso digital de disparo e retorno do eco | TRIG no GPIO 25. ECHO no GPIO 26, com proteção a confirmar | O firmware mede a duração do eco e estima a distância |
| Cabo micro-USB e ESP32 | Com fio | USB, com a comunicação serial do Monitor Serial a 115200 baud | Conector micro-USB da placa | 5 V do computador, a gravação do firmware e as mensagens do Monitor Serial |
| ESP32 para o LCD 16×2 | Com fio | I2C a 100 kHz, no mesmo barramento do AHT10 | GPIO 22 e GPIO 23, endereço 0x27 ou 0x3F | Os caracteres das duas linhas da tela, a cada 2 s |
| ESP32 para o OLED SSD1306 | Com fio | I2C a 100 kHz, no segundo barramento do ESP32 | GPIO 16 (SDA) e GPIO 17 (SCL), endereço 0x3C ou 0x3D | A imagem inteira da tela, a cada 2 s |
| ESP32 para os LEDs | Com fio | Saída digital, com um resistor de 220 Ω em série em cada LED | GPIO 4 (verde), GPIO 2 (amarelo) e GPIO 15 (vermelho) | Nível alto para acender e nível baixo para apagar |
| Alimentação pela tomada e pela bateria para o ESP32 | Com fio, não testada | 5 V em corrente contínua | Conector DC, comutador X801 e regulador regulador do esquema elétrico | Só energia, sem dados |
| ESP32 e antena externa | Com fio | Sinal de rádio de 2,4 GHz pelo cabo da antena | Conector SMA | O sinal de Wi-Fi, nos dois sentidos |
| Antena e rede Wi-Fi | Sem fio | Wi-Fi 802.11 b/g/n em 2,4 GHz, com o ESP32 como cliente da rede | Nome e senha da rede no arquivo de configuração do firmware | As mensagens MQTT e as consultas de horário aos servidores NTP |
| ESP32 e broker MQTT | Sem fio até a rede local | MQTT 3.1.1 sobre TCP, porta 1883, sem TLS, QoS 0 e keep alive de 30 s | Endereço do broker no arquivo de configuração e tópicos solaris/dispositivos/RC-NN/leituras e solaris/dispositivos/RC-NN/confirmacao | O identificador e a chave na conexão, a leitura em JSON, do ESP32 para o broker, e a confirmação em JSON, do broker para o ESP32 |
| Broker MQTT para o Supabase | Pela internet | HTTPS, pela biblioteca supabase-js 2.119.0 | Endereço do projeto e chave secreta nas variáveis de ambiente do servidor | A conferência da chave do dispositivo e a gravação de cada leitura validada |
| Supabase para o dashboard | Pela internet | HTTPS, pela API do Supabase, com login | Endereço do projeto e chave pública nas variáveis de ambiente do dashboard | A última leitura, o histórico, os dispositivos e os cadastros |
| Supabase para o app | Pela internet | HTTPS com a API do Supabase, sem login | URL e chave pública nas variáveis de ambiente do app | Consulta aos refúgios e às leituras disponíveis |
| Dashboard e API do servidor | Pela rede | HTTP pelo proxy do Vite no ambiente local. HTTPS por proxy na implantação | Rota /api/usuarios e porta HTTP do servidor | Cadastro, alteração e exclusão das contas de acesso ao painel |
| Alerta para Resend e ntfy | Pela internet | Requisições HTTPS aos serviços configurados | Resend para e-mail e ntfy para push | Aviso de manutenção com o dispositivo e o motivo |

<p align="center">Fonte: Autoria própria, com base na Figura 13, no firmware sprint-05_esp32_v05 e no código de src/servidor e de src/web.</p>

&emsp;As ligações com fio usam três formas de comunicação. O I2C usa dois fios, um de dados, chamado SDA, e um de relógio, chamado SCL, que marca o ritmo da troca. O ESP32 comanda a conversa e chama cada componente por um endereço de 7 bits, e só o componente chamado responde. Por isso, o AHT10, no endereço 0x38, e o LCD, no 0x27 ou no 0x3F, dividem o mesmo par de fios. O ESP32 tem duas interfaces I2C, que trabalham no modo padrão, de 100 kbit/s, ou no modo rápido, de 400 kbit/s (ESPRESSIF SYSTEMS, 2026). O firmware usa as duas no modo padrão, uma para o AHT10 e o LCD e outra para o OLED, e procura cada tela nos dois endereços possíveis, porque o endereço muda conforme o módulo.

&emsp;A UART liga dois equipamentos por dois fios, um para cada sentido, sem fio de relógio, e por isso os dois lados precisam combinar a mesma velocidade e o mesmo formato. O ESP32 tem três interfaces UART (ESPRESSIF SYSTEMS, 2026). O firmware usa a UART2 para o GPS, a 9600 baud, com 8 bits de dados, sem bit de paridade e com 1 bit de parada, e a UART0 para o Monitor Serial, a 115200 baud, pelo cabo USB. No GPS, o fio de saída do módulo vai ao pino de entrada do ESP32, e o contrário. Só o sentido do GPS para o ESP32 carrega dados, porque o firmware não envia comandos ao módulo.

&emsp;Os dois botões são lidos em nível alto quando pressionados. Os LEDs também são acionados em nível alto. O firmware envia um pulso de 10 µs no TRIG e mede o tempo do eco. O sensor está ligado na bancada (confirmação da equipe em 16/12/2026), e a proteção de nível do ECHO ainda precisa de confirmação.

&emsp;Na parte sem fio, o ESP32 entra na rede Wi-Fi como cliente de um ponto de acesso e não cria uma rede própria. Depois de conectado, pede a data e a hora aos servidores pool.ntp.org e time.google.com, com o fuso de Brasília, e só publica depois que o relógio está acertado, porque cada leitura leva a data e a hora da coleta. Em seguida, abre uma conexão TCP com o broker e usa o MQTT 3.1.1. Nesse protocolo, quem envia publica a mensagem em um tópico, que é um nome de canal, e o broker a entrega a quem assinou esse tópico (OASIS, 2014). O ESP32 publica no tópico de leituras e assina o tópico de confirmação, e os dois levam o identificador do próprio dispositivo. A Tabela 22 mostra uma mensagem de cada sentido.

<p align="center">Tabela 22 – Mensagens MQTT enviadas e recebidas pelo ESP32</p>

| Item | Mensagem enviada, com a leitura | Mensagem recebida, com a confirmação |
|---|---|---|
| Sentido | Do ESP32 para o broker | Do broker para o ESP32 |
| Tópico | solaris/dispositivos/RC-90/leituras | solaris/dispositivos/RC-90/confirmacao |
| Quando acontece | A cada 30 s, ou antes, pelo botão, com no mínimo 3 s entre dois envios | Depois que o broker grava a leitura ou a reconhece como duplicada |
| Conteúdo | `{"id":"RC-90","temperatura_c":24.99,"umidade_pct":66.56,"coletada_em":"2026-11-30T10:45:30-03:00","estado_operacional":"em_operacao"}` | `{"situacao":"registrada","coletada_em":"2026-11-30T10:45:30-03:00"}` |
| QoS | 0 | 0 |
| Retenção no broker | Desligada | Desligada |
| Origem do exemplo | Publicação do dispositivo, registrada em 30/11 no Monitor Serial | Confirmação da mesma leitura, registrada no mesmo Monitor Serial |

<p align="center">Fonte: Autoria própria, com base no <a href="outros/evidencias/prototipo-fisico/e2e-v04-sucesso-ct30-serial.txt">Monitor Serial do RC-90</a> vinculado ao CT41, no firmware sprint-04_esp32_v04 e no arquivo src/servidor/mqtt.mjs.</p>

&emsp;A mensagem enviada é um JSON com cinco campos, que são o identificador do dispositivo, a temperatura em graus Celsius e a umidade relativa em porcentagem, com duas casas decimais, a data e a hora da coleta com o fuso e o estado operacional. O exemplo tem 133 bytes, abaixo do espaço de 256 bytes que o firmware reserva para a mensagem e do limite de 512 bytes do broker. Na falha do AHT10, a mensagem mantém o formato. O [Monitor Serial do CT32](outros/evidencias/prototipo-fisico/ct32-v04-repeticao-serial.txt) registrou em 30/11 a temperatura e a umidade nulas e o estado `falha_sensor`: `{"id":"RC-90","temperatura_c":null,"umidade_pct":null,"coletada_em":"2026-11-30T11:20:27-03:00","estado_operacional":"falha_sensor"}`.

&emsp;As duas mensagens usam o QoS 0, o nível de entrega mais simples do MQTT. Nele, a mensagem chega no máximo uma vez, quem recebe não responde e quem envia não tenta de novo (OASIS, 2014). A biblioteca PubSubClient só publica nesse nível (O’LEARY, [s.d.]), e por isso o dispositivo só sabe que a leitura chegou ao banco pela mensagem de confirmação, que o servidor publica depois de gravar. As duas mensagens também saem com a retenção desligada, e o broker não guarda a última mensagem para quem assinar o tópico depois (OASIS, 2014). O broker recusa uma publicação com retenção ligada.

&emsp;A conexão usa um keep alive de 30 s. O ESP32 precisa mandar algum pacote ao broker dentro desse intervalo, e o broker encerra a conexão quando passa uma vez e meia esse tempo, 45 s, sem receber nada (OASIS, 2014). Quando a rede cai, o firmware tenta voltar ao Wi-Fi a cada 10 s e ao broker a cada 5 s, e, na volta, assina de novo o tópico de confirmação. Nesse período, a medição continua e as saídas locais seguem a regra de presença e indicação de falha. As leituras que deixaram de ser publicadas se perdem, porque o firmware guarda só a última leitura e não mantém uma fila de envio. O mesmo acontece quando o broker não consegue gravar no banco, porque ele fecha a conexão e o firmware não reenvia a mensagem recusada. O CT30 registrou a continuidade da informação local com o servidor desligado, e o CT29, da queda do Wi-Fi, ainda não foi executado (Seção 3.4.3). Na v04, o laço ainda para por cerca de 1 s a cada tentativa de conexão a um broker sem resposta.

&emsp;A segurança da ligação MQTT no protótipo depende do identificador e da chave enviados na conexão e das regras de tópico descritas na parte Broker MQTT. O firmware abre a conexão com a classe WiFiClient, que não cifra os dados, e por isso não consegue se ligar à porta 8883, que exige TLS, e usa a porta 1883. Nesse modo, a chave do dispositivo e as leituras passam sem proteção pela rede Wi-Fi, e outro equipamento da mesma rede pode lê-las. O broker já aceita TLS na porta 8883 quando tem os certificados, mas o firmware ainda não tem uma versão com cifra, e o uso com TLS ainda não foi testado. A chave e a senha da rede ficam em um arquivo de configuração que o repositório não guarda. Já as ligações do broker com o Supabase e do Supabase com o dashboard e o app usam HTTPS, que cifra a comunicação pela internet.

#### Interação completa, do botão ao dashboard

&emsp;A Tabela 23 reúne evidências de execuções diferentes. O CT27 registrou o acionamento e a publicação antecipada. Os CT36 a CT38 registraram leitura e atualização no dashboard.

<p align="center">Tabela 23 – Interação do botão de envio ao dashboard</p>

| Passo | Quem age | O que acontece | Onde se observa | Evidência |
|---|---|---|---|---|
| 1 | Pessoa no refúgio | Pressiona o botão de envio. O firmware confirma nível alto no GPIO 27 após 50 ms estáveis | Monitor Serial | CT27 e CT40 |
| 2 | ESP32 | Solicita publicação antecipada e respeita o intervalo mínimo de 3 s | Monitor Serial | CT27 e CT40 |
| 3 | ESP32 e broker | O ESP32 publica o JSON no tópico de leituras. O servidor valida e grava no Supabase | Serial, servidor e banco | CT27 e CT41 |
| 4 | Broker e ESP32 | A confirmação volta pelo tópico do dispositivo | Monitor Serial | CT27 e CT41 |
| 5 | Dashboard | Consulta o Supabase e atualiza a ficha e o histórico | Painel no modo banco | CT36 a CT38 |

<p align="center">Fonte: Autoria própria, com base nas Seções 3.4.3 e 3.4.4.</p>

#### Responsável por cada função

&emsp;Cada função do protótipo tem um bloco responsável, ou seja, a parte da Figura 13 que executa aquela função e que deve ser verificada quando ela falha. A Tabela 24 reúne as funções, o bloco responsável, o que ainda depende de outro bloco e a situação de cada uma. As quatro últimas linhas tratam das interfaces web e dizem o que já usa uma leitura do protótipo físico e o que ainda precisa ser demonstrado.

<p align="center">Tabela 24 – Funções do protótipo, bloco responsável e situação</p>

| Função | Bloco responsável | Depende de | Situação |
|---|---|---|---|
| Medir a temperatura e a umidade | AHT10 | ESP32, que pede a leitura a cada 2 s | Demonstrada no CT11 |
| Validar a leitura e classificar o nível | ESP32 | AHT10 e faixas da RN02 | Confortável demonstrado no CT11 e atenção no CT12; grave relatado no CT14 e no CT15, sem registros preservados |
| Mostrar valores no LCD e o nível no LCD e no OLED | LCD e OLED | ESP32 | Demonstrada no CT11 e, na falha do sensor, no CT17 |
| Sinalizar o nível pela cor | LEDs | ESP32 | Verde no CT11, amarelo no CT12 e pisca da falha no CT17 |
| Orientar a pessoa | LCD, pela proposta da Tabela 20 | ESP32 e validação dos textos com o SEMASA | Proposta, fora do firmware |
| Pedir o envio imediato | Botão de envio | ESP32 e broker | Demonstrado no CT27 e no CT40 |
| Reiniciar no local | Botão de reinício | ESP32, Wi-Fi e broker | Demonstrado no CT39 |
| Ativar interface por presença | HC-SR04 e ESP32 | Proteção do ECHO a confirmar | Implementado. RF033 sem teste registrado |
| Informar a posição | GPS NEO-6M, como experimento | ESP32 | Sem posição válida registrada; CT19 documenta a falta de dados, e CT18 e CT22 têm execução relatada sem coordenadas preservadas |
| Dar a data e a hora da leitura | ESP32 | Rede Wi-Fi e servidores NTP | Demonstrada no CT24 |
| Publicar a leitura | ESP32 | Rede Wi-Fi e broker | Demonstrada no CT24 |
| Identificar o dispositivo e recusar chave inválida | Broker MQTT | Supabase | Demonstrada no CT23 e no CT31 |
| Validar e gravar a leitura | Broker MQTT | Supabase | Demonstrada na v04 no CT41. CT28 segue pendente no formato originalmente previsto |
| Confirmar o registro ao dispositivo | Broker MQTT | ESP32, que assina o tópico de confirmação | Recepção registrada no Monitor Serial com a v04 (CT41) |
| Enviar alerta de manutenção | Servidor | Supabase, Resend e ntfy | CT42 registra abertura e encerramento de chamados, aceitação dos avisos pelos dois serviços e as limitações da entrega de push |
| Mostrar a última leitura e o histórico à gestão | Dashboard | Supabase e login | Demonstrada nos CT-D06 e CT-D08 do protótipo web e nos CT36 e CT38 com dados físicos (Seção 3.4.4) |
| Mostrar o status do dispositivo e a manutenção | Dashboard | Supabase e intervalo de envio cadastrado | Demonstrada nos CT-D06 e CT-D07 do protótipo web e no CT37 com o RC-90 físico (Seção 3.4.4) |
| Mostrar à população o refúgio mais próximo e a condição | App | Supabase | Demonstrada nos casos CT-A04 a CT-A09 do protótipo web, sem leitura do protótipo físico |
| Levar uma leitura física até as telas | Broker, Supabase, dashboard e app em conjunto | Todos os blocos da rede | Dashboard demonstrado nos CT36–CT38; exibição da leitura física no app ainda sem evidência |

<p align="center">Fonte: Autoria própria, com base na Figura 13, nas Tabelas 16, 19 e 23 e nos casos de teste das Seções 3.4.2 a 3.4.4.</p>

&emsp;A tabela mostra onde a cadeia está completa e onde ainda falta prova. No dispositivo, a medição, a classificação, a exibição e a publicação têm evidência, e a orientação e a posição GPS válida seguem sem demonstração. Na rede, a leitura física chega ao broker e ao banco. O dashboard mostra leituras físicas nos CT36–CT38; a integração de ponta a ponta com o app ainda precisa ser demonstrada.

&emsp;O texto desta seção, a Figura 13 e as Tabelas 16, 21 e 24 descrevem o mesmo conjunto de componentes, com o GPS como experimento e a alimentação pela tomada e pela bateria como prevista e não testada. O vídeo de explicação da arquitetura deve seguir essa mesma configuração e as mesmas limitações.

### <a name="s3-3-7"></a>3.3.7. Arquitetura Refinada da Solução (sprint 5)	

&emsp;Esta seção apresenta a arquitetura final do Solaris, revisada depois dos testes do protótipo físico e das avaliações das Sprints 3 e 4. Para o SEMASA, ela é a referência para instalar o dispositivo em um refúgio climático, ligá-lo à plataforma e saber qual parte verificar quando uma leitura não chega ao dashboard ou ao app. A revisão parte das Seções 3.3.5 e 3.3.6 e mantém os nomes dos blocos usados nelas, para que as três seções possam ser lidas em conjunto.

#### Pontos levantados nas avaliações da arquitetura

&emsp;A Tabela 25 reúne os pontos levantados pelos professores nas avaliações da arquitetura das Sprints 3 e 4 e indica o ajuste feito para cada um. A avaliação da Sprint 3, sobre a Seção 3.3.5, trouxe seis pontos na avaliação do grupo e dois na avaliação individual, que pediu o GPS na arquitetura e a condição da RN02 com a palavra *ou*, e os ajustes foram feitos na Seção 3.3.6. A avaliação da Sprint 4, sobre a Seção 3.3.6 e o vídeo da arquitetura do protótipo, trouxe um ponto.

<p align="center">Tabela 25 – Pontos levantados nas avaliações da arquitetura das Sprints 3 e 4 e ajustes realizados</p>

| Origem | Ponto levantado | Ajuste realizado | Onde ver |
|---|---|---|---|
| Sprint 3, grupo | Incluir o botão e o caminho de volta da confirmação do servidor | O botão de envio, o botão de reinício e a confirmação publicada pelo broker no tópico do dispositivo entraram no diagrama e na lista de mensagens MQTT | Seção 3.3.6, Figura 13 e Tabela 22 |
| Sprint 3, grupo | Percorrer uma interação completa, da ação do usuário à tela | A interação foi descrita em cinco passos, do aperto do botão de envio até a atualização da ficha no dashboard, cada passo com o caso de teste que o registra | Seção 3.3.6, Tabela 23 |
| Sprint 3, grupo | Definir como a interface local orienta a pessoa | Foi proposta uma orientação por nível de conforto, separada do que o firmware já mostra. A orientação continua fora do firmware, até a validação dos textos com o SEMASA | Seção 3.3.6, Tabelas 20 e 24 |
| Sprint 3, grupo | Esclarecer o papel do GPS | O GPS aparece como experimento. Ele não entra na classificação nem na telemetria, e a posição de cada refúgio vem do cadastro na plataforma (RF011) | Seção 3.3.6, Figura 13, Tabela 24 e texto sobre a função dos sensores |
| Sprint 3, grupo | Deixar explícito o que as interfaces web já usam de leitura física | O dashboard mostra leituras do protótipo físico nos CT36 a CT38. O app usa os dados da plataforma, sem leitura do protótipo físico registrada | Seção 3.3.6, Tabela 24 |
| Sprint 3, grupo | Dar a cada função um responsável e manter texto, vídeo e diagrama coerentes | Cada função recebeu um bloco responsável, a dependência e a situação. O texto, a Figura 13 e as tabelas descrevem os mesmos componentes e as mesmas limitações | Seção 3.3.6, Tabela 24 |
| Sprint 3, individual | Mostrar o GPS na arquitetura | O receptor GPS NEO-6M está no diagrama de blocos e na tabela de componentes | Seção 3.3.5, Figura 12, e Seção 3.3.6, Tabela 16 |
| Sprint 3, individual | Escrever a condição da RN02 com *ou* e citar o RNF03 como requisito de tempo de resposta | A RN02 define o nível grave pela temperatura maior ou igual a 32 °C ou pela umidade abaixo de 30%. O RNF03 aparece como o requisito de comportamento temporal, com o nível no display em até 3 s | Seção 3.3.2, RN02, e Seção 3.3.5, Tabela 14 |
| Sprint 4, grupo | Esclarecer a diferença de versão entre a documentação e o vídeo da arquitetura | A arquitetura final se refere à sprint-04_esp32_v04 no texto, na Figura 14 e nas Tabelas 26 e 28. A Seção 3.3.6 identifica que o vídeo original ainda exibe um diagrama com v03, apesar de comentar mudanças da v04. A gravação não foi substituída, e a figura atual é a referência para a configuração v04 | Seção 3.3.6, texto junto ao link do vídeo, e Seção 3.3.7, Figura 14 e Tabelas 26 e 28 |

<p align="center">Fonte: Autoria própria, com base nas avaliações das Sprints 3 e 4 e nas Seções 3.3.2, 3.3.5, 3.3.6 e 3.3.7.</p>

&emsp;Todos os pontos da Sprint 3 receberam um ajuste no documento. Dois deles ainda dependem de demonstração no protótipo: a orientação da interface local, que espera a validação dos textos pelo SEMASA, e a leitura do protótipo físico no app.

&emsp;A avaliação da Sprint 4 reconheceu que a arquitetura passou a descrever os modelos, os protocolos, as conexões, os fluxos de dados e os limites do protótipo, e não pediu mudança nos blocos, nas ligações nem nos protocolos. O único ponto foi a dúvida sobre qual versão a documentação e o vídeo descrevem. A arquitetura final cita a v04; mudanças posteriores, como o pino de recepção do GPS e a separação entre falha do sensor e perda de comunicação no dashboard, aparecem com a data em que entraram. A gravação de apoio ainda mostra o diagrama anterior em parte da apresentação, como esclarece a Seção 3.3.6. A Figura 14 e as Tabelas 26 a 28 são as referências para a configuração documentada da v04.

#### Diagrama de blocos da arquitetura final

&emsp;A Figura 14 mostra a arquitetura final do Solaris na visão de arquitetura. Ela parte da Figura 12, da Seção 3.3.5, e acrescenta o que entrou no protótipo depois dela: o sensor de presença HC-SR04, os botões de envio e de reinício, a confirmação que o servidor devolve ao dispositivo, o banco de dados Supabase e o alerta de manutenção por e-mail e push. Os blocos tracejados indicam o GPS, mantido como experimento, e a alimentação pela tomada e pela bateria, prevista e ainda sem teste. Os modelos, os pinos e os protocolos de cada ligação estão na Figura 13 e nas Tabelas 16 e 21, da Seção 3.3.6.

<p align="center">Figura 14 – Diagrama de blocos da arquitetura final da solução</p>
<p align="center"><img src="assets/arquitetura/diagrama-blocos-final.png" alt="Arquitetura final: no refúgio, o ESP32 recebe o AHT10, o HC-SR04, o GPS experimental e os botões, mostra o nível no LCD, no OLED e nos LEDs e troca leitura e confirmação por MQTT com o servidor do Solaris. O servidor grava no Supabase e alimenta o alerta de manutenção por e-mail e push. O dashboard e o app consultam o Supabase." width="70%"></p>
<p align="center">Fonte: Autoria própria, com base no firmware sprint-05_esp32_v05, no código de src/servidor e de src/web e na Figura 13.</p>

&emsp;No dispositivo, a interface local funciona sem a rede, porque o ESP32 classifica e mostra o nível antes de publicar a leitura. Na rede, o servidor é a única entrada das leituras: ele confere a chave de cada dispositivo, grava a leitura no banco e devolve a confirmação. O dashboard e o app leem o mesmo banco, e o alerta de manutenção também parte dele, o que permite ao SEMASA acompanhar a leitura e a falha de cada refúgio em um único lugar.

#### Blocos da arquitetura final

&emsp;Os blocos da Figura 14 são os mesmos do protótipo descrito na Seção 3.3.6. Nenhum componente entrou ou saiu da montagem depois da versão sprint-04_esp32_v04 do firmware. A sprint-05_esp32_v05, que é a versão entregue, usa a mesma montagem e muda só o cálculo do nível, que passa a usar o índice de calor da RN02. As mudanças da arquitetura final estão em dois pontos, que são o pino de recepção do GPS no firmware e a separação, no dashboard, entre a falha do sensor e a perda de comunicação. Os parágrafos a seguir descrevem cada bloco pela função, pela tecnologia e pela mudança em relação à Seção 3.3.6.

&emsp;O dispositivo tem quatro entradas. O AHT10 mede a temperatura e a umidade do ar por I2C a cada 2 s e é a única base do nível de conforto da RN02. O HC-SR04 mede a distância a cada 100 ms e liga as telas e os LEDs de nível quando há uma pessoa a até 1 m, sem participar da classificação nem do envio. O GPS NEO-6M continua como experimento, com o bloco tracejado, porque o protótipo ainda não obteve uma posição válida, e a localização de cada refúgio vem do cadastro na plataforma (RF011). Em 04/12/2026, o firmware passou a receber os dados do GPS no GPIO 19, valor que a Tabela 21 já indicava, no lugar do GPIO 21 usado até então. Os botões de envio e de reinício são entradas digitais. O primeiro antecipa a publicação, com no mínimo 3 s entre dois envios, e o segundo reinicia o ESP32 no local.

&emsp;A alimentação usada em todos os testes é o cabo USB de 5 V, que também grava o firmware e leva as mensagens do Monitor Serial. A alimentação pela tomada e pela bateria aparece tracejada porque segue o esquema elétrico da Seção 3.3.6 e ainda não tem teste registrado. Ela continua na arquitetura final como a configuração prevista para o dispositivo funcionar no refúgio sem um computador ligado a ele.

&emsp;O ESP32 concentra o processamento do dispositivo. Ele lê o AHT10 a cada 2 s, classifica o nível pelas faixas da RN02, controla as saídas conforme a presença, indica a falha do sensor e publica a última leitura a cada 30 s ou pelo botão de envio. A classificação acontece no próprio dispositivo, antes do envio, e por isso a interface local continua a funcionar quando a rede ou o servidor param, como registrou o CT30.

&emsp;A interface local tem três saídas. O LCD 16×2 mostra a temperatura, a umidade e o nome do nível, o OLED mostra o rosto do nível e os LEDs verde, amarelo e vermelho repetem o nível pela cor. Na falha do AHT10, o LCD mostra FALHA SENSOR, o OLED mostra um rosto com olhos em X e o LED amarelo pisca a cada 400 ms. A orientação por nível proposta na Tabela 20 ainda não está no firmware e, por isso, não aparece na Figura 14.

&emsp;O servidor do Solaris é um único programa em Node.js com duas entradas. A primeira é o broker MQTT, construído com a biblioteca Aedes, que recebe as leituras, confere a chave de cada dispositivo no Supabase, valida a mensagem, grava a leitura e publica a confirmação no tópico do dispositivo. A segunda é a API HTTP, que atende o dashboard em uma única função, a de criar, alterar e excluir as contas de acesso ao painel, previstas na RN12. Essa função fica no servidor porque usa a chave secreta do Supabase, que não pode ir para o navegador. A chave de cada dispositivo não passa pela API: o dashboard a gera ou a revoga por funções do próprio Supabase, que só o perfil de administração pode executar, e a chave nova aparece uma única vez na tela.

&emsp;O alerta de manutenção roda dentro do mesmo servidor. A cada 15 s, ele consulta no Supabase o status de cada dispositivo ativo. Quando um deles passa a sem comunicação ou a falha do sensor, o alerta abre um chamado, que aparece no dashboard, e envia o aviso por e-mail, pelo serviço Resend, e por push, pelo serviço ntfy. O chamado é encerrado quando o dispositivo volta a operar, e o mesmo problema no mesmo dispositivo não gera um novo aviso dentro de 10 min.

&emsp;O banco de dados Supabase guarda os refúgios, os dispositivos, as chaves, as leituras, os chamados e as contas de acesso. A chave de cada dispositivo fica guardada só como resumo criptográfico, e não pode ser lida de volta. O login e as regras de acesso por perfil também ficam no Supabase, pelo Supabase Auth e pela Row Level Security. O banco é o ponto comum da arquitetura, porque o servidor grava nele e o dashboard, o app e o alerta leem dele.

&emsp;O dashboard é a interface da gestão. Ele exige login e mostra a última leitura, o histórico com exportação em CSV, o status de cada dispositivo e os chamados de manutenção. Em 04/12/2026, a ficha do dispositivo passou a separar o diagnóstico do AHT10 do diagnóstico da comunicação. A falha informada pelo próprio dispositivo aparece como falha do sensor, e a falta de mensagens aparece como perda de comunicação, com o sensor indisponível, porque, sem mensagem, o painel não tem como saber qual parte parou. O app é a interface da população, não pede login e mostra o refúgio mais próximo e a condição de cada refúgio. Ele não mudou em relação à Seção 3.3.6, e a exibição de uma leitura do protótipo físico no app continua sem demonstração.

#### Ligações da arquitetura final

&emsp;A Tabela 26 descreve as ligações da Figura 14, com o meio, o protocolo e o dado transportado em cada uma. Os pinos, os endereços e os parâmetros de cada protocolo estão na Tabela 21, da Seção 3.3.6, e nenhum deles mudou na arquitetura final, exceto o pino de recepção do GPS no firmware, que passou a coincidir com o da tabela.

<p align="center">Tabela 26 – Ligações da arquitetura final da solução</p>

| Ligação | Meio | Protocolo | Dado transportado |
|---|---|---|---|
| AHT10 para o ESP32 | Com fio | I2C | Temperatura e umidade do ar, a cada 2 s |
| HC-SR04 para o ESP32 | Com fio | Pulso digital de disparo e eco | Tempo do eco, que o ESP32 converte em distância, a cada 100 ms |
| GPS NEO-6M para o ESP32 | Com fio, em experimento | UART a 9600 baud | Mensagens NMEA com a posição e a situação do receptor |
| Botões para o ESP32 | Com fio | Entrada digital | Pedido de envio imediato e pedido de reinício |
| Alimentação USB para o ESP32 | Com fio | USB, com 5 V | Energia, gravação do firmware e mensagens do Monitor Serial |
| Tomada e bateria para o ESP32 | Com fio, sem teste | 5 V em corrente contínua | Só energia |
| ESP32 para o LCD e o OLED | Com fio | I2C, em dois barramentos | Texto do LCD e imagem do OLED, a cada 2 s |
| ESP32 para os LEDs | Com fio | Saída digital | Comando de acender e apagar cada cor |
| ESP32 e servidor do Solaris | Sem fio até a rede Wi-Fi do refúgio | MQTT 3.1.1 sobre TCP | Leitura em JSON, do ESP32 para o servidor, e confirmação do registro, do servidor para o ESP32 |
| Servidor do Solaris e Supabase | Pela internet | HTTPS | Conferência da chave, gravação da leitura e consulta do status dos dispositivos |
| Alerta de manutenção para e-mail e push | Pela internet | HTTPS | Aviso com o dispositivo, o refúgio e o motivo |
| Supabase e dashboard | Pela internet | HTTPS, com login | Leituras, histórico, dispositivos e chamados, além da geração e da revogação de chaves pela administração |
| Supabase para o app | Pela internet | HTTPS, sem login | Refúgios e leituras disponíveis |
| Dashboard para a API do servidor | Pela rede | HTTP no ambiente local e HTTPS na implantação | Cadastro, alteração e exclusão das contas de acesso ao painel |

<p align="center">Fonte: Autoria própria, com base na Figura 14, na Tabela 21, no firmware sprint-05_esp32_v05 e no código de src/servidor e de src/web.</p>

&emsp;Só a ligação entre o ESP32 e o servidor depende da rede Wi-Fi do refúgio. As ligações com fio ficam dentro do dispositivo, e as que passam pela internet usam HTTPS, que cifra os dados. A ligação MQTT do protótipo ainda usa a porta 1883, sem TLS, e por isso a chave do dispositivo passa sem proteção pela rede Wi-Fi, limitação descrita na Seção 3.3.6. Para o SEMASA, essa separação indica onde procurar a causa quando uma leitura não chega ao dashboard. Se as telas do dispositivo também param, a causa está no dispositivo. Se só o envio falha, a causa provável é a rede do refúgio. Se vários refúgios ficam sem leitura ao mesmo tempo, a causa provável está no servidor ou no banco.

#### Requisitos funcionais na arquitetura final

&emsp;Ligar cada requisito funcional a um bloco da arquitetura final mostra ao SEMASA qual parte da solução responde por cada função e qual parte verificar quando ela deixa de funcionar. A Tabela 27 relaciona cada requisito ativo da Seção 3.3.1 ao bloco da Figura 14 que o atende e à evidência registrada na RTM da Seção 3.3.4. Ela atualiza a Tabela 13, da Seção 3.3.5, com os blocos que entraram depois da Sprint 3 e com os requisitos RF033 a RF036, criados na Sprint 4. O RF007, retirado na Sprint 2, fica fora da tabela.

<p align="center">Tabela 27 – Requisitos funcionais, bloco responsável e evidência na arquitetura final</p>

| Requisito funcional | Bloco responsável na Figura 14 | Evidência registrada na RTM |
|---|---|---|
| RF001 Medir temperatura | AHT10, lido pelo ESP32 | Wokwi CT01 e CT09; físico CT11 e CT12, com CT14 e CT16 sem registro preservado; continuidade da leitura no CT19, com CT18 e CT22 sem registro preservado; dashboard CT36 e CT38 |
| RF002 Medir umidade relativa | AHT10, lido pelo ESP32 | Wokwi CT01 e CT09; físico CT11, com CT13, CT15 e CT16 sem registro preservado; continuidade da leitura no CT19, com CT18 e CT22 sem registro preservado; dashboard CT36 e CT38 |
| RF003 Detectar falha de leitura do sensor | AHT10, ESP32, LCD, OLED e LEDs | Wokwi CT09 e CT10; físico CT17 e CT32 |
| RF004 Classificar o conforto térmico | ESP32 | Wokwi CT01 a CT06; físico CT11, no nível confortável, e CT12, no de atenção, com limitação de enquadramento; CT13 a CT16 sem registro preservado |
| RF005 Exibir as leituras e o nível no local | ESP32, LCD, OLED e LEDs | Wokwi CT01 a CT06, CT09 e CT10; físico CT11, CT12, CT17, CT19 e CT20 |
| RF006 Exibir orientações sobre o calor | LCD, pela proposta da Tabela 20 | Sem evidência, porque a orientação ainda não está no firmware |
| RF008 Conectar à rede Wi-Fi | ESP32 | CT23; CT29 pendente |
| RF009 Formatar as leituras para MQTT | ESP32 | CT24 e CT41 |
| RF010 Publicar as leituras no broker | ESP32, botão de envio e servidor do Solaris | CT24, CT27, CT30, CT36, CT40 e CT41; CT25 parcial |
| RF011 Cadastrar devices na plataforma | Dashboard e Supabase | Protótipo web CT-D10 e CT-D11 |
| RF012 Identificar o device por chave | ESP32, servidor do Solaris, Supabase e dashboard | CT23, CT31 e CT41; casos do banco de 02/12 |
| RF013 Informar o estado operacional do device | ESP32 | CT24 e CT32 |
| RF014 Controlar o acesso por chave de usuário | Dashboard e Supabase | Protótipo web CT-D01 a CT-D05; casos do banco de 02/12 |
| RF015 Exibir a última leitura por refúgio | Dashboard | CT36 e CT37; CT38 parcial; protótipo web CT-D06 |
| RF016 Exibir o histórico em gráficos | Dashboard | CT38 parcial; protótipo web CT-D08 |
| RF017 Armazenar o histórico de leituras | Servidor do Solaris e Supabase | CT24, CT36 e CT41; CT28 pendente |
| RF018 Indicar o status de cada device | Dashboard | CT37 e CT42; protótipo web CT-D06 e CT-D07 |
| RF019 Sinalizar a necessidade de manutenção | Dashboard e alerta de manutenção | CT37 e CT42; protótipo web CT-D07 |
| RF020 a RF025 Ponto de hidratação | Nenhum bloco da Figura 14 | Sem evidência, porque os requisitos estão planejados |
| RF026 Listar os refúgios por proximidade | App | Protótipo web CT-A01, CT-A02 e CT-A10 |
| RF027 Usar a localização só no aparelho | App | Protótipo web CT-A10 e CT-A11; teste automático de privacidade |
| RF028 Escolher o bairro | App | Protótipo web CT-A02, CT-A03 e CT-A11 |
| RF029 Exibir os refúgios no mapa e filtrar | App | Protótipo web CT-A04 e CT-A05 |
| RF030 Detalhar o refúgio | App | Protótipo web CT-A06 a CT-A09 |
| RF031 Exibir orientações no aplicativo | App | Teste automático dos textos de cada nível |
| RF032 Indicar quando não há dado atual | App | Protótipo web CT-A07 e CT-A08 |
| RF033 Ligar a interface local pela presença | HC-SR04 e ESP32 | Sem execução registrada |
| RF034 Reiniciar o dispositivo no local | Botão de reinício e ESP32 | CT27 e CT39 |
| RF035 Avisar a manutenção fora do painel | Alerta de manutenção e e-mail e push | CT42 parcial |
| RF036 Exportar o histórico de leituras | Dashboard | Teste automático da montagem do arquivo CSV; sem caso com leitura física |

<p align="center">Fonte: Autoria própria, com base na Figura 14 e nas Seções 3.3.1 e 3.3.4.</p>

&emsp;Dos 35 requisitos ativos, 29 têm um bloco responsável na Figura 14. Todo bloco atende a pelo menos um requisito, exceto o GPS NEO-6M, mantido como experimento, e os dois blocos de alimentação, que sustentam os demais. Em relação à Tabela 13, quatro blocos novos passaram a responder por requisitos. O HC-SR04 atende o RF033, que liga as telas e os LEDs quando há uma pessoa diante do dispositivo. Os botões atendem o envio imediato do RF010 e o reinício no local do RF034. O alerta de manutenção, com o e-mail e o push, atende o RF035 e completa o RF019, porque o chamado que ele abre é o que a tela Manutenção do dashboard mostra. O Supabase, que a Tabela 13 reunia no bloco Plataforma, guarda o cadastro do RF011, a chave do RF012, o login do RF014 e o histórico do RF017.

&emsp;Alguns requisitos têm bloco, mas ainda não têm evidência completa. O RF001, o RF002 e o RF004 dependem dos casos de fronteira do protótipo físico, do CT13 ao CT16, que não têm leitura nem imagem preservada para conferência. O RF006 depende de o firmware passar a mostrar a orientação da Tabela 20, depois que o SEMASA validar os textos, como pede a RN04. O RF033 está no firmware e não tem execução registrada. O RF008 espera o CT29, da queda do Wi-Fi, o RF017 espera o CT28, de consulta direta ao banco, e o RF035 tem o CT42 parcial, sem captura da entrega no celular. O RF036 só tem o teste automático da montagem do arquivo. Os requisitos do app, do RF026 ao RF032, foram verificados no protótipo web, e a exibição de uma leitura do protótipo físico no app continua sem demonstração.

&emsp;Os requisitos RF020 a RF025, do ponto de hidratação, continuam sem bloco na Figura 14. O TAPI os coloca como funcionalidade complementar, sujeita a estudo de viabilidade (SEMASA, 2026a), e o sensor de vazão YF-S201 que eles pedem está previsto como expansão na BOM (Seção 3.1.7). Se a viabilidade for confirmada, o RF020 a RF023 passam a depender de um bloco de sensor ligado ao ESP32, e o RF024 e o RF025 usam o servidor, o Supabase e o dashboard que já estão na arquitetura final. Para o SEMASA, a Tabela 27 serve de lista de conferência antes da instalação em um refúgio: os requisitos com evidência do protótipo físico podem ser verificados no local, e os demais precisam do teste indicado antes de serem tratados como atendidos.

#### Requisitos não funcionais na arquitetura final

&emsp;Os requisitos não funcionais da Seção 3.3.3 dizem como a solução deve funcionar, e cada um depende de uma decisão tomada na arquitetura. Para o SEMASA, saber qual decisão sustenta cada qualidade indica o que manter ao instalar um novo refúgio e o que ainda precisa de teste antes da operação. A Tabela 28 atualiza a Tabela 14, da Seção 3.3.5, com os blocos da Figura 14. O resultado medido é o mesmo registrado na Seção 3.3.3, e a última coluna indica o que ainda falta comprovar.

<p align="center">Tabela 28 – Requisitos não funcionais, decisão da arquitetura final e resultado medido</p>

| RNF | Decisão da arquitetura final | Resultado medido | Situação |
|---|---|---|---|
| RNF01, correção funcional | O ESP32 aplica as faixas da RN02 a cada leitura do AHT10 e não exibe nível quando a leitura é inválida, sem depender da rede, do servidor nem do Supabase. | Níveis corretos nos casos CT01 a CT06 e nenhum nível na falha do sensor (CT09), no Wokwi. Nível confortável (CT11), transição relatada para atenção com limitação de enquadramento (CT12) e nenhum nível na falha do AHT10 (CT17), no protótipo físico. O relato do CT17 descreve uma classificação confortável após uma leitura acima do início da faixa de atenção da RN02 atual, com valores exatos não confirmados e versão do firmware não identificada. | Parcial. Faltam as leituras de fronteira do CT-RN02 com a versão do firmware identificada, o CT12 com a leitura e as saídas no mesmo registro e registros verificáveis dos casos CT13 a CT16 no protótipo físico. |
| RNF02, usabilidade | O nível aparece em três saídas ligadas ao ESP32: a cor dos LEDs, o nome do nível no LCD 16×2 e o rosto do nível no OLED. O HC-SR04 liga essas saídas quando há uma pessoa a até 1 m, sem que ela toque no dispositivo. | Nada até esta etapa. | Sem resultado. Falta o teste com cinco pessoas nos três níveis, no protótipo físico. |
| RNF03, eficiência de desempenho | O ESP32 classifica e atualiza o LCD, o OLED e os LEDs no ciclo de 2 s, antes de publicar, e a tela local não espera a rede. Até o painel, a leitura passa pela ligação MQTT com o servidor do Solaris, pela gravação no Supabase e pela ligação HTTPS com o dashboard. O ESP32 só publica depois de acertar o relógio por NTP. | Seis leituras do protótipo físico recebidas pelo servidor até 1 s depois da coleta e uma leitura física exibida no dashboard com a hora do banco, em 02/12. | Parcial. Faltam o tempo local de até 3 s nos casos CT01 a CT06 e o tempo de até 30 s até o painel, medido em 20 envios seguidos. |
| RNF04, confiabilidade | A medição e a exibição ficam no dispositivo, e a rede só serve ao envio. O ESP32 tenta reconectar o Wi-Fi a cada 10 s e o MQTT a cada 5 s e tenta reiniciar o AHT10 a cada 5 s enquanto ele falha. O alerta de manutenção avisa a gestão quando um dispositivo para de enviar leituras. | Volta das leituras depois da falha do AHT10 (CT17 e, com a versão da Sprint 4, CT32), no protótipo físico. Volta das publicações em até 35 s depois do reinício pelo botão, em 30/11. | Parcial. Faltam o teste de 72 h, os 30 min sem Wi-Fi (CT29) e os três cortes de energia. |
| RNF05, segurança | A chave de cada dispositivo vai na conexão MQTT, e o servidor do Solaris a confere no Supabase, onde ela fica só como resumo criptográfico. O servidor recusa um endereço IP depois de 10 falhas de autenticação em 5 min e recusa as mensagens de um dispositivo acima de 20 por minuto. O dashboard exige login pelo Supabase Auth, o acesso por perfil fica na Row Level Security e as ligações pela internet usam HTTPS. Nenhum bloco do dispositivo lê dado de quem usa o refúgio. | Recusa de três conexões com chave inválida (CT31). No banco, nos casos de 02/12, chave do device guardada só como hash, hash fora do alcance do perfil de consulta, registro de acessos fora do alcance do app e nenhuma coluna de chave nas visões do dashboard. | Parcial. Faltam os cinco testes completos, e a ligação MQTT ainda não é cifrada. |
| RNF06, compatibilidade | A ligação entre o ESP32 e o servidor do Solaris usa MQTT 3.1.1, com um tópico de leitura e um de confirmação por dispositivo, e a leitura é um JSON de cinco campos. O servidor valida a mensagem antes de gravá-la no Supabase, que o dashboard e o app consultam. | O CT24 registra a publicação e o recebimento pelo servidor de uma leitura em operação, e o CT32, de uma leitura em falha do sensor. A confirmação do servidor foi recebida na placa em 30/11. | Parcial. Faltam a leitura independente dos dois estados e a exportação do histórico em JSON. A exportação em CSV do RF036 não atende ao critério. |
| RNF07, manutenibilidade | No firmware, a rede, o broker e a chave ficam no arquivo mqtt_config.h, fora do Git. No servidor, o broker, a API, o alerta, a validação da leitura e o acesso ao banco ficam em arquivos separados. | Nada até esta etapa. | Sem resultado. O ciclo de leitura, o intervalo de envio e as faixas da RN02 continuam no arquivo do firmware, junto com o sensor, os botões e os displays. |
| RNF08, portabilidade | O mesmo firmware serve a qualquer refúgio, com o identificador, a chave, a rede e o broker no mqtt_config.h. A localização vem do cadastro no painel (RF011), e a chave nova é gerada no dashboard. A alimentação pela tomada e pela bateria está prevista na Figura 14. | Nada até esta etapa. | Sem resultado. Faltam a instalação de um segundo dispositivo seguindo o manual e o uso das duas fontes de alimentação, a tomada e a bateria. |

<p align="center">Fonte: Autoria própria, com base na Figura 14, na Seção 3.3.3, no firmware sprint-05_esp32_v05 e no código de src/servidor e de src/banco.</p>

&emsp;Nenhum dos oito RNF aparece como atendido na Tabela 28, porque nenhum teve todos os critérios da Seção 3.3.3 executados. Cinco têm resultado parcial e três ainda não têm resultado medido. Em relação à Tabela 14, três decisões passaram a sustentar requisitos não funcionais. O alerta de manutenção leva ao RNF04 o aviso à gestão quando um refúgio para de enviar leituras. O Supabase leva ao RNF05 a chave guardada só como resumo e o acesso por perfil. O limite de tentativas e de mensagens do servidor também entra no RNF05, porque reduz o efeito de uma chave testada repetidas vezes ou de um dispositivo que envia mensagens demais.

&emsp;Os limites conhecidos da arquitetura final estão na ligação com o dispositivo e no registro dos acessos. A ligação MQTT usa a porta 1883, sem TLS, e a chave do dispositivo passa sem cifra pela rede Wi-Fi do refúgio. O servidor do Solaris já aceita TLS na porta 8883 e só inicia sem cifra quando a configuração permite isso para teste, mas o firmware ainda usa um cliente de rede sem TLS. Enquanto essa troca não for feita, o terceiro teste do RNF05 não passa. O registro de acessos ao dashboard tem tabela no Supabase, mas nenhum programa grava os logins, e por isso o quarto teste do RNF05 também não passaria. O firmware não guarda as leituras feitas sem Wi-Fi e, depois da reconexão, volta a publicar a leitura do ciclo atual. A RN20 aceita esse comportamento, porque só exige o horário original quando uma leitura antiga é enviada, mas o histórico do refúgio fica sem os pontos do período sem rede.

&emsp;Além dos testes, cinco RNF dependem de mudança no código ou na implantação. O RNF05 depende do TLS no firmware e da gravação dos acessos, o RNF06 depende da exportação do histórico em JSON e o RNF07 depende de separar a leitura do sensor e os parâmetros do restante do firmware. O RNF04 e o RNF08 dependem também da implantação, porque o servidor do Solaris ainda não está hospedado e o banco ainda não tem perfil de produção nem cópia de segurança definidos. Para o SEMASA, esses itens formam a lista do que resolver antes de instalar o Solaris em um refúgio, e os demais critérios da Seção 3.3.3 dependem só da execução dos testes previstos.


## <a name="s3-4"></a>3.4. Resultados	

### <a name="s3-4-1"></a>3.4.1. Protótipo Inicial do Projeto usando o Simulador Wokwi (sprint 1)

Esta seção registra o protótipo executado na Sprint 1, que ainda tinha buzzer e botão de silenciar. O aviso sonoro foi retirado da solução na Sprint 2 (Seção 3.3.1), mas o circuito, os casos de teste e as figuras abaixo foram mantidos como estavam, porque documentam o que foi testado naquela versão. O mesmo vale para o esquema da Figura 16.

O firmware do protótipo inicial está arquivado no [sketch da Sprint 1](../src/firmware/versoes/sprint-01_wokwi_v01/sprint-01_wokwi_v01.ino). O endereço Wokwi anteriormente associado a esta simulação retornou HTTP 404 na verificação de 20/11/2026. Como o repositório não contém um endereço substituto para o projeto publicado, a reprodução on-line no Wokwi fica pendente de um link válido. Ele simula um ponto de sombra/refúgio climático com ESP32-S3, sensor DHT22, display LCD 20×4 por I2C, três LEDs de estado, buzzer e dois botões. O DHT22 fornece temperatura e umidade relativa; o botão de silenciar reconhece o alarme grave ativo e o botão de falha permite simular indisponibilidade do sensor. O LCD e o Monitor Serial apresentam as leituras e o estado atual. A leitura é atualizada a cada 2 s.

O DHT22 é o sensor utilizado no protótipo e está disponível no Wokwi, permitindo testar no simulador a leitura de temperatura e umidade relativa prevista para a montagem física. Assim, o comportamento demonstrado no circuito corresponde às funções básicas de monitoramento ambiental do sistema.

A **Figura 15** mostra o circuito. Nele, o DHT22 está no GPIO 13; os botões de silenciar e de falha, nos GPIOs 2 e 4; o buzzer, no GPIO 15; os LEDs verde, amarelo e vermelho, nos GPIOs 14, 26 e 33. O LCD usa I2C nos GPIOs SDA 32 e SCL 25, endereço 0x27. O firmware tem `setup()` e `loop()`, define as classes `Botao`, `DisplayLCD`, `AlarmeSonoro`, `SinalizadorLeds` e `MonitorClima` e usa a instância global `monitor`: `setup()` inicia o monitor e `loop()` atualiza botões, leituras e saídas. A `MonitorClima` lê o sensor, classifica o estado e comanda as outras classes: `Botao` aplica o debounce, `DisplayLCD` escreve no LCD, `AlarmeSonoro` liga e desliga o buzzer e `SinalizadorLeds` acende os LEDs.

O escopo do projeto também inclui o receptor GPS/GNSS GY-NEO6MV2, previsto para integrar a solução física e fornecer informação de localização. Esse módulo não está representado no circuito do Wokwi, que documenta apenas os componentes disponíveis e utilizados na simulação inicial.

Os limites usados nesta versão demonstrativa são: **confortável** quando a temperatura é inferior a 29 °C e a umidade é de pelo menos 40%; **atenção** quando, sem condição grave, a temperatura é de pelo menos 29 °C ou a umidade fica abaixo de 40%; **grave** quando a temperatura é de pelo menos 32 °C ou a umidade fica abaixo de 30%. Assim, uma temperatura de 30 °C até abaixo de 32 °C corresponde a atenção se a umidade não atingir o critério grave; exatamente 32 °C já corresponde a grave. O estado grave prevalece sobre atenção. No estado grave, o LED vermelho fica aceso e o buzzer soa continuamente até ser silenciado ou o ciclo grave terminar. O silenciamento vale apenas para o ciclo em andamento; após a recuperação e um novo evento grave, o buzzer volta a tocar. Na falha de leitura, o sistema não usa valores inválidos para gerar alarme de calor: mostra a falha, pisca o LED amarelo e mantém o buzzer desligado. Esses limites são parâmetros de demonstração do protótipo, não critérios clínicos ou alertas meteorológicos oficiais.

<div align="center">
  <sub>Figura 15 – Circuito do protótipo inicial simulado no Wokwi.</sub><br>
  <img src="assets/prototipo-fisico/esquemas/esquema_eletrico_wokwi.png" width="100%" alt="Circuito do protótipo inicial no simulador Wokwi, com ESP32-S3, DHT22, LCD 20x4, LEDs, buzzer e botões"><br>
  <sup>Fonte: Autoria própria.</sup>
</div>

#### Esquema elétrico completo da Sprint 1 (versão histórica)

Além do circuito funcional demonstrado no Wokwi, o grupo elaborou na Sprint 1 um esquema elétrico completo para orientar a montagem física. A **Figura 16** registra essa versão, anterior à retirada do aviso sonoro e à troca do DHT22 pelo AHT10, e por isso não representa a configuração física atual, descrita nas Tabelas 30 e 31 da Seção 3.4.2. O esquema detalha a alimentação e os componentes da solução. Na alimentação pela rede, a fonte chaveada recebe 220 V~ da tomada e fornece 5 V. Como alternativa, uma bateria alimenta um step-down ajustado para 5 V (o protótipo atual usa duas células 18650 em série, de cerca de 8 V). A imagem da Figura 16 é a da Sprint 1 e mostra uma alimentação diferente da atual. Uma chave seleciona entre as duas fontes, e uma chave geral liga ou desliga o circuito após essa seleção.

No circuito completo dessa versão, a parte de monitoramento incluía a ESP32-S3, o buzzer, três LEDs com resistores, o sensor DHT22 para temperatura e umidade relativa, o receptor GPS/GNSS GY-NEO6MV2 e o sensor de vazão YF-S201, destinado ao monitoramento do fluxo de água. O esquema também representava um display LCD TFT de 2,8 polegadas, cuja implementação dependeria de avaliar alimentação, interface, disponibilidade de pinos e integração com o firmware. O protótipo Wokwi documentado acima usa um LCD 20×4 por I2C. A etapa de alimentação por rede/bateria e as chaves do esquema completo não são simuladas no Wokwi. Na configuração atual, o buzzer saiu da solução e o sensor passou a ser o AHT10 (Seção 3.4.2).

<div align="center">
  <sub>Figura 16 – Esquema elétrico completo da Sprint 1, versão anterior à retirada do aviso sonoro.</sub><br>
  <img src="assets/prototipo-fisico/esquemas/esquema_eletrico_completo_v1.png" width="100%" alt="Esquema elétrico completo da Sprint 1, ainda com buzzer, com alimentação selecionável pela rede ou bateria, conversores step-down, chave geral e circuito de monitoramento"><br>
  <sup>Fonte: Autoria própria.</sup>
</div>

Os casos abaixo usam os controles de temperatura e umidade do DHT22 no Wokwi. Para cada leitura, aguarde até 2 s pela atualização. Quando indicado, pressione e solte o botão correspondente. As saídas descritas podem ser conferidas nos LEDs, no buzzer, nas quatro linhas do LCD e no Monitor Serial (115200 baud).

| **CT#** | **Bloco** | **Componente de entrada** | **Leitura da entrada** | **Componente de saída** | **Leitura da saída** | **Descrição** |
|----------|----------|----------|----------|----------|----------|----------|
| CT01 | Monitoramento em condição confortável | DHT22 | 25 °C e 50% UR | LED verde, LEDs amarelo/vermelho e buzzer; LCD e Serial | Verde aceso; amarelo/vermelho apagados; buzzer desligado; LCD e Serial mostram 25 °C, 50% e `CONFORTAVEL` | Confirma a leitura nominal e a indicação de condição confortável para a pessoa usuária do refúgio. |
| CT02 | Atenção na faixa de temperatura | DHT22 | 29 °C e, em leitura separada, 31 °C; 50% UR | LED amarelo e buzzer; LCD e Serial | Nas duas leituras, amarelo aceso; buzzer desligado; estado `ATENCAO` | Verifica o início da atenção em 29 °C e confirma que 31 °C, entre 30 °C e abaixo de 32 °C, também permanece em atenção. |
| CT03 | Limite de entrada para estado grave por temperatura | DHT22 | 32 °C e 50% UR | LED vermelho, buzzer; LCD e Serial | Vermelho aceso; buzzer contínuo a 2 kHz; estado `CUIDADO` | Verifica o acionamento do alerta grave quando a temperatura atinge 32 °C. |
| CT04 | Baixa umidade em nível de atenção | DHT22 | 25 °C e 30% UR | LED amarelo e buzzer; LCD e Serial | Amarelo aceso; buzzer desligado; estado `ATENCAO` | Confirma que 30% de umidade ainda é atenção: a condição grave de umidade ocorre abaixo de 30%. |
| CT05 | Baixa umidade em nível grave | DHT22 | 25 °C e 29% UR | LED vermelho, buzzer; LCD e Serial | Vermelho aceso; buzzer contínuo a 2 kHz; estado `CUIDADO` | Verifica que a umidade muito baixa, mesmo sem temperatura alta, é suficiente para gerar alerta grave. |
| CT06 | Duas condições graves simultâneas | DHT22 | 33 °C e 25% UR | LED vermelho, buzzer; LCD e Serial | Vermelho aceso; buzzer contínuo; um único estado `CUIDADO` | Confirma que temperatura alta e umidade muito baixa produzem a mesma sinalização grave, sem estados contraditórios. |
| CT07 | Reconhecimento do alarme grave | DHT22 e botão de silenciar | Manter uma condição grave e pressionar uma vez o botão de silenciar | Buzzer, LED vermelho, LCD e Serial | Buzzer para; vermelho permanece aceso; LCD/Serial indicam alarme de cuidado silenciado | Valida que a pessoa usuária consegue reconhecer o aviso sonoro sem apagar a indicação visual do risco. |
| CT08 | Encerramento e novo ciclo grave | DHT22 e botão de silenciar | Após CT07, retornar a 25 °C/50% e depois elevar para 32 °C/50% | LED verde e depois LED vermelho/buzzer; LCD e Serial | Na recuperação, verde aceso e buzzer desligado; no novo evento grave, vermelho e buzzer contínuo | Verifica que o silenciamento não fica permanente: a recuperação encerra o ciclo e um novo evento grave rearma o buzzer. |
| CT09 | Falha simulada do sensor | Botão de falha do sensor | Pressionar uma vez para ativar a simulação de falha | LED amarelo, buzzer, LCD e Serial | Amarelo piscante; buzzer desligado; LCD mostra `--` nas leituras e `FALHA SIMULADA`; Serial registra a falha | Representa uma entrada indisponível e confirma que leituras inválidas não são apresentadas como medições nem acionam alarme de calor. |
| CT10 | Recuperação após falha simulada | Botão de falha e DHT22 | Pressionar novamente o botão de falha; manter 25 °C/50% | LEDs, buzzer, LCD e Serial | Amarelo deixa de piscar; verde aceso; buzzer desligado; leituras e `CONFORTAVEL` voltam a ser exibidos | Confirma que, ao encerrar a falha simulada, o protótipo retoma a leitura e a sinalização normal. |

As **Figuras 17 a 20** registram quatro situações complementares da tabela. A Figura 17 apresenta a operação confortável, sem alerta indevido; a Figura 18 mostra o estado grave por temperatura; a Figura 19 evidencia o silenciamento do buzzer com a indicação visual vermelha mantida; e a Figura 20 mostra a falha simulada, com valores indisponíveis e aviso no LCD e no Monitor Serial. Foram escolhidos por cobrirem a operação nominal, o alerta prioritário, a interação da pessoa usuária e o tratamento de uma entrada indisponível. Os demais casos da Sprint 1 foram executados no simulador e seus resultados estão registrados na tabela complementar de logs abaixo.

<div align="center">
  <sub>Figura 17 – CT01: condição confortável, com LED verde aceso e leitura de 25,6 °C e 50% de umidade no LCD.</sub><br>
  <img src="assets/prototipo-fisico/wokwi/ct_01.png" width="100%" alt="Captura do Wokwi no CT01: ESP32-S3, DHT22, LCD com temperatura de 25,6 graus Celsius, umidade de 50 por cento e estado confortável; LED verde aceso"><br>
  <sup>Fonte: Autoria própria, captura do simulador Wokwi (2026).</sup>
</div>

<div align="center">
  <sub>Figura 18 – CT03: condição grave por temperatura; a captura registra 32,4 °C, acima do limite configurado de 32 °C, com LED vermelho e alarme ativo.</sub><br>
  <img src="assets/prototipo-fisico/wokwi/ct_03.png" width="100%" alt="Captura do Wokwi no CT03: temperatura de 32,4 graus Celsius, umidade de 50 por cento, estado grave com alarme ativo no LCD, LED vermelho aceso e buzzer sinalizando"><br>
  <sup>Fonte: Autoria própria, captura do simulador Wokwi (2026).</sup>
</div>

<div align="center">
  <sub>Figura 19 – CT07: alarme grave silenciado pelo botão; o LCD informa o silenciamento e o LED vermelho permanece aceso.</sub><br>
  <img src="assets/prototipo-fisico/wokwi/ct_07.png" width="100%" alt="Captura do Wokwi no CT07: temperatura de 43,5 graus Celsius, estado grave silenciado no LCD, LED vermelho permanece aceso e Monitor Serial registra o silenciamento do alarme"><br>
  <sup>Fonte: Autoria própria, captura do simulador Wokwi (2026).</sup>
</div>

<div align="center">
  <sub>Figura 20 – CT09: falha simulada do sensor, indicada por leituras indisponíveis no LCD, aviso no Monitor Serial e LED amarelo piscante.</sub><br>
  <img src="assets/prototipo-fisico/wokwi/ct_09.png" width="100%" alt="Captura do Wokwi no CT09: LCD mostra temperatura e umidade indisponíveis e falha simulada, Monitor Serial registra a falha e LED amarelo aparece aceso durante a piscada"><br>
  <sup>Fonte: Autoria própria, captura do simulador Wokwi (2026).</sup>
</div>

Além das quatro capturas, os casos restantes foram executados no mesmo projeto Wokwi. A **Tabela 29** registra as entradas ajustadas e os resultados observados no Monitor Serial; para CT08 e CT10, também registra as mensagens de transição após a ação no botão. O CT03 foi repetido em 32,0 °C para verificar o limite exato, pois a captura da Figura 18 registra 32,4 °C.

<div align="center"><sub>Tabela 29 – Registros complementares de execução dos casos de teste no Wokwi</sub></div>

| Caso | Entrada e ação executadas | Resultado observado no Monitor Serial | Verificação |
|------|---------------------------|---------------------------------------|-------------|
| CT02 | 29,0 °C e 50% UR; depois 31,0 °C e 50% UR | `Estado: ATENCAO` nas duas leituras | A faixa de atenção inclui o limite de 29 °C e temperaturas entre 30 °C e abaixo de 32 °C. |
| CT03 | 32,0 °C e 50% UR | `Estado: CUIDADO`; `Novo ciclo de cuidado iniciado.` | O limite exato de 32 °C inicia estado grave e o alarme. |
| CT04 | 25,0 °C e 30% UR | `Estado: ATENCAO`; `Ciclo de cuidado encerrado.` | 30% de umidade permanece em atenção; o estado grave por umidade começa abaixo de 30%. |
| CT05 | 25,0 °C e 29% UR | `Estado: CUIDADO`; `Novo ciclo de cuidado iniciado.` | Umidade abaixo de 30% inicia estado grave mesmo com temperatura confortável. |
| CT06 | 33,0 °C e 25% UR | `Estado: CUIDADO` | As duas condições simultâneas permanecem em um único estado grave. |
| CT08 | Em condição grave, pressionar silenciar; retornar a 25 °C/50% UR; elevar novamente para 32 °C/50% UR | `CUIDADO - ALARME SILENCIADO`; depois `CONFORTAVEL` e `Ciclo de cuidado encerrado.`; no novo evento, `CUIDADO` e `Novo ciclo de cuidado iniciado.` | O silenciamento dura até a recuperação; a próxima ocorrência grave rearma o buzzer. |
| CT10 | Com 25 °C/50% UR, pressionar o botão de falha para ativar e pressioná-lo novamente para encerrar | `FALHA SIMULADA DO SENSOR`; após a segunda pressão, `Estado: CONFORTAVEL` | A falha simulada é informada e, quando encerrada, as leituras normais voltam sem manter o estado de falha. |

<div align="center"><sup>Fonte: Autoria própria, registros do Monitor Serial do simulador Wokwi (2026).</sup></div>

Nesta versão, o código comanda LEDs, buzzer e LCD, mas não mede eletricamente o retorno desses componentes. Portanto, os casos verificam as saídas observáveis no simulador e o comportamento seguro quando a entrada do sensor falha; a detecção automática de LED, buzzer ou LCD desconectado não faz parte do protótipo atual.

### <a name="s3-4-2"></a>3.4.2. Protótipo Físico do Projeto (offline) (sprint 2)	

#### Componentes e pinagem da montagem

Na montagem física registrada em 06/11, a placa ESP32 DevKit está conectada ao sensor AHT10, ao receptor GPS GY-GPS6MV2 (GY-NEO6MV2), a três LEDs, a um OLED SSD1306 e a um LCD I2C 16×2. O modelo exato da placa não está identificado no registro, por isso esta seção descreve a placa como ESP32 DevKit e usa a pinagem do firmware anexado. O AHT10 e o LCD compartilham o barramento I2C nos GPIOs 22 e 23; o OLED usa um segundo barramento nos GPIOs 16 e 17; o GPS comunica pela UART nos GPIOs 19 e 18. A **Tabela 30** lista os componentes, e a **Tabela 31** registra a pinagem.

<div align="center"><sub>Tabela 30 – Componentes do protótipo físico offline</sub></div>

| Componente | Função | Interface | Alimentação | Observação |
|------------|--------|-----------|-------------|------------|
| ESP32 DevKit | Microcontrolador | GPIO e I2C/UART por software | Alimentação USB de 5 V observada na montagem; lógica de 3,3 V | O modelo comercial exato não foi identificado. Os pinos abaixo seguem as definições do firmware usado na montagem fotografada. |
| AHT10 | Temperatura e umidade relativa | I2C, endereço 0x38 | 3,3 V | Lógica de 3,3 V, compatível com a placa ESP32 usada. |
| GY-GPS6MV2 (NEO-6M) | Localização | UART, 9600 baud | Pino 3V3 do ESP32, conforme a Tabela 31 | A obtenção de posição válida depende de recepção adequada de satélites; a foto atual não comprova um fix GPS. |
| LED verde, amarelo e vermelho | Estado do ambiente | Saída digital | Resistor em série com cada LED | Pinos e cores correspondem ao firmware: verde confortável, amarelo atenção/falha e vermelho grave. |
| Display LCD 16×2 com módulo I2C | Temperatura, umidade e estado | I2C, endereço 0x27 ou 0x3F | Pino 5V do ESP32, conforme a Tabela 31 | Compartilha SDA/SCL com o AHT10; a segurança elétrica do barramento com o módulo alimentado em 5 V ainda precisa ser conferida. |
| OLED SSD1306 128×64 | Leituras e representação visual do estado | Segundo barramento I2C, endereço 0x3C ou 0x3D | A foto da montagem da Sprint 2 não permite confirmar o pino de alimentação; o manual atual prevê 3,3 V | Usa GPIOs separados do barramento do AHT10 e do LCD. |

<div align="center"><sup>Fonte: Autoria própria (2026).</sup></div>

O AHT10 e o LCD dividem o mesmo barramento I2C nos GPIOs 22 (SDA) e 23 (SCL), com endereços distintos: 0x38 para o AHT10 e 0x27 ou 0x3F para o LCD. O OLED usa um barramento I2C separado nos GPIOs 16 (SDA) e 17 (SCL), com endereço 0x3C ou 0x3D. O GPS usa UART a 9600 baud: TX do módulo vai ao GPIO 19 (RX do ESP32) e RX do módulo ao GPIO 18 (TX do ESP32). O Monitor Serial opera a 115200 baud.

Na montagem da Sprint 2, o cabo USB alimentou o ESP32 com 5 V; o pino 3V3 forneceu energia ao AHT10 e ao GPS, o pino 5V alimentou o LCD e todos os módulos compartilharam o GND. A ligação de alimentação do OLED não pode ser confirmada apenas pelas fotos dessa montagem e deve ser verificada antes de reproduzi-la. Também é necessário conferir se o módulo I2C do LCD, alimentado em 5 V, eleva as linhas SDA e SCL acima de 3,3 V; essa verificação elétrica não está registrada nos testes da Sprint 2. A alimentação pela tomada ou bateria não foi demonstrada neste protótipo offline.

O firmware desta etapa está em src/firmware/versoes/sprint-02_esp32_v02. Ele inclui as bibliotecas LiquidCrystal_I2C, Adafruit_AHTX0, Adafruit_GFX, Adafruit_SSD1306 e TinyGPSPlus, além das bibliotecas Arduino, Wire e math do ambiente de compilação. A placa usada é uma ESP32 DevKit, mas o modelo comercial exato, a versão da Arduino IDE, a versão do pacote de placas ESP32 e as versões dessas bibliotecas na gravação original não foram registradas. Portanto, não é possível afirmar que a montagem de 06/11 é reproduzível com versões idênticas às usadas naquele dia. A lista de versões de uma compilação posterior da v04 aparece na Seção 3.3.6 e no Manual de Instruções, mas não deve ser atribuída retroativamente à v02. Ao repetir o ensaio, é preciso registrar as versões instaladas junto com o resultado da compilação e da execução física.

<div align="center"><sub>Tabela 31 – Pinagem da montagem do protótipo físico</sub></div>

| Sinal | Componente | Pino do ESP32 | Observação |
|-------|------------|------------------|------------|
| 3V3 | AHT10 e GY-GPS6MV2 | 3V3 | Alimentação de 3,3 V. |
| 5V | Display LCD | 5V | Alimentação do display. |
| GND | Todos os componentes | GND | Referência comum a todos os módulos. |
| SDA principal | AHT10 e LCD 16×2 | GPIO 22 | Barramento compartilhado; endereços diferentes. |
| SCL principal | AHT10 e LCD 16×2 | GPIO 23 | Barramento compartilhado. |
| SDA OLED | OLED SSD1306 | GPIO 16 | Segundo barramento I2C. |
| SCL OLED | OLED SSD1306 | GPIO 17 | Segundo barramento I2C. |
| TX do GPS | GY-GPS6MV2 | GPIO 19 (RX do ESP32) | TX do módulo conectado ao RX configurado na UART2. |
| RX do GPS | GY-GPS6MV2 | GPIO 18 (TX do ESP32) | RX do módulo conectado ao TX configurado na UART2. |
| LED verde | LED + resistor em série | GPIO 4 | Estado confortável. |
| LED amarelo | LED + resistor em série | GPIO 2 | Estado de atenção e sinalização de falha. |
| LED vermelho | LED + resistor em série | GPIO 15 | Estado grave. |
| Monitor Serial | USB/Serial | 115200 baud | Leituras ambientais e estado GPS são informados no Serial. |

<div align="center"><sup>Fonte: Autoria própria (2026).</sup></div>

O buzzer consta no protótipo Wokwi e no esquema completo, mas não aparece instalado nesta montagem física; por isso, os CTs físicos não registram saída sonora como componente executado. A **Figura 21** mostra a montagem energizada e a **Figura 22** a montagem desligada. Os vídeos das execuções dos CT11, CT17 e CT19 são relacionados após a Tabela 32.

<p align="center">Figura 21 – Protótipo físico energizado em 06/11, com ESP32, AHT10, GPS, OLED, LCD 16×2 e LEDs; o estado confortável é indicado nos displays e pelo LED verde.</p>
<p align="center">
  <img src="assets/prototipo-fisico/fotos/prototipo-fisico-on.jpeg" width="100%" alt="Protótipo físico energizado em protoboard com ESP32, GPS, AHT10, OLED, LCD 16x2 e LEDs; os displays indicam condição confortável e o LED verde está aceso">
</p>
<p align="center">Fonte: Registro dos autores (2026).</p>

<p align="center">Figura 22 – Protótipo físico montado, mas desligado, com os displays apagados, antes da energização e da execução dos testes.</p>
<p align="center">
  <img src="assets/prototipo-fisico/fotos/prototipo-fisico-off.jpeg" width="100%" alt="Protótipo físico montado em protoboard e desligado, com ESP32, GPS, AHT10, OLED, LCD 16x2 e LEDs">
</p>
<p align="center">Fonte: Registro dos autores (2026).</p>

#### Casos de teste do protótipo físico

Os casos abaixo especificam verificações reproduzíveis para a montagem offline. As entradas são lidas pelo AHT10; as saídas podem ser observadas nos LEDs, no LCD 16×2, no OLED e no Monitor Serial. No CT16, os limiares são verificados com leituras reais que cruzam cada faixa, sem exigir setpoints decimais exatos. A classificação segue a lógica do projeto: **CONFORTAVEL** quando a temperatura está abaixo de 29 °C e a umidade é igual ou superior a 40%; **ATENCAO** quando a temperatura é igual ou superior a 29 °C e menor que 32 °C, ou a umidade fica abaixo de 40%; e **GRAVE** quando a temperatura é igual ou superior a 32 °C ou a umidade fica abaixo de 30%. O estado grave tem precedência sobre atenção.

CT11, CT12, CT17, CT19 e CT20 foram executados e têm registros audiovisuais relacionados após a Tabela 32. O grupo informa que também executou CT13 a CT16, CT18, CT21 e CT22 e observou os resultados esperados, mas não preservou as leituras, imagens ou gravações dessas execuções. Por isso, esses casos são identificados como execução relatada, sem comprovação documental; as entradas e saídas da Tabela 32 descrevem o procedimento e o resultado esperado, não medições registradas. Os resultados obtidos no Wokwi não substituem a conferência da montagem física. No CT11, os displays mostram valores arredondados próximos aos do Serial e o mesmo estado confortável; a gravação alterna entre a montagem e o Monitor Serial, sem exibir todas as saídas no mesmo quadro. No CT17, a falha do AHT10 é sinalizada no OLED e pelo LED amarelo, e a sequência registra a retomada da leitura. No CT19, o Serial indica ausência de dados UART do GPS enquanto o monitoramento climático continua. Sem realimentação elétrica dos LEDs ou dos displays, o firmware não detecta se um componente de saída deixou de acender ou exibir; a única detecção é a presença do módulo LCD no barramento I2C.

<div align="center"><sub>Tabela 32 – Casos de teste do protótipo físico offline</sub></div>

| CT | Entradas previstas e objetivo | Pré-condição | Procedimento | Pós-condição e saídas esperadas |
|----|-------------------------------|--------------|--------------|---------------------------------|
| CT11 | AHT10: leitura válida na faixa confortável (temperatura abaixo de 29 °C e umidade a partir de 40%). | Protótipo montado, alimentado e inicializado; sensor, LEDs, LCD, OLED e Serial conectados. | Aguardar leitura completa e registrar o mesmo ciclo no Serial e nos dois displays, além do LED correspondente. | LED verde aceso; LCD e OLED indicam valores compatíveis com a faixa confortável e CONFORTAVEL; Serial registra a mesma leitura. |
| CT12 | AHT10: leitura na faixa de 29 °C a menos de 32 °C, com umidade acima de 40%; verificar atenção somente por temperatura. | Sistema em funcionamento e leitura válida. | Aguardar a leitura real cruzar 29 °C e observar as saídas. | LED amarelo aceso; displays e Serial indicam ATENCAO; LEDs verde e vermelho apagados. |
| CT13 | AHT10: 28,0 °C e 38% UR; atenção somente por umidade. | Sistema em funcionamento e leitura válida. | Aguardar a próxima atualização e registrar leitura e estado. | LED amarelo aceso; LCD, OLED e Serial indicam aproximadamente 28,0 °C, 38% e ATENCAO. |
| CT14 | AHT10: 32,4 °C e 50% UR; estado grave por temperatura. | Sistema em funcionamento e leitura válida. | Aguardar a leitura e comparar LED, LCD, OLED e Serial. | LED vermelho aceso; LCD, OLED e Serial indicam aproximadamente 32,4 °C, 50% e GRAVE; demais LEDs apagados. |
| CT15 | AHT10: 26,0 °C e 29% UR; estado grave por umidade. | Sistema em funcionamento e leitura válida. | Aguardar a atualização e observar se a baixa umidade basta para classificar a condição. | LED vermelho aceso; LCD, OLED e Serial indicam aproximadamente 26,0 °C, 29% e GRAVE. |
| CT16 | Verificar as transições das faixas de temperatura e umidade usando leituras reais do AHT10, sem tentar impor valores decimais exatos nos limiares. | Sistema em funcionamento; AHT10, LCD, OLED e Serial operacionais; condição do sensor pode ser alterada gradualmente. | Com umidade mantida acima de 40%, elevar a temperatura devagar e registrar a última leitura abaixo e a primeira leitura igual ou acima de 29 °C; continuar até cruzar 32 °C. Depois, com temperatura abaixo de 29 °C, alterar gradualmente a umidade e registrar as leituras que cruzam 40% e 30% UR. Anotar os valores realmente exibidos pelo AHT10. | Abaixo de 29 °C e com umidade de pelo menos 40%: CONFORTAVEL; a partir de 29 °C e abaixo de 32 °C: ATENCAO; a partir de 32 °C: GRAVE. Com temperatura abaixo de 29 °C, abaixo de 40% UR: ATENCAO; abaixo de 30% UR: GRAVE. Cada estado deve corresponder à leitura real registrada no LCD, OLED e Serial. |
| CT17 | Falha e recuperação do AHT10: sensor desconectado e reconectado. | Desligar antes de alterar a conexão; manter LCD e OLED conectados. | Desconectar somente o AHT10, religar e observar; desligar, reconectar e reiniciar ou aguardar a retomada prevista. | Durante a falha, não apresentar leitura inválida como válida; LCD, OLED e Serial informam indisponibilidade e LED amarelo sinaliza falha. Após reconexão, leituras e classificação retornam; registrar se exige reinicialização. |
| CT18 | GPS recebe sentenças, mas não tem posição válida, cenário possível em ambiente fechado. | AHT10 funcionando; GPS e UART conectados; protótipo inicializado. | Manter o receptor sem visão adequada do céu e acompanhar Serial, LCD e OLED, verificando a continuidade das leituras climáticas. | GPS indicado no Serial como aguardando posição ou sem fix, sem coordenadas inválidas; displays e LEDs continuam atualizados. Ausência de fix não é falha do sensor climático. |
| CT19 | Ausência de fluxo útil de sentenças NMEA na UART do GPS; o monitoramento climático deve continuar. | AHT10, displays e LEDs funcionais; GPS e UART configurados, sem caracteres NMEA suficientes para formar uma posição. | Acompanhar o Monitor Serial e as saídas climáticas enquanto o GPS permanece sem fluxo útil de dados UART. | Serial informa GPS sem dados UART/sem posição, sem apresentar coordenadas antigas como atuais; temperatura, umidade, estado e LED climático continuam atualizados. O caso registrado mostra 1 caractere processado. |
| CT20 | LCD desconectado: ausência do módulo detectada no barramento I2C. | Desligar antes da intervenção; manter sensor, OLED, LEDs e Serial conectados. | Desconectar somente o LCD da placa, religar e conferir se as demais saídas continuam. | OLED, Serial e LED do estado continuam funcionando. O firmware verifica a presença do módulo LCD no barramento I2C a cada 5 s e registra a ausência no Monitor Serial; um display conectado que não exibe nada não é detectado. |
| CT21 | Falha de saída de LED. | Desligar antes da intervenção; manter sensor, LCD, OLED e Serial conectados. | Abrir o circuito de um LED por vez, religar e criar o estado correspondente; repetir para as três cores. | LCD, OLED e Serial indicam o estado correto; LED desconectado não acende. Registrar que o circuito não permite ao firmware confirmar eletricamente a falha. |
| CT22 | Recuperação das conexões e obtenção de posição GPS válida. | AHT10, GPS, LCD, OLED e LEDs conectados; antena GPS instalada; dispositivo em local aberto com visão ampla do céu. | Desligar antes de restaurar conexões. Reiniciar o protótipo, mantê-lo parado sob céu aberto e aguardar até o receptor obter fix válido; acompanhar o Serial e as leituras climáticas nos displays. | O GPS apresenta latitude e longitude de um fix válido no Serial, sem permanecer em “aguardando posição”; as leituras do AHT10, o estado climático e o LED correspondente continuam atualizados. Registrar os valores e evidência após o fix. |

<div align="center"><sup>Fonte: Autoria própria (2026).</sup></div>

#### Resultados observados e evidências audiovisuais

CT11 — condição confortável. No vídeo, os displays mostram leituras próximas de 23,1 °C e 52% UR, com o estado CONFORTAVEL e o LED verde aceso. Em momento próximo, o Monitor Serial registra aproximadamente 23,06 °C e 51,67% UR, também como CONFORTAVEL. As pequenas diferenças são compatíveis com arredondamento e com a atualização das leituras em instantes diferentes; a gravação não enquadra displays e Serial simultaneamente.

CT19 — ausência de dados úteis na UART do GPS. O Monitor Serial informa “GPS sem dados UART. Caracteres recebidos: 1”; durante o mesmo registro, as leituras de temperatura e umidade e o estado climático continuam sendo atualizados. Essa evidência corresponde ao CT19. O CT18, que requer sentenças do GPS recebidas sem posição válida, foi relatado pelo grupo, mas não tem registro preservado.

<p align="center">Registro audiovisual dos CT11 e CT19 — monitoramento confortável e ausência de dados UART do GPS</p>
<p align="center"><a href="assets/prototipo-fisico/videos/CT11_CT-19.mp4">Abrir vídeo dos CT11 e CT19</a></p>
<p align="center">Fonte: Registro audiovisual dos autores (2026).</p>

CT17 — falha e recuperação do AHT10. Durante a falha, o OLED informa “Falha AHT10” e “FALHA SENSOR”, e o LED amarelo sinaliza a indisponibilidade. Na sequência, após o restabelecimento da conexão e a reinicialização do sensor, o Monitor Serial registra a inicialização do AHT10 e as leituras climáticas voltam a aparecer. O registro do grupo descreve uma leitura acima do início da faixa de atenção classificada como CONFORTAVEL, em desacordo com a RN02 atual. Os valores exatos dessa leitura não foram confirmados nesta revisão, e a gravação não identifica a versão do firmware. Assim, o caso documenta a recuperação relatada do sensor, mas não valida a classificação pela regra atual. É necessário repetir a leitura de fronteira com a versão identificada do firmware.

<p align="center">Registro audiovisual do CT17 — falha e recuperação do AHT10</p>
<p align="center"><a href="assets/prototipo-fisico/videos/CT-17.mp4">Abrir vídeo do CT17</a></p>
<p align="center">Fonte: Registro audiovisual dos autores (2026).</p>

CT12 — transição exibida para atenção. O registro do vídeo descreve o OLED com 29,0 °C em CONFORTAVEL e, em seguida, 29,1 °C em ATENCAO. Depois, a câmera mostra o LED amarelo aceso e volta ao OLED, que segue em ATENCAO. O valor exato da umidade não foi confirmado nesta revisão, então não é possível atribuir a mudança apenas à temperatura. A gravação não identifica a versão do firmware usada nem mostra a temperatura antes do arredondamento. Uma leitura ligeiramente abaixo de 29 °C pode aparecer na tela como 29,0 °C; assim, este vídeo isolado não comprova a classificação exatamente na fronteira. Além disso, a classificação divergente relatada no CT17 impede usar os registros antigos, em conjunto, como confirmação da RN02 atual. Os outros dois LEDs aparecem ao lado do amarelo e parecem apagados, mas a cor de cada um não é identificável com segurança, e por isso os LEDs verde e vermelho não foram verificados. O LCD e o Monitor Serial não aparecem no vídeo, e a gravação não mostra todas as saídas no mesmo quadro.

<p align="center">Registro audiovisual do CT12 — transição exibida para atenção</p>
<p align="center"><a href="assets/prototipo-fisico/videos/CT-12.mp4">Abrir vídeo do CT12</a></p>
<p align="center">Fonte: Registro audiovisual dos autores (2026).</p>

CT20 — LCD desconectado e ausência detectada no barramento I2C. Com o LCD desconectado da placa, o OLED e os LEDs continuaram funcionando, e o Monitor Serial exibiu a mensagem “LCD nao encontrado em 0x27 ou 0x3F.”. Essa mensagem vem da checagem de presença do LCD no barramento I2C, feita a cada 5 s pelo firmware, e não comprova o funcionamento de um display conectado.

<p align="center">Registro audiovisual do CT20 — LCD desconectado e ausência detectada no barramento I2C</p>
<p align="center"><a href="assets/prototipo-fisico/videos/CT-20.mp4">Abrir vídeo do CT20</a></p>
<p align="center">Fonte: Registro audiovisual dos autores (2026).</p>

As Figuras 21 e 22 documentam a montagem energizada e desligada. As execuções com registros dos CT11, CT12, CT17, CT19 e CT20 estão descritas acima. O grupo relata que executou CT13–CT16, CT18 e CT21–CT22 com os resultados esperados, mas não preservou evidências dessas verificações.

Os resultados com registro estão ligados aos casos correspondentes na matriz de rastreabilidade da Seção 3.3.4. Para CT13 a CT16, CT18, CT21 e CT22, faltam os valores medidos e os registros das saídas físicas. Para documentar essas execuções, o material deve mostrar a leitura de entrada, as saídas visíveis e a versão do firmware, preservando os identificadores dos casos na matriz. Fotografias e gravações devem permitir conferir a montagem e, quando aplicável, LCD, OLED, LEDs e Monitor Serial.

### <a name="s3-4-3"></a>3.4.3. Protótipo do Projeto com MQTT e I2C (sprint 3)	

&emsp;Esta seção descreve os casos de uso e de teste previstos para o protótipo físico com comunicação MQTT e displays por I2C. O firmware da Sprint 3 acrescenta conexão Wi-Fi, horário obtido pela rede (NTP), publicação das leituras no servidor do Solaris, assinatura do tópico de confirmação do próprio dispositivo e um botão no GPIO 27. Ao ser pressionado, o botão pede o envio da leitura sem esperar os 30 s do envio periódico; o firmware respeita pelo menos 3 s entre publicações. Quando recebe uma confirmação, o callback registra a mensagem no Serial e o OLED mostra `SRV:OK` por 60 s. A recepção da confirmação foi registrada no Monitor Serial em 30/11, com a versão sprint-04_esp32_v04; a indicação no OLED, da Sprint 3, não foi observada na placa. Os casos descrevem a configuração necessária, a ação de quem opera o dispositivo e a resposta esperada. A numeração dos casos de teste continua a partir do CT23, após o CT22 registrado na Tabela 32.

O firmware publica mensagens no tópico `solaris/dispositivos/<id>/leituras` e assina somente `solaris/dispositivos/<id>/confirmacao`. O servidor permite essa assinatura apenas para o próprio dispositivo e, após registrar ou reconhecer como duplicada uma leitura, publica um JSON com a situação e o horário da coleta. O callback do ESP32 registra a resposta recebida no Serial e, na versão da Sprint 3, mostra `SRV:OK` no OLED por 60 s quando a situação é `registrada` ou `duplicada`. A chegada da mensagem à placa foi registrada no Monitor Serial em 30/11, com a versão sprint-04_esp32_v04. Essa versão não mostra `SRV:OK`; por isso, a confirmação no OLED permanece sem evidência física.

#### Configuração do ambiente

&emsp;A Tabela 33 reúne a configuração que vale para todos os casos. Cada caso da seção seguinte parte dela e indica apenas o que muda. Os componentes e a pinagem da montagem são os das Tabelas 30 e 31 da Seção 3.4.2, e o botão do GPIO 27 é a única ligação acrescentada na Sprint 3. Os casos executados em 30/11 usaram a versão sprint-04_esp32_v04, em que o botão vai ao 3V3, e não ao GND; as linhas Montagem, Firmware e Entrada booleana indicam a ligação de cada versão. O AHT10 e o LCD 16×2 dividem um barramento I2C, nos GPIOs 22 e 23, e o OLED usa um segundo barramento I2C, nos GPIOs 16 e 17. Como o firmware só publica a leitura depois de saber a data e a hora, a rede Wi-Fi precisa ter acesso à internet para o NTP. A chave do dispositivo e a senha da rede ficam no arquivo `mqtt_config.h`, que o Git ignora, e não aparecem na documentação nem nas evidências (RN21). O ruído de contato do botão é tratado só por software, com 50 ms de estabilidade, por decisão do grupo; o protótipo não usa filtro físico de resistor e capacitor no botão, e esta seção não prevê essa montagem.

<div align="center"><sub>Tabela 33 – Configuração base do ambiente dos casos de teste do protótipo com MQTT e I2C</sub></div>

| Item | Configuração necessária | Observação |
|---|---|---|
| Montagem | Protótipo físico da Seção 3.4.2 (Figuras 21 e 22) com o botão no GPIO 27: entre o GPIO 27 e o GND na `sprint-03_esp32_v03` e entre o GPIO 27 e o 3V3 na `sprint-04_esp32_v04`. | Na v03, o botão usa o resistor de pull-up interno do ESP32; na v04, o de pull-down interno. |
| Firmware | `sprint-03_esp32_v03` no CT23, no CT24 e na primeira execução do CT30; `sprint-04_esp32_v04` no CT27, no CT31, no CT32 e na repetição do CT30, em 30/11. Nos dois casos, gravado com o `mqtt_config.h` preenchido: rede Wi-Fi, endereço do servidor, id e chave do dispositivo. | Sem o `mqtt_config.h`, o MQTT fica desativado (CT34). A versão usada na gravação atual do CT25 não foi confirmada. |
| Sensor e displays | AHT10 (0x38) e LCD 16×2 (0x27 ou 0x3F) nos GPIOs 22 e 23; OLED SSD1306 (0x3C ou 0x3D) nos GPIOs 16 e 17. | O firmware procura cada display no endereço previsto e confere a presença a cada 5 s. |
| LEDs | Verde no GPIO 4, amarelo no GPIO 2 e vermelho no GPIO 15, com resistores de 220 Ω. | Um LED por nível, e o amarelo pisca na falha do sensor. |
| Entrada booleana | Botão no GPIO 27, ligado ao GND na v03 e ao 3V3 na v04. | O debounce é por software, na v03 e na v04: o firmware confirma a mudança após 50 ms estáveis. Não há filtro físico, por decisão do grupo. Ao pressionar, solicita o envio imediato da leitura, respeitando o mínimo de 3 s entre publicações. |
| Alimentação e leitura local | Cabo USB de 5 V ligado ao computador e Monitor Serial a 115200 baud. | O Serial é o registro do que o dispositivo faz. |
| Rede | Wi-Fi de 2,4 GHz, com o ESP32 e o computador do servidor na mesma sub-rede e com acesso à internet. | Redes que isolam os aparelhos, como a Inteli-Alunos, impedem a conexão com o servidor. |
| Servidor e broker | Servidor do Solaris (`src/servidor`) em execução no computador da rede, com broker MQTT 3.1.1 na porta 1883 e sem TLS. | Uso restrito à rede local de teste. A hospedagem definitiva ainda não foi decidida. |
| Dispositivo cadastrado | Dispositivo com id no formato `RC-NN` e a chave gerada pela administração no painel. | O servidor só aceita a chave emitida para aquele id (RF012). |
| Tópico e mensagem | Publicação periódica em `solaris/dispositivos/<id>/leituras`, com um JSON de cinco campos, a cada 30 s; o firmware também assina `solaris/dispositivos/<id>/confirmacao`. | O intervalo periódico mínimo é de 30 s (RN24). O botão pode antecipar uma publicação, com no mínimo 3 s entre envios. |
| Onde observar | Monitor Serial (dispositivo), terminal do servidor (conexão e registro) e consulta ao banco (leitura gravada). | O servidor registra, em cada mensagem aceita, `<id>: leitura registrada`. |

<p align="center">Fonte: Autoria própria, com base nos firmwares sprint-03_esp32_v03 e sprint-04_esp32_v04, no servidor do Solaris, na Seção 3.4.2 e nos registros de 30/11 (ct27-v04.md e ponta-a-ponta-v04.md).</p>

#### Casos de uso e de teste

&emsp;A Tabela 34 reúne os procedimentos e resultados documentados para o protótipo físico. Todos os casos partem da configuração da Tabela 33, e cada linha indica o que muda no ambiente e na ação. Os níveis seguem a RN02: confortável quando a temperatura está abaixo de 29 °C e a umidade é de 40% ou mais, atenção a partir de 29 °C ou com umidade abaixo de 40%, e grave a partir de 32 °C ou com umidade abaixo de 30%. Entre os fluxos nominais, CT23, CT24 e CT27 passaram, CT25 passou parcialmente, e CT26 e CT28 não foram executados porque o projeto foi encerrado. Entre as condições de falha dos CT29 a CT35, o CT30, o CT31 e o CT32 têm execução registrada: o CT30 e o CT32 passaram, o CT31 passou para a recusa da chave, com a conferência visual das telas pendente, e os CT29, CT33, CT34 e CT35 não foram executados, também por encerramento do projeto. A gravação da leitura com os mesmos valores enviados, prevista no CT28, foi conferida em outro formato no CT41 da Seção 3.4.4. A assinatura do tópico de confirmação está implementada no firmware e autorizada pelo servidor, e a entrega da mensagem à placa foi registrada no Monitor Serial em 30/11, com a versão sprint-04_esp32_v04. Os CT27, CT30, CT31 e CT32 executados em 30/11, já na Sprint 4, têm o resultado registrado nesta seção, junto da definição de cada caso, e a consolidação dos resultados da Sprint 4 fica na Seção 3.4.4.

<div align="center"><sub>Tabela 34 – Casos de teste do protótipo físico com MQTT e I2C</sub></div>

| CT | Configuração do ambiente | Ação do usuário | Resposta esperada do sistema | RF e RN | Resultado e evidência |
|---|---|---|---|---|---|
| CT23 | Configuração base (Tabela 33), com o servidor em execução e o ESP32 desligado. | Ligar o ESP32 pelo cabo USB e abrir o Monitor Serial a 115200 baud. | O Serial registra o início de cada componente, nesta ordem (`LCD 16x2 encontrado em 0x…`, `AHT10 inicializado em 0x38.` e `OLED encontrado em 0x…`), depois dois pares de linhas, em ordem que pode variar entre as execuções: `Wi-Fi conectado. IP: …` seguida de `Sincronizacao do relogio via NTP solicitada.`, e `Conectando ao broker MQTT <endereço>:1883` seguida de `Conectado ao broker MQTT.`. O terminal do servidor registra `<id> conectou`. | RF008 e RF012 | **Condição provocada:** ESP32 ligado com credencial válida e servidor no ar. **Resposta observada:** o Serial registrou `Conectado ao broker MQTT.` às 20:21:11, e o servidor registrou `RC-90 conectou` no mesmo instante. Passou para conexão Wi-Fi/MQTT com credencial válida. Evidências: [vídeo CT23](assets/prototipo-fisico/videos/CT-23.mp4), [trecho do Serial](outros/evidencias/prototipo-fisico/ct23-serial.txt) e [log do servidor](outros/evidencias/prototipo-fisico/ct23-ct24-servidor.txt). |
| CT24 | Configuração base, com o ESP32 conectado ao broker (CT23) e o AHT10 respondendo. | Manter o dispositivo ligado por pelo menos 2 min, sem alterar o ambiente, e registrar as linhas de publicação do Serial. | A cada 30 s o Serial mostra `MQTT publicado em solaris/dispositivos/<id>/leituras:` seguido de um JSON com `id`, `temperatura_c`, `umidade_pct`, `coletada_em` em ISO 8601 com fuso (`-03:00`) e `estado_operacional` igual a `em_operacao`. | RF009, RF010 e RF013; RN08 e RN24 | **Condição provocada:** dispositivo ligado por mais de 2 min, sem alterar o ambiente. **Resposta observada:** oito publicações entre 20:21:39 e 20:25:09, com `em_operacao`, e oito leituras do RC-90 registradas pelo servidor. Passou para publicação em operação e registro no servidor. Evidências: [vídeo CT24](assets/prototipo-fisico/videos/CT-24.mp4), [trecho do Serial](outros/evidencias/prototipo-fisico/ct24-serial.txt) e [log do servidor](outros/evidencias/prototipo-fisico/ct23-ct24-servidor.txt). |
| CT25 | Configuração base, com o ambiente em condição confortável (temperatura abaixo de 29 °C e umidade a partir de 40%) e o ESP32 publicando. | Comparar, no mesmo instante, o LCD, o OLED, o LED aceso e a última mensagem publicada no Serial. | O LCD e o OLED mostram temperatura e umidade compatíveis com a mensagem, considerando o arredondamento e o ciclo de leitura de 2 s, e o nível `CONFORTAVEL`. O LED verde fica aceso, e os outros dois, apagados. | RF004 e RF005; RN02 e RN03 | **Condição provocada:** ambiente confortável, com o ESP32 publicando. **Resposta observada:** o LCD mostrou `T:19.2C U:51%` e `CONFORTAVEL`, o OLED mostrou o estado confortável e o terminal registrou uma leitura do RC-90; os LEDs, o JSON completo e a simultaneidade não puderam ser conferidos. Passou em parte. O [vídeo atual do CT25](assets/prototipo-fisico/videos/CT-25.mp4) mostra LCD e OLED em estado confortável e o terminal com leitura registrada, mas não permite conferir todos os LEDs, o JSON completo e a simultaneidade. O [trecho do Monitor Serial](outros/evidencias/prototipo-fisico/ct25-serial.txt) pertence a uma execução anterior. |
| CT26 | Configuração base, com o ESP32 publicando e a umidade em 30% ou mais. | Aquecer o AHT10, por exemplo com ar morno, até a temperatura ficar entre 29 °C e 32 °C. | O LCD e o OLED mostram `ATENCAO`, o LED amarelo fica aceso sem piscar, e a mensagem publicada em seguida traz `temperatura_c` entre 29 e 32 e `em_operacao`. | RF004, RF005 e RF010; RN02 | Não executado: projeto encerrado. Sem evidência física. |
| CT27 | Configuração base, com o botão entre o GPIO 27 e o GND (na v04, entre o GPIO 27 e o 3V3), o broker conectado e pelo menos 3 s desde a publicação anterior. | Pressionar o botão uma vez, observar o Serial e o terminal do servidor e depois soltá-lo. | O Serial registra uma única mudança `Entrada booleana estabilizada: true (pressionada)` e, ao soltar, uma única mudança `false (solta)`, após 50 ms de estabilidade por software. O OLED mostra `ENTRADA: ON` e depois `ENTRADA: OFF`. O pressionamento solicita a publicação imediata da leitura no tópico próprio; o servidor a registra e publica a confirmação. Se recebida pela placa, a confirmação aparece no Serial e o OLED mostra `SRV:OK` por 60 s. | RF010; RN24 | **Condição provocada:** um aperto, dois apertos seguidos e o botão segurado. **Resposta observada:** um aperto gerou uma mudança `true`, uma `false` e uma publicação confirmada; dois apertos geraram duas publicações com 3 s entre elas; o botão segurado gerou uma só. Passou em 30/11, com a versão sprint-04_esp32_v04, em que o OLED não mostra `ENTRADA` nem `SRV:OK`; a conferência foi pelo Serial e pelo servidor. [Registro do resultado](outros/evidencias/prototipo-fisico/ct27-v04.md) e [vídeo adicional](assets/prototipo-fisico/videos/CT-27.mp4). O vídeo não comprova os testes de apertos repetidos, botão segurado ou reinício. |
| CT28 | Configuração base, com o terminal do servidor visível e o banco acessível. | Aguardar uma publicação do ESP32 (CT24) e consultar as leituras do dispositivo no banco. | O terminal do servidor registra `<id>: leitura registrada`. A consulta devolve a leitura com o id do dispositivo, a data e a hora da coleta, `em_operacao` e a temperatura e a umidade iguais às do Serial, com uma casa decimal. | RF010, RF012 e RF017; RN08 e RN10 | Não executado: projeto encerrado. Sem evidência física no formato previsto. Formato previsto: aguardar uma publicação do CT24 e consultar diretamente as leituras no banco. Formato executado em outro caso: no CT41 (Seção 3.4.4, Tabela 38), em 30/11, com a `sprint-04_esp32_v04`, três publicações foram gravadas e confirmadas, e o banco guarda 25,0 °C e 66,6%, 25,0 °C e 65,7%, e 24,9 °C e 65,4%, iguais ao Serial com uma casa decimal ([registro](outros/evidencias/prototipo-fisico/ponta-a-ponta-v04.md)). A exibição na interface foi registrada em outra execução: os CT36 a CT38 mostram no dashboard leituras gravadas em 02/12, e não as do CT41. |
| CT29 | Configuração base, com a rede Wi-Fi do `mqtt_config.h` desligada ou fora de alcance antes de ligar o dispositivo. | Ligar o ESP32 e observar por pelo menos 1 min; depois religar a rede e observar por mais 1 min. | Com a rede fora, o Serial registra `Tentando conectar ao Wi-Fi...` a cada 10 s, nada é publicado, e o LCD, o OLED e os LEDs continuam mostrando a leitura e o nível. Ao religar a rede, o Serial registra `Wi-Fi conectado. IP: …` e `Conectado ao broker MQTT.`, e as publicações recomeçam. As leituras do período sem rede não são reenviadas. | RF008; RN19 e RN20 | Não executado: projeto encerrado. Sem evidência física. |
| CT30 | Configuração base, com o Wi-Fi funcionando e o servidor do Solaris desligado. | Ligar o ESP32 e observar por pelo menos 30 s; depois ligar o servidor. | O Serial registra `Conectando ao broker MQTT <endereço>:1883` e `Falha MQTT, codigo: …` a cada 5 s, nada é publicado, e a medição e a exibição local continuam. Com o servidor no ar, o Serial registra `Conectado ao broker MQTT.` e as publicações começam. | RF010; RN19 e RN20 | **Condição provocada:** servidor desligado com o Wi-Fi funcionando e depois religado. **Resposta observada:** `Falha MQTT, codigo: -2` a cada 5 s, sem publicação e com a medição mantida; com o servidor no ar, `Conectado ao broker MQTT.` e publicações retomadas, sem reiniciar o ESP32. Passou. Vídeo [CT30](assets/prototipo-fisico/videos/CT-30.mp4) (Serial) e [registro do resultado](outros/evidencias/prototipo-fisico/ct30-resultado.md). Repetido em 30/11 com a versão sprint-04_esp32_v04, antes e depois da correção da pausa na conexão: passou. [Registro](outros/evidencias/prototipo-fisico/ponta-a-ponta-v04.md). |
| CT31 | Configuração base, com a chave do `mqtt_config.h` trocada por um texto qualquer, em um dispositivo cadastrado no painel. | Gravar o firmware, ligar o ESP32 e observar no máximo 3 tentativas de conexão, porque 10 recusas em 5 min bloqueiam o IP. | O ESP32 não conecta: o Serial registra `Falha MQTT, codigo: 4` ou `5`, o terminal do servidor registra `conexão recusada`, e nada é gravado no banco. A medição e a exibição local continuam. | RF012 | **Condição provocada:** chave do `mqtt_config.h` trocada por um texto qualquer. **Resposta observada:** três `conexão recusada` no servidor, `Falha MQTT, codigo: 4` no Serial e nenhuma leitura gravada. Passou para a recusa da chave, em 30/11, com a versão sprint-04_esp32_v04; a conferência visual das telas está pendente. O servidor foi desligado na terceira recusa, no lugar de desligar o ESP32. [Registro do resultado](outros/evidencias/prototipo-fisico/ponta-a-ponta-v04.md). |
| CT32 | Configuração base, com o ESP32 publicando. | Retirar o módulo AHT10 da protoboard, aguardar a próxima publicação e encaixá-lo de novo. Nesta montagem, soltar o fio do GPIO 22 desliga também o LCD. | O Serial registra `Falha na leitura do AHT10.` a cada ciclo de 2 s, o LCD mostra `T:--.-C U:--%` e `FALHA SENSOR`, o OLED mostra `Falha AHT10` (na v04, só o rosto de falha), e o LED amarelo pisca. A mensagem publicada traz `"temperatura_c":null`, `"umidade_pct":null` e `"estado_operacional":"falha_sensor"`, e o banco guarda a leitura com os dois valores nulos. Depois de encaixar o módulo, as leituras e as publicações normais voltam. | RF003 e RF013; RN01 e RN09 | **Condição provocada:** módulo AHT10 retirado da protoboard e depois recolocado. **Resposta observada:** falha no Serial a cada 2 s, `T:--.-C U:--%` e `FALHA SENSOR` no LCD, rosto de falha no OLED, LED amarelo piscando e duas publicações com valores nulos e `falha_sensor`, guardadas assim no banco; com o módulo de volta, as leituras voltaram sem reiniciar o ESP32. Passou em 30/11, com a versão sprint-04_esp32_v04; o tempo de retorno não foi medido. [Registro do resultado](outros/evidencias/prototipo-fisico/ponta-a-ponta-v04.md) e [foto](assets/prototipo-fisico/fotos/ct32-v04-falha-do-sensor.jpg). |
| CT33 | Configuração base, com a rede Wi-Fi sem acesso à internet (por exemplo, um ponto de acesso sem dados móveis) e o servidor alcançável. | Ligar o ESP32 e observar por 1 min. | O Wi-Fi e o broker conectam, mas o Serial registra `Publicacao MQTT aguardando sincronizacao do horario.` e nenhuma mensagem é publicada sem a data e a hora da coleta. A medição e a exibição local continuam. | RF009 e RF013; RN19 | Não executado: projeto encerrado. Sem evidência física. |
| CT34 | Firmware gravado sem o arquivo `mqtt_config.h` na pasta do `.ino`. | Ligar o ESP32 e observar o Serial. | O Serial registra uma vez `MQTT desativado: crie o mqtt_config.h (copie o mqtt_config.example.h).`. O dispositivo não procura rede nem publica, e o sensor, os displays e os LEDs funcionam normalmente. | RF008; RN19 | Não executado: projeto encerrado. Sem evidência física. |
| CT35 | Configuração base, com o ESP32 publicando. | Desconectar o LCD 16×2 da placa e aguardar até 5 s e a próxima publicação. | O Serial registra `LCD nao encontrado em 0x27 ou 0x3F.`, o OLED e os LEDs continuam funcionando, e as publicações a cada 30 s seguem com os mesmos campos. O firmware detecta a ausência do módulo no barramento I2C, mas não o mau funcionamento de um display conectado. | RF005 e RF010; RN19 | Não executado: projeto encerrado. Sem evidência física. |

<p align="center">Fonte: Autoria própria, com base nas Seções 3.3.1 e 3.3.2, no firmware da Sprint 3 e no servidor do Solaris.</p>

O CT24 registra a situação de sucesso pedida pelo artefato: com a configuração base, o dispositivo permaneceu ligado por mais de 2 min, publicou a cada 30 s e teve as mensagens recebidas e registradas pelo servidor. O CT32 registra uma situação de falha realmente executada: a retirada do AHT10 provocou a sinalização local de falha, duas mensagens com temperatura e umidade nulas, o armazenamento desses valores no banco e a recuperação sem reiniciar o ESP32 depois que o módulo foi recolocado. O CT29 não é usado como resultado, porque o desligamento e a recuperação do Wi-Fi não foram executados antes do encerramento do projeto. Assim, a documentação separa o procedimento planejado do comportamento observado na bancada. Nos casos executados, a última coluna da Tabela 34 traz a condição provocada e a resposta observada. Os testes de interface, com a leitura física, a perda de comunicação e a retomada mostradas no dashboard, estão nos CT36 a CT38 da Seção 3.4.4 (Tabela 37).

**Resultado do CT25.** O arquivo [`CT-25.mp4`](assets/prototipo-fisico/videos/CT-25.mp4) foi substituído por uma gravação de cerca de 18 s. Nela, o LCD mostra `T:19.2C U:51%` e `CONFORTAVEL`, o OLED mostra o estado confortável, o terminal registra uma leitura do `RC-90` e o Monitor Serial exibe leituras próximas de 19,2 °C e 51% de umidade. A gravação não permite identificar com segurança os três LEDs, ler o JSON publicado completo nem relacionar pelo horário a mensagem do servidor à leitura mostrada nos displays. A versão do firmware não foi confirmada pela gravação. **Passou em parte:** a exibição local e o registro no terminal aparecem, mas falta uma tomada que permita comparar as saídas e a publicação no mesmo instante.

O [trecho do Monitor Serial](outros/evidencias/prototipo-fisico/ct25-serial.txt) documenta uma execução anterior, com leituras próximas de 25,7 °C em 18/11/2026. Seus valores não são os da gravação atual e não devem ser usados como transcrição dela. A versão dessa execução anterior está registrada no próprio trecho. Para concluir o CT25, falta enquadrar LCD, OLED, LEDs e a mensagem publicada, com o horário legível, na mesma gravação.

**Resultado do CT30.** Executado na bancada com o firmware da Sprint 3 e o broker na rede do ESP32. Com o servidor desligado, o Serial registrou `Falha MQTT, codigo: -2` a cada 5 s, sem publicações, e a medição continuou. Com o servidor no ar, registrou `Conectado ao broker MQTT.` e as publicações foram retomadas, sem reinício do dispositivo. **Passou.** Evidência: vídeo [CT30](assets/prototipo-fisico/videos/CT-30.mp4) (Serial) e [registro do resultado](outros/evidencias/prototipo-fisico/ct30-resultado.md).

**Repetição do CT30 com a versão sprint-04_esp32_v04.** Em 30/11, o servidor foi desligado com o ESP32 publicando. O dispositivo continuou a medir e reconectou sem reiniciar, mas cada tentativa de conexão parava o laço por cerca de 3 s. Com a espera limitada a 1 s, o caso foi repetido no mesmo dia: as medições ficaram a cada 2 a 3 s, o LCD e os LEDs continuaram funcionando e três publicações foram confirmadas depois da volta do servidor. As leituras do período desligado não são reenviadas. **Passou.** Evidência: [registro do resultado](outros/evidencias/prototipo-fisico/ponta-a-ponta-v04.md).

**Resultado do CT31.** Executado em 30/11 com a versão sprint-04_esp32_v04 e a chave trocada por um texto qualquer. O servidor registrou três `conexão recusada`, o Serial mostrou `Falha MQTT, codigo: 4` e nenhuma leitura foi gravada. Para não chegar ao bloqueio do IP, o servidor foi desligado na terceira recusa. A conferência visual das telas está pendente. **Passou para a recusa da chave.** Evidência: [registro do resultado](outros/evidencias/prototipo-fisico/ponta-a-ponta-v04.md).

**Resultado do CT32.** Executado em 30/11 com a versão sprint-04_esp32_v04, retirando o módulo AHT10 da protoboard. O Serial registrou a falha a cada 2 s, o LCD mostrou `T:--.-C U:--%` e `FALHA SENSOR`, o OLED mostrou o rosto de falha e o LED amarelo piscou. Duas publicações saíram com os valores nulos e `falha_sensor`, e o banco as guardou assim. Com o módulo de volta, o dispositivo retomou as leituras sem reiniciar. **Passou.** Evidências: [registro do resultado](outros/evidencias/prototipo-fisico/ponta-a-ponta-v04.md) e [foto da falha](assets/prototipo-fisico/fotos/ct32-v04-falha-do-sensor.jpg).

**Resultado do CT27.** Executado em 30/11 com a versão sprint-04_esp32_v04 e o botão entre o GPIO 27 e o 3V3. Um aperto gerou uma mudança `true`, uma mudança `false` e uma publicação confirmada, dois apertos seguidos geraram duas publicações com 3 s entre elas, e o botão segurado gerou uma só. O botão do GPIO 14 reiniciou o ESP32 uma única vez a cada acionamento, também quando segurado, e o dispositivo voltou a publicar. O aperto do botão de reinício durante a inicialização não foi testado. **Passou.** Evidência: [registro do resultado](outros/evidencias/prototipo-fisico/ct27-v04.md). O [vídeo adicional do CT27](assets/prototipo-fisico/videos/CT-27.mp4), de cerca de 33 s, mostra um acionamento, o registro `true (pressionada)` no Serial, a solicitação de envio, a publicação MQTT, a confirmação recebida e depois `false (solta)`. O terminal também mostra leituras registradas para `RC-90`. O vídeo não comprova a pinagem, os 50 ms do filtro, os apertos repetidos, o botão segurado ou o reinício descritos no registro anterior. A versão do firmware desta gravação não foi confirmada.

**Resultado do CT23.** Executado na bancada com o firmware da Sprint 3, o broker na rede do ESP32 e o servidor no ar. Na execução limpa, o Serial registrou `Conectado ao broker MQTT.` às 20:21:11 (horário local), e o terminal do servidor registrou `RC-90 conectou` no mesmo instante. **Passou.** Evidências: vídeo `CT-23.mp4`, Serial (`ct23-serial.txt`) e log do servidor (`ct23-ct24-servidor.txt`). Na primeira execução, às 20:07, o dispositivo voltou a conectar depois de uma queda de energia às 20:08:39; a **Figura 23** mostra o terminal do servidor nesse período. Essa queda foi registrada como ocorrência e não altera o resultado da execução limpa.

<p align="center">Figura 23 – Terminal do servidor do Solaris durante a primeira execução do CT23 (18/11, a partir de 20:07 local): conexões e leituras do dispositivo RC-90, com a reconexão após a queda de energia às 20:08:39.</p>
<p align="center">
  <img src="assets/prototipo-fisico/fotos/ct23-terminal-servidor-primeira-execucao.png" width="100%" alt="Terminal do Windows com o log do servidor do Solaris: linhas de RC-90 conectou e RC-90 leitura registrada, com horários de novembro de 2026 em UTC">
</p>
<p align="center">Fonte: Registro dos autores (2026).</p>

**Resultado do CT24.** Na execução limpa, o Serial publicou oito vezes em `solaris/dispositivos/RC-90/leituras`, entre 20:21:39 e 20:25:09 (horário local), com `estado_operacional` igual a `em_operacao`. O servidor registrou oito leituras do RC-90, entre 20:21:40 e 20:25:09. **Passou.** Evidências: vídeo `CT-24.mp4`, Serial (`ct24-serial.txt`) e log do servidor (`ct23-ct24-servidor.txt`). Ressalva: na publicação das 20:23:09, o Monitor Serial não exibe a chave de abertura `{`; o servidor recebeu e registrou a leitura normalmente.

#### Situação por função

&emsp;A Tabela 35 resume, por função do protótipo, o que está implementado no firmware ou no servidor, o que foi testado e o que continua pendente, com base nos casos desta seção. A confirmação do servidor tem duas etapas distintas: a chegada da mensagem ao ESP32, registrada no Monitor Serial em 30/11 com a versão sprint-04_esp32_v04, e a indicação `SRV:OK` no OLED, que existe só na versão sprint-03_esp32_v03 e não foi observada na placa. Nas duas versões, o firmware considera confirmada qualquer mensagem do tópico de confirmação que contenha `registrada` ou `duplicada`, sem comparar o horário da coleta da confirmação com o da leitura publicada. A recusa de uma confirmação antiga, incompleta ou com conteúdo inadequado fica como pendência, sem caso de teste.

<div align="center"><sub>Tabela 35 – Situação por função do protótipo com MQTT e I2C</sub></div>

| Função | Implementada | Testada | Pendente |
|---|---|---|---|
| Conexão ao Wi-Fi e ao broker com chave válida | Sim, na v03 e na v04 | CT23 passou (v03) | Nenhuma |
| Publicação periódica a cada 30 s | Sim, na v03 e na v04 | CT24 passou (v03) | Nenhuma |
| Exibição local coerente com a publicação (LCD, OLED e LEDs) | Sim, na v03 e na v04 | CT25 passou em parte | Gravação com LCD, OLED, LEDs e mensagem publicada no mesmo instante |
| Nível de atenção nas saídas e na mensagem | Sim, na v03 e na v04 | CT26 não executado: projeto encerrado | Sem evidência física |
| Envio imediato pelo botão, com debounce por software de 50 ms | Sim, na v03 e na v04 | CT27 passou (v04, 30/11) | Filtro físico do botão: não será feito, por decisão do grupo |
| Chegada da confirmação do servidor ao ESP32 | Sim, na v03 e na v04 | Registrada no Monitor Serial em 30/11 (v04), nos CT27 e CT41 | Nenhuma |
| Indicação `SRV:OK` no OLED | Só na v03; a v04 não mostra | Não observada na placa | Indicação no display sem evidência física |
| Recusa de confirmação antiga, incompleta ou inadequada | Não: o firmware aceita qualquer mensagem com `registrada` ou `duplicada` | Sem caso de teste | Validação e teste da confirmação |
| Gravação da leitura com os valores enviados | Sim, no servidor | CT28 não executado: projeto encerrado; conferida no CT41 (v04, 30/11, Seção 3.4.4) | Consulta no formato previsto no CT28 |
| Exibição da leitura física no dashboard | Sim, no dashboard | CT36 e CT37 passaram com limitação e CT38 ficou parcial (Seção 3.4.4) | Ver a Tabela 37 |
| Reconexão depois de o servidor ficar fora | Sim, na v03 e na v04 | CT30 passou (v03 e v04) | Reenvio das leituras do período sem servidor: não implementado |
| Recusa da chave inválida | Sim, no servidor | CT31 passou para a recusa (v04) | Conferência visual das telas |
| Sinalização e publicação da falha do sensor | Sim, na v03 e na v04 | CT32 passou (v04) | Medição do tempo de retorno |
| Perda e volta do Wi-Fi, falta de internet, falta do `mqtt_config.h` e LCD desconectado | Sim, na v03 e na v04 | CT29, CT33, CT34 e CT35 não executados: projeto encerrado | Sem evidência física |

<p align="center">Fonte: Autoria própria, com base nas Tabelas 33 e 34, nos resultados desta seção, na Seção 3.4.4 e nos firmwares sprint-03_esp32_v03 e sprint-04_esp32_v04.</p>

### <a name="s3-4-4"></a>3.4.4. Protótipo Físico do Projeto (online) (sprint 4)

&emsp;Esta seção registra a integração do protótipo físico com o servidor e o dashboard usando leituras reais do dispositivo RC-90. Os casos CT36 a CT38 verificam a leitura física no painel, a indicação de ausência de comunicação e a atualização automática do dashboard; foram executados em 02/12/2026 e têm registros e capturas na pasta de evidências. O CT36 confirma no banco a amostra exibida na captura do painel e compara separadamente a foto do LCD com a amostra das 10:27. O Monitor Serial não estava disponível. Os CT39 e CT40 documentam, respectivamente, o reinício pelo botão do GPIO 14 e os pedidos repetidos de envio pelo GPIO 27; ambos foram executados em 30/11/2026, com evidências próprias. Os CT41 e CT42 tratam da leitura confirmada ao dispositivo e do alerta de dispositivo sem comunicação.

#### Configuração do ambiente

&emsp;A Tabela 36 reúne as condições usadas nos testes. A senha da rede, as credenciais do broker e os segredos do banco não são registrados neste documento nem nas capturas.

<div align="center"><sub>Tabela 36 – Configuração base dos casos de teste do protótipo físico online</sub></div>

| Item | Configuração necessária | Observação |
|---|---|---|
| Protótipo e firmware | ESP32 com o firmware `sprint-04_esp32_v04`, AHT10, LCD, OLED e LEDs; dispositivo cadastrado como `RC-90`. | A montagem física está documentada na Seção 3.4.2. |
| Rede e servidor | ESP32 e servidor do Solaris conectados à rede de teste; servidor e broker MQTT disponíveis. | Na execução registrada, a placa usou o hotspot de um celular. |
| Banco e dashboard | Dashboard aberto no modo de dados do banco, com dados simulados desativados e sessão de administração válida. | As capturas não expõem credenciais, endereço de rede ou chave do dispositivo. |
| Sensor | AHT10 conectado e respondendo, exceto quando a ação do CT indicar que o dispositivo foi desligado. | O ciclo de leitura do firmware é de 2 s e a publicação periódica é de 30 s. |
| Evidências | Registros em `outros/evidencias/prototipo-fisico/dashboard-257-leituras-reais.md` e capturas associadas. | Os horários indicados são locais, no fuso de Brasília. |

#### Casos de uso e de teste

&emsp;A Tabela 37 descreve os passos e resultados. Os resultados observados estão separados das respostas esperadas para que a documentação não trate um comportamento apenas previsto como se já tivesse sido comprovado.

<div align="center"><sub>Tabela 37 – Casos de teste do protótipo físico integrado ao dashboard</sub></div>

| CT | Configuração do ambiente | Ação do usuário | Resposta esperada do sistema | RF e RN | Resultado observado e evidência |
|---|---|---|---|---|---|
| CT36 | Configuração da Tabela 36, com o ESP32 conectado ao broker e o dashboard no modo banco. | Manter o protótipo publicando e consultar no dashboard a leitura mais recente do RC-90; comparar o horário com o banco e os valores com o LCD. | A leitura física deve ser gravada e exibida no dashboard com seu horário, estado atual e valores compatíveis com o LCD após arredondamento. O histórico deve incluir a leitura. | RF001, RF002, RF009, RF010, RF015 e RF017; RN01, RN05 e RN24. | **Passou:** a consulta somente de leitura ao banco encontrou 24,7 °C e 66,3% coletados e recebidos às 10:37:30 de 02/12. A Figura 25 mostra esses valores e “10:37” no cartão. No código, esse horário do cartão vem de `coletada_em`, formatado até o minuto; o cabeçalho “Atualizado às” usa `AGORA`, obtido do banco, e não indica recebimento nem horário de captura. A foto do LCD mostra outra amostra: 24,3 °C e 60% às 10:27, compatível com a leitura do banco desse horário, mas não é comparação simultânea com a captura das 10:37. O Monitor Serial não estava disponível. Evidência: [registro do teste](outros/evidencias/prototipo-fisico/dashboard-257-leituras-reais.md), [LCD da placa](outros/evidencias/prototipo-fisico/dashboard-257-lcd-da-placa.jpg), [detalhe do refúgio](outros/evidencias/prototipo-fisico/dashboard-257-detalhe-do-refugio.jpg) e consulta ao banco em 05/12/2026. Em 16/12/2026 o ensaio foi repetido com o Monitor Serial, o servidor, o painel, o app e o LCD ao mesmo tempo: a publicação das 18:06:27 (24,53 °C e 67,66%) aparece no Serial, com a confirmação do servidor, e no app como 24,5 °C e 68% às 18:06; o painel mostrou Confortável com a última leitura às 18:05, e a foto do protótipo mostra o LCD em 24,5 °C e 68% ao lado do painel. Evidência: [foto](<outros/evidencias/prototipo-fisico/teste-16-12-confortavel-painel-e-prototipo.jpg>), [Monitor Serial](outros/evidencias/prototipo-fisico/teste-16-12-serial.txt) e [log do servidor](outros/evidencias/prototipo-fisico/teste-16-12-servidor.txt). |
| CT37 | Configuração da Tabela 36, com o RC-90 online e uma leitura recente registrada. | Desligar a placa após a última publicação, aguardar cerca de 2 min e consultar o status do dispositivo e a última leitura no dashboard; depois religar a placa. | Sem novas mensagens, o dashboard deve indicar ausência de comunicação e marcar a última leitura como desatualizada, sem apresentá-la como atual. Depois de uma nova publicação, o estado deve voltar a online e a leitura deve voltar a ser atual. | RF015, RF018 e RF019; RN05, RN11 e RN24. | **Passou:** em 02/12, a ficha do RC-90 às 13:02 mostra ausência de comunicação e indica a última leitura das 13:00 como antiga. A [ficha após a retomada](outros/evidencias/prototipo-fisico/dashboard-257-dispositivo-rc90-online.jpg) mostra leitura recente às 13:04 e o [painel às 13:05](outros/evidencias/prototipo-fisico/dashboard-257-grafico-de-hoje.jpg) já mostra leitura atual. O [histórico do ensaio](#vinculo-ct37-e-ct42) vincula essas capturas ao desligamento usado no ensaio. O instante em que a placa foi religada não foi registrado em 02/12. Em 16/12/2026, com o cabo USB desligado, o painel mostrou Sem comunicação às 18:04, com a última leitura às 17:54 (o servidor registra a última leitura às 17:54:30). A placa religada conectou ao broker às 18:05:57, depois de 7 tentativas com código -2, e voltou a publicar às 18:06:27. O app, com a placa desligada, mostra Sem dado recente e a última leitura às 18:12. Evidência: [foto do painel](<outros/evidencias/prototipo-fisico/teste-16-12-sem-comunicacao-painel-e-prototipo.jpg>), [app](<outros/evidencias/prototipo-fisico/teste-16-12-app-confortavel-grave-e-sem-dado.jpg>), [Monitor Serial](outros/evidencias/prototipo-fisico/teste-16-12-serial.txt) e [log do servidor](outros/evidencias/prototipo-fisico/teste-16-12-servidor.txt). |
| CT38 | Configuração da Tabela 36, com o AHT10 enviando leituras periódicas e o dashboard aberto na ficha ou no histórico do RC-90. | Aproximar a mão do sensor para alterar a condição ao redor e acompanhar o painel por 10 min, sem recarregar manualmente a página. | As novas leituras devem chegar ao banco e atualizar automaticamente os valores e o horário no dashboard; o histórico deve refletir as novas amostras sem unir intervalos longos sem dados como se houvesse medição contínua. | RF001, RF002, RF015 e RF016; RN01, RN03 e RN24. | **Parcial:** a consulta ao banco confirma leituras variáveis no período, inclusive 24,7 °C e 66,3% às 10:37:30, e as capturas mostram valores e histórico. O registro relata mudança no painel sem recarga, mas as imagens estáticas não demonstram a sequência de atualização nem excluem recarga manual. A atualização sem recarregar a página também foi vista na apresentação ao SEMASA, sem captura. A resposta à mão próxima do sensor também é uma observação do executor, não isolada pelas evidências disponíveis. Em 16/12/2026, as leituras subiram de 24,5 °C (18:06) até um pico de 38,9 °C às 18:08:45: o painel mostrou 34,1 °C em Grave, o LCD 37,9 °C e o app 37,6 °C, cada um com o horário da sua leitura. As imagens ainda não provam que a tela se atualizou sem recarga manual. Evidência: [foto em Grave](<outros/evidencias/prototipo-fisico/teste-16-12-grave-painel-e-prototipo.jpg>), [app](outros/evidencias/prototipo-fisico/teste-16-12-app-confortavel-grave-e-sem-dado.jpg) e [Monitor Serial](outros/evidencias/prototipo-fisico/teste-16-12-serial.txt). Evidência de 02/12: [registro do teste](outros/evidencias/prototipo-fisico/dashboard-257-leituras-reais.md), [gráfico do histórico](outros/evidencias/prototipo-fisico/dashboard-257-historico-grafico.jpg), [gráfico de hoje](outros/evidencias/prototipo-fisico/dashboard-257-grafico-de-hoje.jpg) e consulta ao banco. |

#### Diagramas de sequência UML

&emsp;Os diagramas representam o fluxo esperado. No primeiro, o CT36 comprova a exibição de uma leitura do banco e o CT38 confirma a variação dos valores. A atualização sem recarga manual é relato do executor e foi vista na apresentação ao SEMASA. O segundo mostra como o painel deve sinalizar a interrupção e apresentar uma nova leitura quando a placa voltar. As notas marcam o que foi observado.

```mermaid
sequenceDiagram
    actor Operador
    participant ESP32
    participant Broker as Broker MQTT
    participant Servidor as Servidor Solaris
    participant Banco as Banco de dados
    participant Dashboard
    loop A cada publicação periódica
        ESP32->>Broker: Publica leitura do RC-90
        Broker->>Servidor: Entrega mensagem do tópico de leituras
        Servidor->>Servidor: Valida e processa a leitura
        Servidor->>Banco: Registra temperatura, umidade e horário
        Dashboard->>Banco: Atualiza dados do RC-90
        Banco-->>Dashboard: Leitura recente e histórico
        Dashboard-->>Operador: Exibe valores, horário e status
    end
    Note over Dashboard: CT36 tem captura da amostra atual. CT38 não tem captura da sequência sem recarga, vista na apresentação ao SEMASA.
```

```mermaid
sequenceDiagram
    actor Operador
    participant ESP32
    participant Broker as Broker MQTT
    participant Servidor as Servidor Solaris
    participant Banco as Banco de dados
    participant Dashboard
    Operador->>ESP32: Desliga a placa após a última publicação
    Note over ESP32,Banco: Sem a placa ligada, não chegam novas leituras
    Dashboard->>Banco: Obtém a última leitura registrada
    Dashboard->>Dashboard: Compara a idade da leitura com a regra de atualização
    Dashboard-->>Operador: Exibe sem comunicação e leitura desatualizada
    Note over Dashboard: A captura das 13:02 registra a interrupção.
    Operador->>ESP32: Religa a placa
    Note over ESP32: Instante do religamento não registrado.
    ESP32->>Broker: Retoma a publicação periódica
    Broker->>Servidor: Entrega a nova leitura
    Servidor->>Banco: Registra a leitura recebida
    Dashboard->>Banco: Atualiza os dados do RC-90
    Banco-->>Dashboard: Nova leitura
    Dashboard-->>Operador: Exibe dispositivo online e leitura atual
    Note over Dashboard: A ficha das 13:04 registra leitura recente. A captura das 13:05 mostra leitura atual.
```

#### Registros visuais dos testes

&emsp;A Figura 24 registra as saídas locais da placa durante a integração com o dashboard. As Figuras 25 e 26 mostram, respectivamente, os dados físicos atuais no painel e o estado após a interrupção da placa. A Figura 27 complementa o CT38 com o histórico de leituras.

<p align="center"><sub>Figura 24 – LCD, OLED e LED verde do protótipo durante o registro de uma leitura física.</sub></p>
<p align="center"><img src="outros/evidencias/prototipo-fisico/dashboard-257-lcd-da-placa.jpg" width="80%" alt="Placa física com leitura do AHT10 no LCD, emoji de conforto no OLED e LED verde aceso"></p>
<p align="center"><sub>Fonte: Registro do ensaio de integração com leituras físicas (2026).</sub></p>

<p align="center"><sub>Figura 25 – Dashboard com os dados atuais do refúgio RC-90 recebidos do protótipo físico.</sub></p>
<p align="center"><img src="outros/evidencias/prototipo-fisico/dashboard-257-detalhe-do-refugio.jpg" width="80%" alt="Detalhe do refúgio RC-90 no dashboard com nível, temperatura, umidade e horário da última leitura"></p>
<p align="center"><sub>Fonte: Registro do ensaio de integração com leituras físicas (2026).</sub></p>

<p align="center"><sub>Figura 26 – Dashboard com ausência de comunicação e leitura desatualizada no CT37. O cartão inferior mostra uma versão anterior do diagnóstico.</sub></p>
<p align="center"><img src="outros/evidencias/prototipo-fisico/dashboard-257-dispositivo-sem-comunicacao.jpg" width="80%" alt="Ficha do RC-90 no dashboard com status sem comunicação e última leitura desatualizada"></p>
<p align="center"><sub>Fonte: Registro do ensaio de integração com leituras físicas (2026).</sub></p>

<p align="center"><sub>Figura 27 – Histórico de leituras físicas do RC-90 no dashboard, com lacunas nos períodos sem publicação.</sub></p>
<p align="center"><img src="outros/evidencias/prototipo-fisico/dashboard-257-historico-grafico.jpg" width="80%" alt="Gráfico de histórico do RC-90 no dashboard com leituras reais e intervalos sem dados"></p>
<p align="center"><sub>Fonte: Registro do ensaio de integração com leituras físicas (2026).</sub></p>

&emsp;As imagens e os registros complementares estão em [leituras reais no dashboard](outros/evidencias/prototipo-fisico/dashboard-257-leituras-reais.md). O CT36 não foi comparado com o Monitor Serial, e as capturas feitas após 13:00 foram produzidas no painel de pré-visualização em formato estreito; esses limites permanecem declarados no registro da execução.

<a id="vinculo-ct37-e-ct42"></a>

&emsp;O [registro das leituras reais no dashboard](outros/evidencias/prototipo-fisico/dashboard-257-leituras-reais.md) reúne as capturas da interrupção e da retomada do RC-90 e indica a última leitura às 13:00:15. O [relato do chamado #19](outros/evidencias/alerta/teste-alerta-automatico-2026-12-02.md) registra a última mensagem às 13:00:15,8, a abertura do chamado às 13:02 e a primeira leitura recebida na volta às 13:04:38,0. Esses registros identificam o mesmo ensaio de 02/12/2026. O log bruto disponível cobre a medição do chamado #17. Os segundos da retomada do #19 vêm do relato, e a hora exata do religamento não foi registrada.

#### Casos de teste dos botões de envio e de reinício

&emsp;Os dois botões da placa são as entradas booleanas do protótipo. O botão do GPIO 27 pede o envio imediato da leitura, e o botão do GPIO 14 reinicia o ESP32, para que a manutenção recupere o dispositivo no local sem desligar a alimentação. O CT27 da Seção 3.4.3 cobre um aperto simples do botão de envio. Os casos CT39 e CT40 continuam a numeração dos casos de teste e tratam do reinício pelo botão e de situações que uma pessoa provoca sem querer, como apertar o botão de envio várias vezes seguidas ou segurar um dos botões.

&emsp;Os dois casos partem da configuração base da Seção 3.4.3 (Tabela 33), com três mudanças. O firmware é o sprint-04_esp32_v04, os dois botões ficam ligados entre o pino e o 3V3 (o de envio no GPIO 27 e o de reinício no GPIO 14), e o dispositivo é o RC-90, publicando no servidor do grupo em uma rede local de teste. Os dois foram executados em 30/11/2026, junto com o CT27, e o Monitor Serial e o terminal do servidor foram gravados no [registro do teste dos botões](outros/evidencias/prototipo-fisico/ct27-v04.md). Os horários citados são os do Monitor Serial, no horário de Brasília.

##### CT39, reinício pelo botão

&emsp;O CT39 verifica o reinício pelo botão (RF034 e RN33). A ação é pressionar o botão do GPIO 14 uma vez e, depois, segurá-lo por 5 s. A resposta esperada é um único reinício em cada caso, com a linha *Botao de reset pressionado; reiniciando o ESP32.* no Monitor Serial, a nova conexão ao Wi-Fi e ao broker e a volta das publicações, sem nenhuma ação na plataforma. O botão segurado é o fluxo de falha. Ao religar, o firmware lê o botão já pressionado como estado inicial e não o trata como um novo aperto, e por isso a placa não entra em uma sequência de reinícios.

&emsp;O diagrama mostra o fluxo esperado do CT39, com o botão segurado como alternativa. O Serial registra os reinícios, a reconexão e a confirmação. O tempo do aperto vem do relato do executor.

```mermaid
sequenceDiagram
    actor Tecnico as Técnico de manutenção
    participant Botao as Botão de reinício (GPIO 14)
    participant ESP32
    participant Broker as Broker MQTT
    participant Servidor as Servidor Solaris
    participant Banco as Banco de dados
    Tecnico->>Botao: Pressiona o botão
    Botao->>ESP32: Nível alto no GPIO 14
    ESP32->>ESP32: Confirma o aperto depois de 50 ms estáveis
    ESP32->>ESP32: Registra o reinício no Monitor Serial e reinicia por software
    opt Botão ainda pressionado quando a placa liga
        ESP32->>ESP32: Lê o botão pressionado como estado inicial e não reinicia de novo
    end
    ESP32->>ESP32: Conecta ao Wi-Fi
    ESP32->>Broker: Conecta com o id e a chave do RC-90
    Broker-->>ESP32: Conexão aceita
    ESP32->>Broker: Assina o tópico de confirmação
    Note over ESP32: A primeira publicação sai ao completar 30 s desde que a placa ligou
    ESP32->>Broker: Publica a leitura
    Broker->>Servidor: Entrega a leitura
    Servidor->>Banco: Grava a leitura
    Servidor->>Broker: Publica a situação registrada
    Broker-->>ESP32: Confirmação da leitura
```

&emsp;O caso passou. No aperto das 15:35:26, o ESP32 reiniciou uma vez, reconectou ao broker às 15:35:29 e teve a primeira leitura depois do reinício confirmada pelo servidor às 15:35:58. Com o botão segurado a partir das 15:36:19, houve um único reinício, a reconexão às 15:36:23 e a confirmação às 15:36:54. Nas duas execuções, a placa voltou a publicar entre 32 s e 35 s depois do aperto, porque a primeira publicação espera o intervalo periódico de 30 s.

##### CT40, uso repetido do botão de envio

&emsp;O CT40 verifica o botão de envio quando a pessoa aperta duas vezes em menos de 1 s ou segura o botão por 5 s (RF010, RN24 e RN33). A resposta esperada é que cada aperto confirmado depois de 50 ms estáveis gere um pedido de envio, que duas publicações fiquem separadas por pelo menos 3 s e que o botão segurado gere uma só publicação. Esse intervalo protege o servidor, que aceita até 20 mensagens por minuto de cada dispositivo. O segundo aperto antes dos 3 s é o fluxo de falha. Nesse caso, o pedido fica guardado, e a publicação sai assim que o intervalo termina, sem perder o pedido e sem passar do limite.

&emsp;O diagrama mostra o fluxo esperado do CT40, com o aperto antes dos 3 s e o botão segurado como alternativas. O Serial registra os acionamentos e os envios. A forma de acionar e o tempo do aperto vêm do relato do executor.

```mermaid
sequenceDiagram
    actor Pessoa as Pessoa no refúgio
    participant Botao as Botão de envio (GPIO 27)
    participant ESP32
    participant Broker as Broker MQTT
    participant Servidor as Servidor Solaris
    participant Banco as Banco de dados
    Pessoa->>Botao: Aperta o botão
    Botao->>ESP32: Nível alto no GPIO 27
    ESP32->>ESP32: Confirma o aperto depois de 50 ms estáveis e guarda o pedido de envio
    alt Já passaram 3 s desde a publicação anterior
        ESP32->>Broker: Publica a leitura na hora
    else Aperto antes de completar 3 s
        ESP32->>ESP32: Mantém o pedido guardado até completar 3 s
        ESP32->>Broker: Publica a leitura ao fim do intervalo
    end
    Broker->>Servidor: Entrega a leitura
    Servidor->>Banco: Grava a leitura
    Servidor->>Broker: Publica a situação registrada
    Broker-->>ESP32: Confirmação da leitura
    opt Botão segurado por 5 s
        Pessoa->>Botao: Mantém o botão pressionado
        ESP32->>ESP32: Não gera outro pedido até o botão ser solto e apertado de novo
    end
```

&emsp;O caso passou. Os apertos das 15:34:43 e das 15:34:44 geraram duas mudanças de cada tipo e duas publicações, com coleta às 15:34:43 e às 15:34:46, ambas confirmadas pelo servidor. Com o botão segurado das 15:35:06 às 15:35:12, saiu uma única publicação, também confirmada. As leituras publicadas foram conferidas no banco.

##### Conclusões preliminares dos botões

&emsp;Os dois botões responderam uma única vez a cada aperto, também quando a pessoa apertou seguidas vezes ou segurou o botão. O botão de envio não passou do limite de mensagens do servidor, e o botão de reinício recuperou o dispositivo no local, que voltou a publicar entre 32 s e 35 s depois, com a mesma configuração. Dois casos ainda não foram verificados: o aperto do botão de reinício enquanto a placa liga e o aperto do botão de envio durante a pausa de uma tentativa de conexão sem resposta do broker.


#### Casos de teste de MQTT e dashboard

&emsp;Os casos CT41 e CT42 acompanham uma leitura e uma falha de comunicação pela parte de rede do protótipo. O CT41 é o fluxo de sucesso, em que a leitura publicada é gravada e confirmada ao dispositivo. O CT42 é o fluxo de falha, em que o dispositivo para de se comunicar e a plataforma abre um chamado e aciona os canais de aviso (RF018, RF019, RF035 e RN34). Os dois partem da configuração base da Seção 3.4.3 (Tabela 33), com o firmware sprint-04_esp32_v04, o dispositivo RC-90 publicando a cada 30 s e o servidor do grupo em uma rede local de teste. Os horários são de Brasília. A Tabela 38 descreve os dois casos, e os resultados esperados foram escritos antes de cada execução.

<div align="center"><sub>Tabela 38 – Casos de teste de MQTT e dashboard</sub></div>

| CT | Configuração do ambiente | Ação do usuário | Resposta esperada do sistema | RF e RN | Resultado e evidência |
|---|---|---|---|---|---|
| CT41 | Configuração base, com o servidor no ar e o Monitor Serial aberto. Executado em 30/11/2026. | Ligar o ESP32 e deixá-lo publicar pelo menos três vezes. | Para cada publicação, o Serial registra o envio e a confirmação com a situação *registrada*, o servidor registra a leitura, e o banco a guarda com os mesmos valores, com uma casa decimal. | RF009, RF010, RF012 e RF017; RN08 e RN24 | **Passou.** As três publicações (10:45:31, 10:46:02 e 10:46:32) foram confirmadas, e o banco guarda 25,0 °C e 66,6%, 25,0 °C e 65,7%, e 24,9 °C e 65,4%. [Registro](outros/evidencias/prototipo-fisico/ponta-a-ponta-v04.md), [Serial](outros/evidencias/prototipo-fisico/e2e-v04-sucesso-ct30-serial.txt) e [servidor](outros/evidencias/prototipo-fisico/e2e-v04-sucesso-ct30-servidor.txt). |
| CT42 | Configuração base, com o RC-90 online, intervalo de envio cadastrado de 60 s, e-mail e push configurados no servidor e o painel no modo banco. Executado em 02/12/2026. | Desligar a placa, acompanhar a tela Manutenção e o celular e depois religar a placa. | De 2 min a 2 min 15 s depois da última mensagem, o servidor abre um chamado do módulo Wi-Fi e envia um e-mail e um push, sem repetir. O chamado aparece no painel com prioridade alta e é encerrado em até 15 s depois da primeira leitura da volta. | RF018, RF019 e RF035; RN11, RN17 e RN34 | **Parcial. Primeira medição, chamado #17:** o [log do servidor](outros/evidencias/alerta/alerta-servidor-2026-12-02.txt) registra a abertura após 2 min 1,6 s, o aceite HTTP 200 de e-mail e push e o encerramento 11,5 s após a primeira leitura da volta. **Segunda medição, chamado #19:** as Figuras 28 e 29 mostram o chamado de prioridade alta aberto às 13:02 e a lista vazia às 13:04. Os valores de 2 min 10 s para abrir, 2,8 s para fechar e o aceite HTTP 200 constam no [relato do chamado #19](outros/evidencias/alerta/teste-alerta-automatico-2026-12-02.md). A chegada das notificações ao celular foi relatada na primeira medição. A entrega no aparelho não foi capturada. |

<p align="center">Fonte: Autoria própria, com base nos registros das execuções de 30/11 e 02/12/2026.</p>

&emsp;O primeiro diagrama mostra o fluxo esperado do CT41. Os registros do Serial, do servidor e do banco comprovam as três publicações e as respectivas confirmações.

```mermaid
sequenceDiagram
    participant ESP32
    participant Broker as Broker MQTT
    participant Servidor as Servidor Solaris
    participant Banco as Banco de dados
    ESP32->>Broker: Conecta com o id e a chave do RC-90
    Broker-->>ESP32: Conexão aceita
    ESP32->>Broker: Assina o tópico de confirmação
    loop A cada 30 s
        ESP32->>Broker: Publica a leitura
        Broker->>Servidor: Entrega a leitura
        Servidor->>Banco: Grava a leitura
        Banco-->>Servidor: Leitura gravada
        Servidor->>Broker: Publica a situação registrada
        Broker-->>ESP32: Confirmação da leitura
    end
```

&emsp;O segundo diagrama mostra o fluxo esperado do CT42. As notas distinguem o que o log do chamado #17 documenta e o que as Figuras 28 e 29 mostram para o chamado #19.

```mermaid
sequenceDiagram
    actor Gestora
    participant ESP32
    participant Broker as Broker MQTT
    participant Servidor as Servidor Solaris
    participant Banco as Banco de dados
    participant Dashboard
    participant Avisos as E-mail e push
    Note over ESP32: Placa desligada, nada é publicado
    Servidor->>Banco: Consulta o status dos dispositivos
    Banco-->>Servidor: RC-90 sem comunicação
    Servidor->>Banco: Abre o chamado do módulo Wi-Fi
    Servidor->>Avisos: Envia um e-mail e um push
    Avisos-->>Servidor: Devolve o resultado do envio
    Note over Servidor,Avisos: HTTP 200 no log do chamado #17. Recebimento no celular relatado pelo executor.
    Gestora->>Dashboard: Abre a tela Manutenção
    Dashboard->>Banco: Consulta os chamados abertos
    Banco-->>Dashboard: Chamado com prioridade alta
    Dashboard-->>Gestora: Exibe o chamado
    Note over ESP32: Placa religada
    ESP32->>Broker: Volta a publicar a leitura
    Broker->>Servidor: Entrega a leitura
    Servidor->>Banco: Grava a leitura
    Servidor->>Banco: Consulta o status e encerra o chamado na verificação seguinte
    Dashboard->>Banco: Atualiza os chamados
    Banco-->>Dashboard: Nenhum chamado aberto
    Dashboard-->>Gestora: Retira o chamado da lista
    Note over Dashboard: Figuras 28 e 29 mostram o chamado #19 aberto e a lista vazia após a volta.
```

&emsp;A Figura 28 mostra o chamado aberto na tela Manutenção durante a falha, e a Figura 29, a mesma tela depois da volta da placa.

<p align="center">Figura 28 – Tela Manutenção com o chamado automático de dispositivo sem comunicação (CT42)</p>
<p align="center"><img src="outros/evidencias/alerta/dashboard-256-manutencao-alerta-ativo.jpg" width="60%" alt="Tela Manutenção com o chamado 19, prioridade alta, do RC-90 sem comunicação, componente módulo Wi-Fi"></p>
<p align="center">Fonte: Registro dos autores (2026).</p>

<p align="center">Figura 29 – Tela Manutenção sem chamados abertos depois da volta do dispositivo (CT42)</p>
<p align="center"><img src="outros/evidencias/alerta/dashboard-256-manutencao-sem-chamados.jpg" width="60%" alt="Tela Manutenção com zero chamados abertos e zero de prioridade alta, atualizada às 13:04"></p>
<p align="center">Fonte: Registro dos autores (2026).</p>

##### Conclusões preliminares de MQTT e dashboard

&emsp;O CT41 comprovou a gravação da leitura e o retorno da confirmação à placa. No CT42, o log do chamado #17 registra a abertura, o encerramento e o aceite dos serviços de e-mail e push. Para o chamado #19, as capturas mostram a abertura e a lista vazia após o encerramento. A entrega das notificações ao celular foi relatada e não foi capturada. O mesmo alerta também foi exercitado para a falha do sensor, com um único aviso para cinco publicações seguidas com falha.

&emsp;A indisponibilidade do servidor foi provocada no reteste CT30-R, com a versão v04. A anotação manual no registro do servidor indica o desligamento às 12:47:38 e o religamento às 12:49:17. O [Monitor Serial](outros/evidencias/prototipo-fisico/ct30-v04-reteste-serial.txt), porém, já mostra uma tentativa de conexão às 12:47:35 e a primeira falha às 12:47:36; por isso, os registros não permitem determinar o segundo exato do desligamento. Durante a interrupção, a placa continuou medindo, mas não publicou leituras. Depois, reconectou sem reiniciar e teve três leituras confirmadas; o [registro do servidor](outros/evidencias/prototipo-fisico/ct30-v04-reteste-servidor.txt) mostra as publicações antes e depois da interrupção. O [relato do ensaio](outros/evidencias/prototipo-fisico/ponta-a-ponta-v04.md) informa que o banco não recebeu leituras durante a queda, porque o firmware não guarda uma fila para reenvio. O Serial marca os displays como desligados na maior parte desse intervalo, conforme o controle de presença, e registra momentos em que eles foram ligados. O executor relatou que o LCD e os LEDs continuaram funcionais, mas não há captura simultânea das telas e do Monitor Serial para confirmar visualmente esse comportamento.

&emsp;Os limites permanecem: a notificação push pode atrasar no navegador, e o alerta só dispara enquanto o computador do servidor está acordado, sem avisar depois o que mudou enquanto ele esteve desligado. O dispositivo não reenvia as leituras feitas com o servidor fora do ar, que se perdem; o servidor ainda roda em um computador da rede local, sem TLS; e as capturas do painel foram feitas em uma janela estreita. Um novo ensaio deve mostrar Monitor Serial e telas no mesmo intervalo da falha e da retomada para registrar visualmente o comportamento local e a recuperação da plataforma.

### <a name="s3-4-5"></a>3.4.5. Protótipo Final do Projeto (sprint 5)	

&emsp;Esta seção apresenta o protótipo na versão final. Ela começa pelos pontos que os professores levantaram sobre o protótipo nas Sprints 3 e 4, para mostrar o que já foi respondido e o que ainda falta. A Tabela 39 traz cada ponto, a entrega em que ele foi feito, a situação em 15/12/2026 e onde está a resposta. "Atendido" quer dizer que há registro; "parcial", que o registro cobre só uma parte; e "pendente", que ainda não há registro. Os pontos que dependem de nova montagem ou de novo ensaio na placa não foram atendidos na Sprint 5, porque a montagem final estava sendo soldada e não houve tempo para ajustar e testar. Cada um traz o motivo e a melhoria futura, que alimenta as recomendações da Seção 5.

<p align="center">Tabela 39 – Pontos dos professores sobre o protótipo e situação de cada um</p>

| Ponto levantado | Origem | Situação | Resposta ou o que falta |
|---|---|---|---|
| Implementar o filtro físico do botão e documentar a montagem | Sprint 3 | Pendente | A montagem final não tem filtro físico nos botões, e não houve tempo para acrescentá-lo. O firmware faz só o filtro por software de 50 ms (RN33). Melhoria futura: filtro RC no pino de cada botão, com teste e registro da montagem. |
| Mostrar a confirmação saindo do servidor, chegando ao ESP32 e mudando o display | Sprint 3 | Parcial | O CT41 registra a confirmação chegando à placa, pelo Monitor Serial (Seção 3.4.4), e o Diagrama 1 mostra o fluxo. Na v04, o OLED não mostra a confirmação, e a indicação no display não entra na versão entregue, por falta de tempo para gravar e testar na placa. Melhoria futura: mostrar no OLED que o servidor gravou a última leitura. |
| Não aceitar confirmação antiga, incompleta ou inadequada como sucesso de uma nova leitura | Sprint 3 | Pendente | A v04 aceita qualquer mensagem com "registrada" ou "duplicada", sem conferir a qual leitura ela se refere (Diagrama 1), e isso não foi corrigido na Sprint 5, pelo mesmo motivo. Melhoria futura: aceitar a confirmação só com o mesmo horário da leitura enviada, que o servidor já devolve. |
| Completar os testes de interface, perda de comunicação e recuperação, com a condição provocada e a resposta observada | Sprint 3 | Parcial | CT30 (servidor desligado) passou. CT37 (dispositivo sem comunicação) passou em 16/12, com Serial e log do servidor, e o CT42 (chamado e avisos) está parcial (Seção 3.4.4). O Diagrama 3 mostra o chamado e os avisos, e o Diagrama 2, como o painel sinaliza a perda de comunicação. |
| Verificar se a leitura gravada é a enviada e mostrar o resultado na interface | Sprint 3 | Atendido | O CT41 registra três publicações gravadas e confirmadas, e o CT36, em 16/12, a mesma leitura no Monitor Serial, no log do servidor, no painel e no app. A conferência no banco, em 16/12, também bateu com a leitura enviada (Seção 3.4.4). |
| Manter a documentação e os resultados separando o que foi implementado, testado e o que está pendente | Sprint 3 | Atendido | Tabelas de casos de teste com o resultado de cada um (Seções 3.4.3 e 3.4.4) e Matriz de Rastreabilidade (Seção 3.3.4). |
| Capturar o Monitor Serial e as telas no mesmo ensaio | Sprint 4 | Atendido | Em 16/12/2026 o Monitor Serial, o log do servidor, o LCD, o OLED, o painel e o app foram registrados no mesmo ensaio, em Confortável, Grave e Sem comunicação ([Serial](outros/evidencias/prototipo-fisico/teste-16-12-serial.txt), [servidor](outros/evidencias/prototipo-fisico/teste-16-12-servidor.txt) e fotos). A atualização do painel sem recarregar a página foi vista na apresentação ao SEMASA, e não tem registro em captura. |
| Provocar a indisponibilidade do servidor e mostrar o que se perde e o que se recupera | Sprint 4 | Pendente | O CT30 mostra o dispositivo seguindo sozinho com o servidor desligado e conectando quando ele volta, mas não a lacuna no banco e no painel, e não houve novo ensaio na Sprint 5. Sem fila no dispositivo, as leituras feitas com o servidor fora do ar se perdem (Diagrama 1). Melhoria futura: derrubar o servidor com o dispositivo publicando e registrar o que se perde e o que volta. |

<p align="center">Fonte: Autoria própria (2026), com base nas devolutivas dos professores às Sprints 3 e 4.</p>

&emsp;As Figuras 30 a 34 mostram o dashboard e o app na versão final, com os dados do banco, em 15/12/2026. O refúgio de teste (RC-90) aparece sem comunicação porque o dispositivo não envia leitura desde 04/12/2026, e por isso o painel não mostra nível. Por esse motivo a tela de Manutenção não tem chamado aberto: o servidor abre o chamado automático só quando vê o status mudar enquanto está ligado. O chamado aberto e encerrado está nas Figuras 28 e 29 (CT42).

<div align="center">
  <sub>Figura 30 – Dashboard, visão geral dos refúgios, com o refúgio de teste sem comunicação.</sub><br>
  <img src="assets/dashboard/dashboard-final-visao-geral.jpg" width="100%" alt="Visão geral do dashboard com o refúgio de teste sem comunicação"><br>
  <sup>Fonte: Autoria própria (2026).</sup>
</div>

<div align="center">
  <sub>Figura 31 – Dashboard, detalhe do refúgio de teste: sem nível, aviso de sem comunicação e última leitura válida com a data.</sub><br>
  <img src="assets/dashboard/dashboard-final-detalhe-refugio.jpg" width="100%" alt="Detalhe do refúgio de teste no dashboard, sem nível e com a última leitura válida de 04/12"><br>
  <sup>Fonte: Autoria própria (2026).</sup>
</div>

<div align="center">
  <sub>Figura 32 – Dashboard, histórico de 30 dias, com a lacuna da falha de sensor.</sub><br>
  <img src="assets/dashboard/dashboard-final-historico.jpg" width="100%" alt="Histórico de 30 dias do refúgio de teste no dashboard, com o aviso da falha de sensor"><br>
  <sup>Fonte: Autoria própria (2026).</sup>
</div>

<div align="center">
  <sub>Figura 33 – App, lista de refúgios próximos, com o refúgio sem comunicação e a data da última leitura.</sub><br>
  <img src="assets/app/app-final-lista-de-refugios.jpg" width="35%" alt="Tela do app com o mapa e a lista de refúgios, com o refúgio de teste sem comunicação"><br>
  <sup>Fonte: Autoria própria (2026).</sup>
</div>

<div align="center">
  <sub>Figura 34 – App, detalhe do refúgio sem dado recente, com a data da última leitura.</sub><br>
  <img src="assets/app/app-final-detalhe-refugio.jpg" width="35%" alt="Detalhe do refúgio no app, sem dado recente e sem nível"><br>
  <sup>Fonte: Autoria própria (2026).</sup>
</div>

&emsp;As Figuras 35 e 36 mostram o protótipo físico na versão final do programa. A Figura 35 é a montagem de bancada ligada, com o programa v04. A Figura 36 é o case de MDF em montagem, em 15/12/2026: é o registro disponível até a entrega, e o case finalizado não está documentado aqui.

<div align="center">
  <sub>Figura 35 – Montagem de bancada ligada, com o programa v04: LCD com `T:24.3C U:60%` e `CONFORTAVEL`, OLED só com o rosto sorrindo e LED verde aceso.</sub><br>
  <img src="assets/prototipo-fisico/fotos/prototipo-fisico-confortavel-v04.jpg" width="80%" alt="Montagem de bancada com o LCD mostrando T:24.3C U:60% e CONFORTAVEL, o OLED com rosto sorrindo e o LED verde aceso"><br>
  <sup>Fonte: Registro dos autores (2026).</sup>
</div>

<div align="center">
  <sub>Figura 36 – Case de MDF em montagem (15/12/2026), ainda não finalizado.</sub><br>
  <img src="assets/prototipo-fisico/case/case-em-montagem-vista-angulada.jpg" width="40%" alt="Case de MDF em montagem, visto em ângulo, com as aberturas da frente e do topo"><br>
  <sup>Fonte: Registro dos autores (2026).</sup>
</div>

#### Diagramas de sequência das situações de uso finais

&emsp;Os três diagramas a seguir mostram as situações de uso do protótipo final e seguem o código do firmware v05 (`src/firmware/versoes/sprint-05_esp32_v05`), que tem o mesmo envio, a mesma confirmação e o mesmo alerta da v04, e do servidor (`src/servidor`). A v04 recebeu em 15/12/2026 uma salvaguarda de presença (sem eco do sensor por 30 s, as telas ligam; o ECHO passou a `INPUT_PULLDOWN`). Ela não muda o envio, a confirmação nem o alerta, e por isso não aparece nos diagramas. As evidências de 30/11 e 02/12 não registram se a placa já tinha essa alteração. Cada caminho de falha aparece em um fragmento `alt`. O Diagrama 1 mostra o envio da leitura e a confirmação do servidor. O Diagrama 2 mostra como o dashboard e o app exibem o estado de um refúgio. O Diagrama 3 mostra o alerta de manutenção. Os diagramas descrevem o comportamento do código, e não o resultado de um ensaio: o resultado de cada caso está nas Seções 3.4.3 e 3.4.4, e o que depende de ensaio ainda não feito está na Tabela 39.

&emsp;**Diagrama 1 – Envio da leitura e confirmação do servidor.** A placa conecta com o identificador do dispositivo e a chave emitida pelo SEMASA, e publica a leitura a cada 30 s ou quando o botão do GPIO 27 pede o envio imediato. A publicação usa QoS 0, e o firmware não reenvia nem guarda fila: se o servidor está fora do ar ou recusa a leitura, ela se perde. Só quando o banco grava, o servidor publica a confirmação em `solaris/dispositivos/<id>/confirmacao`.

```mermaid
sequenceDiagram
    participant ESP32
    participant Broker as Broker MQTT
    participant Servidor as Servidor Solaris
    participant Banco as Banco de dados
    ESP32->>Broker: Conecta com o identificador e a chave
    Broker->>Banco: Confere a chave do dispositivo
    alt Chave inválida, revogada ou dispositivo inativo
        Broker-->>ESP32: Recusa a conexão
        Note over ESP32: Tenta de novo a cada 5 s
    else Chave válida
        Broker-->>ESP32: Aceita a conexão
        ESP32->>Broker: Assina o próprio tópico de confirmação
    end
    alt Passaram 30 s ou o botão do GPIO 27 foi pressionado
        ESP32->>Broker: Publica a leitura no próprio tópico, QoS 0
        Broker->>Servidor: Confere tópico, tamanho, limite de mensagens e campos
        alt Mensagem fora do permitido ou inválida
            Servidor-->>ESP32: Fecha a conexão, sem confirmação
            Note over ESP32: Reconecta em 5 s, a leitura não é reenviada
        else Mensagem válida
            Servidor->>Banco: Registra a leitura com a chave da conexão
            alt O banco grava
                Banco-->>Servidor: Registrada ou duplicada
                Servidor-->>ESP32: Confirmação com a situação e o horário da leitura
            else O banco recusa a leitura, por exemplo data fora do aceitável
                Banco-->>Servidor: Recusa
                Note over Servidor,ESP32: Descarta e anota no log, sem publicar confirmação
            else O banco ou a chave falham
                Banco-->>Servidor: Falha
                Servidor-->>ESP32: Fecha a conexão, sem confirmação
                Note over ESP32: Reconecta em 5 s, a leitura não é reenviada
            end
        end
    end
```

&emsp;A v05, como a v04, aceita qualquer confirmação com "registrada" ou "duplicada", sem conferir a qual leitura ela se refere, e o OLED não mostra a confirmação. Esses dois pontos estão pendentes na Tabela 39.

&emsp;**Diagrama 2 – Estado do refúgio no dashboard e no app.** O painel e o app leem as mesmas leituras do banco e decidem o que mostrar pela idade e pelo estado da última leitura. Um dispositivo fica sem comunicação depois de 2 intervalos de envio sem mensagem (2 min no RC-90), e nesse caso o nível não é calculado. Na falha de sensor, a leitura chega sem valores, e o histórico mostra uma lacuna.

```mermaid
sequenceDiagram
    actor Pessoa as Gestor ou população
    participant Tela as Dashboard ou app
    participant Banco as Banco de dados
    Pessoa->>Tela: Abre o painel ou o app
    Tela->>Banco: Pede a última leitura de cada refúgio
    Banco-->>Tela: Leitura, estado do dispositivo e horário
    alt Leitura recente e em operação
        Tela-->>Pessoa: Nível de conforto, temperatura, umidade e horário
    else Estado de falha de sensor
        Tela-->>Pessoa: Sem nível, aviso de falha de sensor e lacuna no histórico
    else Sem mensagem há 2 intervalos de envio
        Tela-->>Pessoa: Sem comunicação, sem nível e última leitura marcada como desatualizada
    end
```

&emsp;**Diagrama 3 – Alerta de manutenção.** O servidor confere o status dos dispositivos a cada 15 s. A primeira conferência só registra como cada um está, e só a mudança para sem comunicação ou falha de sensor gera chamado e aviso. Por isso, um dispositivo que já estava com problema quando o servidor subiu, ou que ficou assim com o servidor desligado, não gera chamado novo. O mesmo aviso não se repete em 10 minutos, e a falha de um canal não impede o outro.

```mermaid
sequenceDiagram
    participant Vigia as Servidor Solaris
    participant Banco as Banco de dados
    participant Email as E-mail (Resend)
    participant Push as Push (ntfy)
    actor Equipe as Equipe de manutenção
    loop A cada 15 s
        Vigia->>Banco: Consulta o status dos dispositivos
        Banco-->>Vigia: Online, sem comunicação ou falha de sensor
        alt Primeira conferência desde que o servidor subiu
            Note over Vigia: Só registra o status de cada dispositivo
        else O dispositivo ativo mudou para sem comunicação ou falha de sensor
            Vigia->>Banco: Abre o chamado automático, se não houver outro igual aberto
            alt Mesmo problema avisado há menos de 10 min
                Note over Vigia: Não repete o aviso
            else Aviso novo
                par Os dois canais ao mesmo tempo
                    Vigia->>Email: Envia o aviso
                and
                    Vigia->>Push: Envia o aviso
                end
                Email-->>Equipe: Mensagem, se o serviço aceitar
                Push-->>Equipe: Notificação, se o serviço aceitar
            end
        else O dispositivo voltou a ficar online
            Vigia->>Banco: Encerra o chamado automático
        end
    end
```

### <a name="s3-4-6"></a>3.4.6. Protótipos digitais do dashboard e do app (sprint 2)

Esta seção descreve os dois protótipos digitais da solução: o painel de gestão, usado pelo SEMASA, e o aplicativo da população. Os dois foram desenhados no Figma e implementados como aplicações web. O código oferece modo com dados simulados e modo de consulta ao Supabase, configurado por variáveis de ambiente. Eles complementam o protótipo físico das Seções 3.4.1 a 3.4.5: o painel mostra as leituras e o app mostra à população o que o refúgio informa no local. A consulta a dados reais depende da configuração do banco. Os CT36–CT38 da Seção 3.4.4 registram leituras físicas no dashboard; ainda não há evidência de leitura física exibida no app. Nenhum dado pessoal de quem usa os refúgios é coletado ou exibido (RN18 e RN21).

#### Objetivo, usuários e requisitos atendidos

| Protótipo | Objetivo | Usuários (Seção 3.2.1) | Requisitos e regras que as telas atendem |
|---|---|---|---|
| Dashboard (painel do SEMASA) | Acompanhar os refúgios e os dispositivos, ver o histórico, sinalizar a manutenção e cadastrar refúgios e dispositivos | Alice Nunes, gestora ambiental; Willy Moussa, técnico de manutenção urbana | RF011, RF012, RF014, RF015, RF016, RF018 e RF019; RN05, RN07, RN08 a RN12, RN16, RN17 e RN21 |
| App (população) | Mostrar os refúgios próximos, o nível de conforto de cada um e o que fazer no calor | População em geral. A Dona Cida (Seção 3.2.1) usa o dispositivo no local; o app é uma extensão para quem quer achar o refúgio antes de sair | US-10 e OP4 (mapa ou aplicativo para a população); RN02, RN03, RN04, RN05, RN06, RN11, RN17, RN18, RN20, RN21 e RN25 a RN31. Os requisitos funcionais do app estão na Seção 3.3.1 (RF026 a RF032) |

O painel tem perfis de consulta e de administração (RN12): a consulta vê leituras, históricos e estados, e a administração também cadastra. O app não pede cadastro nem login, e a localização da pessoa fica só no aparelho, como prevê a Seção 3.1.6, sem ser enviada nem guardada. A RN18 garante que o dispositivo e as interfaces não coletam dado pessoal.

#### Telas do dashboard

O dashboard tem oito telas, todas desenhadas no Figma (Seção "Telas do dashboard" de `src/README.md`):

1. **Acesso**: login com credencial individual, erro de credencial, sessão expirada e acesso negado ao perfil de consulta (RF014 e RN12).
2. **Visão geral**: indicadores e a lista de refúgios com o nível e o status de cada um. Leituras antigas aparecem como desatualizadas, sem nível atual (RF015, RF018, RN05 e RN11).
3. **Refúgios**: lista e mapa, com filtros, e o detalhe de cada refúgio. Quando a falha de sensor é o estado atual, a última leitura não aparece como atual (RF015, RN05 e RN17).
4. **Histórico**: gráficos de temperatura e umidade por refúgio, com filtro de período. A falha de sensor aparece como lacuna, sem valor (RF016, RF017, RN08, RN09, RN10 e RN16).
5. **Dispositivos**: lista com status, bateria e sinal, com os que têm falha ou estão sem comunicação em destaque (RF018, RF019 e RN11).
6. **Cadastro**: cadastro de refúgio e de dispositivo, com a localização confirmada no mapa. Cada dispositivo fica vinculado a um único refúgio (RF011, RF012 e RN07).
7. **Manutenção**: lista de chamados, incluindo falha do AHT10 informada pelo dispositivo e ausência de mensagens recentes, com prioridade e exportação em CSV (RF019 e RN17).
8. **Perfil e configurações**: nome, e-mail institucional e troca de senha, só com os dados previstos na LGPD (RF014 e RN12).

A Figura 37 mostra o acesso ao painel (login, erro, sessão expirada e acesso negado) e a visão geral. A Figura 38 mostra a tela inicial do app, e a Figura 39, o detalhe do refúgio no app. A Figura 40 reúne mockups com dados simulados para o detalhe do refúgio, o histórico, os dispositivos e o cadastro. O diagnóstico por componentes ilustrado no detalhe não representa a ficha atual, que informa o estado do AHT10 e separa a comunicação com o painel.

#### Telas do app

O app é um site pensado primeiro para o celular, que também pode ser instalado (Seção "Decisões" de `src/README.md`). Ele tem a tela inicial de refúgios, com mapa e lista ordenada pela distância, filtros "Funcionando agora" e de tipo, e a escolha de bairro para quem não compartilha a localização. Ao abrir, o app pergunta se pode usar a localização do aparelho; quem nega escolhe o bairro. A Figura 38 mostra essa tela.

A tela de detalhe do refúgio mostra o nome, o tipo, o bairro e a distância; o nível de conforto, sempre com cor, palavra e ícone, com a temperatura, a umidade e a hora da leitura; a orientação curta do nível (RN04); o aviso "Não é alerta oficial. Alertas: Defesa Civil." (RN06); e o funcionamento. Nos casos em que não há leitura atual (sem comunicação, leitura com mais de 3 horas (limite adotado no protótipo, ainda a confirmar com o SEMASA), falha de sensor ou sem internet), a tela não mostra nível nem temperatura e explica o motivo (RN05, RN11, RN17 e RN20). A Figura 39 mostra esses estados.

#### Fluxos e links dos protótipos navegáveis

Os protótipos navegáveis estão no Figma (arquivo `lizQkKEP0O4rI6byw5lk88`, páginas "App (Solaris)" e "Dashboard"). Os pontos de início dos fluxos principais e de exceção, como login inválido, sessão expirada e perfil sem permissão, estão na seção "Fluxos e vídeo do protótipo do dashboard" de `src/README.md`. Os vídeos dos fluxos estão em `assets/design/`.

#### Como rodar o código

O código está em `src/web/`, um workspace Node com três pacotes: o pacote de dados e regras compartilhadas, o dashboard e o app. É preciso Node 20.19 ou superior.

```bash
cd src/web
npm ci
npm run dashboard
```

O dashboard sobe em `http://localhost:5173`. Em outro terminal, `npm run app` sobe o app em `http://localhost:5174`. Os testes e as verificações ficam em `npm test`, `npm run tipos` e `npm run build`.

#### Casos de teste e evidências

Os casos de teste dos dois protótipos estão em `document/outros/evidencias/prototipo-web/casos-de-teste.md`. Ao todo são 23 casos automatizados, com ID, requisito e regra que cada um verifica, pré-condição, procedimento, pós-condição, resultado esperado e resultado observado. Os onze casos do app (CT-A01 a CT-A11) e os doze do dashboard (CT-D01 a CT-D12) passaram. Os logs da execução estão no mesmo diretório. Esses casos conferem as regras que as telas usam. A tela de sem conexão, a localização (concedida e negada) e a instalação do `.apk` foram conferidas à mão no emulador Android 15, com capturas de tela e o log dos comandos em `document/outros/evidencias/prototipo-web/`; a execução manual das telas do dashboard e a instalação em um celular físico ainda estão marcadas como não executadas, com o motivo registrado.

#### O que ficou fora dos protótipos

Ficaram pendentes ou fora do escopo, conforme a seção "Fora dos protótipos" de `src/README.md`: hospedar o serviço fora da rede de teste, demonstrar no app as leituras recebidas do protótipo físico, validar os fluxos manuais das telas do dashboard e instalar o app em um celular físico. O servidor local, a gravação no banco e o modo de consulta ao banco estão implementados, mas isso não comprova a operação em produção. Também permanecem fora do escopo alertas oficiais, notificações e reposição automática de água; a orientação de calor no display do dispositivo (RF006) ainda não está implementada. Nada dos protótipos promete emitir alerta oficial, repor água automaticamente ou localizar pessoas em ambientes internos.

#### Uso de inteligência artificial

O código dos protótipos e os casos de teste foram escritos com apoio do assistente de IA Claude (Anthropic). O resultado foi conferido pelo grupo: as regras foram checadas contra os requisitos e os testes foram executados, com os logs registrados.

<div align="center">
  <sub>Figura 37 – Dashboard: acesso (login, erro de credencial, sessão expirada e acesso negado) e visão geral dos refúgios.</sub><br>
  <img src="../assets/design/dashboard-acesso-visao-geral.png" width="100%" alt="Telas de acesso do dashboard (login, erro, sessão expirada e acesso negado) e a visão geral dos refúgios"><br>
  <sup>Fonte: Autoria própria (2026).</sup>
</div>

<div align="center">
  <sub>Figura 38 – App: mapa e lista de refúgios próximos, ordenados pela distância, com os filtros.</sub><br>
  <img src="../assets/design/app-mapa-lista.png" width="100%" alt="Tela do app com mapa e lista de refúgios próximos, com o nível de conforto e os filtros"><br>
  <sup>Fonte: Autoria própria (2026).</sup>
</div>

<div align="center">
  <sub>Figura 39 – App: detalhe do refúgio nos níveis confortável, atenção e grave, e nos estados sem dado atual.</sub><br>
  <img src="../assets/design/app-detalhe-estados.png" width="100%" alt="Telas de detalhe do refúgio do app nos três níveis e nos estados sem dado atual, sem nível"><br>
  <sup>Fonte: Autoria própria (2026).</sup>
</div>

<div align="center">
  <sub>Figura 40 – Mockups do dashboard com dados simulados: detalhe do refúgio, histórico, dispositivos e cadastro. O diagnóstico ilustrado não corresponde à ficha atual do dispositivo.</sub><br>
  <img src="../assets/design/dashboard-detalhe-historico-cadastro.png" width="100%" alt="Telas do dashboard com o detalhe do refúgio, o histórico em gráficos, os dispositivos e o cadastro"><br>
  <sup>Fonte: Autoria própria (2026).</sup>
</div>


## <a name="c4"></a>4. Conclusões e Recomendações

&emsp;Os ensaios de bancada com o RC-90 registraram a leitura do AHT10 no Supabase e no dashboard por MQTT. No CT36, a consulta ao banco confirma a leitura mostrada na captura, mas a foto do LCD é de uma amostra anterior e o Monitor Serial não estava disponível. O CT37 mostra ausência de comunicação às 13:02 e leitura recente às 13:04 na ficha do dispositivo, sem comprovação do instante do religamento. O CT38 comprova leituras variáveis no banco, mas não, em captura, a atualização do dashboard sem recarga manual, que foi vista na apresentação ao SEMASA. Os CT39 e CT40 registraram o reinício e o envio pelos botões. O CT41 registrou a confirmação de gravação na placa. No CT42, logs e capturas comprovam o chamado e o aceite dos serviços de aviso, mas não há captura da entrega das notificações ao celular (Seção 3.4.4).

&emsp;O servidor rodou em rede local de teste. A conexão MQTT com TLS não foi demonstrada com a placa. O CT30 registrou perda de leituras enquanto o servidor estava indisponível, pois o firmware não mantém fila. O GPS segue sem posição válida demonstrada. O teste de presença do RF033 continua pendente. A v04 usa o AHT10 por I2C e o HC-SR04 por pulsos digitais. A implementação e o teste de um sensor analógico continuam pendentes. A alimentação pela tomada e pela bateria e a instalação no refúgio também não foram validadas.

&emsp;Para um piloto, recomenda-se ao SEMASA verificar a montagem e a alimentação no local e acompanhar, no ambiente de operação, a detecção de presença, a comunicação segura e o recebimento dos alertas.

## <a name="c5"></a>5. Referências

ABC AGORA. Santo André lança Plano Operação Chuvas de Verão 2026/2027 com foco em ações de prevenção do El Niño. **ABC Agora**, 14 out. 2026. Disponível em: https://abcagora.com.br/2026/10/14/santo-andre-operacao-chuvas-de-verao/. Acesso em: 15 out. 2026.

ABC DO ABC. Sabesp assume gestão dos serviços de água e esgoto de Santo André. **ABC do ABC**, 1 ago. 2019. Disponível em: https://abcdoabc.com.br/sabesp-assume-gestao-dos-servicos-de-agua-e-esgoto-de-santo-andre/. Acesso em: 15 out. 2026.

ABC DO ABC. Santo André atinge 50 pontos de Wi-Fi gratuito. **ABC do ABC**, 22 jan. 2026. Disponível em: https://abcdoabc.com.br/santo-andre-oferece-de-wi-fi-gratuito/. Acesso em: 19 out. 2026.

ACHEI COMPONENTES. **Display OLED 0,96″ I2C 128×64 branco 4 pinos**. [S.l.]: Achei Componentes, [s.d.]. Disponível em: https://www.acheicomponentes.com.br/display/display-oled-0-96-i2c-128x64-branco-4-pinos. Acesso em: 11 nov. 2026.

AGAFONKIN, Volodymyr. **Leaflet**: a JavaScript library for interactive maps. [S.l.]: Leaflet, [s.d.]. Disponível em: https://leafletjs.com/. Acesso em: 27 nov. 2026.

AJUNTAMENT DE BARCELONA. **Climate Shelters Network**. Barcelona: Ajuntament de Barcelona, [s.d.]. Disponível em: https://www.barcelona.cat/barcelona-pel-clima/en/specific-actions/climate-shelters-network. Acesso em: 21 out. 2026.

AJUNTAMENT DE BARCELONA. Over 500 climate shelters to beat the heat this summer. **Info Barcelona**, Barcelona, 16 jun. 2026. Disponível em: https://www.barcelona.cat/infobarcelona/en/tema/climate-emergency/mes-de-500-refugis-climatics-per-combatre-la-calor-aquest-estiu-2026_1646096.html. Acesso em: 21 out. 2026.

ANATEL. **Base Legal**. Brasília: Agência Nacional de Telecomunicações, 2020. Atualizado em: 7 set. 2026. Disponível em: https://www.gov.br/anatel/pt-br/regulado/certificacao-de-produtos/base-legal. Acesso em: 23 out. 2026.

ASAIR. **AHT10 technical manual**: temperature and humidity sensor. [S.l.]: ASAIR, [s.d.]. Disponível em: https://server4.eca.ir/eshop/AHT10/Aosong_AHT10_en_draft_0c.pdf. Acesso em: 25 nov. 2026.

AUTORIDADE NACIONAL DE PROTEÇÃO DE DADOS (Brasil). **Cookies e proteção de dados pessoais**: guia orientativo. Versão 1.0. Brasília, DF: ANPD, out. 2022. Disponível em: https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia-orientativo-cookies-e-protecao-de-dados-pessoais.pdf. Acesso em: 21 out. 2026.

BELO HORIZONTE (Município). Secretaria Municipal de Meio Ambiente. **Refúgios climáticos**. Belo Horizonte: PBH, 2025. Disponível em: https://prefeitura.pbh.gov.br/meio-ambiente/refugios-climaticos. Acesso em: 19 out. 2026.

BIT MAKER. **Antena externa WiFi 2.4GHz 3dBi para ESP32 ESP8266**. [S.l.]: Bit Maker, [s.d.]. Disponível em: https://www.bitmaker.com.br/antena-externa-wifi-2-4ghz-3dbi-para-esp32-esp8266. Acesso em: 15 dez. 2026.

BNDES. **Fundo Clima – Desenvolvimento Urbano Resiliente e Sustentável**. Rio de Janeiro: BNDES, [s.d.]. Disponível em: https://www.bndes.gov.br/wps/portal/site/home/financiamento/produto/fundo-clima/fundo-clima-desenvolvimento-urbano-resiliente-sustentavel. Acesso em: 21 out. 2026.

BR ELETRÔNICA. **Sensor de fluxo de água YF-S201, 1–30 L/min**. [S.l.]: BR Eletrônica, [s.d.]. Disponível em: https://www.breletronica.com.br/sensor-hall-fluxo-vazao-agua-yf-s201-12-30lm. Acesso em: 22 out. 2026.

BRASIL. **Lei Complementar nº 182, de 1º de junho de 2021**: institui o marco legal das startups e do empreendedorismo inovador. Brasília: Presidência da República, 2021a. Disponível em: https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp182.htm. Acesso em: 21 out. 2026.

BRASIL. **Lei nº 12.965, de 23 de abril de 2014**. Estabelece princípios, garantias, direitos e deveres para o uso da Internet no Brasil (Marco Civil da Internet). Brasília, DF: Presidência da República, 2014. Disponível em: https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12965.htm. Acesso em: 20 out. 2026.

BRASIL. **Lei nº 13.709, de 14 de agosto de 2018**. Lei Geral de Proteção de Dados Pessoais (LGPD). Brasília, DF: Presidência da República, 2018. Disponível em: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm. Acesso em: 16 nov. 2026.

BRASIL. **Lei nº 14.133, de 1º de abril de 2021**: Lei de Licitações e Contratos Administrativos. Brasília: Presidência da República, 2021b. Disponível em: https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm. Acesso em: 21 out. 2026.

BRASIL. Ministério das Comunicações. Como receber alertas da Defesa Civil sobre situações de emergência no celular? **Ministério das Comunicações**, Brasília, 21 jul. 2026. Disponível em: https://www.gov.br/mcom/pt-br/noticias/2026/copy_of_julho/como-receber-alertas-da-defesa-civil-sobre-situacoes-de-emergencia-no-celular/. Acesso em: 21 out. 2026.

BRASIL. Ministério do Meio Ambiente e Mudança do Clima. **AdaptaCidades**. Brasília: MMA, [s.d.]a. Disponível em: https://www.gov.br/mma/pt-br/composicao/smc/adaptacidades-1. Acesso em: 21 out. 2026.

BRASIL. Ministério do Meio Ambiente e Mudança do Clima. **Plano Clima**. Brasília: MMA, [s.d.]b. Disponível em: https://www.gov.br/mma/pt-br/composicao/smc/plano-clima-1. Acesso em: 21 out. 2026.

BRAY, Tim (ed.). **RFC 8259**: the JavaScript Object Notation (JSON) data interchange format. [S.l.]: Internet Engineering Task Force, dez. 2017. Disponível em: https://www.rfc-editor.org/rfc/rfc8259. Acesso em: 16 nov. 2026.

CASA DA ROBÓTICA. **Módulo GPS u-blox GY-GPS6MV2 (GY-NEO6MV2)**. [S.l.]: Casa da Robótica, [s.d.]. Disponível em: https://www.casadarobotica.com/modulo-gps-ublox-gy-gps6mv2-gyneo6mv2-arduino-drone-pic-esp. Acesso em: 22 out. 2026.

COR RIO. **Níveis de Calor**. Rio de Janeiro: Centro de Operações e Resiliência da Prefeitura do Rio de Janeiro, [s.d.]. Disponível em: https://cor.rio/niveis-de-calor/. Acesso em: 21 out. 2026.

CURTO CIRCUITO. **Display TFT 2,8″ SPI**. [S.l.]: Curto Circuito, [s.d.]. Disponível em: https://curtocircuito.com.br/display-tft-2-8-spi-touch-screen-st7735.html. Acesso em: 22 out. 2026.

DEFESA CIVIL DE SANTO ANDRÉ. **Boletim mensal**: fevereiro de 2026. Santo André: Defesa Civil de Santo André, 2026. Disponível em: https://portais.santoandre.sp.gov.br/defesacivil/wp-content/uploads/sites/6/2026/05/Boletim-Defesa-Civil-Fev2026-1.pdf. Acesso em: 20 out. 2026.

DEFESA CIVIL DE SANTO ANDRÉ. **Plano de Contingência para o Período de Chuvas de Verão (POCV) 2025-2026**. Santo André: Defesa Civil de Santo André, set. 2025. Disponível em: https://portais.santoandre.sp.gov.br/defesacivil/wp-content/uploads/sites/6/2025/10/Plano-de-Contigencia-Chuvas-de-Verao-2025_2026-Consulta-Publica.pdf. Acesso em: 21 out. 2026.

DEFESA CIVIL DE SANTO ANDRÉ. **Rede Cidadã de Monitoramento Climático**: dados mensais. Santo André: Defesa Civil de Santo André, [s.d.]. Disponível em: https://portais.santoandre.sp.gov.br/defesacivil/rede-cidada-de-monitoramento-climatico-2/. Acesso em: 21 out. 2026.


DIÁRIO DO GRANDE ABC. Grande ABC registra queda de 42% em furtos de cabos, mas ainda soma 440 casos. **Diário do Grande ABC**, Santo André, 1 ago. 2025a. Disponível em: https://www.dgabc.com.br/Noticia/4249009/grande-abc-registra-queda-de-42-em-furtos-de-cabos-mas-ainda-soma-440-casos. Acesso em: 19 out. 2026.

DIÁRIO DO GRANDE ABC. Santo André abre consulta pública sobre parques e unidades de conservação. **Diário do Grande ABC**, Santo André, 2 set. 2025b. Disponível em: https://www.dgabc.com.br/Noticia/4254929/santo-andre-abre-consulta-publica-sobre-parques-e-unidades-de-conservacao. Acesso em: 21 out. 2026.

DIÁRIO DO GRANDE ABC. Santo André amplia práticas de Soluções Baseadas na Natureza na região central. **Diário do Grande ABC**, Santo André, 10 out. 2026a. Disponível em: https://www.dgabc.com.br/Noticia/4352019/santo-andre-amplia-praticas-de-solucoes-baseadas-na-natureza-na-regiao-central. Acesso em: 15 out. 2026.

DIÁRIO DO GRANDE ABC. Santo André integra saneamento ambiental com gestão de drenagem. **Diário do Grande ABC**, Santo André, 14 jan. 2026b. Disponível em: https://www.dgabc.com.br/Noticia/4279429/santo-andre-integra-saneamento-ambiental-com-gestao-de-drenagem. Acesso em: 15 out. 2026.

DIÁRIO DO GRANDE ABC. Santo André tem diferença de 7,5 °C de temperatura. **Diário do Grande ABC**, Santo André, 29 ago. 2026c. Disponível em: https://www.dgabc.com.br/Noticia/4343965/santo-andre-tem-diferenca-de-7-5%C2%B0c-de-temperatura. Acesso em: 19 out. 2026.

DR. ELETRÔNICO. **Módulo regulador de tensão step-down LM2596**. [S.l.]: Dr. Eletrônico, [s.d.]. Disponível em: https://www.dreletronico.com.br/produto/modulo-regulador-de-tensao-step-down-lm2596/. Acesso em: 22 out. 2026 e 16 dez. 2026.

ELECFREAKS. **Ultrasonic Ranging Module HC-SR04**. [S.l.]: Elecfreaks, [s.d.]. Disponível em: https://cdn.sparkfun.com/datasheets/Sensors/Proximity/HCSR04.pdf. Acesso em: 27 nov. 2026.

ELETRO PARTS. **Cabo micro USB tipo V8**. [S.l.]: Eletro Parts, [s.d.]. Disponível em: https://www.eletropartscomponentes.com.br/produto/cabo-micro-usb-tipo-v8/. Acesso em: 15 dez. 2026.

ELETRO PARTS. **Fonte chaveada 5V / 2A bivolt**. [S.l.]: Eletro Parts, [s.d.]. Disponível em: https://www.eletropartscomponentes.com.br/produto/fonte-5v-2a/. Acesso em: 16 dez. 2026.

ELETROGATE. **Barra de pinos macho 1×40**. [S.l.]: Eletrogate, [s.d.]a. Disponível em: https://www.eletrogate.com/barra-de-pinos. Acesso em: 22 out. 2026.

ELETROGATE. **Barra de soquete fêmea 1×40**. [S.l.]: Eletrogate, [s.d.]b. Disponível em: https://www.eletrogate.com/barra-de-pinos-femea-1x40-180. Acesso em: 22 out. 2026.

ELETROGATE. **Conector borne KRE de 2 vias**. [S.l.]: Eletrogate, [s.d.]c. Disponível em: https://www.eletrogate.com/conector-borne-kre-2-vias. Acesso em: 22 out. 2026.

ELETROGATE. **Conector borne KRE de 3 vias**. [S.l.]: Eletrogate, [s.d.]d. Disponível em: https://www.eletrogate.com/conector-borne-kre-3-vias. Acesso em: 22 out. 2026.

ELETROGATE. **Display LCD 16x2 com Backlight Azul e I2C**. [S.l.]: Eletrogate, [s.d.]e. Disponível em: https://www.eletrogate.com/display-lcd-16x2-i2c-backlight-azul. Acesso em: 15 dez. 2026.

ELETROGATE. **Jumpers - Macho/Fêmea - 40 unidades de 20 cm**. [S.l.]: Eletrogate, [s.d.]f. Disponível em: https://www.eletrogate.com/jumpers-macho-femea-40-unidades-de-20-cm. Acesso em: 15 dez. 2026.

ELETROGATE. **Jumpers - Macho/Macho - 40 unidades de 20 cm**. [S.l.]: Eletrogate, [s.d.]g. Disponível em: https://www.eletrogate.com/jumpers-macho-macho-40-unidades-de-20-cm. Acesso em: 15 dez. 2026.

ELETROGATE. **LED difuso de 5 mm**. [S.l.]: Eletrogate, [s.d.]h. Disponível em: https://www.eletrogate.com/led. Acesso em: 22 out. 2026.

ELETROGATE. **Mini chave gangorra de 2 terminais**. [S.l.]: Eletrogate, [s.d.]i. Disponível em: https://www.eletrogate.com/mini-chave-gangorra-2-terminais. Acesso em: 22 out. 2026.

ELETROGATE. **Módulo Sensor de Distância Ultrassônico HC-SR04**. [S.l.]: Eletrogate, [s.d.]j. Disponível em: https://www.eletrogate.com/modulo-sensor-de-distancia-ultrassonico-hc-sr04. Acesso em: 15 dez. 2026.

ELETROGATE. **Push Button (Chave Táctil) 6x6x6mm**. [S.l.]: Eletrogate, [s.d.]k. Disponível em: https://www.eletrogate.com/push-button-chave-tactil-6x6x6mm. Acesso em: 15 dez. 2026.

ESPRESSIF SYSTEMS. **ESP32 Series Datasheet**: versão 5.3. Xangai: Espressif Systems, 2026. Disponível em: https://documentation.espressif.com/esp32_datasheet_en.pdf. Acesso em: 11 nov. 2026.

IBGE. **Censo Demográfico 2022**: Tabela 4714 – População residente, área da unidade territorial e densidade demográfica. Rio de Janeiro: IBGE, 2022a. Disponível em: https://sidra.ibge.gov.br/tabela/4714. Acesso em: 21 out. 2026.

IBGE. **Censo Demográfico 2022**: Tabela 9514 – População residente, por sexo, idade e forma de declaração da idade. Rio de Janeiro: IBGE, 2022b. Disponível em: https://sidra.ibge.gov.br/tabela/9514. Acesso em: 21 out. 2026.

INMET. Inmet emite alerta para onda de calor nos próximos dias. **Portal INMET**, Brasília, 8 nov. 2023. Disponível em: https://portal.inmet.gov.br/noticias/inmet-emite-alerta-para-onda-de-calor-nos-pr%C3%B3ximos-dias. Acesso em: 21 out. 2026.

INSTITUTO DE TECNOLOGIA E LIDERANÇA. **Artefato de Física**: análise experimental de circuito RC. Módulo 2025.2B.IN04. Professores Fernando Pizzo, Geraldo Magela e Henrique Paiva. São Paulo: Inteli, nov. 2025. Enunciado de atividade, não publicado.

INTERNATIONAL ORGANIZATION FOR STANDARDIZATION. **ISO/IEC 25010:2011**: systems and software engineering: systems and software Quality Requirements and Evaluation (SQuaRE): system and software quality models. 1. ed. Geneva: ISO, 2011. Norma cancelada e substituída pela ISO/IEC 25010:2023. Disponível em: https://www.iso.org/standard/35733.html. Acesso em: 16 nov. 2026.

INTERNATIONAL TELECOMMUNICATION UNION. **ITU-T Recommendation X.901**: information technology: open distributed processing: reference model: overview. Genebra: ITU, 1997. Disponível em: https://www.itu.int/rec/T-REC-X.901-199708-I/en. Acesso em: 9 nov. 2026.

IONIC. **Capacitor documentation**. [S.l.]: Ionic, [s.d.]. Disponível em: https://capacitorjs.com/docs. Acesso em: 27 nov. 2026.

ISC/UFBA. Estudo inédito estima que ondas de calor estiveram associadas a 120 mil mortes no Brasil em duas décadas. **Instituto de Saúde Coletiva da UFBA**, Salvador, 19 jun. 2026. Disponível em: https://isc.ufba.br/estudo-inedito-estima-que-ondas-de-calor-estiveram-associadas-a-120-mil-mortes-no-brasil-em-duas-decadas/. Acesso em: 19 out. 2026. Divulga o relatório *Saúde e Ondas de Calor no Brasil* (MCTI; Fiocruz; ISC/UFBA).

JORNAL DA USP. Plataforma de monitoramento das áreas verdes urbanas permite desenvolvimento colaborativo. **Jornal da USP**, São Paulo, 25 fev. 2025. Disponível em: https://jornal.usp.br/?p=859398. Acesso em: 21 out. 2026.

LCSC ELECTRONICS. **Aosong AHT10**: temperature and humidity sensor. [S.l.]: LCSC Electronics, [s.d.]. Disponível em: https://lcsc.com/product-detail/Temperature-Humidity-Sensors_Aosong-Guangzhou-Elec-AHT10_C368909.html. Acesso em: 11 nov. 2026.

LIBELIUM. **Smart Cities IoT Solutions**. Zaragoza: Libelium, [s.d.]. Disponível em: https://www.libelium.com/smart-cities/. Acesso em: 15 dez. 2026.

LING, Samuel J.; SANNY, Jeff; MOEBS, William. **University physics**: volume 2. Houston: OpenStax, 2016. Seções 10.2, Resistors in series and parallel, e 10.5, RC circuits. Disponível em: https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits. Acesso em: 10 nov. 2026.

LINUX KERNEL ORGANIZATION. **Kernel driver aht10**. [S.l.]: The Linux Kernel documentation, [s.d.]. Disponível em: https://docs.kernel.org/6.3/hwmon/aht10.html. Acesso em: 11 nov. 2026.

MADEIRAMADEIRA. **Chapa MDF cru 3 mm, placa 40 × 60 cm, TaColado, 10 unidades**. [S.l.]: MadeiraMadeira, [s.d.]. Disponível em: https://www.madeiramadeira.com.br/chapa-mdf-cru-3mm-placa-40x60cm-tacolado-10-unidades-117189716.html. Acesso em: 15 dez. 2026.

MAKERHERO. **Chave liga-desliga 10A KDC1101**. [S.l.]: MakerHero, [s.d.]a. Disponível em: https://www.makerhero.com/produto/chave-liga-desliga-10a/. Acesso em: 17 nov. 2026.

MAKERHERO. **Kit de parafusos Phillips M3 de nylon 6 mm**. [S.l.]: MakerHero, [s.d.]b. Disponível em: https://www.makerhero.com/produto/kit-de-parafusos-phillips-m3-de-nylon-6mm/. Acesso em: 22 out. 2026.

MAKERHERO. **Resistor 220 Ω 1/4 W**. [S.l.]: MakerHero, [s.d.]c. Disponível em: https://www.makerhero.com/produto/resistor-220%CF%89-1-4w/. Acesso em: 22 out. 2026.

MAKERHERO. **Suporte bateria 18650**. [S.l.]: MakerHero, [s.d.]d. Disponível em: https://www.makerhero.com/produto/suporte-bateria-18650/. Acesso em: 17 nov. 2026.

META PLATFORMS. **React**: the library for web and native user interfaces. [S.l.]: Meta Platforms, [s.d.]. Disponível em: https://react.dev/. Acesso em: 27 nov. 2026.

MILLS, David et al. **RFC 5905**: Network Time Protocol version 4: protocol and algorithms specification. [S.l.]: Internet Engineering Task Force, jun. 2010. Disponível em: https://www.rfc-editor.org/rfc/rfc5905. Acesso em: 16 nov. 2026.

MONTEIRO, Celso. Lista de materiais (BOM – Bill of materials): o que é e como utilizar na sua indústria. **Blog Industrial Nomus**, 4 set. 2026. Disponível em: https://www.nomus.com.br/blog-industrial/lista-de-materiais-bom/. Acesso em: 22 out. 2026.

MOSCAJS. **Aedes**: barebone MQTT server that can run on any stream servers. [S.l.]: GitHub, [s.d.]. Disponível em: https://github.com/moscajs/aedes. Acesso em: 26 nov. 2026.

MULT COMERCIAL. **Chave alavanca com 3 terminais liga/liga MTS-102**. [S.l.]: Mult Comercial, [s.d.]. Disponível em: https://www.multcomercial.com.br/chave-alavanca-com-3-terminais-liga-liga-mts-102.html. Acesso em: 22 out. 2026.

NATIONAL WEATHER SERVICE. **What is the heat index?** Amarillo: National Oceanic and Atmospheric Administration, [s.d.]. Disponível em: https://www.weather.gov/ama/heatindex. Acesso em: 17 dez. 2026.

OASIS. **MQTT version 3.1.1**: OASIS standard. Edição de Andrew Banks e Rahul Gupta. [S.l.]: OASIS, 29 out. 2014. Disponível em: https://docs.oasis-open.org/mqtt/mqtt/v3.1.1/os/mqtt-v3.1.1-os.html. Acesso em: 16 nov. 2026.

O’LEARY, Nick. **PubSubClient**. [S.l.]: GitHub, [s.d.]. Disponível em: https://github.com/knolleary/pubsubclient. Acesso em: 26 nov. 2026.

ROBOCORE. **Diodo 1N4007 - Pacote com 10 unidades**. [S.l.]: RoboCore, [s.d.]. Disponível em: https://www.robocore.net/outros-componentes-eletronicos/diodo-1n4007. Acesso em: 16 dez. 2026.

SANTO ANDRÉ (Município). Prefeitura Municipal. **Consulta Pública PPA 2026-2029 / LOA 2026**. Santo André: Prefeitura Municipal de Santo André, [s.d.]. Disponível em: https://web.santoandre.sp.gov.br/consulta-publica-ppa-2026-2029/tmp/. Acesso em: 21 out. 2026.

SANTO ANDRÉ (Município). Prefeitura Municipal. **LGPD - Política de Privacidade**. Santo André: Prefeitura Municipal de Santo André, [2026]. Disponível em: https://web.santoandre.sp.gov.br/portal/privacidade. Acesso em: 21 out. 2026.

SANTO ANDRÉ (Município). Serviço Municipal de Saneamento Ambiental. Santo André se junta a 185 cidades no Mutirão Global Contra o Calor Extremo. **Portal SEMASA**, Santo André, 21 nov. 2025. Disponível em: https://portais.santoandre.sp.gov.br/semasa/2025/11/21/santo-andre-se-junta-a-185-cidades-no-mutirao-global-contra-o-calor-extremo/. Acesso em: 15 out. 2026.

SÃO PAULO (Município). Secretaria Municipal da Saúde. **Operação Altas Temperaturas**. São Paulo: Prefeitura de São Paulo, [s.d.]. Disponível em: https://prefeitura.sp.gov.br/web/saude/w/vigilancia_em_saude/altas_temperaturas. Acesso em: 21 out. 2026.

SEMASA. **Dispositivo IoT para refúgios climáticos**: Termo de Abertura do Projeto Inteli (TAPI), 1AMD4 – Solução para IoT. Santo André: SEMASA, 2026a. Documento fornecido pelo parceiro, não publicado.

SEMASA. **Estrutura e história**. Santo André: SEMASA, [s.d.]a. Disponível em: https://portais.santoandre.sp.gov.br/semasa/institucional-2/. Acesso em: 20 out. 2026.

SEMASA. **Santo André contra o calor extremo**: estratégia de adaptação climática e mitigação de ilhas de calor urbanas. Santo André: Serviço Municipal de Saneamento Ambiental de Santo André; Secretaria de Meio Ambiente e Mudanças Climáticas, 2026b.

SEMASA. **Santo André contra o calor extremo**: kickoff do projeto. Apresentação em PDF. Santo André: SEMASA, 2026c. Apresentação de 16 out. 2026, por Elaine Colin, Alessandra Katrip e Fernando Cruseiro, no kickoff do projeto com o Inteli.

SEMASA. **Semasa em números**: ano base 2025. Santo André: SEMASA, [s.d.]b. Disponível em: https://portais.santoandre.sp.gov.br/semasa/institucional/semasa-em-numeros/. Acesso em: 20 out. 2026.

SMART KITS. **Módulo sensor de temperatura e umidade de alta precisão AHT10**. [S.l.]: Smart Kits, [s.d.]a. Disponível em: https://www.smartkits.com.br/modulo-sensor-de-temperatura-e-umidade-de-alta-precisao-aht10. Acesso em: 15 dez. 2026.

SMART KITS. **Módulo SX1276 LoRa 915 MHz com antena**. [S.l.]: Smart Kits, [s.d.]b. Disponível em: https://www.smartkits.com.br/modulo-transceptor-lora-915mhz-sx1276-com-antena. Acesso em: 22 out. 2026.

SMART KITS. **Sensor barométrico / pressão**. [S.l.]: Smart Kits, [s.d.]c. Disponível em: https://www.smartkits.com.br/sensores/barometrico-pressao. Acesso em: 22 out. 2026.

SÓ TUDO. **Caixa Patola PB114**. [S.l.]: Só Tudo, [s.d.]. Disponível em: https://www.sotudo.com.br/produto/caixa-patola-pb-114. Acesso em: 22 out. 2026.

SOLOMON SYSTECH. **SSD1306**: 128 x 64 dot matrix OLED/PLED segment/common driver with controller. Rev. 1.1. [S.l.]: Solomon Systech, abr. 2008. Disponível em: https://cdn-shop.adafruit.com/datasheets/SSD1306.pdf. Acesso em: 26 nov. 2026.

SUPABASE. **Auth**. [S.l.]: Supabase Docs, [s.d.]a. Disponível em: https://supabase.com/docs/guides/auth. Acesso em: 27 nov. 2026.

SUPABASE. **Database**. [S.l.]: Supabase Docs, [s.d.]b. Disponível em: https://supabase.com/docs/guides/database/overview. Acesso em: 26 nov. 2026.

U-BLOX. **NEO-6**: u-blox 6 GPS modules: data sheet. Documento GPS.G6-HW-09005-B1. [S.l.]: u-blox, 2010. Disponível em: https://microcontroller-course.web.cern.ch/Project_Material/resources/NEO6MV2_GPS_Module_Datasheet.pdf. Acesso em: 11 nov. 2026.

UNICASERV. **Abraçadeira de nylon tipo enforca-gato 2,5 mm × 100 mm branca, embalagem com 100 unidades**. [S.l.]: Unicaserv, [s.d.]. Disponível em: https://www.unicaserv.com.br/infra-estrutura/abracadeiras/abracadeira-de-nylon-2-5mm-x-100mm-branca-cento. Acesso em: 15 dez. 2026.

USINAINFO. **ESP32-S3 DevKitC-1 N16R8 16 MB USB-C**. [S.l.]: UsinaInfo, [s.d.]a. Disponível em: https://www.usinainfo.com.br/esp32/esp32-s3-devkitc-1-n16r8-16mb-flash-com-wifi-e-bluetooth-com-usb-c-9361.html. Acesso em: 22 out. 2026.

USINAINFO. **Espaçador plástico sextavado em nylon M3 × 10 mm, PCB fêmea × fêmea, kit com 10 unidades**. [S.l.]: UsinaInfo, [s.d.]b. Disponível em: https://www.usinainfo.com.br/espacador-plastico-m3/espacador-plastico-sextavado-em-nylon-m3-x-10mm-pcb-femea-x-femea-kit-com-10-unidades-5375.html. Acesso em: 22 out. 2026.

USINAINFO. **Jack P4 fêmea com borne a parafuso (2,1 × 5,5 mm)**. [S.l.]: UsinaInfo, [s.d.]c. Disponível em: https://www.usinainfo.com.br/conectores-e-adaptadores/jack-p4-femea-com-borne-a-parafuso-21x55mm-2843.html. Acesso em: 15 dez. 2026.

USINAINFO. **Placa ESP32-WROOM-32U DevKitC V4 CP2102 com conector IPEX para antena externa**. [S.l.]: UsinaInfo, [s.d.]d. Disponível em: https://www.usinainfo.com.br/esp32/esp32-wroom-32u-devkitc-v4-com-wifi-bluetooth-e-cp2102-7077.html. Acesso em: 15 dez. 2026.

USINAINFO. **Protoboard 830 pontos para montagem de projetos**. [S.l.]: UsinaInfo, [s.d.]e. Disponível em: https://www.usinainfo.com.br/protoboard/protoboard-830-pontos-para-montagem-de-projetos-3733.html. Acesso em: 15 dez. 2026.

VOIDZERO. **Getting started**: Vite. [S.l.]: VoidZero, [s.d.]. Disponível em: https://vite.dev/guide/. Acesso em: 27 nov. 2026.

WORLD HEALTH ORGANIZATION. **Climate change: heat and health**. Geneva: WHO, [s.d.]. Disponível em: https://www.who.int/news-room/fact-sheets/detail/climate-change-heat-and-health. Acesso em: 21 out. 2026.

WORLD METEOROLOGICAL ORGANIZATION. **Guide to Instruments and Methods of Observation**: volume I, measurement of meteorological variables. Geneva: WMO, 2024. (WMO-No. 8). Disponível em: https://community.wmo.int/node/37733. Acesso em: 19 out. 2026.

## <a name="c6"></a>6. Anexos

### <a name="s6-1"></a>6.1. Análise experimental de um circuito RC

O Artefato de Física é um relatório técnico-experimental sobre a carga de um capacitor em um circuito RC, nome dado a um circuito formado por resistores (R) e capacitores (C) ligados a uma fonte de tensão contínua. O grupo projeta, monta e mede o circuito e depois compara a tensão medida no capacitor com o modelo teórico (INSTITUTO DE TECNOLOGIA E LIDERANÇA, 2025).

O circuito estudado aparece na Figura 41. Uma fonte de 5 V, que no experimento é a saída de 5 V do microcontrolador, alimenta dois resistores, *R*<sub>1</sub> e *R*<sub>2</sub>, ligados em paralelo. Em uma ligação em paralelo, os terminais dos dois resistores estão presos aos mesmos dois pontos do circuito, e por isso os dois ficam sob a mesma tensão. Esse conjunto está em série com o capacitor *C*, o que significa que toda a corrente que passa pelos resistores chega também ao capacitor. A tensão entre os terminais do capacitor, chamada de *V*<sub>C</sub>, é a grandeza medida ao longo do tempo.

<p align="center">Figura 41 – Circuito RC estudado, com os resistores R1 e R2 em paralelo e em série com o capacitor C</p>
<p align="center"><img src="assets/anexos/circuito-rc-esquema.svg" alt="Esquema elétrico com uma fonte de 5 V ligada a dois resistores em paralelo, R1 e R2, que estão em série com um capacitor C; a tensão VC é medida nos terminais do capacitor" width="70%"></p>
<p align="center">Fonte: Autoria própria, com base em Instituto de Tecnologia e Liderança (2025).</p>

#### <a name="s6-1-1"></a>6.1.1. Fundamentação teórica

Um capacitor é um componente formado por duas placas condutoras separadas por um material isolante. Ligado a uma fonte, ele acumula carga elétrica nas placas e guarda energia no campo elétrico entre elas. A tensão entre as placas é proporcional à carga acumulada, segundo a relação *C* = *q* / *V*<sub>C</sub>, em que *q* é a carga e *C* é a capacitância, medida em farads (F) (LING; SANNY; MOEBS, 2016).

Para o capacitor, os dois resistores em paralelo funcionam como um único resistor, chamado de resistência equivalente (*R*<sub>eq</sub>). Em uma ligação em paralelo, o inverso da resistência equivalente é a soma dos inversos de cada resistência (LING; SANNY; MOEBS, 2016). Com dois resistores, a expressão fica assim.

```math
R_{eq} = \left(\frac{1}{R_1} + \frac{1}{R_2}\right)^{-1} = \frac{R_1 \, R_2}{R_1 + R_2}
```

O valor de *R*<sub>eq</sub> é sempre menor que o da menor das duas resistências, porque a corrente tem dois caminhos para passar. Com essa troca, o circuito da Figura 41 passa a ter uma fonte, um resistor *R*<sub>eq</sub> e um capacitor em série, que é o circuito RC série dos livros de física.

No instante em que o circuito é fechado, o capacitor está descarregado e *V*<sub>C</sub> vale zero. Toda a tensão da fonte fica sobre o resistor, e a corrente começa no seu valor máximo, *I*<sub>0</sub> = *V*<sub>0</sub> / *R*<sub>eq</sub>. À medida que a carga se acumula, *V*<sub>C</sub> sobe e sobra menos tensão para o resistor, o que reduz a corrente. Com menos corrente, a carga chega mais devagar, e *V*<sub>C</sub> cresce cada vez mais lentamente. A tensão no capacitor se aproxima da tensão da fonte sem ultrapassá-la, e a corrente tende a zero (LING; SANNY; MOEBS, 2016).

A lei das malhas de Kirchhoff descreve esse comportamento. Ela diz que a soma das tensões ao longo de um caminho fechado do circuito é zero. Como a corrente é a variação da carga no tempo (*I* = d*q*/d*t*), a malha do circuito RC fica da seguinte forma.

```math
V_0 - R_{eq} \, \frac{dq}{dt} - \frac{q}{C} = 0
```

Essa é uma equação diferencial, isto é, uma equação que liga a carga à sua taxa de variação. Resolvida com o capacitor descarregado em *t* = 0, ela dá a carga *q*(*t*) = *C* *V*<sub>0</sub> (1 − e<sup>−*t*/τ</sup>). Dividindo a carga pela capacitância, chega-se à tensão no capacitor durante a carga (LING; SANNY; MOEBS, 2016).

```math
V_C(t) = V_0 \left(1 - e^{-t/\tau}\right), \qquad \tau = R_{eq} \, C
```

Cada símbolo da equação tem um significado físico e uma unidade no Sistema Internacional (Tabela 40).

<p align="center">Tabela 40 – Símbolos da equação da tensão no capacitor durante a carga</p>

| Símbolo | Significado | Unidade no SI |
|---|---|---|
| *V*<sub>C</sub>(*t*) | Tensão entre os terminais do capacitor no instante *t* | volt (V) |
| *V*<sub>0</sub> | Tensão da fonte, que é o valor final de *V*<sub>C</sub> (5 V no experimento) | volt (V) |
| *t* | Tempo contado a partir do fechamento do circuito | segundo (s) |
| τ | Constante de tempo do circuito, igual a *R*<sub>eq</sub> · *C* | segundo (s) |
| *R*<sub>eq</sub> | Resistência equivalente de *R*<sub>1</sub> e *R*<sub>2</sub> em paralelo | ohm (Ω) |
| *C* | Capacitância do capacitor (2200 µF no experimento) | farad (F) |
| *q*(*t*) | Carga acumulada nas placas do capacitor no instante *t* | coulomb (C) |
| e | Número de Euler, base do logaritmo natural, aproximadamente 2,718 | adimensional |

<p align="center">Fonte: Autoria própria, com base em Ling, Sanny e Moebs (2016) e Instituto de Tecnologia e Liderança (2025).</p>

A curva de *V*<sub>C</sub>(*t*) é uma exponencial que sobe rápido no início e se achata perto da tensão da fonte (Figura 42). Para que a mesma curva valha para qualquer circuito RC, o tempo aparece em múltiplos de τ e a tensão em porcentagem de *V*<sub>0</sub>.

<p align="center">Figura 42 – Tensão no capacitor durante a carga, em porcentagem da tensão da fonte, em função do tempo medido em múltiplos de τ</p>
<p align="center"><img src="assets/anexos/circuito-rc-curva-carga.svg" alt="Curva exponencial crescente que parte de 0% e se aproxima de 100% da tensão da fonte, com pontos marcados em 63,2% em τ, 86,5% em 2τ, 95,0% em 3τ, 98,2% em 4τ e 99,3% em 5τ, e uma reta tracejada tangente à curva na origem que chega a 100% em τ" width="70%"></p>
<p align="center">Fonte: Autoria própria, com base em Ling, Sanny e Moebs (2016).</p>

#### <a name="s6-1-2"></a>6.1.2. Constante de tempo e seu significado físico

A constante de tempo τ (letra grega tau) é o produto da resistência equivalente pela capacitância, τ = *R*<sub>eq</sub> · *C* (LING; SANNY; MOEBS, 2016). A unidade é o segundo. O ohm equivale a volt por ampère, e o farad equivale a coulomb por volt. Multiplicando os dois, sobra coulomb por ampère, que é o segundo, já que um ampère é um coulomb por segundo.

Fisicamente, τ indica quanto tempo a carga leva. Em *t* = τ, o expoente da equação vale −1, e a tensão no capacitor fica em *V*<sub>C</sub>(τ) = *V*<sub>0</sub> (1 − e<sup>−1</sup>) ≈ 0,632 *V*<sub>0</sub>. Depois de uma constante de tempo, portanto, o capacitor atinge 63,2% da carga total (LING; SANNY; MOEBS, 2016). Como a carga é proporcional à tensão (*q* = *C* *V*<sub>C</sub>), a mesma porcentagem vale para *V*<sub>C</sub>. Com a fonte de 5 V, isso corresponde a cerca de 3,16 V.

O valor de τ também diz se a carga é rápida ou lenta. Um resistor maior limita a corrente e faz a carga chegar mais devagar ao capacitor, e um capacitor maior precisa de mais carga para chegar à mesma tensão. Por isso, quanto maior τ, mais lenta é a carga, e dobrar *R*<sub>eq</sub> ou *C* dobra o tempo necessário para atingir qualquer porcentagem da tensão final.

A inclinação da curva no início traz outra leitura de τ. Em *t* = 0, a corrente é *I*<sub>0</sub> = *V*<sub>0</sub> / *R*<sub>eq</sub> (LING; SANNY; MOEBS, 2016), e a tensão no capacitor sobe a uma taxa de *I*<sub>0</sub> / *C* = *V*<sub>0</sub> / τ. Se essa taxa inicial se mantivesse, o capacitor chegaria à tensão da fonte exatamente em *t* = τ (reta tracejada da Figura 42). A subida, porém, desacelera, e em τ a tensão está em 63,2%.

A cada novo intervalo de τ, a diferença que ainda falta para a tensão da fonte cai para cerca de 36,8% (e<sup>−1</sup> ≈ 0,368) do que faltava antes, e a tensão passa de 63,2% em τ para 99,3% em 5τ (Tabela 41).

<p align="center">Tabela 41 – Tensão no capacitor em múltiplos da constante de tempo</p>

| Tempo | Fração de *V*<sub>0</sub>, 1 − e<sup>−*t*/τ</sup> | *V*<sub>C</sub> com *V*<sub>0</sub> = 5 V |
|---|---|---|
| τ | 63,2% | 3,16 V |
| 2τ | 86,5% | 4,32 V |
| 3τ | 95,0% | 4,75 V |
| 4τ | 98,2% | 4,91 V |
| 5τ | 99,3% | 4,97 V |

<p align="center">Fonte: Autoria própria, com a equação da tensão no capacitor de Ling, Sanny e Moebs (2016).</p>

Depois de 5τ, a tensão passa de 99% do valor final, e a diferença restante fica abaixo de 0,04 V com a fonte de 5 V. O enunciado pede um τ de aproximadamente 60 s (INSTITUTO DE TECNOLOGIA E LIDERANÇA, 2025). Com esse valor, 5τ equivale a 5 min, que é o fim da janela de coleta recomendada para os dados experimentais. A recomendação de concentrar 20 pontos no primeiro minuto acompanha o trecho em que *V*<sub>C</sub> muda mais rápido, já que até τ a tensão sai de 0 V e chega a cerca de 3,16 V.

A propriedade dos 63,2% também permite estimar τ a partir das medidas. Na curva experimental, o instante em que *V*<sub>C</sub> atinge 63,2% da tensão final é uma estimativa direta da constante de tempo do circuito montado, que pode ser comparada com o valor calculado a partir dos componentes.

A equação de *V*<sub>C</sub>(*t*) parte de algumas hipóteses. A fonte mantém *V*<sub>0</sub> constante durante toda a carga, os resistores e o capacitor têm os valores nominais, e o capacitor está totalmente descarregado no início. Na montagem real, a tolerância dos componentes, a resistência interna da fonte e uma carga residual no capacitor podem afastar as medidas desse modelo.

### <a name="s6-2"></a>6.2. Projeto e cálculo do circuito

O projeto do circuito segue as condições do enunciado do Artefato de Física (INSTITUTO DE TECNOLOGIA E LIDERANÇA, 2025). O capacitor é de 2200 µF, o resistor *R*<sub>1</sub> é o valor atribuído a cada grupo, e a constante de tempo τ do circuito deve ficar em torno de 60 s, com margem de erro de 10 s para mais ou para menos. Ao grupo 3, a Tabela 1 do enunciado atribui *R*<sub>1</sub> = 82 kΩ. Falta definir o resistor *R*<sub>2</sub>, que deve ser um dos quatro valores da Tabela 2 do enunciado e o mais próximo do valor calculado (Tabela 42).

<p align="center">Tabela 42 – Dados de partida do projeto do circuito RC</p>

| Grandeza | Valor | Origem |
|---|---|---|
| Capacitância *C* | 2200 µF = 2,2 × 10<sup>−3</sup> F | Enunciado, valor obrigatório |
| Resistor *R*<sub>1</sub> | 82 kΩ = 8,2 × 10<sup>4</sup> Ω | Tabela 1 do enunciado, grupo 3 |
| Resistor *R*<sub>2</sub> | 33 kΩ, 39 kΩ, 43 kΩ ou 47 kΩ | Tabela 2 do enunciado |
| Tensão da fonte *V*<sub>0</sub> | 5 V | Saída de 5 V do microcontrolador |
| Constante de tempo τ | 60 s, aceita entre 50 s e 70 s | Enunciado |

<p align="center">Fonte: Autoria própria, com base em Instituto de Tecnologia e Liderança (2025).</p>

#### <a name="s6-2-1"></a>6.2.1. Resistência equivalente e constante de tempo desejada

Na fundamentação teórica (Seção 6.1.1), os dois resistores em paralelo foram reduzidos a um único resistor, de resistência equivalente *R*<sub>eq</sub>, e a constante de tempo é o produto dessa resistência pela capacitância (LING; SANNY; MOEBS, 2016).

```math
R_{eq} = \frac{R_1 \, R_2}{R_1 + R_2}, \qquad \tau = R_{eq} \, C
```

Como a capacitância é fixa, o valor de τ desejado define a resistência equivalente necessária. Para τ = 60 s e *C* = 2,2 × 10<sup>−3</sup> F, o cálculo fica assim.

```math
R_{eq} = \frac{\tau}{C} = \frac{60 \ \text{s}}{2{,}2 \times 10^{-3} \ \text{F}} \approx 27\,273 \ \Omega \approx 27{,}3 \ \text{k}\Omega
```

A margem de 10 s do enunciado permite uma faixa de resistência equivalente. Com τ = 50 s, o resultado é *R*<sub>eq</sub> = 50 / (2,2 × 10<sup>−3</sup>) ≈ 22,7 kΩ, e com τ = 70 s, *R*<sub>eq</sub> = 70 / (2,2 × 10<sup>−3</sup>) ≈ 31,8 kΩ. O circuito atende ao enunciado se a resistência equivalente ficar entre 22,7 kΩ e 31,8 kΩ.

Dois resistores em paralelo têm resistência equivalente menor que a de qualquer um deles (LING; SANNY; MOEBS, 2016). Por isso, *R*<sub>2</sub> precisa ser maior que 27,3 kΩ, e o *R*<sub>1</sub> de 82 kΩ já está acima desse valor.

#### <a name="s6-2-2"></a>6.2.2. Cálculo do valor de R2

Para chegar ao *R*<sub>2</sub> necessário, a expressão da resistência equivalente é resolvida para *R*<sub>2</sub>. O primeiro passo é multiplicar os dois lados por *R*<sub>1</sub> + *R*<sub>2</sub>, e o segundo é reunir os termos com *R*<sub>2</sub> de um mesmo lado.

```math
R_{eq} \, (R_1 + R_2) = R_1 \, R_2 \;\Rightarrow\; R_{eq} \, R_1 = R_2 \, (R_1 - R_{eq})
```

Dividindo os dois lados por *R*<sub>1</sub> − *R*<sub>eq</sub>, obtém-se *R*<sub>2</sub> em função de *R*<sub>1</sub> e da resistência equivalente desejada.

```math
R_2 = \frac{R_{eq} \, R_1}{R_1 - R_{eq}}
```

Com *R*<sub>1</sub> = 82 000 Ω e *R*<sub>eq</sub> = 27 273 Ω, que é o valor necessário para τ = 60 s, os passos numéricos são os seguintes.

```math
R_2 = \frac{27\,273 \times 82\,000}{82\,000 - 27\,273} = \frac{2{,}2364 \times 10^{9}}{54\,727} \approx 40\,864 \ \Omega \approx 40{,}9 \ \text{k}\Omega
```

O mesmo resultado sai pela soma dos inversos. Como 1/*R*<sub>eq</sub> = 1/*R*<sub>1</sub> + 1/*R*<sub>2</sub>, vale 1/*R*<sub>2</sub> = 1/27 273 − 1/82 000 = 3,667 × 10<sup>−5</sup> − 1,220 × 10<sup>−5</sup> = 2,447 × 10<sup>−5</sup> S, e o inverso desse número é *R*<sub>2</sub> ≈ 40,9 kΩ. A unidade S é o siemens, o inverso do ohm.

O enunciado aceita τ entre 50 s e 70 s, e as resistências equivalentes dessa faixa (22,7 kΩ e 31,8 kΩ) levam, pela mesma expressão, a valores de *R*<sub>2</sub> entre cerca de 31,4 kΩ e 52,0 kΩ. Qualquer resistor dessa faixa mantém o circuito dentro da margem do enunciado, e o valor de 40,9 kΩ leva a τ = 60 s.

#### <a name="s6-2-3"></a>6.2.3. Escolha do R2 entre os valores disponíveis

O enunciado pede o resistor da Tabela 2 que mais se aproxima do valor calculado, de 40,9 kΩ (INSTITUTO DE TECNOLOGIA E LIDERANÇA, 2025). Para cada candidato, a Tabela 43 mostra a diferença para o valor calculado, a resistência equivalente com *R*<sub>1</sub> = 82 kΩ e a constante de tempo resultante, obtida de τ = *R*<sub>eq</sub> · *C* com *C* = 2,2 × 10<sup>−3</sup> F.

<p align="center">Tabela 43 – Comparação dos valores disponíveis de R2 com o valor calculado</p>

| *R*<sub>2</sub> | Diferença para 40,9 kΩ | *R*<sub>eq</sub> | τ | Diferença para 60 s | Dentro de 50 s a 70 s |
|---|---|---|---|---|---|
| 33 kΩ | 7,9 kΩ | 23,5 kΩ | 51,8 s | −8,2 s | Sim |
| 39 kΩ | 1,9 kΩ | 26,4 kΩ | 58,1 s | −1,9 s | Sim |
| 43 kΩ | 2,1 kΩ | 28,2 kΩ | 62,1 s | +2,1 s | Sim |
| 47 kΩ | 6,1 kΩ | 29,9 kΩ | 65,7 s | +5,7 s | Sim |

<p align="center">Fonte: Autoria própria, com base em Instituto de Tecnologia e Liderança (2025) e na expressão de Ling, Sanny e Moebs (2016).</p>

Os quatro valores mantêm τ dentro da margem do enunciado, e a escolha depende apenas da proximidade com o valor calculado. O resistor de 39 kΩ é o mais próximo, com diferença de 1,9 kΩ, seguido pelo de 43 kΩ, com 2,1 kΩ. O grupo seleciona, portanto, *R*<sub>2</sub> = 39 kΩ.

#### <a name="s6-2-4"></a>6.2.4. Constante de tempo teórica do circuito

Com os componentes selecionados para o projeto, *R*<sub>1</sub> = 82 kΩ, *R*<sub>2</sub> = 39 kΩ e *C* = 2200 µF, a resistência equivalente é a seguinte.

```math
R_{eq} = \frac{82\,000 \times 39\,000}{82\,000 + 39\,000} = \frac{3{,}198 \times 10^{9}}{121\,000} \approx 26\,430 \ \Omega
```

Com ela, a constante de tempo teórica do circuito fica assim. A unidade sai em segundos porque ohm vezes farad é segundo, como visto na Seção 6.1.2.

```math
\tau = R_{eq} \, C = 26\,430 \ \Omega \times 2{,}2 \times 10^{-3} \ \text{F} \approx 58{,}1 \ \text{s}
```

Esse valor está 1,9 s abaixo dos 60 s do enunciado, uma diferença de 3,1%, e dentro da faixa de 50 s a 70 s (Tabela 44). Como *R*<sub>1</sub> e *R*<sub>2</sub> têm dois algarismos significativos, o resultado vale cerca de 58 s, e o terceiro algarismo é mantido para que os cálculos seguintes não acumulem arredondamento.

<p align="center">Tabela 44 – Valores teóricos do circuito projetado</p>

| Grandeza | Valor |
|---|---|
| Resistor *R*<sub>1</sub> | 82 kΩ |
| Resistor *R*<sub>2</sub> | 39 kΩ |
| Resistência equivalente *R*<sub>eq</sub> | 26,4 kΩ |
| Capacitância *C* | 2200 µF |
| Constante de tempo τ | 58,1 s |
| Tempo de 5τ | 290,7 s, ou cerca de 4 min 51 s |
| Tensão no capacitor em τ, 63,2% de 5 V | 3,16 V |
| Tensão final *V*<sub>0</sub> | 5 V |

<p align="center">Fonte: Autoria própria, com base em Instituto de Tecnologia e Liderança (2025) e na equação de Ling, Sanny e Moebs (2016).</p>

Com τ = 58,1 s, o tempo de 5τ cabe na janela de 5 min recomendada para a coleta de dados, e a tensão teórica em 300 s é de cerca de 4,97 V, o que corresponde a 99,4% da tensão final. A função teórica que será comparada com as medidas é a equação da Seção 6.1.1 com os valores do projeto, com *V*<sub>C</sub> em volts e *t* em segundos.

```math
V_C(t) = 5 \left(1 - e^{-t/58{,}1}\right)
```

O enunciado não informa a tolerância dos componentes. Por isso, a constante de tempo do circuito montado pode diferir de 58,1 s, e esse valor serve de referência para a comparação com os dados experimentais. Se a montagem usar componentes com valores diferentes dos selecionados, a resistência equivalente e a constante de tempo devem ser recalculadas com os valores montados antes dessa comparação.

### <a name="s6-3"></a>6.3. Montagem do protótipo

O circuito RC foi montado em uma protoboard com uma ESP32, um capacitor eletrolítico de 2200 µF e os resistores *R*<sub>1</sub> de 82 kΩ e *R*<sub>2</sub> de 39 kΩ. Os dois resistores compartilham os mesmos nós e, portanto, estão ligados em paralelo. Um lado dessa associação recebe a alimentação nominal de 5 V da ESP32, enquanto o outro se conecta ao terminal positivo do capacitor. O terminal negativo do capacitor retorna ao GND da placa. Essa disposição corresponde aos valores usados no cálculo da Seção 6.2.

A montagem foi realizada com a alimentação desligada. Antes de energizar o circuito, o grupo conferiu a identificação dos resistores, a polaridade indicada no capacitor e as ligações de alimentação e retorno. A Figura 43 apresenta a vista superior, na qual aparecem a ESP32, o capacitor, os dois resistores e os fios de conexão. A Figura 44 mostra a montagem pela lateral e permite observar com mais clareza a inserção dos terminais na protoboard.

<p align="center">Figura 43 – Vista superior da montagem do circuito RC na protoboard</p>
<p align="center"><img src="assets/circuito-rc/montagem-rc-vista-superior.jpeg" alt="Vista superior da protoboard com ESP32, capacitor eletrolítico, dois resistores em paralelo e fios de conexão" width="70%"></p>
<p align="center">Fonte: Autoria própria.</p>

<p align="center">Figura 44 – Vista lateral das ligações do circuito RC</p>
<p align="center"><img src="assets/circuito-rc/montagem-rc-vista-lateral.jpeg" alt="Vista lateral da protoboard mostrando a ESP32, o capacitor eletrolítico e os dois resistores conectados" width="70%"></p>
<p align="center">Fonte: Autoria própria.</p>

O grupo aguardou a descarga do capacitor antes de iniciar o ensaio. Em seguida, a tensão residual foi conferida com o multímetro e estava em 0,08 V, valor próximo de 0 V. Somente depois dessa leitura o circuito foi energizado e a coleta começou, com as pontas do instrumento posicionadas nos terminais do capacitor. Em uma nova repetição, a alimentação deve ser desligada, o capacitor deve ser descarregado e a tensão deve ser confirmada novamente próxima de 0 V antes de reiniciar o circuito. Não se deve curto-circuitar diretamente os terminais do capacitor.

### <a name="s6-4"></a>6.4. Coleta de dados experimentais

A coleta ocorreu em 16 de novembro de 2026 durante uma única carga contínua do capacitor. O tempo foi acompanhado em um cronômetro de celular, e a tensão foi lida em um multímetro Minipa ET-1002 na faixa de tensão contínua, com resolução visual de 0,01 V. Antes da energização, o grupo aguardou a descarga e conferiu a tensão residual de 0,08 V. Essa leitura descreve a condição inicial e não integra os cinquenta pares da série, que começam aos 2,76 s.

A Tabela 45 preserva os tempos efetivamente exibidos no cronômetro e as tensões observadas no multímetro. Foram selecionadas vinte leituras no primeiro minuto, vinte entre um e três minutos e dez entre três e cinco minutos, de modo a concentrar mais pontos no trecho em que a tensão muda mais rapidamente. Nenhuma linha foi interpolada, suavizada ou substituída por um valor teórico. O arquivo [dados-carga-rc.csv](outros/circuito-rc/dados-carga-rc.csv) conserva a mesma série em formato próprio para a geração dos gráficos.

<p align="center">Tabela 45 – Tensão experimental do capacitor durante a carga do circuito RC</p>

| N.º | Tempo real (s) | Tensão no capacitor (V) |
|---:|---:|---:|
| 1 | 2,76 | 0,28 |
| 2 | 5,78 | 0,44 |
| 3 | 8,76 | 0,64 |
| 4 | 11,79 | 0,82 |
| 5 | 14,78 | 1,00 |
| 6 | 17,78 | 1,18 |
| 7 | 20,77 | 1,34 |
| 8 | 23,78 | 1,49 |
| 9 | 26,77 | 1,63 |
| 10 | 29,78 | 1,77 |
| 11 | 32,79 | 1,90 |
| 12 | 35,76 | 2,02 |
| 13 | 38,78 | 2,13 |
| 14 | 41,78 | 2,24 |
| 15 | 44,76 | 2,35 |
| 16 | 47,77 | 2,45 |
| 17 | 50,78 | 2,54 |
| 18 | 53,77 | 2,63 |
| 19 | 56,78 | 2,72 |
| 20 | 59,78 | 2,80 |
| 21 | 64,28 | 2,92 |
| 22 | 70,26 | 3,05 |
| 23 | 76,28 | 3,18 |
| 24 | 82,27 | 3,29 |
| 25 | 88,27 | 3,40 |
| 26 | 94,28 | 3,49 |
| 27 | 100,27 | 3,57 |
| 28 | 106,26 | 3,64 |
| 29 | 112,28 | 3,70 |
| 30 | 118,27 | 3,76 |
| 31 | 124,26 | 3,80 |
| 32 | 130,28 | 3,84 |
| 33 | 136,27 | 3,88 |
| 34 | 142,27 | 3,91 |
| 35 | 148,28 | 3,95 |
| 36 | 154,28 | 3,98 |
| 37 | 160,26 | 4,01 |
| 38 | 166,29 | 4,04 |
| 39 | 172,27 | 4,06 |
| 40 | 178,27 | 4,08 |
| 41 | 187,26 | 4,13 |
| 42 | 199,27 | 4,16 |
| 43 | 211,28 | 4,19 |
| 44 | 223,26 | 4,21 |
| 45 | 235,27 | 4,24 |
| 46 | 247,29 | 4,26 |
| 47 | 259,26 | 4,28 |
| 48 | 271,28 | 4,29 |
| 49 | 283,28 | 4,30 |
| 50 | 295,27 | 4,31 |

<p align="center">Fonte: Autoria própria, a partir das leituras do ensaio de 16 de novembro de 2026.</p>

A conferência entre a Tabela 45 e o arquivo CSV não encontrou diferenças nos cinquenta pares. Os tempos crescem sem duplicações e as tensões aumentam durante toda a carga. A coluna de observações do arquivo permaneceu vazia porque nenhuma ocorrência foi associada às leituras selecionadas; ainda assim, nenhum ponto foi retirado da série. A primeira leitura não representa o instante zero, e a tensão da fonte não foi medida separadamente durante o ensaio. Essas condições devem ser mantidas na interpretação do gráfico e na comparação com a curva teórica.

### <a name="s6-5"></a>6.5. Gráfico experimental

A coleta de 16 de novembro de 2026 registrou 50 pares de tempo e tensão durante uma única carga do capacitor, com o circuito do projeto (*R*<sub>1</sub> de 82 kΩ, *R*<sub>2</sub> de 39 kΩ e capacitor de 2200 µF) alimentado pela saída de 5 V da ESP32. A tensão foi lida em um multímetro Minipa ET-1002, com resolução de 0,01 V, e o tempo em um cronômetro de celular. Os 50 pares estão em [dados-carga-rc.csv](outros/circuito-rc/dados-carga-rc.csv), e as condições da coleta em [registro-coleta-carga.md](outros/circuito-rc/registro-coleta-carga.md). A distribuição segue a recomendação do enunciado, com 20 leituras no primeiro minuto, 20 entre 1 e 3 min e 10 entre 3 e 5 min (INSTITUTO DE TECNOLOGIA E LIDERANÇA, 2025).

Cada leitura aparece como um ponto isolado, sem linha entre os pontos, em um gráfico de dispersão com o tempo em segundos no eixo horizontal e a tensão no capacitor em volts no eixo vertical (Figura 45). A curva teórica fica para a análise comparativa, para que as medidas possam ser vistas sem a influência do modelo. O gráfico foi gerado pelo script [gera_grafico_experimental.py](outros/circuito-rc/gera_grafico_experimental.py) a partir do arquivo de dados, e por isso pode ser refeito se a série for corrigida.

<p align="center">Figura 45 – Tensão medida no capacitor em função do tempo durante a carga do circuito RC, com os 50 pontos da coleta</p>
<p align="center"><img src="assets/anexos/circuito-rc-grafico-experimental.svg" alt="Gráfico de dispersão com 50 pontos azuis: a tensão no capacitor sobe rápido de 0,28 V aos 2,76 s para 2,80 V perto de 60 s e depois cresce cada vez mais devagar até 4,31 V aos 295 s" width="70%"></p>
<p align="center">Fonte: Autoria própria, com os dados da coleta de 16 de novembro de 2026.</p>

Os pontos sobem rápido no primeiro minuto, de 0,28 V aos 2,76 s para 2,80 V aos 59,78 s, e depois sobem cada vez mais devagar. Nos dez últimos pontos, entre 187,26 s e 295,27 s, a tensão passa de 4,13 V para 4,31 V, um aumento de apenas 0,18 V. Esse formato é o da carga de um capacitor descrita na Seção 6.1.1, com a tensão se aproximando de um valor final cada vez mais devagar.

Duas condições da série precisam ser consideradas na comparação com o modelo. A primeira leitura foi feita aos 2,76 s, e não no instante em que a alimentação foi ligada. A última leitura, de 4,31 V aos 295,27 s, fica abaixo dos 5 V nominais da saída da ESP32, e a tensão da fonte não foi medida durante a coleta. Por isso, a tensão final de referência da comparação segue o critério definido antes da coleta em [metodo-interpretacao.md](outros/circuito-rc/metodo-interpretacao.md).

### <a name="s6-6"></a>6.6. Análise comparativa

A curva teórica usa a equação da tensão no capacitor da Seção 6.1.1 com os valores do projeto da Seção 6.2.4. A tensão final é a tensão nominal de 5 V da saída da ESP32 que alimentou o circuito na coleta, e a constante de tempo é a calculada com os componentes selecionados, *R*<sub>1</sub> = 82 kΩ, *R*<sub>2</sub> = 39 kΩ e *C* = 2200 µF.

```math
V_C(t) = 5 \left(1 - e^{-t/58{,}1}\right)
```

A curva aparece como uma linha contínua no mesmo gráfico dos 50 pontos medidos da Seção 6.5, com os mesmos eixos e a mesma escala (Figura 46). Ela foi calculada em 601 instantes entre 0 e 300 s pelo script [gera_grafico_comparativo.py](outros/circuito-rc/gera_grafico_comparativo.py), que usa os mesmos dados e os mesmos valores de *R*<sub>1</sub>, *R*<sub>2</sub> e *C*.

<p align="center">Figura 46 – Tensão no capacitor durante a carga do circuito RC, com os 50 pontos medidos e a curva teórica de 5 V e τ de 58,1 s</p>
<p align="center"><img src="assets/anexos/circuito-rc-grafico-comparativo.svg" alt="Gráfico com 50 pontos azuis medidos e uma linha laranja da curva teórica; no início os pontos ficam sobre a curva, e depois ficam abaixo dela, chegando a 4,31 V aos 295 s enquanto a curva chega a 4,97 V" width="70%"></p>
<p align="center">Fonte: Autoria própria, com os dados da coleta de 16 de novembro de 2026 e a equação de Ling, Sanny e Moebs (2016).</p>

Nos primeiros segundos, os pontos ficam praticamente sobre a curva. A primeira leitura, de 0,28 V aos 2,76 s, fica 0,05 V acima do valor teórico, e as leituras até os 15 s ficam no máximo 0,12 V abaixo dele. A partir daí, todos os pontos ficam abaixo da curva, e a diferença cresce ao longo da carga. Ela chega a 0,41 V perto de 60 s e ao valor máximo de 0,69 V aos 178,27 s, e fica em 0,66 V na última leitura (Tabela 46).

<p align="center">Tabela 46 – Tensão medida e tensão teórica em instantes da coleta</p>

| Tempo (s) | Tensão medida (V) | Tensão teórica (V) | Diferença, medida menos teórica (V) |
|---:|---:|---:|---:|
| 2,76 | 0,28 | 0,23 | +0,05 |
| 29,78 | 1,77 | 2,00 | −0,23 |
| 59,78 | 2,80 | 3,21 | −0,41 |
| 118,27 | 3,76 | 4,35 | −0,59 |
| 178,27 | 4,08 | 4,77 | −0,69 |
| 295,27 | 4,31 | 4,97 | −0,66 |

<p align="center">Fonte: Autoria própria, com os dados da coleta de 16 de novembro de 2026 e a equação da Seção 6.6.</p>

As duas curvas têm a mesma forma, com subida rápida no início e aproximação cada vez mais lenta de um valor final. O que muda é esse valor final. A curva teórica se aproxima de 5 V, enquanto os pontos medidos se aproximam de um valor perto de 4,3 V, já que a tensão sobe só 0,18 V nos dez últimos pontos. Por isso, a diferença entre medida e teoria deixa de crescer no fim da coleta. As possíveis causas dessa diferença, como a tensão real da fonte, a tolerância dos componentes e o início da cronometragem, ainda não foram verificadas e ficam para a interpretação dos resultados, que segue o método definido antes da coleta em [metodo-interpretacao.md](outros/circuito-rc/metodo-interpretacao.md).

### <a name="s6-7"></a>6.7. Interpretação e conclusão

Os dados experimentais apresentam o comportamento esperado para a carga de um capacitor: a tensão cresce rapidamente no início e depois se aproxima de um valor final de forma cada vez mais lenta. A alimentação utilizada foi a saída nominal de 5 V da ESP32. Já o valor de 0,08 V medido antes do ensaio corresponde à tensão residual no capacitor após a descarga e não à tensão da fonte. Essa distinção é necessária para interpretar corretamente a condição inicial da coleta.

A constante de tempo experimental foi estimada pelo instante em que a tensão atingiu 63,2% da variação entre a condição inicial e a tensão final adotada. Como a tensão real da fonte não foi medida separadamente durante o ensaio e a última leitura foi de 4,31 V, foram mantidas as duas referências previstas no método de interpretação: os 5 V nominais da alimentação e o último valor observado. Para uma tensão inicial de 0,08 V, a tensão-alvo é calculada pela expressão a seguir.

```math
V_{alvo} = 0{,}08 + 0{,}632\left(V_{final} - 0{,}08\right)
```

Com *V*<sub>final</sub> = 5 V, a tensão-alvo é 3,19 V. Esse valor fica entre as leituras de 3,18 V aos 76,28 s e 3,29 V aos 82,27 s. A interpolação linear entre esses dois pontos fornece uma constante de tempo experimental de aproximadamente 76,8 s.

```math
\tau_{exp,5V} = 76{,}28 + \frac{3{,}189 - 3{,}18}{3{,}29 - 3{,}18}\left(82{,}27 - 76{,}28\right) \approx 76{,}8 \ \text{s}
```

Ao usar 4,31 V, a última tensão registrada, a tensão-alvo passa a ser 2,75 V. Ela fica entre as leituras de 2,72 V aos 56,78 s e 2,80 V aos 59,78 s. A mesma interpolação resulta em uma constante de tempo experimental de aproximadamente 58,0 s.

```math
\tau_{exp,4{,}31V} = 56{,}78 + \frac{2{,}753 - 2{,}72}{2{,}80 - 2{,}72}\left(59{,}78 - 56{,}78\right) \approx 58{,}0 \ \text{s}
```

<p align="center">Tabela 47 – Estimativas da constante de tempo experimental</p>

| Referência para a tensão final | Tensão-alvo | Leituras usadas na interpolação | τ experimental | Diferença para 58,1 s | Diferença percentual |
|---|---:|---|---:|---:|---:|
| Saída nominal de 5 V | 3,19 V | 3,18 V aos 76,28 s e 3,29 V aos 82,27 s | 76,8 s | +18,7 s | 32,2% |
| Última leitura de 4,31 V | 2,75 V | 2,72 V aos 56,78 s e 2,80 V aos 59,78 s | 58,0 s | −0,1 s | 0,1% |

<p align="center">Fonte: Autoria própria, com os dados da coleta de 16 de novembro de 2026.</p>

Quando os 5 V nominais são usados como referência final, a constante de tempo experimental fica 32,2% acima dos 58,1 s calculados para o circuito. Quando a comparação considera o último valor observado, o resultado fica 0,1% abaixo do valor teórico. A segunda estimativa mostra que a velocidade relativa de carga acompanhou de perto a previsão do projeto, mas não elimina a diferença de tensão absoluta mostrada na Figura 46. Como o ensaio não mediu separadamente a tensão efetiva da fonte nem confirmou que 4,31 V era o valor de equilíbrio do circuito, os dados não permitem atribuir toda a diferença apenas à constante de tempo ou apenas à tensão final.

O valor próximo de 4,35 V não pode ser explicado por uma causa única com as medições disponíveis. Esse número é a tensão teórica da Tabela 46 aos 118,27 s, e não uma leitura: a última tensão medida é 4,31 V, aos 295,27 s (Tabela 45), e os pontos se aproximam de um valor perto de 4,3 V (Seção 6.6). A saída usada foi identificada apenas pelo valor nominal de 5 V, sem uma medição simultânea da tensão realmente aplicada ao conjunto de resistores e capacitor. Se a tensão disponível no circuito estivesse abaixo de 5 V, a curva se aproximaria desse valor menor mesmo com a constante de tempo próxima da prevista. A coleta também não chegou a um patamar comprovadamente estável, porque terminou enquanto a tensão ainda aumentava. Portanto, o valor perto de 4,3 V descreve a aproximação observada no período do ensaio, e não uma tensão final confirmada para a fonte ou para o capacitor.

Outras possíveis fontes de diferença incluem a tolerância dos resistores e do capacitor, as resistências de contato da protoboard, o atraso entre a energização e o início do cronômetro e a leitura manual do multímetro. Esses fatores são hipóteses compatíveis com o procedimento, mas não foram medidos isoladamente. Uma repetição pode reduzir essa incerteza por meio da medição da tensão da fonte, da resistência e da capacitância reais antes da montagem, além do registro automático de tempo e tensão.

O experimento sustenta o comportamento exponencial previsto para o circuito RC e mostra boa concordância entre a constante de tempo teórica e a estimativa normalizada pelo valor final observado. Entretanto, a tensão medida permaneceu abaixo da curva calculada com 5 V. Assim, a montagem e a coleta confirmam a forma e a escala temporal esperadas para a carga do capacitor, enquanto a diferença na tensão final deve permanecer registrada como limitação do ensaio.

#### 6.7.1. Por que a tensão ficou abaixo de 5 V

Esta subseção responde de frente por que a tensão no capacitor se aproximou de um valor perto de 4,3 V, e não dos 5 V nominais da alimentação. A resposta curta é que os dados do ensaio mostram a diferença, mas não identificam a sua causa, porque a tensão da fonte não foi medida durante a coleta. A seguir estão, nesta ordem, o que foi medido, o que não foi medido, as hipóteses e a forma de checar cada uma.

Antes de seguir, vale separar dois números. O valor de 4,35 V é a tensão teórica da Tabela 46 aos 118,27 s, calculada com 5 V e τ = 58,1 s. O último valor medido é 4,31 V, aos 295,27 s, conforme a Tabela 45 e o arquivo [dados-carga-rc.csv](outros/circuito-rc/dados-carga-rc.csv).

O que foi medido. Antes da energização, a tensão residual no capacitor era de 0,08 V (Seção 6.3). Durante a carga, foram registrados 50 pares de tempo e tensão, de 2,76 s a 295,27 s, com o multímetro Minipa ET-1002 (resolução de 0,01 V) e um cronômetro de celular (Seção 6.4). A última leitura foi de 4,31 V aos 295,27 s, enquanto a curva teórica com 5 V chega a 4,97 V no mesmo instante (Tabela 46). Nos dez últimos pontos, a tensão subiu 0,18 V, de 4,13 V para 4,31 V (Seção 6.5). Com a última leitura como referência final, a constante de tempo experimental ficou em 58,0 s, contra 58,1 s do projeto (Tabela 47).

O que não foi medido. A tensão da fonte, isto é, da saída de 5 V da ESP32, não foi medida durante a coleta, nem a tensão no ponto da protoboard em que a associação dos resistores recebe a alimentação (Seções 6.4 e 6.7). Também não foram medidos os valores reais de *R*<sub>1</sub>, *R*<sub>2</sub> e *C*, e o instante exato da energização não foi registrado, já que a primeira leitura ocorreu aos 2,76 s. Por fim, a coleta terminou com a tensão ainda subindo, e por isso 4,31 V não é um valor de equilíbrio confirmado (Seção 6.7).

Hipóteses. Os itens abaixo são hipóteses, já listadas nas Seções 6.6 e 6.7 e no [metodo-interpretacao.md](outros/circuito-rc/metodo-interpretacao.md). Nenhuma delas foi confirmada ou descartada com as medições disponíveis. Ao lado de cada uma está a verificação que permitiria checá-la.

1. Hipótese: a tensão realmente aplicada ao circuito era menor que 5 V. Nesse caso, a curva se aproximaria desse valor menor mesmo com a constante de tempo próxima da prevista, o que é compatível com os 58,0 s da Tabela 47. Como checar: medir com o multímetro a tensão entre o ponto de alimentação da associação e o GND durante a carga.
2. Hipótese: a coleta terminou antes de a tensão se estabilizar. Nesse caso, o valor final seria maior que 4,31 V. Como checar: prolongar as leituras até que a tensão deixe de mudar na resolução de 0,01 V do multímetro.
3. Hipótese: os valores reais dos resistores e do capacitor diferem dos nominais (tolerância). Como checar: medir a resistência e a capacitância reais antes da montagem e recalcular *R*<sub>eq</sub> e τ, como prevê a Seção 6.2.4.
4. Hipótese: há resistência de contato nas ligações da protoboard. Como checar: medir a tensão na saída da placa e no ponto da protoboard onde a associação recebe a alimentação; uma diferença entre as duas leituras indicaria queda nas ligações.
5. Hipótese: atraso entre a energização e o início do cronômetro, e leitura manual do multímetro. Esses fatores afetam o tempo atribuído a cada leitura. Como checar: registrar tempo e tensão de forma automática, como sugere a Seção 6.7.

Com essas medições ausentes, o grupo não atribui a diferença a uma causa específica. A montagem corresponde ao projeto da Seção 6.2 (Seção 6.3), e a diferença na tensão final segue registrada como limitação do ensaio, conforme a conclusão da Seção 6.7.

### <a name="s6-8"></a>6.8. Vídeo demonstrativo

O vídeo demonstrativo reúne o projeto e o cálculo do circuito, a montagem na protoboard, o procedimento de coleta, os pontos experimentais, os gráficos, a comparação com o modelo teórico e a interpretação dos resultados. A gravação tem 4 min 29 s, apresenta a narração sincronizada com as evidências do ensaio e está disponível para leitura por integrantes do domínio institucional do Inteli.

<p align="center"><a href="https://drive.google.com/file/d/1iBuBnab1VAcN9u_pW-AUt369LMnqbO5o/view?usp=drivesdk">Assistir ao vídeo demonstrativo do circuito RC</a></p>
