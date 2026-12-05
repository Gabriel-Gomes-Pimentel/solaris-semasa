# Levantamento de dados para o relatório de investimento

Fontes que podem sustentar o relatório dos refúgios (o que funciona, por que e onde investir). Acesso em 01/12/2026. Os arquivos de bairros do IBGE foram baixados nesse dia; as outras páginas foram só lidas. "Não verificado" marca o que ainda precisa de conferência.

## Dados do projeto

| Fonte | Nível | Campos | Limite |
|-------|-------|--------|--------|
| Banco do Solaris, `refugio` e `bairro` | Refúgio e bairro | Tipo, comodidades, horário, coordenadas; 105 bairros com o ponto central | Só 6 deles têm refúgio nos dados simulados. Não há população, área nem custo. |
| Banco do Solaris, `leitura` | Dispositivo | Temperatura e umidade, estado e temperatura da rua | Os 14 refúgios originais usam dados simulados, inclusive a temperatura da rua. O dispositivo real não mede a rua. |

## Dados públicos

| Fonte | O que traz | Nível | Termos | Situação |
|-------|-----------|-------|--------|----------|
| IBGE, Censo 2022, [agregados por bairro](https://ftp.ibge.gov.br/Censos/Censo_Demografico_2022/Agregados_por_Setores_Censitarios/Agregados_por_Bairro_csv/): `Agregados_por_bairros_basico_BR_20260520.zip` (724.481 bytes) e `Agregados_por_bairros_demografia_BR.zip` (1.315.108 bytes) | População e idade | Bairro, arquivo nacional | A página diz "Todos os arquivos aqui disponíveis são públicos"; não há licença escrita | Usado o de demografia: 113 bairros de Santo André. O básico não é usado |
| IBGE, Censo 2022, [entorno dos domicílios](https://ftp.ibge.gov.br/Censos/Censo_Demografico_2022/Agregados_por_Setores_Censitarios_Caracteristicas_urbanisticas_do_entorno_dos_domicilios/Agregados_por_Bairro_csv/): `Agregados_por_bairros_entorno_domicílios_BR.zip` (1.043.569 bytes) | Características urbanísticas ao redor das casas | Bairro, arquivo nacional | Mesmos termos | Usada a arborização (V05030 a V05033), conforme o `dicionarios_de_dados_entorno.zip` (27.093 bytes, mesma pasta do IBGE) |
| IBGE, [malha de bairros de SP](https://ftp.ibge.gov.br/Censos/Censo_Demografico_2022/Agregados_por_Setores_Censitarios/malha_com_atributos/bairros/gpkg/UF/SP/): `SP_bairros_CD2022.gpkg` (8.925.184 bytes) | Limites dos bairros | Bairro | Mesmos termos | Usados nome, área e contorno |
| API do IBGE, agregado 9514 (`servicodados.ibge.gov.br/api/v3/agregados/9514`) | População por idade (Censo 2022) | Município para cima | Não informados | Sem nível de bairro; usada só para conferir as somas dos bairros |
| [Diário do Grande ABC, 05/11/2026](https://www.dgabc.com.br/Noticia/4367109/santo-andre-tera-rs-1-85-milhao-para-arborizacao-e-combate-ao-calor) | Santo André: R$ 1,85 milhão (R$ 1,83 milhão federal, FNMA, e R$ 19 mil do município); R$ 499,5 mil para o Plano Local de Enfrentamento ao Calor Urbano e cerca de R$ 1,35 milhão em arborização na Vila Guaraciaba e no Condomínio Maracanã | Município e dois locais | Imprensa | Sem prazo nem contrato citados; falta confirmar em fonte oficial |
| [ABC Agora, 10/10/2026](https://abcagora.com.br/2026/10/10/santo-andre-jardins-de-chuva-centro/) | Obra de R$ 200 mil na Rua Senador Fláquer: canteiros esponja e jardim de chuva | Rua | Imprensa | Origem do recurso não informada; conclusão prevista "até novembro", não confirmada |
| [UrbVerde (USP)](https://urbverde.iau.usp.br) | Ilhas de calor e vegetação nos municípios de SP | Não verificado | Licença não encontrada | Não usada; contato antes de usar |
| OpenStreetMap, pelo OpenFreeMap | Construções com altura, áreas verdes e água | Ponto | ODbL, com atribuição; termos do OpenFreeMap não lidos | Boa cobertura no Centro, fraca na Vila Luzita |

A busca também achou páginas em `prefeituradesantoandre.org`, que avisa não ser o site oficial, e por isso ela não é usada como fonte.

## Como os bairros viram dado do relatório

`src/web/dashboard/scripts/gerar-bairros-ibge.py` lê os arquivos baixados (que não vão para o repositório) e gera `src/web/dashboard/src/relatorio/bairros-ibge.json`: 113 bairros, 748.284 moradores, 143.637 com 60 anos ou mais.

- O significado das colunas de idade (`V01031` a `V01041`, total por faixa) foi **inferido por conferência** com a API 9514 para o município, não por dicionário oficial. As 11 faixas somadas nos bairros ficam entre 0,04% e 0,35% do total municipal; o script falha se a diferença passar de 0,5%.
- Moradores vêm de `V01006`; "60 anos ou mais" é `V01040` + `V01041`.
- Em 476 linhas do arquivo nacional, o total de uma faixa não é a soma de homens e mulheres; o script usa as colunas de total.
- Arborização, pelo dicionário oficial do entorno: `V05030` conta domicílios em face sem árvores; `V05031` a `V05033`, com 1 a 2, 3 a 4 e 5 ou mais. A tela mostra `V05030` sobre a soma das quatro colunas. Em 96 bairros há o dado (75.174 de 277.728 domicílios observados sem árvore, 27%); nos outros 17 o arquivo traz "." e a tela mostra não medido. É a rua em frente às casas do bairro, não o entorno do refúgio.
- O mesmo script gera `refugios/limite-santo-andre.json`, o contorno usado nos mapas: as arestas que pertencem a um só bairro, em duas partes (a urbana e a de Paranapiacaba), somando 169 km² como os bairros. Frestas menores que 0,05 km² ficam de fora.
- O contorno é simplificado (cerca de 15 m) e o ponto do bairro é o centro geométrico, não o centro de moradores.

## Regras do relatório

- Dia, semana (segunda a domingo) e mês no horário de Brasília; com o período em andamento, o anterior é cortado no mesmo trecho.
- Nas médias do conjunto, cada refúgio pesa igual. O ponto de teste de bancada (RC-90) aparece na tabela e fica fora dos totais.
- "Fora do conforto" é a hora com alguma leitura de Atenção ou Grave. A comparação com a rua usa só leituras com a rua a partir de 29 °C.
- Bairro sem refúgio: nenhum refúgio dentro do contorno e centro a mais de 0,8 km em linha reta (limite escolhido pelo projeto).
- Os 14 refúgios originais são simulados. A maior temperatura simulada (52,8 °C, Escola Vila Luzita, com a rua a 56,6 °C) é implausível para Santo André e pesa na máxima e nas horas fora do conforto.

## Conferência de três números

Feita em 01/12/2026, com os dados simulados, na semana de 26/10/2026 em andamento até 29/10 às 14:35. Os valores da tela foram refeitos por um cálculo à parte, em Python, direto de `historico.json`, sem usar o código do dashboard.

| Número | Tela | Cálculo à parte |
|--------|------|-----------------|
| Paço Municipal, mais fresco que a rua | 5,2 °C (17 leituras) | 5,2 °C (17 leituras) |
| Praça do Carmo, horas fora do conforto | 25,3% | 22 de 87 horas, 25,3% |
| Temperatura média dos refúgios | 23,2 °C (14 refúgios, 1.224 leituras) | 23,22 °C (14 refúgios, 1.224 leituras) |

Com o banco ligado, a tela ainda não foi conferida.

## Efeito de intervenções, segundo estudos

Revisão sistemática: LI, X. et al. *A Systematic Review of the Cooling Effects of Urban Forests*. Arboriculture & Urban Forestry, 2026. DOI 10.48044/jauf.2026.003. [Texto](https://auf.isa-arbor.com/content/early/2026/01/12/jauf.2026.003). 73 estudos.

| Intervenção | Redução da temperatura do ar relatada | Contexto |
|-------------|---------------------------------------|----------|
| Parque ou jardim | 0,8 °C em média | Durante o dia |
| Árvores de rua | cerca de 0,2 a 0,6 °C em média; máximo de 1,5 °C em Melbourne | Durante o dia |
| 30% de cobertura de árvores | 0,4 °C em média | Modelo em 93 cidades europeias |

Limites: nenhum desses números é de São Paulo nem de clima subtropical úmido; a revisão diz que os resultados variam com o método, a escala e o clima. Eles servem de faixa de referência, não de previsão para um local.

Nebulização de água: a busca achou só estudos isolados, em climas variados, sem revisão. Não será estimada.

## Por que ainda não há modelo preditivo

São 14 refúgios com dados simulados e um real, em poucos dias. Um modelo treinado nisso reproduziria o gerador dos dados simulados, e não o efeito da ventilação, da sombra ou das árvores. A comparação passa a fazer sentido com vários refúgios reais, de infraestruturas diferentes, medidos por meses e com a temperatura da rua de uma estação de referência.

## O que falta

- Temperatura da rua de uma estação de referência para os dispositivos reais (candidatas: INMET ou Open-Meteo; termos a conferir).
- Fonte oficial dos investimentos municipais (Diário Oficial ou Portal da Transparência).
- Termos de uso do OpenFreeMap e da UrbVerde.
- Custo das intervenções: nenhuma fonte encontrada.
