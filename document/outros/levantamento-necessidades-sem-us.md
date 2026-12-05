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
| N5 | Willy Moussa | Resolver no local as falhas mais comuns, como falta de Wi-Fi, falta de energia e sensor sem leitura | Recuperar o ponto na própria visita, quando a falha tiver uma solução simples | RF003, RF008 e RF018 indicam a falha, mas nenhum diz o que fazer com ela | A US-8 aponta qual ponto tem problema, e não como resolver. A Seção 7 do Manual de Instruções não tem US |
| N6 | Willy Moussa | Saber como desmontar o dispositivo e onde descartar cada parte ao fim da vida útil | Descartar placas, baterias e cabos sem risco e sem jogá-los no lixo comum | Nenhum | Nenhuma US trata do fim da vida útil. A Seção 6 do Manual de Instruções, escrita na Sprint 4, não tem US |

A N1 e a N2 são desejos das personas e não necessidades críticas. A ficha da Seção 3.2.1 ordena dores, necessidades e desejos em três níveis, e os dois itens aparecem como desejos. Mesmo assim, entram no levantamento porque a própria Seção 3.2.1 diz que os dois ainda não têm RF, e nenhuma US os atende.

A N3 junta duas personas porque as duas dependem da mesma medição da água. Na N4, na N5 e na N6, o Willy é a persona porque a Seção 3.2.1 o descreve como quem mantém os pontos e recebe os avisos de manutenção. Nenhuma das seis necessidades pede dado pessoal de quem usa o refúgio.

## Necessidades já cobertas por uma User Story

Dentro dos cinco temas, a análise também encontrou necessidades que uma US já atende. A Tabela 2 mostra cada uma com a US que a cobre, para que nenhuma nova US repita uma existente.

<p align="center">Tabela 2 – Necessidades descartadas por já terem User Story</p>

| Tema | Persona | Necessidade | US que já atende |
|---|---|---|---|
| GPS | Alice Nunes | Saber onde está cada dispositivo, com a posição marcada como válida só depois de o GPS encontrar sinal | US-5 (critério 4) e US-7 (critério 4) |
| GPS | Willy Moussa | Encontrar o ponto com problema pelo cadastro e pela localização | US-8 (critério 4) |
| Manutenção | Willy Moussa | Ver quais pontos estão sem comunicação ou com falha no sensor | US-8 (critérios 2 e 4), com o RF018 e o RF019 |
| Manutenção | Alice Nunes | Distinguir a falta de sinal do GPS de uma falha na ligação com o módulo | US-6 (critério 5) e US-7 (critério 4) |
| Uso do dashboard | Alice Nunes | Entrar no painel com login e senha e ver a última leitura e o histórico de cada refúgio | US-8 (critérios 1, 2, 3 e 5), com o RF014 a RF017 |
| Uso do dashboard | Alice Nunes e Willy Moussa | Reconhecer os estados no painel sem depender só da cor | US-9 (critérios 2 e 3) |
| Manual | Dona Cida | Entender no próprio refúgio o nível de conforto e a orientação, sem celular | História de exibição local registrada na US-3 e US-5 (critério 2) |
| Manual | Dona Cida | Encontrar o refúgio mais próximo e ver como ele está | US-10 |

A Seção 3.2.2 também aponta, na fase F02 da jornada, a necessidade de a Dona Cida encontrar um refúgio no trajeto sem usar celular. Ela não entra na Tabela 1 porque a própria seção a trata como uma frente de divulgação dos refúgios que vai além do dispositivo, e a US-10 já atende quem tem celular.

## Entrega da Sprint 4 sem necessidade declarada

O firmware sprint-04_esp32_v04 acrescenta o sensor ultrassônico HC-SR04 para detectar presença. As telas e os LEDs só acendem quando alguém fica a até 100 cm do dispositivo e apagam alguns segundos depois que a pessoa sai, enquanto as leituras, o GPS e o MQTT continuam funcionando. Essa mudança altera o que a Dona Cida vê ao chegar ao refúgio, mas não tem US nem RF. O RF005 ainda diz que o display mostra as leituras continuamente.

O código não registra o motivo da mudança, e por isso este levantamento não a transforma em necessidade de persona. A decisão sobre o comportamento das telas precisa ser registrada na atualização dos RF, para que o RF005 e o firmware digam a mesma coisa.

## Uso deste levantamento

As seis necessidades da Tabela 1 servem de base para as novas User Stories, numeradas a partir da US-12. As US criadas, da US-12 à US-17, estão listadas em indice-novas-user-stories.md, nesta mesma pasta. Cada nova US deve manter a persona, a necessidade e o benefício da tabela e citar os RF que a atendem. Onde a tabela diz que não há RF, o requisito precisa ser criado na Seção 3.3.1 ou a US precisa explicar por que fica sem ele. A N1, a N2 e a N3 continuam sujeitas às restrições do TAPI: nenhuma pode coletar dado pessoal, apresentar o aviso como alerta oficial ou acionar a reposição automática de água.

## Referências

GRUPO AMPARELI. *User Stories US-1 a US-11 do projeto Solaris*. Issues 105 a 113, 122 e 126 do repositório graduacao/2026-2b/t28/g03. São Paulo: Inteli, 2026. Disponível em: https://git.inteli.edu.br/graduacao/2026-2b/t28/g03/-/issues. Acesso em: 30 nov. 2026.

SEMASA. *Dispositivo IoT para refúgios climáticos*: Termo de Abertura do Projeto Inteli (TAPI), 1AMD4 – Solução para IoT. Santo André: SEMASA, 2026.
