# Planejamento de testes das regras de negócio

Este mapa demonstra como cada regra de negócio da Seção 3.3.2 pode ser convertida em um caso de teste. Os identificadores são reservados para a elaboração futura dos testes e mantêm correspondência direta com as regras, sem representar testes já implementados.

| RN | Condição de entrada | Comportamento esperado | CT planejado |
|---|---|---|---|
| RN01 | Fornecer ao protótipo uma leitura finita dentro da faixa do DHT22 e, em seguida, valores ausentes, não numéricos ou fora da faixa. | Somente a leitura dentro da faixa é aceita para classificação; cada entrada inválida impede a apresentação de um nível de conforto atual. | CT-RN01 |
| RN02 | Aplicar leituras que testam o índice de calor: 26,6 °C/90%, 28 °C/40%, 32 °C/30%, 29 °C/70%, 25 °C/29% e 30 °C/95%. | Com o cálculo implementado no firmware v05, os índices aproximados são 29,6 °C, 27,7 °C, 30,8 °C, 32,7 °C, 24,7 °C e 42,5 °C, e as classificações resultam, respectivamente, em atenção, atenção, atenção, grave, confortável e grave. Os cenários 25 °C/29% e 30 °C/95% demonstram as duas divergências da regra anterior: grave em condição amena e seca, e apenas atenção em condição muito quente e úmida. Estes são resultados calculados a partir do código, não uma execução de teste na placa. | CT-RN02 |
| RN03 | Concluir um ciclo com temperatura e umidade válidas. | A interface local apresenta os dois valores e comunica o nível de conforto também de forma textual ou visual, sem depender apenas dos números. | CT-RN03 |
| RN04 | Produzir uma leitura classificada como atenção e outra como grave. | Nos dois casos a interface apresenta orientação preventiva validada sobre sombra, hidratação ou redução da exposição; no nível confortável a orientação não é exibida como necessária. | CT-RN04 |
| RN05 | Intervalo de envio N = 60 s e hora atual 14:35:00. Aplicar (a) última mensagem às 14:33:00 (120 s), (b) às 14:32:59 (121 s), (c) nenhuma mensagem, e (d) N = 300 s com mensagem às 14:30:00 (300 s). | (a) atual; (b) desatualizada; (c) desatualizada; (d) atual, porque o limite acompanha N. Nos casos desatualizados, a medição continua no histórico com data e hora originais e não é mostrada como condição atual. | CT-RN05 |
| RN06 | Exibir uma classificação calculada pelo dispositivo e simular a integração de um alerta oficial. | A classificação própria não é apresentada como alerta oficial; quando o alerta oficial existir, sua fonte responsável é identificada. | CT-RN06 |
| RN07 | Cadastrar dois dispositivos com o mesmo identificador e tentar vincular um dispositivo a dois refúgios. | O sistema impede identificadores duplicados e mantém cada dispositivo associado a somente um refúgio. | CT-RN07 |
| RN08 | Transmitir um registro completo com estado `em operação` e outro com estado `falha de sensor` e campos de temperatura e umidade nulos. | Os dois registros mantêm o mesmo conjunto de campos; o primeiro contém medições válidas e o segundo comunica a falha sem reutilizar a última medição. | CT-RN08 |
| RN09 | Fazer o dispositivo obter uma leitura inválida ou indisponível de temperatura ou umidade. | O dispositivo transmite o registro com estado `falha de sensor` e com os campos de temperatura e umidade nulos, sem apresentá-lo como operação normal. | CT-RN09 |
| RN10 | Enviar medições fora de ordem para dois refúgios diferentes. | O histórico organiza as medições pelo momento da coleta e mantém os registros separados por refúgio. | CT-RN10 |
| RN11 | Considerar o intervalo configurado como N e avaliar um dispositivo com mensagem normal recebida em até 2N, outro com falha recebida em até 2N e outro sem mensagem por período superior a 2N. | Os estados apresentados são, respectivamente, online, com falha de sensor e sem comunicação. | CT-RN11 |
| RN12 | Tentar acessar o dashboard sem cadastro, com perfil de consulta e com perfil de administração. | O acesso não cadastrado é negado; consulta apenas visualiza dados; administração também pode cadastrar usuários e dispositivos vinculados a refúgios existentes. | CT-RN12 |
| RN13 | Consultar a disponibilidade de água em um ponto sem mecanismo de medição e em outro com mecanismo compatível. | O primeiro não apresenta disponibilidade calculada; o segundo pode apresentar o estado medido. | CT-RN13 |
| RN14 | Simular falta de água e solicitar uma ação automática de reabastecimento. | O sistema pode informar a condição, mas não aciona bomba, reposição ou outro mecanismo automático. | CT-RN14 |
| RN16 | Enviar à plataforma um registro `em operação` sem uma medição obrigatória e um registro `falha de sensor` com as duas medições nulas, ambos com identificador e momento da coleta. | O registro operacional incompleto é rejeitado e o registro de falha com campos nulos é aceito. | CT-RN16 |
| RN17 | Armazenar uma leitura válida e, depois, receber uma mensagem de falha do mesmo dispositivo. | O dashboard mostra a falha como estado atual e pode conservar visível a leitura anterior com data e hora originais, desde que a marque como desatualizada. | CT-RN17 |
| RN18 | Tentar incluir nome, documento, imagem ou outro identificador de munícipe na coleta, no payload e no dashboard. | Nenhum dado pessoal é coletado, armazenado, transmitido ou exibido pelas interfaces da solução. | CT-RN18 |
| RN19 | Manter o dispositivo ligado fora do verão, sem onda de calor e sem alerta oficial. | A leitura ambiental e a comunicação local continuam funcionando normalmente. | CT-RN19 |
| RN20 | Interromper o WiFi durante as leituras e restabelecer a conexão posteriormente. | A operação local continua; o dashboard não exibe dados não recebidos como atuais e qualquer envio posterior preserva o momento original e a ordem da coleta. | CT-RN20 |
| RN21 | Inspecionar todas as telas e mensagens acessíveis ao público. | São exibidos apenas dados ambientais, nível de conforto e orientações; credenciais, tokens, rede e detalhes técnicos sensíveis não aparecem. | CT-RN21 |
| RN22 | Simular consumo contínuo acima do limite, ausência de consumo dentro do horário de funcionamento e ausência fora desse horário. | Os dois primeiros cenários geram sinalização para manutenção e o terceiro não gera alerta. | CT-RN22 |
| RN23 | Iniciar e encerrar o fluxo de água com um sensor calibrado para volume e, depois, com um sensor que detecta somente início e fim. | O início e o fim do evento coincidem, respectivamente, com o início e a cessação do fluxo. O primeiro sensor apresenta o volume medido, enquanto o segundo não estima volume. | CT-RN23 |
| RN24 | Tentar configurar o intervalo de envio com 20 s e depois com 30 s, e manter o envio com 30 s e atraso de até 30 s em cada mensagem. | O valor de 20 s é recusado e o de 30 s é aceito. Com 30 s, nenhum dispositivo que está enviando é marcado como desatualizado ou sem comunicação. | CT-RN24 |
| RN25 | Conceder a localização no aplicativo e, em outro teste, recusá-la, com a aba de rede do navegador aberta; procurar a posição no armazenamento, no endereço, no log e nas requisições. | A posição só é pedida depois do Permitir, é lida uma vez por tentativa, com precisão baixa, e arredondada para cerca de 100 m, e não aparece em requisição, armazenamento, log nem endereço. | CT-RN25 |
| RN26 | Recusar a localização, simular a falha da leitura e, depois, escolher um bairro. | O aplicativo oferece a escolha do bairro sem mensagem técnica, a lista passa a ser ordenada a partir do centro do bairro e o bairro vale mais que a posição do aparelho. | CT-RN26 |
| RN27 | Montar a lista a partir de uma posição e, em outro teste, de um bairro. | As distâncias não decrescem, do mais perto ao mais longe, com a distância de cada refúgio e a numeração de 1 a n. | CT-RN27 |
| RN28 | Abrir o detalhe de um refúgio sem comunicação, de outro com leitura de mais de 3 h, de outro com falha de sensor e de um refúgio online com o aparelho sem internet. | Nenhum mostra nível nem temperatura atual e cada um explica o motivo; sem internet, o aplicativo avisa que os dados podem estar antigos e mostra a hora do último dado. | CT-RN28 |
| RN29 | Cadastrar um refúgio com latitude e longitude dentro de Santo André e outro com latitude -10,0 ou campo vazio. | O primeiro é aceito; os outros são recusados com mensagem no campo. | CT-RN29 |
| RN30 | Abrir o detalhe de refúgios nos níveis confortável, atenção e grave. | Atenção e grave mostram a orientação preventiva (no grave, com o 192); no confortável o texto só diz que pode ficar; todos trazem o aviso de que não é alerta oficial. | CT-RN30 |
| RN31 | Ligar "Funcionando agora" no aplicativo em um horário dentro e em outro fora do funcionamento de um refúgio e, depois, filtrar por tipo. | O refúgio só aparece como aberto dentro do funcionamento cadastrado, o filtro de tipo mostra só o tipo escolhido e a lista e o mapa mostram os mesmos refúgios. | CT-RN31 |
| RN32 | Aproximar-se a menos de 1 m do dispositivo com as telas apagadas, ficar diante dele e depois se afastar para mais de 1,2 m. | As telas e os LEDs de nível acendem depois de três medições a até 100 cm, continuam acesos até 120 cm e apagam 5 s depois de a pessoa sair. A medição e o envio continuam durante todo o caso, e, com o sensor retirado, o LED amarelo pisca mesmo com as telas apagadas. | CT-RN32 |
| RN33 | Pressionar o botão de reinício uma vez e, depois, segurá-lo por 5 s. | Um único reinício em cada caso, e o dispositivo volta a medir e a publicar com a mesma configuração. | CT-RN33 |
| RN34 | Com o servidor no ar, desligar um dispositivo ativo, religá-lo e depois retirar o sensor. | Um chamado e um único aviso por e-mail e push para cada problema, sem repetição, e o chamado encerrado quando o dispositivo volta a enviar leituras. | CT-RN34 |

## Casos funcionais complementares

Os casos abaixo completam a verificação de RF cujo comportamento não é totalmente exercitado por um único CT-RN:

| Caso | Condição de entrada | Comportamento esperado | Sprint prevista |
|---|---|---|---|
| CT-RF010 | Configurar o intervalo de publicação como N segundos e observar o broker durante pelo menos três intervalos completos. | O broker recebe uma mensagem autenticada do dispositivo a cada N segundos, sem omissão ou duplicação no período observado. | Sprint 3 |
| CT-RF016 | Carregar leituras de temperatura e umidade de dois refúgios em períodos distintos, selecionar um refúgio e alterar o filtro de período. | Os gráficos exibem somente as séries do refúgio e do período selecionados, com os pontos ordenados pelo momento da coleta. | Sprint 3 |
| CT-RF022 | Iniciar e encerrar um evento de consumo de água. | A sinalização local permanece ativa somente entre o início e o fim do evento. | Sprint 4 |
| CT-RF024 | Registrar um evento encerrado e manter outro em andamento no mesmo refúgio. | O dashboard indica o consumo atual enquanto houver fluxo e mantém o evento encerrado no histórico do refúgio. | Sprint 4 |
| CT-RF029 | Abrir a lista do aplicativo com "Funcionando agora" ligado e, depois, filtrar por tipo de refúgio. | A lista e o mapa mostram só os refúgios abertos e do tipo escolhido, e "Limpar filtros" volta a todos. | Protótipo web (Sprint 2) |
| CT-RF030 | Abrir o detalhe de um refúgio confortável, de um em atenção e de um grave, todos com leitura atual. | O detalhe mostra nome, tipo, bairro, distância, nível, temperatura, umidade, hora da leitura, funcionamento e o caminho até o local, sem dado técnico do dispositivo. | Protótipo web (Sprint 2) |

## Casos dos requisitos não funcionais

Cada requisito não funcional da Seção 3.3.3 tem um caso que aplica a métrica descrita nele. Os limites marcados como meta na Seção 3.3.3 serão confirmados ou ajustados quando os casos forem executados.

| Caso | RNF | Condição de entrada | Resultado esperado | Sprint prevista |
|---|---|---|---|---|
| CT-RNF01 | RNF01 | Aplicar as leituras de fronteira de CT-RN02, os casos CT01 a CT06 e as falhas de sensor de CT-RN01 e CT09. | Todas as leituras válidas resultam no nível da RN02, e nenhum nível é exibido nas falhas. Uma classificação errada reprova o caso. | Sprint 2, no Wokwi, e protótipo físico |
| CT-RNF02 | RNF02 | Mostrar cada um dos três níveis a cinco pessoas que não participaram do projeto, a cerca de 1 m do dispositivo e sem explicação prévia. | Em cada nível, pelo menos quatro das cinco pessoas identificam o nível correto em até 10 s, sem tocar no aparelho. | Protótipo físico |
| CT-RNF03 | RNF03 | Mudar a temperatura ou a umidade nos casos CT01 a CT06 e, com WiFi disponível, acompanhar 20 envios seguidos até o dashboard, com os relógios do dispositivo e do painel sincronizados por NTP. | O display e o LED mudam de nível em até 3 s, e pelo menos 19 dos 20 envios aparecem no dashboard em até 30 s depois da coleta. Leituras guardadas durante a falta de WiFi ficam fora dessa conta. | Protótipo físico e Sprint 3 |
| CT-RNF04 | RNF04 | Manter o dispositivo ligado por 72 h, desligar o WiFi por 30 min e cortar a alimentação três vezes. | Pelo menos 99% dos ciclos têm leitura registrada, contando só o tempo com alimentação. O display continua atualizando sem WiFi, as leituras enviadas depois mantêm o momento da coleta e, avaliado à parte, o display volta a mostrar uma leitura em até 60 s após cada um dos três cortes. | Protótipo físico |
| CT-RNF05 | RNF05 | Tentar publicar no broker com 10 conexões de chave inválida e 10 de identificador não cadastrado, abrir o dashboard sem login, capturar o tráfego, consultar o banco de dados e conferir as mensagens e as telas do display. | As 20 conexões são recusadas e nenhuma leitura entra no histórico, o dashboard pede login, nenhuma leitura, chave ou senha aparece legível, as senhas estão em hash, os acessos estão registrados e não há dado pessoal, chave do device nem configuração de rede nas mensagens, no histórico exportado ou no display. | Sprint 3 |
| CT-RNF06 | RNF06 | Publicar uma mensagem em operação e outra com falha de sensor e lê-las com um cliente MQTT independente. Exportar o histórico de um refúgio. | As mensagens são JSON válido com os cinco campos e os tipos previstos, com temperatura e umidade nulas na falha. O histórico exportado tem os mesmos campos e não contém a chave do device. | Sprint 3 |
| CT-RNF07 | RNF07 | Trocar o sensor de temperatura e umidade e alterar, um por vez, os cinco parâmetros configuráveis. | A troca de sensor muda apenas o módulo do sensor e o arquivo de configuração, e CT01 a CT06 continuam passando. Cada parâmetro muda em uma única linha do arquivo de configuração. | Protótipo físico |
| CT-RNF08 | RNF08 | Uma pessoa que não montou o primeiro dispositivo instala um segundo seguindo o manual. Ligar o dispositivo com a fonte de 5 V da tomada e depois com as duas baterias 18650 em série, que passam pelo step-down. | A instalação termina em até 30 min, sem alteração de código, e o dispositivo mede, classifica e exibe o nível com as duas fontes. | Protótipo físico |

## Verificações de cobertura

- Todos os IDs de RN possuem exatamente um caso planejado com o mesmo sufixo numérico.
- Todos os RNF possuem exatamente um caso CT-RNF com o mesmo sufixo numérico.
- Há cenários positivos, de fronteira, de falha, de ausência de comunicação, de acesso indevido e de restrição do escopo.
- Cada resultado esperado dos casos CT-RN descreve uma saída observável sem escolher broker, plataforma, formato técnico de payload ou tecnologia de testes. Os casos CT-RNF05 e CT-RNF06 usam o protocolo e o formato definidos no RNF06.

## Correspondência com os testes do protótipo Wokwi

Parte do comportamento planejado já é exercitada pelos casos descritos na Seção 3.4.1 e poderá reutilizar suas evidências na matriz de rastreabilidade:

| Casos planejados | Casos do Wokwi relacionados | Cobertura compartilhada |
|---|---|---|
| CT-RN01 e CT-RN09 | CT09 e CT10 | Falha da leitura, bloqueio da classificação com valores inválidos e recuperação do sensor. |
| CT-RN02 | CT01 a CT06 | Classificação confortável e fronteiras dos níveis de atenção e grave. |

## Correspondência com os testes dos protótipos web

Os casos abaixo da Seção 3.3.2 que acompanham o aplicativo e o cadastro de refúgios já têm testes automatizados nos protótipos. Os casos CT-A e CT-D estão em [`casos-de-teste.md`](evidencias/prototipo-web/casos-de-teste.md) e a matriz de rastreabilidade (Seção 3.3.4) usa essas evidências:

| Casos planejados | Testes dos protótipos | Cobertura compartilhada |
|---|---|---|
| CT-RN25 | CT-A10, CT-A11 e `src/web/compartilhado/src/localizacao.test.ts` | Leitura única e arredondada, falha que vira posição nula, nada gravado nem enviado e varredura do código do aplicativo. |
| CT-RN26 | CT-A02, CT-A03 e CT-A11 | Escolha do bairro e lista refeita a partir dele. |
| CT-RN27 | CT-A01, CT-A02 e CT-A10 | Ordem por distância a partir da posição padrão, do bairro e da posição do aparelho. |
| CT-RN28 | CT-A07, CT-A08 e `src/web/app/src/detalhe.test.ts` | Falha de sensor, sem comunicação, leitura antiga e sem internet nunca aparecem como atuais. |
| CT-RN29 | CT-D10 e CT-D11 | Coordenadas válidas aceitas e fora de Santo André recusadas (cadastro do RF011). |
| CT-RN30 | `src/web/app/src/detalhe.test.ts` e CT-A06 | Orientação de cada nível e limites dos níveis. |
| CT-RN31 e CT-RF029 | CT-A04 e CT-A05 | Filtro de refúgios abertos e de tipo. |
| CT-RF030 | `src/web/app/src/detalhe.test.ts` e CT-A06 a CT-A09 | Conteúdo do detalhe em cada nível e sem dado técnico. |
