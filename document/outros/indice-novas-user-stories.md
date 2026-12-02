# Índice das novas User Stories

Este índice reúne as User Stories (US) criadas a partir do levantamento de necessidades sem User Story, registrado em levantamento-necessidades-sem-us.md, nesta mesma pasta. Ele mostra onde cada nova US está no GitLab, de qual necessidade ela nasceu e quais requisitos a sustentam, para que quem lê a documentação consiga ir da necessidade da persona até o requisito que a atende.

## Como as novas US foram escritas

As novas US seguem a numeração das onze já existentes e começam na US-12. Cada uma corresponde a uma necessidade da Tabela 1 do levantamento, de N1 a N6, e mantém a persona, a meta e o benefício que estão nela. A frase segue o formato Como, quero e para que, em que a primeira parte diz quem tem a necessidade, a segunda diz o que a pessoa quer fazer e a terceira diz o benefício que ela espera.

Cada US também tem uma abrangência, que delimita a parte da solução envolvida, uma Definição de Pronto (DoR), com o que precisa existir antes de começar, e três critérios de aceite, numerados de CR01 a CR03. Um critério de aceite é uma condição que pode ser conferida por outra pessoa e que diz se a US foi atendida. Cada US termina com os requisitos funcionais (RF), as regras de negócio (RN) e os requisitos não funcionais (RNF) associados e com uma Definição de Pronto para a entrega (DoD).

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
