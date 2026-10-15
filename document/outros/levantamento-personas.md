# Levantamento de dados para as personas (Seção 3.2.1)

Este levantamento reúne os dados reais que sustentam as personas da Seção 3.2.1. As fontes são o
Termo de Abertura do Projeto (TAPI) da SEMASA e o projeto-piloto *Santo André contra o calor
extremo*, ambos entregues pelo parceiro, além de dados públicos sobre a população de Santo André.

## 1. Contexto do problema

Em episódios de calor extremo, quem circula ou permanece em áreas urbanas fica exposto a
desconforto térmico e a riscos à saúde. O município pretende implantar Pontos de Sombra, pontos de
hidratação e outros refúgios climáticos, e a efetividade deles depende de identificar, comunicar e
acompanhar as condições de cada local (SEMASA, 2026a).

O diagnóstico do projeto-piloto cruzou dados da Defesa Civil e da plataforma UrbVerde e encontrou
relação direta entre baixa densidade arbórea e estresse térmico em cinco bairros: Centro, Utinga,
Parque das Nações, Camilópolis e Campestre. São áreas de alta densidade construída, grande fluxo de
pedestres e superfícies impermeáveis. O piloto começa em um desses bairros (SEMASA, 2026b).

Os locais previstos para intervenção são eixos comerciais, rotas de pedestres e equipamentos
públicos de alta permanência e circulação: Unidades de Saúde, escolas, CRAS e terminais de ônibus
(SEMASA, 2026b).

## 2. Stakeholders do TAPI e decisão sobre persona

| Stakeholder (SEMASA, 2026a) | Relação com o refúgio climático | Parte da solução que usa | Vira persona? |
|---|---|---|---|
| Munícipes e usuários dos espaços públicos (pedestres, idosos, crianças, trabalhadores externos) | Beneficiários das estruturas e das informações | Interface local do dispositivo | **Sim**: persona principal (card #3) |
| SEMASA | Gestão dos dados ambientais e acompanhamento das condições microclimáticas | Painel (dashboard) em nuvem e histórico | **Sim**: gestora ambiental (card #4) |
| Equipes de manutenção urbana | Manutenção das estruturas, equipamentos e pontos de hidratação | Acompanhamento da situação dos pontos | **Sim**: técnico de manutenção (card #5) |
| Defesa Civil Municipal | Fonte de alertas e condições meteorológicas oficiais | Integração de informações oficiais, quando aplicável | Não: fornece dados ao sistema, mas não o opera no dia a dia |
| Secretaria de Saúde | Contribuição técnica para as orientações sobre o calor | Conteúdo das orientações da interface | Não: define conteúdo, não usa o sistema |
| Equipe técnica e estudantes | Desenvolvimento e manutenção da solução | Todo o sistema | Não: é quem constrói a solução |

## 3. Grupos vulneráveis ao calor

O projeto-piloto prioriza **idosos, crianças e pessoas com comorbidades** como os mais afetados pela
exposição ao calor extremo (SEMASA, 2026b). O TAPI acrescenta os **trabalhadores externos** que
permanecem ou circulam em espaços públicos (SEMASA, 2026a). A persona principal deve sair de um
desses grupos.

O uso é sazonal: é mais crítico em ondas de calor e no verão, quando o risco de exaustão térmica e
desidratação é maior. O dispositivo opera o tempo todo, mas os alertas de conforto térmico e
hidratação ganham relevância nesses períodos (SEMASA, 2026a).

## 4. Dados demográficos de Santo André

Santo André tem cerca de 748.919 habitantes e integra a Região Metropolitana de São Paulo
(SEMASA, 2026b).

> **A completar:** faixa etária, renda média e ocupação da população, com fonte. Sugestão:
> IBGE Cidades (Censo 2022), página de Santo André. Registrar cada número com a fonte em ABNT,
> porque eles vão para a ficha das personas.

## 5. Restrições do TAPI que valem para todas as personas

- **Sem dados pessoais:** o projeto não contempla monitoramento individual de pessoas, identificação
  de usuários nem coleta de dados pessoais. Nenhuma persona pode depender de cadastro ou login para
  usar o refúgio.
- **Sem alerta oficial:** os dados do dispositivo não são sistema oficial de alerta meteorológico ou
  de emergência; os alertas continuam com a Defesa Civil.
- **Sem reposição automática de água:** a solução pode indicar a necessidade de reabastecimento, mas
  não aciona bomba nem atuador.

## Referências

SEMASA. **Dispositivo IoT para refúgios climáticos**: Termo de Abertura do Projeto Inteli (TAPI),
1AMD4 – Solução para IoT. Santo André: SEMASA, 2026a.

SEMASA. **Santo André contra o calor extremo**: estratégia de adaptação climática e mitigação de
ilhas de calor urbanas. Santo André: Serviço Municipal de Saneamento Ambiental de Santo André;
Secretaria de Meio Ambiente e Mudanças Climáticas, 2026b.
