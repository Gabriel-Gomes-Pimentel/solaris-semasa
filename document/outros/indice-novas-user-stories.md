# Índice das novas User Stories

Este índice reúne as User Stories (US) criadas a partir do levantamento de necessidades sem User Story, registrado em levantamento-necessidades-sem-us.md, nesta mesma pasta. Ele mostra onde cada nova US está no GitLab, de qual necessidade ela nasceu e quais requisitos a sustentam, para que quem lê a documentação consiga ir da necessidade da persona até o requisito que a atende.

## Como as novas US foram escritas

As novas US seguem a numeração das onze já existentes e começam na US-12. Cada uma corresponde a uma necessidade da Tabela 1 do levantamento, de N1 a N6, e mantém a persona, a meta e o benefício que estão nela. A frase segue o formato Como, quero e para que, em que a primeira parte diz quem tem a necessidade, a segunda diz o que a pessoa quer fazer e a terceira diz o benefício que ela espera.

Cada US também tem uma abrangência, que delimita a parte da solução envolvida, uma Definição de Pronto (DoR, do inglês Definition of Ready), com o que precisa existir antes de começar, e três critérios de aceite, numerados de CR01 a CR03. Um critério de aceite é uma condição que pode ser conferida por outra pessoa e que diz se a US foi atendida. Cada US termina com os requisitos funcionais (RF), as regras de negócio (RN) e os requisitos não funcionais (RNF) associados e com uma Definição de Concluído (DoD, do inglês Definition of Done), com o que precisa estar feito para a US ser entregue.

Os identificadores de requisito citados nas US foram conferidos na Seção 3.3 da documentação, na versão da branch dev de 2 dez. 2026. As personas foram conferidas na Seção 3.2.1, na mesma versão.

## Novas User Stories

A Tabela 1 lista as seis novas US. A coluna Issue traz o número da issue no repositório do grupo no GitLab, onde estão o texto completo, a DoR, os critérios de aceite e a DoD de cada uma.

<p align="center">Tabela 1 – Novas User Stories e necessidade de origem</p>

| US | Issue | Persona | Título | Necessidade de origem |
|---|---|---|---|---|
| US-12 | 282 | Willy Moussa | Avisar o técnico no celular quando um ponto precisar de manutenção | N1 |
| US-13 | 283 | Alice Nunes | Exportar os dados dos refúgios para relatórios da gestão | N2 |
| US-14 | 284 | Dona Cida e Willy Moussa | Informar a água do ponto de hidratação e sinalizar o reabastecimento | N3 |
| US-15 | 285 | Willy Moussa | Instalar e configurar o dispositivo seguindo o manual | N4 |
| US-16 | 286 | Willy Moussa | Resolver no local as falhas mais comuns do dispositivo | N5 |
| US-17 | 287 | Willy Moussa | Desmontar e descartar o dispositivo ao fim da vida útil | N6 |

A US-14 tem duas personas, como a N3, porque a Dona Cida e o Willy dependem da mesma medição da água. A US-12 e a US-13 vêm de desejos das personas, e não de necessidades críticas, e por isso a DoR das duas pede que o canal do aviso e o formato do arquivo sejam combinados com o SEMASA antes do desenvolvimento.

## Requisitos associados

A Tabela 2 mostra os requisitos que cada nova US cita. Quando nenhum RF atual atende a necessidade, a tabela registra o RF mais próximo e indica que o requisito ainda precisa ser criado na Seção 3.3.1.

<p align="center">Tabela 2 – Requisitos associados a cada nova User Story</p>

| US | RF | RN | RNF |
|---|---|---|---|
| US-12 | Nenhum RF atual cobre o aviso no celular. RF a criar, próximo do RF018 e do RF019 | RN06, RN11, RN12 e RN17 | RNF05 |
| US-13 | Nenhum RF atual cobre a exportação. RF a criar, próximo do RF016 e do RF017 | RN08, RN10, RN12 e RN18 | RNF05 e RNF06 |
| US-14 | RF020 a RF025, todos planejados | RN13, RN14, RN22 e RN23 | RNF04 |
| US-15 | RF008, RF011 e RF012 | RN07 e RN29 | RNF08 |
| US-16 | RF003, RF008 e RF018 | RN09, RN17 e RN20 | RNF04 |
| US-17 | Nenhum. A necessidade é atendida pela Seção 6 do Manual de Instruções, e a criação de um RF fica para a revisão da Seção 3.3.1 | Nenhuma | Nenhum |

A US-12, a US-13 e a US-17 são as que ainda não têm RF próprio. Elas indicam o que a revisão dos RF da Seção 3.3.1 precisa decidir, e só depois dessa revisão a Matriz de Rastreabilidade da Seção 3.3.4 deve ligar cada uma a um requisito.

## Referências

GRUPO AMPARELI. *User Stories US-12 a US-17 do projeto Solaris*. Issues 282 a 287 do repositório graduacao/2026-2b/t28/g03. São Paulo: Inteli, 2026. Disponível em: https://git.inteli.edu.br/graduacao/2026-2b/t28/g03/-/issues. Acesso em: 2 dez. 2026.

SEMASA. *Dispositivo IoT para refúgios climáticos*: Termo de Abertura do Projeto Inteli (TAPI), 1AMD4 – Solução para IoT. Santo André: SEMASA, 2026.
