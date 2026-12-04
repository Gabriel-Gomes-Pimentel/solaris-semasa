# Roteiro oral da apresentação — parte da Mariana

Este roteiro acompanha os cinco slides preparados para a parte da Mariana. O tempo total de referência é de 4 minutos e 40 segundos. Esse valor continua provisório até a confirmação com William e deve ser ajustado na mesma proporção caso a duração oficial mude. A fala está dividida em dois blocos: os três primeiros slides abrem a apresentação, e os dois últimos entram depois da explicação técnica, da demonstração e dos testes conduzidos por William.

## Distribuição do tempo

| Parte | Tempo de referência | Tempo acumulado |
| --- | ---: | ---: |
| Slide 1 — contexto e problema | 50 segundos | 0:50 |
| Slide 2 — usuários e necessidade | 50 segundos | 1:40 |
| Slide 3 — solução e valor | 1 minuto | 2:40 |
| Slide 4 — uso seguro e descarte | 50 segundos | 3:30 |
| Slide 5 — síntese e encerramento | 1 minuto e 10 segundos | 4:40 |

## Slide 1 — contexto e problema

Para começar, o projeto parte de um problema que já afeta Santo André: o calor extremo. Em fevereiro de 2026, a Defesa Civil registrou 37,9 graus na cidade. Os dados locais também mostram até 7,5 graus de diferença entre pontos do município. A prefeitura amplia espaços de proteção, como os Pontos de Sombra e outros refúgios climáticos. A dificuldade é acompanhar o que acontece dentro de cada local. Sem uma leitura no próprio refúgio, o SEMASA não consegue verificar a temperatura, a umidade e o conforto térmico oferecido a quem procura proteção.

*Transição:* Essa falta de informação fica mais clara quando observamos a experiência de quem usa esses espaços.

## Slide 2 — usuários e necessidade

Dona Cida é uma persona construída pelo grupo, e não uma pessoa entrevistada. Ela representa uma pessoa idosa que caminha pelo Centro, sente os efeitos do calor e procura um Ponto de Sombra. Como não instala aplicativos, precisa compreender a condição do refúgio olhando para o próprio dispositivo. Cores e palavras simples ajudam nessa leitura. Ao chegar, ela compara sua percepção com a temperatura, a umidade e o nível de conforto do local. Essa informação apoia a decisão de permanecer ou seguir. A leitura continua limitada ao refúgio e não descreve o calor do trajeto seguinte.

*Transição:* A proposta do Solaris responde justamente a essa necessidade de informação local e compreensível.

## Slide 3 — solução e valor

O Solaris organiza a informação para dois públicos. No refúgio, os displays e os LEDs apresentam a temperatura, a umidade e o nível de conforto sem exigir celular ou cadastro. Para o SEMASA, a arquitetura prevê o envio das leituras por Wi-Fi e MQTT para formar o histórico de cada ponto e apoiar o acompanhamento da rede. O aplicativo complementa a sinalização local, mas não é necessário para compreender o dispositivo. A solução também possui limites definidos. Ela não identifica pessoas, não coleta dados pessoais, não aciona a reposição de água e não emite alertas oficiais. Essa responsabilidade continua com a Defesa Civil.

*Passagem para William:* Com o problema, o público e o valor da proposta apresentados, o William vai mostrar como a arquitetura, o protótipo e a comunicação foram organizados e quais comportamentos já possuem evidências de teste.

## Retorno depois da parte do William

*Retomada:* Depois de conhecer a arquitetura, o protótipo, a comunicação e os testes, também precisamos considerar como usar e descartar o dispositivo com segurança.

## Slide 4 — uso seguro e descarte

O manual orienta a remover todas as fontes de energia antes de desmontar o dispositivo. Primeiro, a chave deve ficar desligada. Depois, devem ser retirados os cabos da tomada e da porta USB. Por último, as duas baterias 18650 precisam ser removidas antes de qualquer contato com o circuito. O contato dos terminais com metais pode provocar curto-circuito, aquecimento e incêndio. No descarte, cada terminal deve ser coberto com material não condutivo. As baterias e os componentes eletrônicos devem seguir para pontos de recebimento adequados.

*Transição:* Esses cuidados ajudam a situar o projeto como uma solução que precisa ser útil durante o funcionamento e responsável ao final de sua vida útil.

## Slide 5 — síntese e encerramento

O Solaris propõe tornar visível a condição de cada refúgio climático. No local, a sinalização ajuda a população a compreender o ambiente. Para o SEMASA, o histórico das leituras pode apoiar a gestão e a avaliação dos espaços. O protótipo atual demonstra a leitura ambiental e a comunicação local por displays e LEDs. As integrações e funções que ainda estiverem em evolução devem continuar apresentadas dessa forma, sem antecipar resultados. Como próximos avanços, o grupo precisa validar se as pessoas compreendem a sinalização e consolidar a integração entre o dispositivo, a plataforma e as interfaces digitais. Assim, a tecnologia oferece informação para apoiar decisões, enquanto a proteção contra o calor continua dependendo também da infraestrutura dos refúgios e das ações públicas do município.

*Encerramento:* Obrigada. Agora podemos responder às perguntas sobre a proposta e sobre o estágio atual do protótipo.

## Bases para conferência

O conteúdo deve ser conferido com as Seções 1.1 a 1.3, 3.2.1, 3.2.2, 3.3.6 e 3.4 da documentação do projeto. As orientações sobre desligamento, baterias e descarte devem permanecer alinhadas às Seções 1.1 e 6 do manual de instruções. A apresentação deve manter como planejadas as funções que ainda não possuem evidência de execução e deve distinguir a persona construída de uma pessoa entrevistada.

## Ensaio e ajuste final

A leitura deve ser feita acompanhando os slides e respeitando as pausas de transição. Se ultrapassar 4 minutos e 40 segundos, o primeiro corte deve retirar exemplos repetidos, sem remover os limites do escopo nem as diferenças entre o que já foi demonstrado e o que continua planejado. Se terminar antes do tempo, a fala deve ganhar pausas para destacar o problema, a necessidade da persona e as limitações da solução, em vez de acrescentar novas informações.
