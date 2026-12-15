# Pontos dos professores sobre o Manual de Instruções e onde foram respondidos

Esta tabela reúne os pontos que os professores levantaram sobre o Manual de Instruções nas devolutivas do Artefato 9 (Manual v1) e do Artefato 13 (Manual v2), e mostra o que o manual da branch `dev` traz hoje a respeito de cada um. A conferência foi feita em 15/12/2026, lendo o texto do manual na `dev` (commit `32db9b7`) e as figuras citadas. Não conferi o manual renderizado no GitLab.

As situações usadas são **Atendido** (o manual responde ao ponto), **Parcial** (responde em parte, com o que falta dito na linha) e **Pendente** (ainda não responde).

## Artefato 9: Manual de Instruções v1

| # | Ponto levantado | O que o manual traz | Onde | Situação |
|---|---|---|---|---|
| 9.1 | Transformar as divergências numa configuração única do kit atual (placa e conjunto de alimentação) e atualizar manual, esquema e lista de materiais em conjunto. | A configuração de bancada é definida na Seção 1.1: placa ESP32 DevKit com módulo ESP-32U, alimentada pelo cabo USB de 5 V. Os itens de rede e bateria ficam à parte. O esquema de ligação da bancada, feito para o programa v04, acompanha a Tabela de pinos. A BOM da documentação descreve outra configuração (ESP32-S3), e o manual diz isso no parágrafo "Diferenças entre a montagem, o esquema e a lista de materiais". | Seção 1.1 (Tabelas 1 e 2, Figura 1); Seção 2.4 (Figura 5 e Tabela 5) | Atendido |
| 9.2 | Atenção aos modelos e às tensões dos componentes de alimentação. | A Tabela 1 traz a tensão de cada peça. O item 14 foi identificado pela marcação da peça (WS 78L05, regulador de 5 V, 100 mA máximos), e o texto avisa que a foto e o esquema escrevem T8L05. A Seção 2.3 manda conferir 3,3 V (AHT10, OLED e GPS) e 5 V (LCD) antes de ligar. | Seção 1.1 (Tabela 1, itens 12 a 19); Seção 2.3 | Atendido |
| 9.3 | Completar a identificação do regulador, do diodo e dos módulos, além do tamanho da protoboard. | Regulador identificado (WS 78L05). Módulo X801 descrito como módulo azul com relé. Protoboard: duas de tamanho completo, com 63 colunas. O diodo ainda não tem modelo confirmado: só se lê "1N58 70iy" no corpo, e o manual diz que o número completo não aparece. | Seção 1.1 (Tabela 1, itens 8, 12, 13 e 14) | Parcial. Falta o modelo do diodo |
| 9.4 | Separar o que foi usado na bancada USB do que continua previsto para rede e bateria. | O aviso de segurança da Seção 1.1 diz que só o cabo USB foi demonstrado. Os itens 16 a 19 (fonte, receptáculo, baterias e chave) aparecem na Figura 2, em ilustrações genéricas, como "previstos no esquema e ausentes da foto". Os itens 11 a 14 aparecem na foto, mas a Tabela 1 diz que não foram testados. | Seção 1.1 (aviso, Tabela 1, Figura 2) | Atendido |
| 9.5 | Incluir o botão atual na lista de materiais correspondente e conferir as quantidades. | Os dois botões (envio e reinício) estão na Tabela 1 como item 20, com a quantidade 2 e os pinos. A coluna "Na lista de materiais" diz que o botão não consta na BOM da documentação, e a BOM (Seção 3.1.7) continua sem o botão. | Seção 1.1 (Tabela 1, item 20) | Parcial. O botão está no manual, mas não na BOM |
| 9.6 | Como revisão prática, preparar o kit a partir do manual e registrar cada informação que ainda exigiu consultar alguém do grupo. | O passo a passo de 39 passos ganhou fotos e esquema, mas não há registro de uma pessoa preparando o kit só com o manual, nem da lista de consultas. | Seção 2.4 | Pendente |

## Artefato 13: Manual de Instruções v2

| # | Ponto levantado | O que o manual traz | Onde | Situação |
|---|---|---|---|---|
| C1 | A Seção 4 está incompleta: o Passo 4 da Seção 4.1 remete a uma Seção 4.2 que não existe, e o leitor não tem como confirmar que a primeira leitura chegou ao painel. Retirar a menção ao card #216. | A Seção 4.2 existe e traz 6 passos para abrir o painel, buscar o refúgio pelo código, conferir o status e a última leitura e abrir o detalhe, com as Figuras 13 e 14. Não há mais menção ao card #216. A legenda da Figura 14 avisa que o campo Firmware (1.0.2) não foi conferido com a v04. | Seções 4.1 e 4.2 | Atendido |
| C2 | Usar um só nome para o HC-SR04 e outro para o botão de envio, no texto e nas figuras. | O texto usa "sensor de presença" (item 21) e "botão de envio" (item 20). "Sensor ultrassônico" só aparece nas linhas antigas do histórico de revisões. | Todo o manual | Atendido no texto. A Figura 1 muda no !229 (ver C4) |
| C3 | A Seção 2 não tem figuras, esquema de ligação, tabela de pinos nem foto das etapas. Incluir esquema, tabela de pinos e uma imagem para cada grupo de passos, começando por LCD, OLED e botões. | A Seção 2.4 traz o esquema de ligação (Figura 5), a tabela de pinos (Tabela 5) e uma foto por grupo de passos: placa e antena (Figura 6), AHT10 e LCD (Figura 7), OLED (Figura 8), LEDs (Figura 9), botões (Figura 10), GPS (Figura 11) e montagem completa (Figura 12). | Seção 2.4 | Atendido |
| C4 | Refazer a legenda incorporada da Figura 1 com os nomes da Tabela 1 e alinhar a Seção 2.3 à tensão de 3,3 V do OLED. | A Seção 2.3 e a Tabela 1 dão 3,3 V para o OLED. A foto da Figura 1 na `dev` ainda tem a legenda antiga: "Diodo zener", "Transistor T8L05" e GPS "ainda sem função", e uma só protoboard. A versão corrigida (diodo retificador, regulador WS 78L05, posição não demonstrada, 2 protoboards) está pronta no !229, que ainda não foi mesclado. | Seção 1.1 (Figura 1); Seção 2.3 | Parcial. Depende de mesclar o !229 |
| C5 | O leitor trava antes do primeiro teste: o pull-up do LCD e o divisor do ECHO dependem da equipe, e as remissões a casos de teste, cards e RN pressupõem o contexto do grupo. | O pull-up do LCD virou um procedimento com multímetro (medir os resistores; abaixo de 100 kΩ, retirá-los ou usar conversor de nível). O HC-SR04 saiu da montagem de bancada, então o ECHO não é ligado, e o manual diz que a detecção de presença será testada na Sprint 5. Uma busca no manual por CT, RN, RF e "card #" não acha remissões fora do histórico de revisões. | Seção 2.4 (aviso do LCD); Seção 1.1 (item 21) | Parcial. Ver o achado abaixo |

## Achado da conferência

A v04 da `dev` ganhou uma salvaguarda (commit `85740c9`): sem nenhum eco do sensor por 30 s desde a partida, as telas ligam e ficam ligadas. Como o ECHO não é ligado na bancada, isso é o que um leitor vai ver. Mas o manual ainda diz, nas Seções 5.1 e 5.8, que as telas só ligam com alguém a até 1 m, e que "luzes apagadas" podem significar apenas que não há ninguém perto. Esses textos precisam dizer o que acontece nos primeiros 30 s e depois deles. Isso responde ao ponto C5 (o leitor não pode travar antes do primeiro teste) e ainda não foi corrigido.

## O que ainda falta para fechar todos os pontos

1. Mesclar o !229 (legenda da Figura 1) e resolver os conflitos dele com a `dev`, que o Arthur precisa fazer (C4).
2. Descrever, nas Seções 5.1 e 5.8, a salvaguarda de 30 s sem eco (C5).
3. Registrar o modelo do diodo, ou dizer que a peça não tem identificação (9.3).
4. Incluir o botão na BOM ou registrar por que ele fica de fora (9.5).
5. Fazer a revisão prática: uma pessoa de fora prepara o kit só com o manual, e o grupo registra as consultas (9.6).
