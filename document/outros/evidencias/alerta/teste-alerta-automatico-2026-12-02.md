# Teste do alerta de manutenção na placa (card #256)

- **Servidor:** branch do #256, commit `bb6d735`, com os dois canais configurados no `.env` (os valores não aparecem aqui nem nas capturas).
- **Dispositivo:** `RC-90`, intervalo de envio cadastrado de 60 s, publicando a cada 30 s, no hotspot de um celular.
- **Quando:** 02/12/2026. Todos os horários abaixo são de Brasília. Os instantes vêm do log do servidor (que registra em UTC, três horas à frente) e do banco.
- **Resultados esperados** escritos em 30/11/2026 às 15:57, antes de ligar o servidor, e mantidos na tabela.

## Resultado

| Caso | Ação | Resultado esperado | Resultado observado | Situação |
|------|------|--------------------|---------------------|----------|
| Partida | Ligar o servidor. | Terminal mostra o alerta ligado nos dois canais e a conferência inicial de 15 dispositivos. Nenhum aviso, mesmo dos que já estão sem comunicação. | `alerta ligado: e-mail (Resend) e push (ntfy)` e `conferência inicial: 15 dispositivos`, sem nenhum aviso (vista no terminal às 10:17 e, depois de reiniciar o servidor, às 10:20, que é a que está no arquivo de log). | Passou |
| Sem comunicação | Com o `RC-90` online, desligar a placa. | De 2 min a 2 min 15 s depois da última mensagem, um chamado "Módulo Wi-Fi" é aberto e chegam e-mail e push com o refúgio, o motivo e o horário. Nada se repete. | Última leitura às 12:44:54. Chamado **#17 aberto às 12:46:55,7 (2 min 01,6 s depois)**; e-mail (Resend) e push (ntfy) aceitos com código 200 às 12:46:56,7. Os dois chegaram ao celular. Nenhum aviso novo nos minutos seguintes. Segunda medição, com o painel aberto: última leitura 13:00:15,8, chamado **#19 aberto às 13:02:25,9 (2 min 10 s depois)**, e-mail e push aceitos (200) às 13:02:26,3. | Passou |
| Volta | Religar a placa. | O chamado é encerrado em até 15 s depois da primeira leitura. Nenhum aviso. | Três vezes: primeira leitura 12:42:53,8 e chamado #16 encerrado 12:42:55,6 (1,7 s); primeira leitura 12:52:43,8 e chamado #17 encerrado 12:52:55,2 (11,5 s); primeira leitura 13:04:38,0 e chamado #19 encerrado 13:04:40,8 (2,8 s). Nenhum aviso nessas horas. | Passou |
| Falha de sensor | Retirar o módulo AHT10 e aguardar uma publicação. | Em até 15 s depois da publicação, um chamado do sensor é aberto e chegam e-mail e push. Nada se repete nas publicações seguintes. | Publicação das 12:53:42 já com `falha_sensor` e valores nulos (nunca zero). Chamado **#18 "Sensor de temperatura e umidade" aberto às 12:53:55,9 (cerca de 12 s depois)**; e-mail e push aceitos (200) às 12:53:56,5, e os dois chegaram ao celular. Depois, mais cinco publicações com falha: **um único aviso**. | Passou |
| Sensor de volta | Encaixar o módulo. | O chamado é encerrado. Nenhum aviso. | A placa reiniciou ao encaixar o módulo e reconectou às 12:56:47. Primeira leitura boa às 12:57:15 (`em_operacao`, 24,7 °C e 67,3%) e chamado #18 encerrado às 12:57:25,7 (cerca de 10 s). Nenhum aviso. | Passou |
| Dashboard | Abrir a tela Manutenção durante cada problema. | O chamado automático aparece com prioridade alta e sai da lista depois de encerrado. | Com o painel aberto no disparo das 13:02, a tela Manutenção mostrou "Chamados abertos 1", "Prioridade alta 1" e o chamado **#19**, prioridade **Alta**, "Refúgio de teste ESP, RC-90, Sem comunicação", componente Módulo Wi-Fi, "Alerta automático: sem comunicação, última mensagem em 02/12 às 13:00", aberto 02/12 13:02, sem responsável. Depois de encerrado (13:04), a tela voltou a "Chamados abertos 0" e a lista ficou vazia. | Passou |

## Um disparo que não vale como medida de tempo

Às 12:34:40 saiu também um aviso de "sem comunicação" do `RC-90` (chamado #16). Não foi uma falha da placa: o computador do servidor **entrou em suspensão** do Windows das 11:51 às 12:34 (eventos de energia do sistema), a placa perdeu o hotspot e, quando o computador acordou, o servidor viu o dispositivo sem mensagem há 43 minutos e avisou. O e-mail e o push desse disparo também foram aceitos (200), e o push foi lido no ntfy, mas o intervalo de 2 minutos não foi medido nele. A medida de tempo vale a do caso "Sem comunicação" acima, feita com o computador mantido acordado.

## Evidências

A revisão de 05/12/2026 separou as duas medições de ausência de comunicação. O log abaixo cobre o chamado #17, com abertura, aceite HTTP 200 dos serviços e encerramento. Para o chamado #19, os instantes exatos e a resposta HTTP vêm do relato da execução. As capturas mostram o chamado aberto às 13:02 e a lista sem chamados às 13:04. A entrega das notificações ao celular foi relatada pelo executor e não tem captura desta execução.

- Logs do servidor com as linhas `alerta` de cada caso (sem endereço de rede, chave, e-mail nem tópico): [`alerta-servidor-2026-12-02.txt`](alerta-servidor-2026-12-02.txt).
- Teste dos canais antes do alerta automático (27/11): [`teste-email-resend-2026-11-27.jpg`](teste-email-resend-2026-11-27.jpg) e [`teste-push-ntfy-2026-11-27.jpg`](teste-push-ntfy-2026-11-27.jpg), que mostram o e-mail e o push de teste no celular, sem o tópico do ntfy nem o endereço de destino.
- Tela Manutenção com o chamado ativo: [`dashboard-256-manutencao-alerta-ativo.jpg`](dashboard-256-manutencao-alerta-ativo.jpg) e [`dashboard-256-manutencao-alerta-ativo-colunas.jpg`](dashboard-256-manutencao-alerta-ativo-colunas.jpg) (as mesmas linhas, com a tabela rolada para os dois lados, porque o painel de pré-visualização estava estreito) e, depois do encerramento, [`dashboard-256-manutencao-sem-chamados.jpg`](dashboard-256-manutencao-sem-chamados.jpg).
- Texto do push de cada disparo, como o ntfy o guardou (consultado no próprio ntfy, sem mostrar o tópico): título "Solaris, manutenção: RC-90 sem comunicação" e corpo "O dispositivo RC-90 (Refúgio de teste ESP) está sem comunicação. Detectado em 02/12 às 12:46. Aviso interno para a equipe de manutenção. Não é um alerta oficial."

## Limites

- O painel desta conferência era o de pré-visualização do app, estreito, por isso as capturas saem no formato de celular, com a tabela rolada.
- A captura das mensagens recebidas nos disparos de 02/12 no celular não foi feita; a chegada foi confirmada por quem testou, e o conteúdo do push está no registro do ntfy acima.
- O push do disparo das 12:46 não apareceu como notificação no celular na hora (só o das 12:34), embora o ntfy o tivesse recebido; depois foi visto. O push chega pelo navegador, que pode atrasar a notificação com a aba em segundo plano. Para a demonstração, o aplicativo do ntfy é mais confiável.
- Com o computador do servidor em suspensão, o alerta só dispara quando ele acorda. O servidor não envia aviso do que mudou enquanto esteve desligado (decisão registrada no README do servidor).
