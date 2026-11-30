# Levantamento de necessidades sem User Story

Este levantamento compara o que as personas precisam e o que a Sprint 4 entregou com as onze User Stories (US) do projeto. O objetivo é encontrar necessidades de usuário que ainda não têm uma US própria, para que o backlog da solução passe a cobri-las. Cada necessidade aponta a persona que a tem, o benefício esperado e o requisito funcional (RF) relacionado, ou a ausência dele.

## Fontes e método

As fontes foram as personas da Seção 3.2.1, a jornada e as oportunidades de melhoria da Seção 3.2.2, os RF da Seção 3.3.1, o Manual de Instruções e o firmware sprint-04_esp32_v04, todos na versão da branch dev de 30 nov. 2026. As US-1 a US-11 foram lidas no GitLab na mesma data, com a frase da história, a abrangência e os critérios de aceite.

A análise seguiu os cinco temas da Sprint 4: o manual, o descarte, o GPS, a manutenção e o uso do dashboard. Para cada tema, o grupo procurou quem usa aquela parte da solução entre as três personas, Dona Cida, Alice Nunes e Willy Moussa, e verificou se alguma US já tem essa pessoa, essa meta e esse benefício. Uma necessidade só entra na lista quando nenhuma US a atende. Quando uma US atende apenas parte dela, a parte coberta é citada e a necessidade é mantida só no que falta.

Uma tarefa técnica, como trocar um componente ou reorganizar o código, não conta como necessidade. Ela só aparece neste levantamento quando muda o que uma persona vê ou faz.

## Necessidades sem User Story

A Tabela 1 reúne as seis necessidades que nenhuma das onze US atende. As três primeiras vêm das personas e do Termo de Abertura do Projeto (SEMASA, 2026), e as três últimas vêm de partes da solução escritas na Sprint 4 para quem instala, mantém e descarta o dispositivo.

<p align="center">Tabela 1 – Necessidades de persona sem User Story</p>

| Nº | Persona | Necessidade | Benefício | RF relacionado | Por que nenhuma US atende |
|---|---|---|---|---|---|
| N1 | Willy Moussa | Receber no celular o aviso de que um ponto precisa de manutenção ou de reabastecimento | Saber que precisa ir a um ponto sem ter de abrir o painel para conferir | Nenhum. O RF019 só destaca o ponto dentro do dashboard | A US-8 trata de ver os pontos com problema no painel, e não de receber um aviso. A Seção 3.2.1 registra que esse desejo do Willy não tem RF |
| N2 | Alice Nunes | Exportar os dados dos refúgios para fora do painel | Usar o histórico de leituras em relatórios e análises da gestão | Nenhum. O RF016 e o RF017 tratam de ver e guardar o histórico | A US-8 trata de consultar o histórico no painel. A Seção 3.2.1 registra que esse desejo da Alice não tem RF |
| N3 | Dona Cida e Willy Moussa | Saber se há água no ponto de hidratação. Para o Willy, saber também quando o ponto precisa de reabastecimento ou tem consumo anormal | A Dona Cida decide se fica no ponto, e o Willy vai ao ponto certo antes que a água acabe ou se perca | RF020 a RF025, todos planejados | A US-2 só cita o RF020 a RF025 como requisitos relacionados, e nenhuma US tem a água como meta. O TAPI coloca o ponto de hidratação como função complementar e proíbe a reposição automática |
| N4 | Willy Moussa | Instalar, configurar e ligar o dispositivo no refúgio seguindo um passo a passo | Instalar sozinho, sem depender da equipe que construiu o protótipo | Nenhum. O RF008 e o RF012 tratam da rede e da chave, e não de como instalar | A US-4 orienta a compra e a montagem para a equipe do projeto. As Seções 3, 4 e 5 do Manual de Instruções, que o Willy usaria, não têm US |
| N5 | Willy Moussa | Resolver no local as falhas mais comuns, como falta de Wi-Fi, falta de energia e sensor sem leitura | Recuperar o ponto na mesma visita, sem levar o dispositivo embora | RF003, RF008 e RF018 indicam a falha, mas nenhum diz o que fazer com ela | A US-8 aponta qual ponto tem problema, e não como resolver. A Seção 7 do Manual de Instruções não tem US |
| N6 | Willy Moussa | Saber como desmontar o dispositivo e onde descartar cada parte ao fim da vida útil | Descartar placas, baterias e cabos sem risco e sem jogá-los no lixo comum | Nenhum | Nenhuma US trata do fim da vida útil. A Seção 6 do Manual de Instruções, escrita na Sprint 4, não tem US |

A N1 e a N2 são desejos das personas e não necessidades críticas. A ficha da Seção 3.2.1 ordena dores, necessidades e desejos em três níveis, e os dois itens aparecem como desejos. Mesmo assim, entram no levantamento porque são as únicas pedidas pelas personas de gestão e de manutenção que ainda não têm RF nem US.

A N3 junta duas personas porque as duas dependem da mesma medição da água. Na N4, na N5 e na N6, o Willy é a persona porque a Seção 3.2.1 o descreve como quem mantém os pontos e recebe os avisos de manutenção. Nenhuma das seis necessidades pede dado pessoal de quem usa o refúgio.
