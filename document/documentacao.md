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

&emsp;O parceiro deste projeto é o Serviço Municipal de Saneamento Ambiental de Santo André (SEMASA), autarquia vinculada à administração municipal de Santo André, no estado de São Paulo (SEMASA, [s.d.]a). Segundo o Censo 2022, o município tem 748.919 habitantes em 175,8 km², o que dá 4.260,5 habitantes por km² (IBGE, 2022a). Cerca de 121 mil moradores (16,2%) têm até 14 anos e cerca de 101 mil (13,6%) têm 65 anos ou mais (IBGE, 2022b), duas das faixas que o Termo de Abertura do Projeto (TAPI) cita entre as mais vulneráveis ao calor (SEMASA, 2026a).

&emsp;O SEMASA foi criado em 1969 e adota o nome atual desde 1998. Suas competências mudaram ao longo do tempo, com a gestão de resíduos sólidos incorporada em 1999, a transferência dos serviços de água e esgoto à Sabesp em 2019 e a drenagem, que saiu da autarquia em 2021 e voltou em 2025. Hoje o SEMASA responde pela gestão de resíduos sólidos, pela gestão ambiental e pela drenagem urbana (SEMASA, [s.d.]a).

&emsp;O porte do SEMASA aparece em seus números. No ano base 2025, coletou 228.145,92 toneladas de lixo úmido e 13.364,84 toneladas de lixo seco, operou 30 ecopontos e 114 pontos de entrega voluntária e manteve uma rede de drenagem de 449,68 km, com 37.899 bocas de lobo (SEMASA, [s.d.]b).

&emsp;O posicionamento do parceiro está na agenda climática do município. Desde a Lei nº 10.819/2024, que criou a Secretaria de Meio Ambiente e Mudanças Climáticas, o SEMASA é submetido tecnicamente a ela (SEMASA, [s.d.]a), e o município desenvolve o programa Santo André pelo Clima, que reúne ações de sensibilização, adaptação e qualificação dos espaços urbanos diante do calor extremo (SEMASA, 2026a). Em novembro de 2025, durante a COP30, Santo André aderiu ao Mutirão Global Contra o Calor Extremo, que reúne 185 cidades, e foi a única cidade do ABC a fazê-lo. Entre os compromissos do mutirão estão avaliar a vulnerabilidade ao calor urbano, implementar Soluções Baseadas na Natureza e integrar essas ações aos planos climáticos municipais (SANTO ANDRÉ, 2025).

&emsp;O problema que motiva o projeto é a exposição da população ao calor extremo. A Organização Mundial da Saúde estima cerca de 489 mil mortes por ano relacionadas ao calor entre 2000 e 2019, e a mortalidade de pessoas com mais de 65 anos associada ao calor aumentou cerca de 85% entre 2000-2004 e 2017-2021. Trabalhadores ao ar livre e pessoas com doenças crônicas também estão entre os mais vulneráveis, e a incapacidade do corpo de regular a temperatura eleva o risco de exaustão e de insolação, esta uma emergência médica com alta letalidade (WORLD HEALTH ORGANIZATION, [s.d.]). No Brasil, um estudo do Ministério da Ciência, Tecnologia e Inovação, com a Fiocruz e o Instituto de Saúde Coletiva da UFBA, estimou cerca de 120 mil mortes associadas a ondas de calor entre 2000 e 2019, e cerca de 80% delas foram de pessoas com 65 anos ou mais (ISC/UFBA, 2026).

&emsp;Em Santo André, a Defesa Civil registrou calor de 37,9 °C em 16 de fevereiro de 2026 e umidade relativa mínima de 19,63% em 21 de fevereiro (DEFESA CIVIL DE SANTO ANDRÉ, 2026). O plano de contingência do município reconhece que a frequência e a intensidade das ondas de calor aumentaram e que elas ameaçam a saúde pública, sobretudo de idosos, crianças, pessoas com doenças crônicas e quem não tem acesso adequado a resfriamento (DEFESA CIVIL DE SANTO ANDRÉ, 2025). O projeto-piloto do município cruzou dados da Defesa Civil e da plataforma UrbVerde e encontrou relação direta entre baixa densidade arbórea e estresse térmico em cinco bairros: Centro, Utinga, Parque das Nações, Camilópolis e Campestre (SEMASA, 2026b). O risco é sazonal: o uso dos espaços de proteção é mais crítico no verão e em ondas de calor, quando crescem a exaustão térmica e a desidratação (SEMASA, 2026a).

&emsp;A estratégia do município é ampliar Pontos de Sombra, pontos de hidratação e outros espaços que funcionem como refúgios climáticos, mas a efetividade deles depende de identificar, comunicar e acompanhar as condições de cada local (SEMASA, 2026a). A Defesa Civil já aciona as "Hidro Estações" por limites de temperatura a partir de seus dados meteorológicos, e os alertas oficiais seguem com ela (DEFESA CIVIL DE SANTO ANDRÉ, 2025).

## 1.1 Objetivos

&emsp;Os objetivos descritos nesta seção são os do SEMASA na estratégia municipal de enfrentamento ao calor extremo, que o município desenvolve no programa Santo André pelo Clima, com a participação do SEMASA e da Secretaria de Meio Ambiente e Mudanças Climáticas (SEMASA, 2026a). Essa estratégia combina ações que vão do mapeamento dos espaços com potencial para funcionar como refúgios climáticos à arborização urbana, à infraestrutura verde e à participação social (SEMASA, 2026c). O objetivo geral e os objetivos específicos a seguir expressam o que o parceiro pretende alcançar com essa estratégia, e não os meios técnicos para chegar lá.

**Objetivo geral**

&emsp;Promover a adaptação climática de Santo André, reduzindo os impactos do calor extremo e a intensidade das ilhas de calor, ampliando a infraestrutura verde e fortalecendo a resiliência urbana, com foco na melhoria das condições ambientais dos espaços públicos e na proteção da população (SEMASA, 2026c).

**Objetivos específicos**

- Reduzir a exposição da população ao calor extremo nos espaços públicos, com prioridade para os grupos mais vulneráveis, como idosos, crianças e trabalhadores externos (SEMASA, 2026a, 2026c);
- Ampliar e qualificar a rede de refúgios climáticos do município, com sombra, hidratação e infraestrutura verde (SEMASA, 2026a, 2026c);
- Ampliar o acesso da população à informação sobre a localização, as condições ambientais e o conforto térmico dos refúgios climáticos (SEMASA, 2026a, 2026c);
- Acompanhar as condições de cada refúgio climático, para apoiar a gestão e a manutenção desses espaços (SEMASA, 2026a);
- Avaliar os refúgios climáticos ao longo do tempo e reunir subsídios para expandir e aperfeiçoar a estratégia municipal de enfrentamento ao calor extremo (SEMASA, 2026a).

## 1.2 Proposta da solução

&emsp;A proposta do grupo é um dispositivo instalado em Pontos de Sombra e em outros espaços que funcionam como refúgios climáticos, que mede de forma contínua a temperatura e a umidade do ar no próprio local e as traduz em informação de conforto térmico. Essa informação chega a dois públicos. No refúgio, quem está ali vê a condição do ambiente naquele momento por meio de uma sinalização simples no próprio dispositivo, sem precisar de celular ou de cadastro. Em um painel em nuvem, o SEMASA acompanha cada ponto, forma o histórico de cada refúgio e usa esses dados na gestão, na manutenção e na avaliação dos espaços (SEMASA, 2026a).

&emsp;Assim, a proposta responde à lacuna apresentada na Introdução, a de identificar, comunicar e acompanhar as condições de cada local, e aos objetivos específicos da Seção 1.1. A sinalização no refúgio amplia o acesso da população à informação sobre o conforto térmico e ajuda quem está mais exposto, como idosos, crianças e trabalhadores externos, a reduzir a exposição ao calor. O painel permite acompanhar as condições de cada refúgio e apoiar a gestão e a manutenção desses espaços. O histórico de cada ponto mostra se o refúgio de fato oferece conforto térmico, o que ajuda a avaliar e qualificar a rede ao longo do tempo e reúne subsídios para expandir a estratégia municipal de enfrentamento ao calor extremo.

&emsp;O MVP (produto mínimo viável) é um protótipo funcional que mede temperatura e umidade, comunica o conforto térmico e transmite os dados ao painel. A partir dele, a solução pode evoluir para acompanhar a situação de cada ponto, como um dispositivo que deixou de enviar leituras, e para um estudo de viabilidade do monitoramento da água nos pontos de hidratação (SEMASA, 2026a).

&emsp;A proposta também tem limites definidos pelo TAPI: não identifica nem acompanha pessoas e não coleta dados pessoais, não aciona a reposição de água, não oferece localização em ambientes internos e não emite alertas oficiais, que continuam sob responsabilidade da Defesa Civil (SEMASA, 2026a).

## 1.3 Justificativa

&emsp;A solução se justifica por uma lacuna que a análise SWOT (Seção 3.1.2) apontou. O SEMASA conta com estrutura e dados para enfrentar o calor extremo, mas não tem informação sobre o que acontece dentro de cada refúgio climático e, por isso, não consegue comprovar que esses espaços cumprem o seu papel (informação verbal)[^kickoff]. Medir as condições no próprio refúgio ajuda a preencher essa lacuna, e o ganho é diferente para cada público. Para a população usuária, o que muda é a decisão de permanecer ou seguir: no verão e nas ondas de calor, quando crescem os riscos de exaustão térmica e desidratação, saber se o refúgio oferece conforto térmico ajuda a reduzir a exposição justamente de quem está mais vulnerável (SEMASA, 2026a). Para o SEMASA, o que muda é a base das decisões: definir onde manter, qualificar ou abrir refúgios passa a contar com evidência de cada ponto, o que subsidia a expansão e o aperfeiçoamento da estratégia municipal de enfrentamento ao calor extremo (SEMASA, 2026a).

&emsp;Além do MVP, a solução tem potencial para crescer junto com a rede de refúgios. Acompanhar a situação de cada ponto, como um dispositivo que deixou de enviar leituras, pode apoiar a gestão e a manutenção dos refúgios (SEMASA, 2026a). Os dados de temperatura e umidade coletados nos pontos podem complementar os estudos do SEMASA sobre as ilhas de calor e apoiar o mapeamento das áreas mais sujeitas a esse efeito (SEMASA, 2026a). O TAPI também prevê um estudo de viabilidade do monitoramento da água nos pontos de hidratação e a documentação técnica do protótipo, com as possibilidades de evolução e replicação (SEMASA, 2026a), o que permite levar a solução a novos refúgios à medida que o município amplia a rede.

&emsp;O que diferencia a solução é medir e informar as condições de cada refúgio, e não da cidade como um todo. A Defesa Civil de Santo André monitora o município com 26 estações meteorológicas automáticas e aciona as Hidro Estações e os Refúgios de Calor por limiares de temperatura (DEFESA CIVIL DE SANTO ANDRÉ, 2025), mas essas estações ficam em outros pontos, e a própria Defesa Civil reconhece que uma estação não capta microclimas, em uma cidade onde as médias de temperatura diferem em até 7,5 °C entre o ponto mais quente e o mais frio (DIÁRIO DO GRANDE ABC, 2026c). Como a análise do setor (Seção 3.1.1) mostra, as iniciativas de outras cidades também não descrevem a medição por ponto. A solução se diferencia ainda na forma de informar: em vez de exigir que a população procure a informação em plataformas como o SIGA, que a equipe do SEMASA considera pouco usável (informação verbal)[^kickoff], ela mostra a condição do refúgio no próprio local. Esse diferencial complementa, e não substitui, as estações da Defesa Civil e a Rede Cidadã de Monitoramento Climático (DEFESA CIVIL DE SANTO ANDRÉ, 2025, [s.d.]), e os alertas meteorológicos e de emergência continuam com a Defesa Civil, como o TAPI estabelece (SEMASA, 2026a). Em conjunto, os benefícios para a população e para o SEMASA, o potencial de crescer com a rede de refúgios e a medição no próprio ponto justificam a proposta: ela dá ao SEMASA a informação que falta para saber se cada refúgio oferece conforto térmico a quem o procura.

# <a name="c2"></a>2. Metodologia (sprint 3)

_Descreva as etapas da metodologia RM-ODP que foram utilizadas para o desenvolvimento, citando o referencial teórico. Você deve apenas enunciar os métodos, sem dizer ainda como ele foi aplicado e quais resultados obtidos._

# <a name="c3"></a>3. Desenvolvimento e Resultados 

## 3.1. Domínio de Fundamentos de Negócio

_Link para os templates de negócios: https://drive.google.com/drive/folders/1lTqisJ_gxxtc5J5aXM8ula2kQ4MsII_M?usp=sharing_

### 3.1.1. Contexto da Indústria (sprint 1)	

&emsp;O SEMASA atua no setor de adaptação climática urbana e gestão ambiental municipal, em que os principais players são cidades que já protegem a população do calor e fornecedores de tecnologia de monitoramento. Barcelona mantém uma rede de refúgios climáticos com mais de 500 espaços no verão de 2026, quase cem a mais que no ano anterior, e 99,2% dos moradores têm um refúgio a até dez minutos a pé de casa. Mais de 75% são espaços fechados, como bibliotecas, centros cívicos e instalações esportivas, e há mais de 60 micro-refúgios em farmácias e lojas (AJUNTAMENT DE BARCELONA, 2026), com entrada gratuita e mapa e lista para consulta (AJUNTAMENT DE BARCELONA, [s.d.]). Belo Horizonte implantou duas unidades-piloto de Refúgios Climáticos no hipercentro, com no mínimo seis estruturas cada, entre elas pontos de hidratação, resfriamento por aspersão ou névoa, sombreamento e áreas de descanso, escolhidas por vulnerabilidade às ondas de calor, circulação de pessoas e exposição a ilhas de calor (BELO HORIZONTE, 2025). O Rio de Janeiro opera, pelo Centro de Operações e Resiliência, um sistema de cinco Níveis de Calor, que combina temperatura e duração e, nos níveis mais altos, indica ou abre equipamentos públicos como pontos de resfriamento (COR RIO, [s.d.]). No lado da tecnologia, a Libelium oferece a municípios plataformas de sensores ambientais, com até seis sensores por nó, entre eles temperatura, umidade e pressão atmosférica (LIBELIUM, 2015). O que o SEMASA se propõe a fazer difere dessas referências: nas páginas oficiais consultadas, Barcelona e Belo Horizonte descrevem a rede e a localização dos refúgios, o Rio descreve alertas para a cidade inteira, e nenhuma delas descreve medir e informar as condições ambientais de cada ponto, que é o foco do Termo de Abertura do Projeto (TAPI) (SEMASA, 2026a).

&emsp;O modelo de negócio do setor é o do serviço público: o município planeja suas ações pelo Plano Plurianual (PPA 2026-2029), que define diretrizes, objetivos e metas, e as orça pela Lei Orçamentária Anual, que traduz essas metas em orçamento anual (SANTO ANDRÉ, [s.d.]). Os municípios também recorrem a financiamento e a apoio de outras esferas. O Fundo Clima do BNDES, na linha de desenvolvimento urbano resiliente, financia até 100% dos itens financiáveis, inclusive sistemas municipais de gestão, monitoramento e operação urbana, com custo financeiro de 6,5% ao ano mais taxa do BNDES a partir de 1,2% ao ano para entes públicos, operações de R$ 20 milhões a R$ 500 milhões e prazo de até 300 meses para itens como infraestrutura verde e drenagem (BNDES, [s.d.]). O governo federal oferece, pelo AdaptaCidades, capacitação, informações de risco climático, orientação metodológica e orientação para acessar investimento e financiamento (BRASIL, [s.d.]a), e o Mutirão Global Contra o Calor Extremo promete aos municípios participantes apoio técnico e acesso a linhas de financiamento (SANTO ANDRÉ, 2025). Projetos-piloto e parcerias técnicas completam o modelo: o TAPI prevê que a solução seja desenvolvida por equipe técnica e estudantes e que os dados gerados subsidiem a expansão e o aperfeiçoamento da estratégia municipal de enfrentamento ao calor extremo (SEMASA, 2026a).

&emsp;A primeira tendência do setor é a adaptação ao calor virar política pública estruturada. O Plano Clima 2024-2035 organiza a adaptação em uma Estratégia Nacional e 16 planos setoriais e temáticos (BRASIL, [s.d.]b), o AdaptaCidades apoia estados e municípios na elaboração de planos locais (BRASIL, [s.d.]a), e Santo André integra o Mutirão Global Contra o Calor Extremo, que prevê avaliar a vulnerabilidade ao calor urbano e implementar projetos de resfriamento passivo e Soluções Baseadas na Natureza (SANTO ANDRÉ, 2025). A segunda é a ampliação dos refúgios climáticos: Barcelona expandiu a rede em quase cem espaços em um ano e a leva a bairros de menor cobertura e maior vulnerabilidade (AJUNTAMENT DE BARCELONA, 2026), e Belo Horizonte planeja distribuir os refúgios por todas as regionais (BELO HORIZONTE, 2025). A terceira é a gestão do calor por níveis de alerta, que a Organização Mundial da Saúde apoia, junto com planos de ação contra o calor (WORLD HEALTH ORGANIZATION, [s.d.]), e que o Rio adota com cinco níveis (COR RIO, [s.d.]) e Santo André adota com um protocolo de três níveis e as Hidro Estações (DEFESA CIVIL DE SANTO ANDRÉ, 2025). A quarta é o uso de dados locais e da participação da população: a Defesa Civil de Santo André mantém a Rede Cidadã de Monitoramento Climático, em que voluntários registram diariamente chuva e temperatura, e publica os dados em arquivos mensais (DEFESA CIVIL DE SANTO ANDRÉ, [s.d.]). Em conjunto, essas tendências apontam para cidades que monitoram o calor com mais detalhe e informam a população em tempo hábil, e é nesse espaço que o projeto do SEMASA se insere.

&emsp;Para avaliar a pressão competitiva no setor do parceiro, aplicou-se o modelo das cinco forças de Porter ao SEMASA e à sua estratégia de refúgios climáticos. Como o SEMASA é uma autarquia municipal (SEMASA, [s.d.]a) e não vende ao mercado, as forças foram adaptadas: os concorrentes são os governos e as soluções que atendem à mesma necessidade, os clientes são o município, que contrata e decide, e a população, que usa os espaços, e os fornecedores são quem entrega tecnologia, dados e apoio operacional. Cada força recebeu um nível baixo, médio ou alto de pressão, e a Figura 1 resume o resultado.

<div align="center">
  <sub>Figura 1 – Cinco forças de Porter aplicadas ao SEMASA</sub><br>
  <img src="../assets/cinco-forcas-semasa.png" width="100%" alt="Diagrama das cinco forças de Porter do SEMASA, com a rivalidade entre concorrentes no centro e, ao redor, fornecedores, novos entrantes, clientes e substitutos, cada um com seu nível e três evidências"><br>
  <sup>Fonte: Autoria própria, com base nas referências citadas nesta seção.</sup>
</div>

&emsp;Os parágrafos a seguir detalham o nível, a justificativa e as fontes de cada força.

&emsp;**1. Rivalidade entre concorrentes (baixa).** O SEMASA atende apenas o território de Santo André, com 748.919 habitantes em 175,8 km² (IBGE, 2022a), e não há outro órgão disputando esse público. As referências do setor são outras cidades que atendem os próprios moradores: Barcelona mantém mais de 500 refúgios climáticos (AJUNTAMENT DE BARCELONA, 2026), Belo Horizonte implantou unidades-piloto no hipercentro (BELO HORIZONTE, 2025), o Rio de Janeiro opera cinco níveis de calor (COR RIO, [s.d.]) e São Paulo mantém desde 20 de setembro de 2023 a Operação Altas Temperaturas, acionada a partir de 32 °C, com tendas de sombra abertas das 10h às 16h (SÃO PAULO, [s.d.]). Essas cidades são parâmetros de comparação e não rivais e, nas páginas consultadas, nenhuma descreve medir as condições de cada ponto. A rivalidade que existe é por recursos: Santo André integra o Mutirão Global Contra o Calor Extremo, iniciativa que reúne 185 cidades (SANTO ANDRÉ, 2025), e os municípios recorrem às mesmas fontes de apoio, como o Fundo Clima do BNDES (BNDES, [s.d.]) e o AdaptaCidades (BRASIL, [s.d.]a). Por isso a força é baixa, e não nula.

&emsp;**2. Poder dos fornecedores (média).** Há três grupos de fornecedores. O primeiro é o de hardware e nuvem. A lista de materiais da seção 3.1.7 prevê uma unidade montada com componentes comuns de varejistas nacionais, como a ESP32-S3, o sensor de temperatura e umidade, o display, os LEDs e o buzzer, com subtotal de R$ 431,23 para os itens já cotados em 22 de outubro de 2026 e três itens ainda sem cotação (a placa de circuito, a fiação e os recortes do gabinete), e a referência de preço do display está indicada como esgotada. Plataformas prontas também existem, como a da Libelium, que oferece a municípios até seis sensores por nó, entre eles temperatura e umidade (LIBELIUM, 2015). O TAPI prevê ainda entregáveis como o painel em nuvem (SEMASA, 2026a), cuja hospedagem ainda não consta na lista de materiais. O segundo é o de dados oficiais: a Defesa Civil se apoia em dados do INMET e do CEMADEN, em imagens de satélite e no radar do SAISP (DEFESA CIVIL DE SANTO ANDRÉ, 2025). O terceiro é o de apoio operacional aos refúgios: no protocolo de calor, a Sabesp garante o fornecimento contínuo de água potável e a CPTM facilita a montagem das estações em áreas sob sua administração (DEFESA CIVIL DE SANTO ANDRÉ, 2025), e a Sabesp assumiu os serviços de água e esgoto do município em 2019 (SEMASA, [s.d.]a). Há um contrapeso: o TAPI prevê que a solução seja desenvolvida por equipe técnica e estudantes, com a documentação técnica entre as entregas (SEMASA, 2026a), o que reduz a dependência de uma plataforma proprietária. O nível é médio porque a dependência de componentes, de nuvem e do apoio de terceiros é real, e os itens sem cotação e o display esgotado mostram que a cadeia de suprimento ainda não está fechada.

&emsp;**3. Ameaça de novos entrantes (média).** A porta de entrada é jurídica e técnica. A Lei nº 14.133/2021 prevê o pregão e a concorrência, e o pregão é adotado quando o objeto tem padrões de desempenho e qualidade definidos objetivamente pelo edital (BRASIL, 2021b). O marco legal das startups vai além: permite à administração pública, inclusive à municipal, contratar o teste de soluções inovadoras em licitação de modalidade especial, cujo escopo pode se restringir ao problema e aos resultados esperados, sem descrever a solução técnica (BRASIL, 2021a, arts. 12 e 13). Como já existem plataformas prontas de sensores (LIBELIUM, 2015), a barreira técnica é baixa. O que limita a ameaça são as condições do projeto: o TAPI exclui localização indoor, atuador de reposição de água, monitoramento individual e alerta oficial (SEMASA, 2026a), e o município já tem uma rede própria de 26 estações meteorológicas automáticas e a Rede Cidadã de Monitoramento Climático (DEFESA CIVIL DE SANTO ANDRÉ, 2025, [s.d.]), de modo que um entrante precisaria oferecer algo que essas redes não oferecem.

&emsp;**4. Poder dos clientes (alta).** O cliente é o município, que define o problema, as restrições e os stakeholders do projeto, entre eles a Defesa Civil, a Secretaria de Saúde e as equipes de manutenção urbana (SEMASA, 2026a), e que controla o orçamento: o planejamento vem do PPA 2026-2029 e da Lei Orçamentária Anual (SANTO ANDRÉ, [s.d.]). Na operação, a Secretaria de Meio Ambiente e Mudanças Climáticas lidera as Hidro Estações e a Defesa Civil coordena a comunicação de risco (DEFESA CIVIL DE SANTO ANDRÉ, 2025). Os beneficiários finais são os munícipes, dos quais 13,6% têm 65 anos ou mais e 16,2% têm até 14 anos (IBGE, 2022b), faixas que o TAPI cita entre as mais vulneráveis ao calor (SEMASA, 2026a), e eles não pagam pelo serviço: as Hidro Estações oferecem água potável gratuita (DEFESA CIVIL DE SANTO ANDRÉ, 2025). Sem um usuário pagante para equilibrar a relação, o poder de decisão fica concentrado no contratante público, e o projeto deve responder a ele.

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

### 3.1.2. Análise SWOT (sprint 1)	

&emsp;A análise SWOT organiza o que favorece e o que limita o SEMASA no enfrentamento do calor extremo. Para o parceiro, ela mostra em que a solução pode se apoiar e qual lacuna precisa preencher. A **Figura 2** resume a análise: forças e fraquezas são internas à autarquia; oportunidades e ameaças, externas.

<div align="center">
  <sub>Figura 2 – Análise SWOT do SEMASA</sub><br>
  <img src="../assets/swot-semasa.png" width="100%" alt="Quadrante SWOT do SEMASA com forças, fraquezas, oportunidades e ameaças"><br>
  <sup>Fonte: Autoria própria, com base nas referências citadas nesta seção.</sup>
</div>

&emsp;Entre as forças, o SEMASA reúne drenagem, resíduos e gestão ambiental numa só autarquia (DIÁRIO DO GRANDE ABC, 2026b), já executa Soluções Baseadas na Natureza no Centro (DIÁRIO DO GRANDE ABC, 2026a) e tem 61,9% do território em macrozona de proteção ambiental (DEVIENNE, 2023). Conta ainda com diagnóstico próprio das ilhas de calor, que cruzou dados da Defesa Civil e da plataforma UrbVerde (SEMASA, 2026b), e com a rede municipal de dados, formada por estações meteorológicas, câmeras e o SIGA (informação verbal)[^kickoff].

&emsp;A principal fraqueza é que essa rede não mede o microclima dos refúgios: as estações ficam em outros pontos, e a própria Defesa Civil reconhece que uma estação não capta microclimas (DIÁRIO DO GRANDE ABC, 2026c). Sem essa medição, o SEMASA não tem indicadores que comprovem a efetividade dos refúgios, e as ferramentas que já oferece à população, como o SIGA, são pouco usáveis (informação verbal)[^kickoff]. Duas fraquezas atingem os refúgios diretamente: a drenagem, responsável pelos jardins de chuva que acompanham os refúgios (DIÁRIO DO GRANDE ABC, 2026a), saiu da autarquia em 2021 e só voltou em dezembro de 2025 (DIÁRIO DO GRANDE ABC, 2026b); e a água dos pontos de hidratação depende da Sabesp, que opera o abastecimento desde 2019 (ABC DO ABC, 2019).

&emsp;No ambiente externo, as oportunidades são institucionais e de infraestrutura: a adesão ao Mutirão Global contra o Calor Extremo (SANTO ANDRÉ, 2025), o programa Santo André pelo Clima (DIÁRIO DO GRANDE ABC, 2026a), o Wi-Fi público em 50 pontos (ABC DO ABC, 2026), refúgios já adotados em Barcelona e Belo Horizonte (AJUNTAMENT DE BARCELONA, 2026; BELO HORIZONTE, 2025) e canais de dados abertos e de escuta da população, como a plataforma UrbVerde, da USP (JORNAL DA USP, 2025), e o aplicativo Colab, já usado pela Prefeitura em consulta sobre os parques (DIÁRIO DO GRANDE ABC, 2025b). As ameaças combinam clima e operação: ondas de calor associadas a cerca de 120 mil mortes no Brasil entre 2000 e 2019 (ISC/UFBA, 2026), o verão 2026/2027 sob El Niño (ABC AGORA, 2026), diferença de até 7,5 °C entre pontos da cidade (DIÁRIO DO GRANDE ABC, 2026c), furto de equipamentos públicos (DIÁRIO DO GRANDE ABC, 2025a) e conectividade irregular na periferia (informação verbal)[^kickoff].

&emsp;Como ganho, a SWOT mostrou que o SEMASA tem mandato, diagnóstico e rede de dados, mas não mede o que acontece dentro dos refúgios nem comprova a efetividade deles. Essa lacuna define o foco do dispositivo, e as ameaças de furto e de conectividade passam a ser tratadas na Matriz de Riscos (Seção 3.1.5).

[^kickoff]: Informação fornecida pela equipe do SEMASA na reunião de kickoff do projeto com o Inteli, em São Paulo, em outubro de 2026.

### 3.1.3. Descrição da Solução a ser Desenvolvida (sprint 1)	

#### 3.1.3.1 Qual é o problema a ser resolvido

#### 3.1.3.2 Qual a solução proposta (visão de negócios)

#### 3.1.3.3 Como a solução proposta deverá ser utilizada

#### 3.1.3.4 Quais os benefícios trazidos pela solução proposta

#### 3.1.3.5 Qual será o critério de sucesso e qual medida será utilizada para o avaliar
	
### 3.1.4. Value Proposition Canvas (sprint 1)	

&emsp;O Value Proposition Canvas foi aplicado à solução em desenvolvimento, o dispositivo instalado no refúgio com sua interface local e o painel em nuvem, e não ao SEMASA em geral. Foram feitos dois canvas, porque o TAPI define dois grupos com tarefas e dores diferentes: os munícipes e usuários dos espaços públicos, entre eles pedestres, idosos, crianças e trabalhadores externos, e o SEMASA e a gestão municipal, com as equipes de manutenção (SEMASA, 2026a). As **Figuras 3 e 4** apresentam os canvas, e os códigos de cada campo ligam as dores aos aliviadores (A1 responde a D1) e os ganhos aos criadores de ganho (C1 gera G1). Os campos foram conferidos com as personas da Seção 3.2.1, que descrevem esses usuários em detalhe.

<div align="center">
  <sub>Figura 3 – Value Proposition Canvas do segmento de munícipes e usuários dos espaços públicos</sub><br>
  <img src="../assets/vpc-municipe.png" width="100%" alt="Value Proposition Canvas do segmento de munícipes e usuários dos espaços públicos, com produtos e serviços, criadores de ganho e aliviadores de dor de um lado, e ganhos, dores e tarefas do cliente do outro"><br>
  <sup>Fonte: Autoria própria, adaptado do template da turma, com base em SEMASA (2026a).</sup>
</div>

<div align="center">
  <sub>Figura 4 – Value Proposition Canvas do segmento de SEMASA e gestão municipal, com as equipes de manutenção</sub><br>
  <img src="../assets/vpc-semasa.png" width="100%" alt="Value Proposition Canvas do segmento de SEMASA e gestão municipal, com produtos e serviços, criadores de ganho e aliviadores de dor de um lado, e ganhos, dores e tarefas do cliente do outro"><br>
  <sup>Fonte: Autoria própria, adaptado do template da turma, com base em SEMASA (2026a).</sup>
</div>

&emsp;Para quem procura o refúgio, o que mais pesa é a exposição ao calor, que pode levar a exaustão térmica e desidratação (D1), e a falta de uma informação que se entenda no próprio local (D2 e D3). O dispositivo responde com o nível de conforto, mostrado em três estados e cores no ponto, que explica os números de umidade e de índice de calor (A3), os quais continuam no display como apoio (A2), e indica quando buscar sombra e água (A1), o que corresponde aos requisitos RF004 a RF006 da Seção 3.3.1. O protótipo no simulador (Seção 3.4.1) já mostra a leitura e o nível no display e nos LEDs, e as orientações curtas do RF006 ainda estão planejadas. No nível grave, o buzzer soa e pode ser silenciado por um botão, com o LED vermelho continuando aceso (C2 e RF007). A medição, atualizada a cada 2 s, sustenta o ganho de uma informação simples e confiável (C1 e G1, RF001 a RF003): se o sensor falha, o display mostra -- no lugar dos valores e o LED amarelo pisca, de modo que nenhum dado errado é apresentado. Como a informação fica no dispositivo, ninguém precisa de celular, aplicativo ou cadastro (A4 e D4), e a solução não identifica quem passa nem coleta dado pessoal, o que atende a restrição do TAPI (C4 e G4) (SEMASA, 2026a).

&emsp;Para o SEMASA, a dor central é a ausência de dados contínuos em cada ponto (D1) e, por consequência, a falta de histórico para mostrar se um refúgio reduz a exposição ao calor (D2). A leitura contínua enviada ao painel, com a última leitura de cada refúgio, responde à primeira (A1, RF015), e o histórico armazenado e exibido em gráficos, com filtro de período, responde à segunda (A2, RF016 e RF017). Esse histórico também cria o ganho principal: a série de cada refúgio permite avaliar e aprimorar os pontos e reúne informação para expandir a estratégia municipal de enfrentamento ao calor extremo (C1, C2, G1 e G2) (SEMASA, 2026a). O acesso ao painel é restrito à gestão, com login (C4, G4 e RF014).

&emsp;As equipes de manutenção estão no mesmo segmento, como o TAPI as define, e a dor delas aparece em D3: sem acompanhamento contínuo, o defeito de um ponto tende a ser percebido tarde. Aqui é preciso separar o que é MVP do que é evolução, como a Proposta da solução (Seção 1.2) já faz. O MVP é um protótipo que mede temperatura e umidade, comunica o conforto térmico no local e transmite os dados ao painel, e por isso cobre a comunicação local do canvas dos munícipes e os aliviadores A1 e A2 do SEMASA. O acompanhamento da situação de cada ponto, com o status de cada dispositivo e o destaque dos que falharam ou deixaram de se comunicar (A3, C3, RF018 e RF019), e o estudo de viabilidade da água nos pontos de hidratação, com o sensor de vazão previsto no escopo (A4, RF020 a RF025) são evolução, e por isso aparecem nos canvas com as marcas (evolução) e (estudo).

&emsp;Os canvas respeitam as restrições do TAPI: não prometem alerta oficial, que continua com a Defesa Civil, nem identificação ou monitoramento de pessoas, dado pessoal, reposição automática de água ou localização em ambientes internos (SEMASA, 2026a). Dentro desses limites, o valor da solução está em dois lados que se complementam: a população passa a ter, no próprio refúgio, uma informação simples sobre o conforto do local, e o SEMASA passa a ter dados contínuos e histórico por refúgio para decidir onde manter, avaliar e expandir a sua rede.

### 3.1.5. Matriz de Riscos (sprint 1)	

&emsp;A Matriz de Riscos antecipa o que pode impedir o dispositivo de funcionar nos refúgios e define como o grupo vai responder. Para o SEMASA, ela mostra quais falhas ameaçam a medição contínua que a autarquia ainda não tem e quais oportunidades podem favorecer o projeto. A **Figura 5** posiciona onze ameaças (R1 a R11) e quatro oportunidades (OP1 a OP4) no template da turma, e as **Tabelas 1 e 2** justificam cada posição.

<div align="center">
  <sub>Figura 5 – Matriz de Riscos do projeto</sub><br>
  <img src="../assets/matriz-riscos.png" width="100%" alt="Matriz de Riscos com as ameaças R1 a R11 e as oportunidades OP1 a OP4 posicionadas por probabilidade e impacto"><br>
  <sup>Fonte: Autoria própria, no template da turma.</sup>
</div>

<div align="center"><sub>Tabela 1 – Ameaças ao projeto, da zona vermelha para a amarela e, dentro de cada zona, por exposição</sub></div>

| # | Ameaça | Probabilidade | Impacto | Zona | Justificativa | Plano de resposta |
|---|---|:---:|:---:|:---:|---|---|
| R1 | Furto ou depredação do dispositivo | 70% | Muito alto | Vermelha | Santo André lidera o ABC em furto de cabos (DIÁRIO DO GRANDE ABC, 2025a), e as estações de coleta sofrem invasões noturnas (informação verbal)[^kickoff] | Mitigar: instalar em próprios públicos com servidor presente, como já faz a Defesa Civil, em invólucro fechado e fixado |
| R3 | Falta de energia no ponto externo | 70% | Alto | Vermelha | Refúgios em área aberta podem não ter tomada (informação verbal)[^kickoff] | Mitigar: priorizar área coberta com tomada e avaliar bateria com painel solar |
| R5 | Leitura distorcida pelo sol | 70% | Alto | Vermelha | Sensor sem abrigo mede a radiação, e não a temperatura do ar (WORLD METEOROLOGICAL ORGANIZATION, 2024) | Mitigar: abrigo ventilado e calibração contra uma estação de referência |
| R2 | Interrupção da série de temperatura e umidade | 50% | Muito alto | Vermelha | É o que o parceiro pediu para não parar; sem série não há indicador (informação verbal)[^kickoff] | Mitigar: guardar as leituras no dispositivo e avisar no painel quando o ponto parar de enviar |
| R4 | Perda de conectividade | 50% | Alto | Vermelha | A cobertura é irregular em áreas periféricas (informação verbal)[^kickoff] | Mitigar: reenviar as leituras ao reconectar e usar o Wi-Fi público, presente em 50 pontos (ABC DO ABC, 2026) |
| R6 | Interface difícil para a população | 50% | Alto | Vermelha | A população tem dificuldade com o SIGA (informação verbal)[^kickoff] | Mitigar: cor acompanhada de palavra e teste com a persona do munícipe |
| R11 | Superaquecimento do dispositivo | 50% | Alto | Vermelha | O dispositivo fica exposto ao calor extremo que mede, de preferência em área externa (informação verbal)[^kickoff], e um invólucro ao sol aquece acima do ar (WORLD METEOROLOGICAL ORGANIZATION, 2024) | Mitigar: invólucro claro e ventilado, instalado à sombra |
| R8 | Coleta indevida de dado pessoal | 30% | Muito alto | Vermelha | O TAPI veda identificar usuários (SEMASA, 2026a), e a LGPD se aplica ao poder público (BRASIL, 2018) | Evitar: não coletar identificação (Seção 3.1.6) |
| R10 | Aumento de escopo | 70% | Moderado | Amarela | O kickoff trouxe pedidos novos, como jardim de chuva, integração com a Defesa Civil e refúgios noturnos (informação verbal)[^kickoff] | Aceitar: registrar como evolução fora do MVP, acordada com o parceiro |
| R9 | Locais de instalação indefinidos | 50% | Moderado | Amarela | O SEMASA ainda vai enviar os parques e os três pontos com hidratação (informação verbal)[^kickoff] | Aceitar: projetar para área aberta e fechada e confirmar os locais na Sprint 2 |
| R7 | Informação tomada como alerta oficial | 30% | Alto | Amarela | Alerta é atribuição da Defesa Civil e está fora do escopo (SEMASA, 2026a) | Evitar: aviso explícito na interface, remetendo à Defesa Civil |

<div align="center"><sup>Fonte: Autoria própria.</sup></div>

&emsp;Oito ameaças ficaram na zona vermelha, em três grupos. O ambiente físico do refúgio reúne o furto ou a depredação (R1), a falta de energia (R3), a leitura distorcida pelo sol (R5) e o superaquecimento do dispositivo (R11), que derrubam a medição no próprio ponto. A continuidade dos dados reúne a interrupção da série (R2), que é justamente o que o SEMASA pediu para não parar, e a perda de conectividade (R4). O uso pela população reúne a interface difícil (R6) e a coleta indevida de dado pessoal (R8), que afetam a confiança de quem usa o refúgio e a conformidade com o TAPI e a LGPD. As três ameaças da zona amarela (R10, R9 e R7) dependem mais de acordo com o parceiro do que de engenharia.

&emsp;As oportunidades são o inverso das ameaças: eventos que podem acontecer durante o projeto e favorecê-lo. A **Tabela 2** traz as quatro identificadas.

<div align="center"><sub>Tabela 2 – Oportunidades do projeto</sub></div>

| # | Oportunidade | Probabilidade | Impacto | Justificativa | Plano de aproveitamento |
|---|---|:---:|:---:|---|---|
| OP1 | Testar o protótipo em um refúgio real de Santo André | 50% | Alto | O SEMASA vai enviar a localização dos parques e de três pontos com hidratação (informação verbal)[^kickoff]; como esses locais ainda podem ficar indefinidos (R9), a probabilidade é a mesma |  Propor ao SEMASA um ponto com servidor presente e tomada para o primeiro teste em campo |
| OP2 | Validar as leituras com a rede de monitoramento da Defesa Civil | 50% | Alto | A Defesa Civil publica os dados da Rede Cidadã de Monitoramento Climático (DEFESA CIVIL DE SANTO ANDRÉ, [s.d.]) e reconhece que uma estação não capta microclimas (DIÁRIO DO GRANDE ABC, 2026c) | Comparar as leituras do dispositivo com a estação mais próxima para calibrar o sensor e medir a efetividade do refúgio |
| OP3 | Escalar a solução para outros refúgios e cidades | 30% | Muito alto | Santo André integra o Mutirão Global contra o Calor Extremo, que oferece apoio técnico e financiamento (SANTO ANDRÉ, 2025), e o Fundo Clima do BNDES financia sistemas municipais de monitoramento (BNDES, [s.d.]) | Documentar custo e resultado do protótipo para servir de base a uma expansão |
| OP4 | Ampliar o escopo com um mapa ou aplicativo para a população encontrar os refúgios | 50% | Moderado | O SEMASA indicou que a população precisa saber onde ficam os refúgios e quando funcionam (informação verbal)[^kickoff], e Barcelona já oferece mapa e lista dos seus refúgios (AJUNTAMENT DE BARCELONA, [s.d.]) | Registrar como evolução fora do MVP e propor um mapa dos refúgios a partir dos dispositivos cadastrados |

<div align="center"><sup>Fonte: Autoria própria.</sup></div>

&emsp;A OP4 não se confunde com o R10: o R10 trata de pedidos novos que surgem durante as sprints e ameaçam o prazo, e a OP4, de uma evolução planejada para depois do MVP. Se a OP4 virar escopo, a Seção 3.1.6 precisará ser revista, porque hoje a população não usa navegador nem tem dado coletado.

&emsp;Como ganho, a matriz mostrou que as ameaças mais graves vêm do ambiente físico do refúgio (R1, R3, R5 e R11), da continuidade dos dados (R2 e R4) e do uso pela população (R6 e R8). Isso orienta as próximas sprints: instalar onde há servidor e tomada, proteger o sensor e o invólucro do sol, guardar as leituras quando a internet cair e manter a interface simples e sem dado pessoal. Do lado positivo, testar em um refúgio real (OP1) e validar as leituras com a Defesa Civil (OP2) são as oportunidades a buscar primeiro, porque fortalecem o protótipo antes de qualquer expansão (OP3 e OP4).

### 3.1.6. Política de Privacidade de acordo com a LGPD (sprint 1)	

&emsp;A Política de Privacidade informa aos servidores do SEMASA e à população quais dados a solução trata, para quê e como eles são protegidos, como exige a LGPD do poder público (BRASIL, 2018). Para o parceiro, ela mostra que o monitoramento dos refúgios cumpre a restrição do TAPI de não identificar usuários (SEMASA, 2026a).

#### 3.1.6.1 Informações gerais sobre a empresa / organização

&emsp;O controlador dos dados é o Serviço Municipal de Saneamento Ambiental de Santo André (SEMASA), autarquia vinculada à administração municipal, com sede na Avenida José Caballero, 143, Centro, Santo André (SP), CEP 09040-210 (SEMASA, [s.d.]a). A política vale para a solução de monitoramento dos refúgios climáticos: o dispositivo instalado em cada refúgio e o painel de gestão usado pelos servidores.

#### 3.1.6.2 Informações sobre o tratamento de dados

&emsp;Como ente público, o SEMASA trata os dados para executar a política de enfrentamento ao calor extremo, com base no art. 7º, inciso III, e no art. 23 da LGPD, sem depender de consentimento (BRASIL, 2018). O tratamento segue os princípios da finalidade e da necessidade do art. 6º da mesma lei: só se tratam os dados indispensáveis ao controle de acesso ao painel, e o dispositivo não coleta dado pessoal.

#### 3.1.6.3 Quais são os dados coletados

&emsp;A solução foi desenhada para não coletar dado pessoal no dispositivo, como pede o TAPI (SEMASA, 2026a). A **Tabela 3** mapeia os dados de cada parte da solução. Os únicos dados pessoais, ou seja, informações ligadas a uma pessoa identificada ou identificável (BRASIL, 2018), ficam no painel de gestão: o login dos servidores do SEMASA, o cookie de sessão e os registros de acesso. A interface da população é a sinalização no próprio dispositivo, sem acesso por navegador, e por isso não coleta dado.

<div align="center"><sub>Tabela 3 – Mapa dos dados tratados pela solução</sub></div>

| Parte da solução | Dado | Dado pessoal? | Origem | Finalidade | Armazenamento | Retenção |
|---|---|:---:|---|---|---|---|
| Dispositivo | Temperatura, umidade, data e hora, identificador do dispositivo e local do refúgio | Não | Sensor | Informar o conforto térmico e formar o histórico do refúgio | Servidor em nuvem da solução | Enquanto durar o programa (dado ambiental) |
| Painel de gestão | Nome, e-mail institucional, senha armazenada com hash, cookie de sessão e registros de acesso | Sim | Cadastro feito pelo SEMASA e acesso do servidor ao painel | Controle de acesso e auditoria | Servidor em nuvem da solução | Cadastro: enquanto durar o vínculo do servidor; cookie: até o fim da sessão; registros de acesso: 6 meses, prazo de referência do Marco Civil da Internet (BRASIL, 2014) |

<div align="center"><sup>Fonte: Autoria própria.</sup></div>

&emsp;Com esse mapa, a política se limita aos dados de acesso dos servidores ao painel, sob controle do SEMASA, e as subseções seguintes partem da **Tabela 3**.

#### 3.1.6.4 Onde os dados são coletados 

&emsp;Os dados ambientais são coletados pelos sensores do dispositivo, no próprio refúgio. Os dados pessoais têm duas origens: o cadastro dos servidores, feito pelo SEMASA, e o acesso de cada servidor ao painel, que gera o cookie de sessão e os registros de acesso (**Tabela 3**). Nenhum dado é coletado da população que usa o refúgio.

#### 3.1.6.5 Para quais finalidades os dados serão utilizadas

&emsp;Os dados ambientais servem para informar o conforto térmico no refúgio, formar o histórico de cada ponto e medir a efetividade dos refúgios. Os dados dos servidores servem apenas para controlar o acesso ao painel e auditar o seu uso. Nenhum dado é usado para publicidade, venda ou criação de perfil de pessoas.

#### 3.1.6.6 Onde os dados ficam armazenados 

&emsp;Os dados ficam em um servidor em nuvem da solução, sob controle do SEMASA, com acesso restrito aos servidores cadastrados. O provedor e a localização desse servidor serão definidos na arquitetura da solução (Seção 3.3.5).

#### 3.1.6.7 Qual o período de armazenamento dos dados (retenção)

&emsp;Cada tipo de dado tem um prazo próprio (**Tabela 3**): o histórico ambiental, que não é dado pessoal, é mantido enquanto durar o programa; o cadastro do servidor, enquanto durar o vínculo; o cookie de sessão, até o fim da sessão; e os registros de acesso, por 6 meses, prazo usado como referência a partir do Marco Civil da Internet (BRASIL, 2014). Ao fim desses prazos, os dados pessoais são eliminados, como determina o art. 16 da LGPD (BRASIL, 2018).

#### 3.1.6.8 Uso de cookies e/ou tecnologias semelhantes

&emsp;A interface da população não usa cookies, porque é a sinalização no próprio dispositivo. O painel de gestão usa apenas um cookie de sessão, estritamente necessário para manter o servidor autenticado: ele é próprio da solução, temporário e apagado ao fim da sessão, na classificação do guia da ANPD (AUTORIDADE NACIONAL DE PROTEÇÃO DE DADOS, 2022). Não há cookies de publicidade, de análise de navegação ou de terceiros.

#### 3.1.6.9 Com quem esses dados são compartilhados (parceiros, fornecedores, subcontratados)

&emsp;Os dados pessoais dos servidores não são vendidos nem cedidos. Eles só passam pelo provedor de nuvem que hospeda a solução, como operador, que trata os dados segundo as instruções do SEMASA (BRASIL, 2018), ou são entregues por exigência legal ou ordem judicial. Os dados ambientais, que não são pessoais, podem ser compartilhados com a Defesa Civil e publicados para a população.

#### 3.1.6.10 Informações sobre medidas de segurança adotadas pela empresa

&emsp;Como exige o art. 46 da LGPD (BRASIL, 2018), a solução adota senha armazenada com hash, acesso ao painel restrito a servidores cadastrados, chave própria para cada dispositivo enviar dados e registro de acessos para auditoria. A criptografia da comunicação entre dispositivo, servidor e painel fica prevista como requisito não funcional de segurança, a ser registrado na Seção 3.3.3.

#### 3.1.6.11 Orientações sobre como a empresa/organização atende aos direitos dos usuários

&emsp;O SEMASA garante aos titulares, que aqui são os servidores cadastrados no painel, os direitos do art. 18 da LGPD: confirmação de que há tratamento, acesso aos dados, correção, anonimização, bloqueio ou eliminação de dados desnecessários ou excessivos, portabilidade e informação sobre com quem os dados são compartilhados (BRASIL, 2018). Os direitos ligados ao consentimento, como a revogação, não se aplicam, porque o tratamento se baseia na execução de política pública, e não no consentimento. Como a população não tem dado coletado, não há dado dela a consultar ou corrigir.

#### 3.1.6.12 Informações sobre como o titular de dados pode solicitar e exercer os seus direitos

&emsp;O titular faz a solicitação pelos canais de atendimento da Prefeitura de Santo André: o e-mail psanotifica@santoandre.sp.gov.br, o telefone 156 ou 0800 019 19 44 e a Ouvidoria da Cidade (SANTO ANDRÉ, [2026]). O pedido deve identificar o servidor e o direito que ele quer exercer.

#### 3.1.6.13 Informações de contato do Data Protection Officer (DPO) ou encarregado de proteção de dados da organização

&emsp;A LGPD exige que o controlador indique um encarregado e divulgue publicamente a identidade e o contato dele (BRASIL, 2018). Hoje nem o portal do SEMASA nem o da Prefeitura apresentam um encarregado (SANTO ANDRÉ, [2026]; SEMASA, [s.d.]a). Até essa indicação, as solicitações seguem os canais da subseção 3.1.6.12, e a publicação do encarregado fica como recomendação do grupo ao SEMASA.

&emsp;Como ganho, a política mostra ao SEMASA que a solução trata apenas os dados de acesso dos servidores ao painel, e nenhum dado da população, o que cumpre a restrição do TAPI. Ela também aponta a única pendência legal do parceiro: indicar e publicar o encarregado de dados.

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

Os requisitos funcionais (RF) descrevem **o que** a solução deve fazer para monitorar o conforto térmico dos refúgios climáticos da SEMASA. Eles foram definidos a partir do Termo de Abertura do Projeto (TAPI), dos itens cobrados no artefato (coleta via sensor, formatação para MQTT, conexão WiFi, chave de identificação de usuário e acesso ao dashboard, definição de devices na plataforma e representação gráfica dos dados) e do protótipo simulado no Wokwi (Seção 3.4.1). Os RF estão numerados em sequência (RF001, RF002…) e agrupados por parte da solução: dispositivo no refúgio, transmissão e devices, dashboard em nuvem e ponto de hidratação. Cada RF declara uma capacidade da solução. As condições e os critérios de decisão, como quando uma leitura é inválida ou está desatualizada, as faixas de conforto térmico e quando o aviso sonoro volta a soar, são regras de negócio e ficam na Seção 3.3.2. Valores ainda não definidos aparecem nos RF como parâmetros configuráveis, e o RF descreve o resultado esperado para o valor configurado.

O status **Implementado (Wokwi)** indica que o comportamento já funciona no protótipo simulado; **Planejado** indica que será desenvolvido nas próximas sprints.

**Dispositivo no refúgio climático**

| ID    | Descrição | Prioridade | Status |
|-------|-----------|------------|--------|
| RF001 | **Medir temperatura:** O dispositivo deve ler a temperatura do ar no refúgio climático a cada ciclo de leitura, usando o sensor de temperatura e umidade (DHT22 no protótipo). | Alta | Implementado (Wokwi) |
| RF002 | **Medir umidade relativa:** O dispositivo deve ler a umidade relativa do ar no mesmo ciclo de leitura da temperatura. | Alta | Implementado (Wokwi) |
| RF003 | **Detectar falha de leitura do sensor:** O dispositivo deve identificar quando o sensor não retornar uma leitura válida e indicar a falha no display (com `--` no lugar dos valores) e por LED. O tratamento da leitura inválida segue a Seção 3.3.2. | Alta | Implementado (Wokwi) |
| RF004 | **Classificar o conforto térmico:** O dispositivo deve classificar a condição do refúgio em um nível de conforto térmico a partir da temperatura e da umidade medidas. Os níveis (confortável, atenção e grave), as faixas de cada um e as leituras que podem ser classificadas são definidos na Seção 3.3.2. | Alta | Implementado (Wokwi) |
| RF005 | **Exibir as leituras e o nível no local:** O dispositivo deve mostrar continuamente no display a temperatura, a umidade e o nível de conforto atual, e acender o LED correspondente ao nível (verde, amarelo ou vermelho), sem exigir interação do munícipe. | Alta | Implementado (Wokwi) |
| RF006 | **Exibir orientações sobre o calor:** Nos níveis de atenção e grave, o display deve apresentar orientações curtas de proteção, como procurar sombra e se hidratar. | Média | Planejado |
| RF007 | **Emitir e silenciar o aviso sonoro:** O dispositivo deve acionar o buzzer no nível grave e ter um botão que o silencia. As condições para o aviso voltar a soar depois de silenciado estão na Seção 3.3.2. | Média | Implementado (Wokwi) |
| RF008 | **Conectar à rede WiFi:** O dispositivo deve conectar-se a uma rede WiFi configurada, indicar o estado da conexão e tentar reconectar automaticamente em caso de queda, sem interromper as leituras e a exibição local. | Alta | Planejado |

**Transmissão dos dados e devices na plataforma**

| ID    | Descrição | Prioridade | Status |
|-------|-----------|------------|--------|
| RF009 | **Formatar as leituras para MQTT:** O dispositivo deve montar cada leitura em uma mensagem para o protocolo MQTT, com tópico próprio do device e payload contendo o identificador do device, a data e hora da coleta, a temperatura, a umidade e o estado operacional. A mensagem não deve conter dados pessoais. | Alta | Planejado |
| RF010 | **Publicar as leituras no broker:** O dispositivo deve publicar as mensagens no broker MQTT configurado a cada intervalo de envio configurado. Com o intervalo configurado em N segundos, o broker deve receber uma mensagem do device a cada N segundos. | Alta | Planejado |
| RF011 | **Cadastrar devices na plataforma:** A plataforma deve permitir cadastrar cada dispositivo físico como um *device*, vinculado a um único refúgio climático, com nome, localização descritiva e status (ativo, inativo ou em manutenção). | Alta | Planejado |
| RF012 | **Identificar o device por chave:** A plataforma deve gerar um identificador e uma chave (token) para cada device cadastrado. O dispositivo envia os dois em cada mensagem, e a plataforma usa esses dados para associar a leitura ao refúgio do device e recusar mensagens com identificador ou chave inválidos. | Alta | Planejado |
| RF013 | **Informar o estado operacional do device:** O dispositivo deve enviar, junto com as leituras, o seu estado operacional (em operação ou com falha de sensor). | Média | Planejado |

**Dashboard em nuvem**

| ID    | Descrição | Prioridade | Status |
|-------|-----------|------------|--------|
| RF014 | **Controlar o acesso por chave de usuário:** O dashboard deve exigir uma chave de identificação de usuário (login e senha) para acesso e liberar as informações apenas a usuários cadastrados da gestão da SEMASA. | Alta | Planejado |
| RF015 | **Exibir a última leitura por refúgio:** O dashboard deve mostrar, para cada refúgio, a última leitura de temperatura e umidade com data e hora, e indicar quando ela estiver desatualizada, conforme o critério da Seção 3.3.2. | Alta | Planejado |
| RF016 | **Exibir o histórico em gráficos:** O dashboard deve apresentar gráficos de série temporal de temperatura e umidade por refúgio, com filtro de período. | Alta | Planejado |
| RF017 | **Armazenar o histórico de leituras:** A plataforma deve armazenar cada leitura recebida, associada ao device e à data e hora da coleta, e mantê-la disponível para consulta durante o período de retenção configurado. Uma leitura dentro desse período deve aparecer no histórico do refúgio no dashboard. | Alta | Planejado |
| RF018 | **Indicar o status de cada device:** O dashboard deve exibir o status de cada device: online, sem comunicação ou com falha de sensor. O critério de cada status segue a Seção 3.3.2. | Média | Planejado |
| RF019 | **Sinalizar a necessidade de manutenção:** O dashboard deve destacar os devices com falha de sensor ou sem comunicação, para que a equipe de manutenção saiba quais pontos verificar. | Média | Planejado |

**Ponto de hidratação (funcionalidade complementar)**

| ID    | Descrição | Prioridade | Status |
|-------|-----------|------------|--------|
| RF020 | **Indicar disponibilidade de água:** O dispositivo deve indicar se há água no ponto de hidratação e sinalizar a necessidade de reabastecimento, sem acionar reposição automática. | Baixa | Planejado |
| RF021 | **Detectar consumo de água:** O dispositivo deve detectar o início e o fim de cada retirada de água no ponto de hidratação a partir do sensor de consumo instalado no ponto (ex.: sensor de fluxo). | Baixa | Planejado |
| RF022 | **Indicar localmente o consumo de água:** Enquanto houver consumo detectado, o dispositivo deve sinalizá-lo na interface local (ex.: LED específico aceso). | Baixa | Planejado |
| RF023 | **Registrar e enviar o consumo:** O dispositivo deve registrar cada evento de consumo (início, fim e, se o sensor permitir, volume estimado) e enviá-lo à plataforma junto às demais leituras. | Baixa | Planejado |
| RF024 | **Exibir o consumo de água no dashboard:** O dashboard deve mostrar, por refúgio, se a água está em uso no momento e o histórico de consumo por período (ex.: eventos por hora ou volume por dia). | Baixa | Planejado |
| RF025 | **Sinalizar consumo anormal:** O sistema deve sinalizar para manutenção o ponto de hidratação quando o consumo contínuo passar do tempo máximo configurado (possível vazamento) ou quando não houver consumo durante o período configurado dentro do horário de funcionamento do refúgio (possível defeito). | Baixa | Planejado |

Um *device* é o registro do dispositivo físico dentro da plataforma, vinculado ao refúgio climático onde ele está instalado (RF011). O identificador e a chave do device (RF012) funcionam como usuário e senha do aparelho: toda leitura enviada leva essa chave, assim a plataforma sabe de qual refúgio veio o dado e recusa envios de dispositivos não cadastrados. Já a chave de usuário do dashboard (RF014) identifica as pessoas da gestão da SEMASA; nenhum RF identifica ou acompanha quem usa o refúgio.

Os níveis e avisos do dispositivo (RF004 a RF007) são orientativos e não substituem os alertas oficiais da Defesa Civil. Os requisitos RF020 a RF025 tratam da água no ponto de hidratação: o TAPI os coloca como funcionalidade complementar, sujeita a estudo de viabilidade, e o sistema nunca aciona reposição automática de água. O broker, o intervalo de envio, o período de retenção, os tempos de consumo e o modelo do sensor de água serão definidos nas próximas sprints.

### 3.3.2. Regras de Negócio (sprint 1, refinar até sprint 5)

As regras propostas a seguir traduzem as diretrizes do TAPI para o tratamento das leituras ambientais, a operação do dispositivo, a transmissão e o armazenamento dos dados, a visualização no dashboard e a comunicação local com os usuários do refúgio climático. Para permitir a verificação nesta etapa, as faixas de conforto adotam provisoriamente os mesmos parâmetros demonstrativos do protótipo Wokwi descrito na Seção 3.4.1. Esses valores não constituem critério clínico ou alerta meteorológico oficial e deverão ser validados com o Semasa e com a Secretaria de Saúde antes do uso em ambiente real.

| ID   | Descrição | RF associado |
|------|-----------|--------------|
| RN01 | Para o protótipo com DHT22, uma leitura somente deve ser considerada válida quando o sensor retornar valores numéricos finitos, com temperatura entre −40 °C e 80 °C e umidade relativa entre 0% e 100%. Se qualquer valor estiver ausente, não for numérico ou estiver fora desses limites, o sistema não deve calcular nem apresentar uma classificação de conforto como se fosse atual. Na substituição do sensor, os limites de validação deverão ser ajustados à faixa de medição documentada para o componente adotado. | — |
| RN02 | Enquanto não houver validação do parceiro, o nível de conforto térmico deve seguir os parâmetros demonstrativos da Seção 3.4.1: **grave** quando a temperatura for maior ou igual a 32 °C ou a umidade for menor que 30%; **atenção** quando, sem condição grave, a temperatura for maior ou igual a 29 °C ou a umidade for menor que 40%; e **confortável** nos demais casos válidos. A condição grave prevalece sobre a condição de atenção. | — |
| RN03 | Para cada ciclo de medição válido, a interface local deve comunicar, em linguagem simples, a temperatura, a umidade relativa e o respectivo nível de conforto térmico, sem depender da leitura exclusiva dos valores numéricos pelo usuário. | — |
| RN04 | Nos níveis de atenção e grave, a interface local deve apresentar orientações preventivas relacionadas à busca por sombra, à hidratação e à redução da exposição prolongada ao calor. O conteúdo dessas orientações deverá ser validado com o Semasa e com a Secretaria de Saúde antes do uso em ambiente real. | — |
| RN05 | No dashboard, a última medição deve ser identificada como desatualizada quando não houver nova mensagem autenticada do dispositivo por um período superior a duas vezes o intervalo de envio configurado. Uma medição desatualizada pode permanecer disponível no histórico, mas não deve ser apresentada como condição atual do refúgio. | — |
| RN06 | As medições do protótipo podem orientar a comunicação de conforto térmico, mas não podem ser apresentadas como alerta meteorológico ou de emergência oficial. Quando houver integração com um alerta oficial, a interface deve identificar explicitamente a fonte responsável, como a Defesa Civil. | — |
| RN07 | Cada dispositivo deve possuir um identificador único e estar vinculado a apenas um refúgio climático. | — |
| RN08 | Cada registro transmitido deve conter o identificador do dispositivo, o momento da coleta, a temperatura, a umidade e o estado operacional. Quando o estado for `em operação`, a temperatura e a umidade devem conter valores válidos; quando for `falha de sensor`, esses dois campos devem ser enviados como nulos, sem reutilizar a última medição válida como se fosse atual. | — |
| RN09 | Ao obter uma leitura inválida ou indisponível de temperatura ou umidade, o dispositivo deve transmitir o registro com estado `falha de sensor` e com os dois campos de medição nulos, conforme a RN08. Esse registro não pode ser enviado como uma medição ambiental em operação. | — |
| RN10 | As medições devem ser armazenadas em ordem cronológica e separadas de acordo com o refúgio climático que as originou. | — |
| RN11 | Para determinar o status do dispositivo, o sistema deve considerar **online** aquele cuja mensagem autenticada mais recente tenha sido recebida há, no máximo, duas vezes o intervalo de envio configurado e indique operação normal; **com falha de sensor** aquele cuja mensagem mais recente, recebida dentro desse período, informe a falha; e **sem comunicação** aquele que permaneça por período superior a duas vezes o intervalo de envio sem enviar mensagem autenticada. | — |
| RN12 | O cadastro de usuários do dashboard deve ser autorizado pela gestão da SEMASA. O perfil de **consulta** pode visualizar leituras, históricos e estados dos dispositivos; o perfil de **administração** também pode cadastrar usuários e dispositivos, vinculando cada dispositivo a um refúgio existente. Cada acesso deve utilizar uma credencial institucional individual e somente usuários cadastrados podem consultar as informações administrativas. | — |
| RN13 | A disponibilidade de água somente deve ser apresentada quando houver um mecanismo compatível de medição instalado no ponto de hidratação. | — |
| RN14 | O sistema não deve acionar automaticamente bombas, reposição de água ou qualquer outro mecanismo de reabastecimento. | — |
| RN15 | Quando o nível de conforto atingir o nível grave, o dispositivo deve ativar o aviso sonoro. O silenciamento deve valer apenas para a ocorrência grave atual; depois que o sistema sair desse nível, uma nova entrada no nível grave deve acionar novamente o aviso sonoro. | — |
| RN16 | A plataforma somente deve incorporar ao histórico um registro com estado `em operação` quando ele contiver identificador do dispositivo, momento da coleta e valores válidos de temperatura e umidade. Um registro com estado `falha de sensor` deve conter identificador, momento da coleta e os campos de temperatura e umidade nulos. Registros que não atendam ao conjunto de campos exigido para seu estado devem ser rejeitados. | — |
| RN17 | Quando a mensagem mais recente indicar falha do sensor, o dashboard deve apresentar a falha como estado atual do dispositivo. A última leitura ambiental válida pode continuar visível com sua data e hora originais, desde que seja marcada explicitamente como desatualizada e não seja apresentada como condição atual do refúgio. | — |
| RN18 | O dispositivo e suas interfaces não devem coletar, armazenar ou transmitir dados pessoais nem informações destinadas a identificar ou acompanhar individualmente os usuários dos refúgios climáticos. | — |
| RN19 | O monitoramento ambiental e a comunicação local devem permanecer ativos durante todo o ano enquanto o dispositivo estiver ligado, independentemente da estação, da existência de onda de calor ou da emissão de alerta oficial. | — |
| RN20 | Durante a indisponibilidade da rede WiFi, o dispositivo deve continuar realizando as leituras, a classificação e a comunicação local. Dados que não tenham sido recebidos pela plataforma não podem ser apresentados no dashboard como atuais; caso sejam enviados após a reconexão, devem conservar o momento original da coleta e a ordem cronológica. | — |
| RN21 | A interface acessível ao público pode apresentar medições ambientais, níveis de conforto e orientações preventivas, mas não deve expor credenciais, tokens, configurações de rede ou informações técnicas que comprometam a segurança física ou lógica dos equipamentos. | — |
| RN22 | Um consumo de água deve ser sinalizado para manutenção quando permanecer contínuo por tempo superior ao limite configurado ou quando não houver consumo durante o período configurado dentro do horário de funcionamento do refúgio. A ausência de consumo fora desse horário não deve gerar sinalização. | — |
| RN23 | O volume consumido somente deve ser calculado e apresentado quando houver sensor compatível e calibrado para essa medição. Sem essa capacidade, o sistema deve registrar apenas o início, o fim e a duração do evento de consumo, sem estimar volume. | — |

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

ABC AGORA. Santo André lança Plano Operação Chuvas de Verão 2026/2027 com foco em ações de prevenção do El Niño. **ABC Agora**, 14 out. 2026. Disponível em: https://abcagora.com.br/2026/10/14/santo-andre-operacao-chuvas-de-verao/. Acesso em: 15 out. 2026.

ABC DO ABC. Sabesp assume gestão dos serviços de água e esgoto de Santo André. **ABC do ABC**, 1 ago. 2019. Disponível em: https://abcdoabc.com.br/sabesp-assume-gestao-dos-servicos-de-agua-e-esgoto-de-santo-andre/. Acesso em: 15 out. 2026.

ABC DO ABC. Santo André atinge 50 pontos de Wi-Fi gratuito. **ABC do ABC**, 22 jan. 2026. Disponível em: https://abcdoabc.com.br/santo-andre-oferece-de-wi-fi-gratuito/. Acesso em: 19 out. 2026.

AJUNTAMENT DE BARCELONA. **Climate Shelters Network**. Barcelona: Ajuntament de Barcelona, [s.d.]. Disponível em: https://www.barcelona.cat/barcelona-pel-clima/en/specific-actions/climate-shelters-network. Acesso em: 21 out. 2026.

AJUNTAMENT DE BARCELONA. Over 500 climate shelters to beat the heat this summer. **Info Barcelona**, Barcelona, 16 jun. 2026. Disponível em: https://www.barcelona.cat/infobarcelona/en/tema/climate-emergency/mes-de-500-refugis-climatics-per-combatre-la-calor-aquest-estiu-2026_1646096.html. Acesso em: 21 out. 2026.

AUTORIDADE NACIONAL DE PROTEÇÃO DE DADOS (Brasil). **Cookies e proteção de dados pessoais**: guia orientativo. Versão 1.0. Brasília, DF: ANPD, out. 2022. Disponível em: https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia-orientativo-cookies-e-protecao-de-dados-pessoais.pdf. Acesso em: 21 out. 2026.

BELO HORIZONTE (Município). Secretaria Municipal de Meio Ambiente. **Refúgios climáticos**. Belo Horizonte: PBH, 2025. Disponível em: https://prefeitura.pbh.gov.br/meio-ambiente/refugios-climaticos. Acesso em: 19 out. 2026.

BNDES. **Fundo Clima – Desenvolvimento Urbano Resiliente e Sustentável**. Rio de Janeiro: BNDES, [s.d.]. Disponível em: https://www.bndes.gov.br/wps/portal/site/home/financiamento/produto/fundo-clima/fundo-clima-desenvolvimento-urbano-resiliente-sustentavel. Acesso em: 21 out. 2026.

BRASIL. **Lei Complementar nº 182, de 1º de junho de 2021**: institui o marco legal das startups e do empreendedorismo inovador. Brasília: Presidência da República, 2021a. Disponível em: https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp182.htm. Acesso em: 21 out. 2026.

BRASIL. **Lei nº 12.965, de 23 de abril de 2014**. Estabelece princípios, garantias, direitos e deveres para o uso da Internet no Brasil (Marco Civil da Internet). Brasília, DF: Presidência da República, 2014. Disponível em: https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12965.htm. Acesso em: 20 out. 2026.

BRASIL. **Lei nº 13.709, de 14 de agosto de 2018**. Lei Geral de Proteção de Dados Pessoais (LGPD). Brasília, DF: Presidência da República, 2018. Disponível em: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm. Acesso em: 19 out. 2026.

BRASIL. **Lei nº 14.133, de 1º de abril de 2021**: Lei de Licitações e Contratos Administrativos. Brasília: Presidência da República, 2021b. Disponível em: https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm. Acesso em: 21 out. 2026.

BRASIL. Ministério das Comunicações. Como receber alertas da Defesa Civil sobre situações de emergência no celular? **Ministério das Comunicações**, Brasília, 21 jul. 2026. Disponível em: https://www.gov.br/mcom/pt-br/noticias/noticias_alt/2026/julho/como-receber-alertas-da-defesa-civil-sobre-situacoes-de-emergencia-no-celular. Acesso em: 21 out. 2026.

BRASIL. Ministério do Meio Ambiente e Mudança do Clima. **AdaptaCidades**. Brasília: MMA, [s.d.]a. Disponível em: https://www.gov.br/mma/pt-br/composicao/smc/adaptacidades-1. Acesso em: 21 out. 2026.

BRASIL. Ministério do Meio Ambiente e Mudança do Clima. **Plano Clima**. Brasília: MMA, [s.d.]b. Disponível em: https://www.gov.br/mma/pt-br/composicao/smc/plano-clima-1. Acesso em: 21 out. 2026.

COR RIO. **Níveis de Calor**. Rio de Janeiro: Centro de Operações e Resiliência da Prefeitura do Rio de Janeiro, [s.d.]. Disponível em: https://cor.rio/niveis-de-calor/. Acesso em: 21 out. 2026.

DEFESA CIVIL DE SANTO ANDRÉ. **Boletim mensal**: fevereiro de 2026. Santo André: Defesa Civil de Santo André, 2026. Disponível em: https://portais.santoandre.sp.gov.br/defesacivil/wp-content/uploads/sites/6/2026/05/Boletim-Defesa-Civil-Fev2026-1.pdf. Acesso em: 20 out. 2026.

DEFESA CIVIL DE SANTO ANDRÉ. **Plano de Contingência para o Período de Chuvas de Verão (POCV) 2025-2026**. Santo André: Defesa Civil de Santo André, set. 2025. Disponível em: https://portais.santoandre.sp.gov.br/defesacivil/wp-content/uploads/sites/6/2025/10/Plano-de-Contigencia-Chuvas-de-Verao-2025_2026-Consulta-Publica.pdf. Acesso em: 21 out. 2026.

DEFESA CIVIL DE SANTO ANDRÉ. **Rede Cidadã de Monitoramento Climático**: dados mensais. Santo André: Defesa Civil de Santo André, [s.d.]. Disponível em: https://portais.santoandre.sp.gov.br/defesacivil/rede-cidada-de-monitoramento-climatico-2/. Acesso em: 21 out. 2026.

DEVIENNE, Mariangela. **Gestão ambiental no município de Santo André**: 25 anos. Santo André: SEMASA; Prefeitura de Santo André, 2023. ISBN 978-85-89090-04-9. Disponível em: https://portais.santoandre.sp.gov.br/semasa/wp-content/uploads/sites/13/2024/12/Livro-25-Anos-da-Gestao-Ambiental-DGA-2024.pdf. Acesso em: 19 out. 2026.

DIÁRIO DO GRANDE ABC. Grande ABC registra queda de 42% em furtos de cabos, mas ainda soma 440 casos. **Diário do Grande ABC**, Santo André, 1 ago. 2025a. Disponível em: https://www.dgabc.com.br/Noticia/4249009/grande-abc-registra-queda-de-42-em-furtos-de-cabos-mas-ainda-soma-440-casos. Acesso em: 19 out. 2026.

DIÁRIO DO GRANDE ABC. Santo André abre consulta pública sobre parques e unidades de conservação. **Diário do Grande ABC**, Santo André, 2 set. 2025b. Disponível em: https://www.dgabc.com.br/Noticia/4254929/santo-andre-abre-consulta-publica-sobre-parques-e-unidades-de-conservacao. Acesso em: 21 out. 2026.

DIÁRIO DO GRANDE ABC. Santo André amplia práticas de Soluções Baseadas na Natureza na região central. **Diário do Grande ABC**, Santo André, 10 out. 2026a. Disponível em: https://www.dgabc.com.br/Noticia/4352019/santo-andre-amplia-praticas-de-solucoes-baseadas-na-natureza-na-regiao-central. Acesso em: 15 out. 2026.

DIÁRIO DO GRANDE ABC. Santo André integra saneamento ambiental com gestão de drenagem. **Diário do Grande ABC**, Santo André, 14 jan. 2026b. Disponível em: https://www.dgabc.com.br/Noticia/4279429/santo-andre-integra-saneamento-ambiental-com-gestao-de-drenagem. Acesso em: 15 out. 2026.

DIÁRIO DO GRANDE ABC. Santo André tem diferença de 7,5 °C de temperatura. **Diário do Grande ABC**, Santo André, 29 ago. 2026c. Disponível em: https://www.dgabc.com.br/Noticia/4343965/santo-andre-tem-diferenca-de-7-5%C2%B0c-de-temperatura. Acesso em: 19 out. 2026.

IBGE. **Censo Demográfico 2022**: Tabela 4714 – População residente, área da unidade territorial e densidade demográfica. Rio de Janeiro: IBGE, 2022a. Disponível em: https://sidra.ibge.gov.br/tabela/4714. Acesso em: 21 out. 2026.

IBGE. **Censo Demográfico 2022**: Tabela 9514 – População residente, por sexo, idade e forma de declaração da idade. Rio de Janeiro: IBGE, 2022b. Disponível em: https://sidra.ibge.gov.br/tabela/9514. Acesso em: 21 out. 2026.

INMET. Inmet emite alerta para onda de calor nos próximos dias. **Portal INMET**, Brasília, 8 nov. 2023. Disponível em: https://portal.inmet.gov.br/noticias/inmet-emite-alerta-para-onda-de-calor-nos-pr%C3%B3ximos-dias. Acesso em: 21 out. 2026.

ISC/UFBA. Estudo inédito estima que ondas de calor estiveram associadas a 120 mil mortes no Brasil em duas décadas. **Instituto de Saúde Coletiva da UFBA**, Salvador, 19 jun. 2026. Disponível em: https://isc.ufba.br/estudo-inedito-estima-que-ondas-de-calor-estiveram-associadas-a-120-mil-mortes-no-brasil-em-duas-decadas/. Acesso em: 19 out. 2026. Divulga o relatório *Saúde e Ondas de Calor no Brasil* (MCTI; Fiocruz; ISC/UFBA).

JORNAL DA USP. Plataforma de monitoramento das áreas verdes urbanas permite desenvolvimento colaborativo. **Jornal da USP**, São Paulo, 25 fev. 2025. Disponível em: https://jornal.usp.br/?p=859398. Acesso em: 21 out. 2026.

LIBELIUM. Libelium releases smart cities sensor platform for precise urban monitoring. **Libelium World**, 5 maio 2015. Disponível em: https://www.libelium.com/libeliumworld/new-smart-cities-platform-air-quality-dust-sound-light-precision-sensors/. Acesso em: 21 out. 2026.

SANTO ANDRÉ (Município). Prefeitura Municipal. **Consulta Pública PPA 2026-2029 / LOA 2026**. Santo André: Prefeitura Municipal de Santo André, [s.d.]. Disponível em: https://web.santoandre.sp.gov.br/consulta-publica-ppa-2026-2029/tmp/. Acesso em: 21 out. 2026.

SANTO ANDRÉ (Município). Prefeitura Municipal. **LGPD - Política de Privacidade**. Santo André: Prefeitura Municipal de Santo André, [2026]. Disponível em: https://web.santoandre.sp.gov.br/portal/privacidade. Acesso em: 21 out. 2026.

SANTO ANDRÉ (Município). Serviço Municipal de Saneamento Ambiental. Santo André se junta a 185 cidades no Mutirão Global Contra o Calor Extremo. **Portal SEMASA**, Santo André, 21 nov. 2025. Disponível em: https://portais.santoandre.sp.gov.br/semasa/2025/11/21/santo-andre-se-junta-a-185-cidades-no-mutirao-global-contra-o-calor-extremo/. Acesso em: 15 out. 2026.

SÃO PAULO (Município). Secretaria Municipal da Saúde. **Operação Altas Temperaturas**. São Paulo: Prefeitura de São Paulo, [s.d.]. Disponível em: https://prefeitura.sp.gov.br/web/saude/w/vigilancia_em_saude/altas_temperaturas. Acesso em: 21 out. 2026.

SEMASA. **Dispositivo IoT para refúgios climáticos**: Termo de Abertura do Projeto Inteli (TAPI), 1AMD4 – Solução para IoT. Santo André: SEMASA, 2026a.

SEMASA. **Estrutura e história**. Santo André: SEMASA, [s.d.]a. Disponível em: https://portais.santoandre.sp.gov.br/semasa/institucional-2/. Acesso em: 20 out. 2026.

SEMASA. **Kickoff do projeto**: Santo André contra o calor extremo. Apresentação em PDF. Santo André: SEMASA, 2026c. Apresentação de 16 out. 2026, por Elaine Colin, Alessandra Katrip e Fernando Cruseiro, no kickoff do projeto com o Inteli.

SEMASA. **Santo André contra o calor extremo**: estratégia de adaptação climática e mitigação de ilhas de calor urbanas. Santo André: Serviço Municipal de Saneamento Ambiental de Santo André; Secretaria de Meio Ambiente e Mudanças Climáticas, 2026b.

SEMASA. **Semasa em números**: ano base 2025. Santo André: SEMASA, [s.d.]b. Disponível em: https://portais.santoandre.sp.gov.br/semasa/institucional/semasa-em-numeros/. Acesso em: 20 out. 2026.

WORLD HEALTH ORGANIZATION. **Climate change: heat and health**. Geneva: WHO, [s.d.]. Disponível em: https://www.who.int/news-room/fact-sheets/detail/climate-change-heat-and-health. Acesso em: 21 out. 2026.

WORLD METEOROLOGICAL ORGANIZATION. **Guide to Instruments and Methods of Observation**: volume I, measurement of meteorological variables. Geneva: WMO, 2024. (WMO-No. 8). Disponível em: https://community.wmo.int/node/37733. Acesso em: 19 out. 2026.
