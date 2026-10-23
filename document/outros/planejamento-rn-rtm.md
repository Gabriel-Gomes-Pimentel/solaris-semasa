# Planejamento de testes das regras de negócio

Este mapa demonstra como cada regra de negócio da Seção 3.3.2 pode ser convertida em um caso de teste. Os identificadores são reservados para a elaboração futura dos testes e mantêm correspondência direta com as regras, sem representar testes já implementados.

| RN | Condição de entrada | Comportamento esperado | CT planejado |
|---|---|---|---|
| RN01 | Fornecer ao protótipo uma leitura finita dentro da faixa do DHT22 e, em seguida, valores ausentes, não numéricos ou fora da faixa. | Somente a leitura dentro da faixa é aceita para classificação; cada entrada inválida impede a apresentação de um nível de conforto atual. | CT-RN01 |
| RN02 | Aplicar leituras nas fronteiras das faixas provisórias: 28,9 °C/40%, 29 °C/40%, 32 °C/50% e 25 °C/29%. | As classificações resultam, respectivamente, em confortável, atenção, grave e grave, sempre com precedência do nível grave. | CT-RN02 |
| RN03 | Concluir um ciclo com temperatura e umidade válidas. | A interface local apresenta os dois valores e comunica o nível de conforto também de forma textual ou visual, sem depender apenas dos números. | CT-RN03 |
| RN04 | Produzir uma leitura classificada como atenção e outra como grave. | Nos dois casos a interface apresenta orientação preventiva validada sobre sombra, hidratação ou redução da exposição; no nível confortável a orientação não é exibida como necessária. | CT-RN04 |
| RN05 | Configurar intervalo de envio de N segundos e interromper as mensagens autenticadas por período superior a 2N. | A última medição pode continuar visível com sua data e hora originais, mas é marcada como desatualizada e deixa de representar a condição atual. | CT-RN05 |
| RN06 | Exibir uma classificação calculada pelo dispositivo e simular a integração de um alerta oficial. | A classificação própria não é apresentada como alerta oficial; quando o alerta oficial existir, sua fonte responsável é identificada. | CT-RN06 |
| RN07 | Cadastrar dois dispositivos com o mesmo identificador e tentar vincular um dispositivo a dois refúgios. | O sistema impede identificadores duplicados e mantém cada dispositivo associado a somente um refúgio. | CT-RN07 |
| RN08 | Transmitir um registro completo com estado `em operação` e outro com estado `falha de sensor` e campos de temperatura e umidade nulos. | Os dois registros mantêm o mesmo conjunto de campos; o primeiro contém medições válidas e o segundo comunica a falha sem reutilizar a última medição. | CT-RN08 |
| RN09 | Fazer o dispositivo obter uma leitura inválida ou indisponível de temperatura ou umidade. | O dispositivo transmite o registro com estado `falha de sensor` e com os campos de temperatura e umidade nulos, sem apresentá-lo como operação normal. | CT-RN09 |
| RN10 | Enviar medições fora de ordem para dois refúgios diferentes. | O histórico organiza as medições pelo momento da coleta e mantém os registros separados por refúgio. | CT-RN10 |
| RN11 | Considerar o intervalo configurado como N e avaliar um dispositivo com mensagem normal recebida em até 2N, outro com falha recebida em até 2N e outro sem mensagem por período superior a 2N. | Os estados apresentados são, respectivamente, online, com falha de sensor e sem comunicação. | CT-RN11 |
| RN12 | Tentar acessar o dashboard sem cadastro, com perfil de consulta e com perfil de administração. | O acesso não cadastrado é negado; consulta apenas visualiza dados; administração também pode cadastrar usuários e dispositivos vinculados a refúgios existentes. | CT-RN12 |
| RN13 | Consultar a disponibilidade de água em um ponto sem mecanismo de medição e em outro com mecanismo compatível. | O primeiro não apresenta disponibilidade calculada; o segundo pode apresentar o estado medido. | CT-RN13 |
| RN14 | Simular falta de água e solicitar uma ação automática de reabastecimento. | O sistema pode informar a condição, mas não aciona bomba, reposição ou outro mecanismo automático. | CT-RN14 |
| RN15 | Entrar no nível grave, silenciar o buzzer, permanecer nesse nível, sair dele e entrar novamente. | O buzzer permanece silenciado apenas na ocorrência atual e volta a tocar na nova entrada no nível grave. | CT-RN15 |
| RN16 | Enviar à plataforma um registro `em operação` sem uma medição obrigatória e um registro `falha de sensor` com as duas medições nulas, ambos com identificador e momento da coleta. | O registro operacional incompleto é rejeitado e o registro de falha com campos nulos é aceito. | CT-RN16 |
| RN17 | Armazenar uma leitura válida e, depois, receber uma mensagem de falha do mesmo dispositivo. | O dashboard mostra a falha como estado atual e pode conservar visível a leitura anterior com data e hora originais, desde que a marque como desatualizada. | CT-RN17 |
| RN18 | Tentar incluir nome, documento, imagem ou outro identificador de munícipe na coleta, no payload e no dashboard. | Nenhum dado pessoal é coletado, armazenado, transmitido ou exibido pelas interfaces da solução. | CT-RN18 |
| RN19 | Manter o dispositivo ligado fora do verão, sem onda de calor e sem alerta oficial. | A leitura ambiental e a comunicação local continuam funcionando normalmente. | CT-RN19 |
| RN20 | Interromper o WiFi durante as leituras e restabelecer a conexão posteriormente. | A operação local continua; o dashboard não exibe dados não recebidos como atuais e qualquer envio posterior preserva o momento original e a ordem da coleta. | CT-RN20 |
| RN21 | Inspecionar todas as telas e mensagens acessíveis ao público. | São exibidos apenas dados ambientais, nível de conforto e orientações; credenciais, tokens, rede e detalhes técnicos sensíveis não aparecem. | CT-RN21 |
| RN22 | Simular consumo contínuo acima do limite, ausência de consumo dentro do horário de funcionamento e ausência fora desse horário. | Os dois primeiros cenários geram sinalização para manutenção e o terceiro não gera alerta. | CT-RN22 |
| RN23 | Iniciar e encerrar o fluxo de água com um sensor calibrado para volume e, depois, com um sensor que detecta somente início e fim. | Durante o fluxo, a interface local e o dashboard indicam consumo; após o término, o histórico registra início, fim e duração. O primeiro sensor também apresenta o volume medido, enquanto o segundo não estima volume. | CT-RN23 |

## Casos funcionais complementares

Os casos abaixo completam a verificação de RF cujo comportamento não é totalmente exercitado por um único CT-RN:

| Caso | Condição de entrada | Comportamento esperado | Sprint prevista |
|---|---|---|---|
| CT-RF010 | Configurar o intervalo de publicação como N segundos e observar o broker durante pelo menos três intervalos completos. | O broker recebe uma mensagem autenticada do dispositivo a cada N segundos, sem omissão ou duplicação no período observado. | Sprint 3 |
| CT-RF016 | Carregar leituras de temperatura e umidade de dois refúgios em períodos distintos, selecionar um refúgio e alterar o filtro de período. | Os gráficos exibem somente as séries do refúgio e do período selecionados, com os pontos ordenados pelo momento da coleta. | Sprint 3 |
| CT-RF022 | Iniciar e encerrar um evento de consumo de água. | A sinalização local permanece ativa somente entre o início e o fim do evento. | Sprint 4 |
| CT-RF024 | Registrar um evento encerrado e manter outro em andamento no mesmo refúgio. | O dashboard indica o consumo atual enquanto houver fluxo e mantém o evento encerrado no histórico do refúgio. | Sprint 4 |

## Verificações de cobertura

- Todos os IDs de RN possuem exatamente um caso planejado com o mesmo sufixo numérico.
- Há cenários positivos, de fronteira, de falha, de ausência de comunicação, de acesso indevido e de restrição do escopo.
- Cada resultado esperado descreve uma saída observável sem escolher broker, plataforma, formato técnico de payload ou tecnologia de testes.

## Correspondência com os testes do protótipo Wokwi

Parte do comportamento planejado já é exercitada pelos casos descritos na Seção 3.4.1 e poderá reutilizar suas evidências na matriz de rastreabilidade:

| Casos planejados | Casos do Wokwi relacionados | Cobertura compartilhada |
|---|---|---|
| CT-RN01 e CT-RN09 | CT09 e CT10 | Falha da leitura, bloqueio da classificação com valores inválidos e recuperação do sensor. |
| CT-RN02 | CT01 a CT06 | Classificação confortável e fronteiras dos níveis de atenção e grave. |
| CT-RN15 | CT07 e CT08 | Silenciamento durante a ocorrência grave e novo acionamento após a recuperação. |
