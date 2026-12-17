# Ponta a ponta com o broker do grupo (card #255)

Caminho testado: ESP32 → broker do grupo → servidor → banco → confirmação de volta ao ESP32.

- Firmware: `sprint-04_esp32_v04`, na versão do commit `4c50ed4`, gravado em 30/11/2026.
- Configuração: na pasta da v04, copiar `mqtt_config.example.h` para `mqtt_config.h` e preencher rede, endereço do servidor, id e chave. Esse arquivo não pode ir para o Git.
- Servidor: `src/servidor`, MQTT na porta 1883, sem TLS, em rede local de teste.
- Dispositivo: `RC-90`.
- Resultados esperados escritos em 30/11/2026 às 10:41 (horário local), antes das execuções abaixo. Partem dos casos CT20, CT21 e CT22 da Seção 3.4.3, ajustados ao que o firmware v04 faz.

## Resultado esperado

| Caso | Ação | Resultado esperado |
|------|------|--------------------|
| Sucesso | Deixar o ESP32 publicando por pelo menos 3 publicações, com o servidor no ar. | Para cada publicação, o Serial registra `MQTT publicado` e `MQTT recebido` com `"situacao":"registrada"`, o servidor registra `RC-90: leitura registrada` e o banco guarda a leitura com os mesmos valores, com uma casa decimal. |
| CT20 (servidor desligado em operação) | Desligar o servidor com o ESP32 publicando, esperar cerca de 90 s e religar. | Com o servidor desligado, o Serial registra `Falha MQTT, codigo: -2` a cada 5 s a 7 s, nada é publicado e a medição, o LCD e os LEDs continuam. Com o servidor no ar, o Serial registra `Conectado ao broker MQTT.`, assina a confirmação e volta a publicar, sem reiniciar. As leituras do período desligado **não são reenviadas**: o firmware não guarda fila. |
| CT22 (falha do sensor) | Soltar o fio SDA no próprio módulo AHT10, aguardar uma publicação e religar. | O Serial registra `Falha na leitura do AHT10.` a cada 2 s. O LCD mostra `T:--.-C U:--%` e `FALHA SENSOR`, o OLED mostra o rosto com os olhos em X (telas só com presença a até 1 m) e o LED amarelo pisca. A publicação traz `temperatura_c` e `umidade_pct` nulos e `falha_sensor`, e o banco guarda os dois valores nulos. Cerca de 7 s depois de religar, as leituras voltam, sem reiniciar. |
| CT21 (chave inválida) | Gravar o firmware com uma chave trocada, observar no máximo 3 tentativas, desligar o ESP32 e depois restaurar a chave. | O Serial registra `Falha MQTT, codigo: 4` ou `5`, o servidor registra `conexão recusada` e nada é gravado. A medição e a exibição local continuam. |

Risco conhecido antes do CT22: na biblioteca Adafruit AHTX0 2.0.6, a espera pelo sensor não tem tempo limite. Se o fio soltar durante uma medição, o programa pode parar até o fio voltar. Se isso acontecer, o caso é registrado como parcial ou falhou.

## Resultado observado

| Caso | Resultado | Passou? | Evidência |
|------|-----------|---------|-----------|
| Sucesso | Três publicações às 10:45:31, 10:46:02 e 10:46:32, todas confirmadas como `registrada` e registradas pelo servidor. O banco guarda 25,0 °C e 66,6%, 25,0 °C e 65,7%, e 24,9 °C e 65,4%, iguais ao Serial com uma casa decimal. | Sim | [Serial](e2e-v04-sucesso-ct20-serial.txt) e [servidor](e2e-v04-sucesso-ct20-servidor.txt) |
| CT20 | Servidor desligado pouco antes de 10:46:37 e religado às 10:48:24. No período, o Serial registrou `Falha MQTT, codigo: -2` a cada 5 s, não publicou e continuou medindo. Conectou às 10:48:27, assinou a confirmação, publicou e foi confirmado, sem reiniciar. O banco não tem leitura entre 10:46:30 e 10:48:26. Ressalva: cada tentativa de conexão prendeu o programa por cerca de 3 s, e a medição passou de uma a cada 2 s para uma a cada 5 s. O LCD continuou funcionando, por observação do autor. LEDs: não anotados nesta execução e conferidos no reteste. | Sim, com a ressalva | [Serial](e2e-v04-sucesso-ct20-serial.txt) e [servidor](e2e-v04-sucesso-ct20-servidor.txt) |
| CT22 | Repetição retirando o módulo AHT10 da protoboard. Falha a partir das 11:20:25, repetida a cada 2 s, com nova tentativa de iniciar o sensor a cada 6 s. As publicações das 11:20:27 e 11:20:57 saíram nulas com `falha_sensor`, foram confirmadas, e o banco guarda os valores nulos. O LCD mostrou `T:--.-C U:--%` e `FALHA SENSOR`, o OLED mostrou os olhos em X e o LED amarelo piscou, por observação do autor, e aparece aceso na foto. O LCD continuou no barramento. O sensor foi reiniciado às 11:21:09 e publicou `em_operacao` às 11:21:27, sem reiniciar o ESP32. | Sim | [Serial](ct22-v04-repeticao-serial.txt), [servidor](ct22-v04-repeticao-servidor.txt) e [foto](../../../assets/prototipo-fisico/fotos/ct22-v04-falha-do-sensor.jpg) |
| CT21 | Firmware gravado às 11:29:08 com a chave trocada por um texto qualquer. O servidor registrou três `conexão recusada`, às 11:29:10, 11:29:16 e 11:29:20, e o Serial mostrou `Falha MQTT, codigo: 4`. O servidor foi desligado na terceira recusa; depois disso o Serial passou a mostrar `codigo: -2`. Não houve publicação, o banco não tem leitura entre 11:27:49 e 11:31:52, e a medição continuou. O LCD foi encontrado e as telas ligaram pelo Serial. LCD e LEDs: observação visual pendente. Diferença do esperado: em vez de desligar o ESP32, foi desligado o servidor. Com a chave restaurada, conectou às 11:31:25 e teve a leitura confirmada às 11:31:53. | Sim para a recusa; conferência visual pendente | [Serial](ct21-v04-serial.txt) e [servidor](ct21-v04-servidor.txt) |
| Reenvio | O firmware v04 não guarda fila. As leituras do período com o servidor desligado, entre 10:46:30 e 10:48:26, se perderam. | Não implementado | [Serial](e2e-v04-sucesso-ct20-serial.txt) |

Primeiras tentativas do CT22 (11:11:23 e 11:13:42): soltar o fio entre o GPIO 22 e o sensor desligou também o LCD, que recebe o SDA pela mesma fileira. O Serial registrou `LCD nao encontrado em 0x27 ou 0x3F.` e a tela ficou com os dados anteriores. Na segunda tentativa houve três reinícios entre 11:14:51 e 11:14:58, de causa não confirmada. Evidência da primeira: [Serial](ct22-v04-serial.txt) e [servidor](ct22-v04-servidor.txt). Por isso a falha passou a ser simulada retirando o módulo, diferente da ação descrita no resultado esperado.

Os trechos do Serial e do servidor foram filtrados para as linhas de conexão, publicação e medição, com os endereços de rede trocados por marcadores. O horário no Serial é o do computador que capturou. A captura foi reiniciada antes das 10:45 por um erro no script de captura, e as publicações anteriores não entram como evidência.

## Falha encontrada

- Com o servidor inacessível, o `loop()` fica parado cerca de 3 s a cada tentativa de conexão ao broker (uma a cada 5 s), observado neste computador. Medição, presença, botão e piscada do LED dependem do mesmo `loop()`. Corrigido em parte no commit `37e9b76`: a parada caiu para cerca de 1 s (CT20-R). Um aperto curto do botão dentro dessa pausa ainda pode se perder.

## Reteste do CT20 depois da correção

Correção no commit `37e9b76`: a espera pela conexão com o broker passou de 3 s, o padrão do ESP32, para 1 s. O mesmo limite vale para o envio e o recebimento na conexão, por isso o reteste também confere a operação normal.

Resultado esperado, escrito em 30/11/2026 às 11:57, antes de gravar o firmware corrigido:

| Caso | Ação | Resultado esperado |
|------|------|--------------------|
| CT20-R | Gravar o firmware, confirmar ao menos 3 publicações, desligar o servidor por cerca de 90 s e religar. | Com o servidor desligado, passa cerca de 1 s entre `Conectando ao broker MQTT` e `Falha MQTT`, e nunca mais de 3 s entre duas medições. O LCD e os LEDs continuam. Com o servidor no ar, o ESP32 reconecta sem reiniciar e tem ao menos 3 publicações confirmadas, sem `Falha ao publicar`. |

Resultado observado no reteste:

| Caso | Resultado | Passou? | Evidência |
|------|-----------|---------|-----------|
| CT20-R | Três publicações confirmadas às 12:46:31, 12:47:01 e 12:47:31. A anotação manual do servidor marca o desligamento às 12:47:38 e o religamento às 12:49:17, mas o Serial já mostra tentativa de conexão às 12:47:35 e falha às 12:47:36; o instante exato do desligamento não pode ser determinado por esses registros. Durante a interrupção, houve 18 tentativas de conexão, com cerca de 1 s entre cada tentativa e sua falha, nenhuma publicação e medições a cada 2 a 3 s. O controle de presença marcou os displays como desligados na maior parte do período e ligados em alguns momentos. O autor relatou que o LCD e os LEDs continuaram funcionais, sem captura simultânea das telas. A placa reconectou às 12:49:22 sem reiniciar e teve três publicações confirmadas às 12:49:23, 12:49:53 e 12:50:23, sem falha ao publicar. O banco guarda as seis leituras iguais ao Serial com uma casa decimal e nenhuma entre 12:47:29 e 12:49:21. | Sim, com a limitação visual descrita | [Serial](ct20-v04-reteste-serial.txt) e [servidor](ct20-v04-reteste-servidor.txt) |

Ocorrência fora do teste: entre 12:04 e 12:46 a placa não conectou porque o computador do servidor havia mudado para outra rede. De volta à rede da placa, houve uma falha com `codigo: -4`, a espera pela resposta do servidor, e a conexão seguinte funcionou.

## Fora desta execução

- CT19 (envio pelo botão): pendente, botão não conectado em 30/11/2026.
- `SRV:OK` no OLED: o firmware v04 não tem esse texto, o OLED mostra só o rosto (decisão de 30/11/2026). A confirmação é conferida pelo Serial.
