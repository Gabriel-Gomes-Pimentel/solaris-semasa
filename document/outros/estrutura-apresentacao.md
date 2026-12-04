# Estrutura da apresentação do projeto

Este documento organiza a estrutura da apresentação do Solaris e divide a condução entre Mariana e William. A distribuição inicial das falas tinha a meta de dez minutos e preserva uma sequência única entre o contexto, a explicação técnica, as evidências e o encerramento. No ensaio de 4 de dezembro de 2026, uma passagem completa durou 12 minutos; sem cortes ou novos ajustes, essa é a duração prevista para a apresentação.

## Versão integrada

A versão consolidada da apresentação está disponível no [Figma Slides](https://www.figma.com/slides/JomViJtmkTnuEJGDqL9Qwe/Apresenta%C3%A7%C3%A3o-Solaris-Sprint-4). O arquivo reúne as partes de Mariana e William na sequência descrita a seguir e serve como versão de apresentação para a Sprint 4.

## Sequência e divisão

| Ordem | Parte | Objetivo | Responsável | Meta inicial de tempo | Evidência a mostrar |
| --- | --- | --- | --- | --- | --- |
| 1 | Contexto e problema | Apresentar o SEMASA, os refúgios climáticos e a dificuldade de acompanhar as condições ambientais desses locais. | Mariana | 50 segundos | Síntese do contexto e do problema descritos nas Seções 1 e 3.1 da documentação. |
| 2 | Usuários e necessidade | Explicar como a falta de informação afeta a pessoa que procura um refúgio e a equipe responsável pelo acompanhamento ambiental. | Mariana | 50 segundos | Persona principal e trecho da jornada do usuário que representa a busca pelo refúgio. |
| 3 | Solução e valor para o parceiro | Explicar como o Solaris combina leitura ambiental, informação no local e acompanhamento remoto, sem coletar dados pessoais nem substituir alertas oficiais. | Mariana | 1 minuto | Visão geral da solução e limites de escopo registrados na documentação. |
| 4 | Arquitetura e fluxo dos dados | Mostrar o percurso da leitura, desde os sensores e a ESP32 até a comunicação por Wi-Fi e MQTT, o armazenamento e as interfaces digitais. | William | 1 minuto e 30 segundos | Diagrama de arquitetura atualizado, com os componentes e as conexões identificados. |
| 5 | Funcionamento do protótipo físico | Demonstrar as leituras, as informações apresentadas nos displays e LEDs e a interação disponível no protótipo. | William | 1 minuto e 30 segundos | Protótipo físico e registros visuais de comportamentos que já tenham sido testados. |
| 6 | Comunicação e interfaces digitais | Explicar a publicação e a recepção de mensagens MQTT e apresentar o dashboard e o aplicativo dentro do estágio atual de desenvolvimento. | William | 1 minuto e 20 segundos | Evidências da comunicação e telas do dashboard e do aplicativo, identificando dados simulados quando ainda não houver integração validada. |
| 7 | Testes, resultados e limitações | Relacionar os principais testes às evidências obtidas e deixar claro o que já foi validado e o que ainda depende de teste. | William | 1 minuto | Casos de teste, registros de execução e limitações atuais, sem apresentar resultado planejado como resultado obtido. |
| 8 | Uso seguro e descarte | Resumir os cuidados de uso e as orientações para o descarte dos principais componentes, com atenção especial às baterias e aos resíduos eletrônicos. | Mariana | 50 segundos | Trechos do manual de instruções e quadro de riscos do descarte incorreto. |
| 9 | Síntese e encerramento | Retomar a contribuição do Solaris para o acompanhamento dos refúgios, reconhecer os limites atuais e concluir com o próximo avanço esperado. | Mariana | 1 minuto e 10 segundos | Síntese visual com contribuição, estado atual e próximo passo da solução. |

Os tempos por parte na tabela somam a meta inicial de dez minutos; eles não foram medidos separadamente no ensaio. A passagem completa registrada no [ensaio da Sprint 4](registro-ensaio-apresentacao-sprint4.md) durou 12 minutos e não gerou ajustes nos slides, nas falas ou nas transições. Por isso, 12 minutos é a duração prevista da versão atual, no limite superior da faixa de 10 a 12 minutos orientada para a Review. A divisão concentra a narrativa do problema, do valor público, do uso seguro e do encerramento com Mariana, e a explicação técnica, a demonstração e as evidências de teste com William. As transições devem acontecer apenas depois da parte 3 e da parte 7, para evitar trocas frequentes e repetição de conteúdo.

## Fontes de preparação

A preparação deve usar como base a [documentação do projeto](../documentacao.md), o [manual de instruções](../ManualDeInstrucoes.md) e os registros do protótipo existentes no repositório. O diagrama e as afirmações técnicas devem ser conferidos com as Seções 3.3.6 e 3.4 da documentação. As telas digitais devem ser apresentadas de acordo com o estágio descrito no material do código, sem sugerir integração em tempo real quando a evidência disponível ainda usar dados simulados.

## Conferência antes da apresentação

Antes da apresentação, Mariana e William devem executar os slides na ordem completa, cronometrar as falas e conferir as duas transições entre suas partes. Também devem verificar se os arquivos, vídeos e links abrem no computador usado para apresentar, se as imagens permanecem legíveis quando projetadas e se nenhuma tela expõe credenciais ou informações internas. Caso a demonstração principal falhe, os registros visuais já incluídos nos slides devem sustentar a explicação sem alterar a sequência da narrativa.
