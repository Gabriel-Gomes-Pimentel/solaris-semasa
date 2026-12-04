# Casos de teste do banco (card #159)

Casos de teste do banco de dados do Solaris (PostgreSQL no Supabase): as restrições do esquema, os valores calculados, as visões do app e do dashboard, as permissões por perfil e a chave do dispositivo. Os casos da carga inicial estão em [`casos-da-carga.md`](casos-da-carga.md).

## Como foram executados

- **Comando:** `npm run testar`, em `src/banco` (precisa do `.env` e do certificado do Supabase; veja o `README.md` da pasta). O código dos casos está em `src/banco/testes/testar.mjs`.
- **Tudo dentro de uma transação que é desfeita no fim.** O teste monta um cenário próprio (6 refúgios, 5 dispositivos, 8 leituras, 5 chamados e 3 usuários, entre eles um inativo), depois de um `TRUNCATE` que também é desfeito. Se o banco tiver a carga inicial, os dados e as sequências voltam como estavam: o último caso do relatório confere isso.
- **Cada caso roda num `SAVEPOINT` desfeito**, então um caso não afeta o seguinte. A coluna "Resultado observado" é o que o banco devolveu naquela execução: nada foi suposto.
- **Os papéis são os do Supabase** (`anon` é o app, `authenticated` é quem está logado, `service_role` é o servidor), usando `SET ROLE` e o login simulado pelo `sub` do JWT. O perfil vem da tabela `usuario`.
- **O "agora" dos casos de status é o `now()` da transação**, que não muda durante o teste. Por isso os limites de 2 x o intervalo (120 s) são exatos.
- **Cada restrição tem um caso que a viola e um que a respeita** (critério CR01): nos grupos de restrições, o par aparece com o mesmo assunto (por exemplo, latitude -23,81 recusada e -23,80 aceita). O caso do grupo "Cobertura" confere, no próprio banco, que **toda** restrição do esquema (chave primária, `UNIQUE`, chave estrangeira e `CHECK`) foi violada por pelo menos um caso.

Última execução: **02/12/2026, 21:36** (horário de Brasília), commit f1d50e3 (com alterações ainda não commitadas em src/banco). **341 de 341 casos passaram.**

## Resumo

| Grupo | Casos | Passaram | Falharam |
|---|---:|---:|---:|
| Restrições: bairro e refúgio | 36 | 36 | 0 |
| Restrições: dispositivo e credencial | 25 | 25 | 0 |
| Restrições: leitura | 22 | 22 | 0 |
| Restrições: chamado, usuário, registro de acesso e configuração | 29 | 29 | 0 |
| Valores calculados: nível, status e leitura desatualizada | 25 | 25 | 0 |
| Visão pública do app (refugio_publico) | 11 | 11 | 0 |
| Consultas do dashboard, por tela | 23 | 23 | 0 |
| Permissões: o app (anon) | 26 | 26 | 0 |
| Permissões: consulta (Willy) e administração (Alice) | 57 | 57 | 0 |
| Permissões: conta sem cadastro e usuário inativo | 38 | 38 | 0 |
| Chave do dispositivo | 9 | 9 | 0 |
| Servidor (service_role, a rotina do MQTT) | 5 | 5 | 0 |
| Cadastro atômico do refúgio com o dispositivo (cadastrar_refugio) | 14 | 14 | 0 |
| Ingestão do dispositivo (registrar_leitura, chamada só pelo servidor) | 17 | 17 | 0 |
| Funções com privilégio de dono (SECURITY DEFINER) | 2 | 2 | 0 |
| Cobertura: cada restrição do esquema foi violada por um caso | 1 | 1 | 0 |
| O teste não deixa nada no banco | 1 | 1 | 0 |
| **Total** | **341** | **341** | **0** |

## Casos

### Restrições: bairro e refúgio

| ID | RF / RN | Caso | Resultado esperado | Resultado observado | |
|---|---|---|---|---|:---:|
| 001 | Modelo (bairro) | Bairro com nome repetido | recusa com 23505 (UNIQUE) | recusou com 23505 (UNIQUE) [bairro_nome_key] | Passou |
| 002 | Modelo (bairro) | Bairro com nome novo | aceita | aceitou | Passou |
| 003 | Modelo (bairro) | Bairro apagado enquanto há refúgio nele | recusa com 23503 (chave estrangeira) | recusou com 23503 (chave estrangeira) [refugio_bairro_id_fkey] | Passou |
| 004 | RF011 | Refúgio válido, com todos os valores padrão | aceita | aceitou | Passou |
| 005 | Modelo (refugio) | O id do refúgio é gerado no formato refugio-NNN, na sequência | refugio-007 | refugio-007 | Passou |
| 006 | Modelo (refugio) | Id do refúgio fora do formato | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [refugio_id_formato] | Passou |
| 007 | Modelo (refugio) | Id do refúgio no formato, informado à mão | aceita | aceitou | Passou |
| 008 | Modelo (refugio) | Id de refúgio repetido, informado à mão | recusa com 23505 (UNIQUE) | recusou com 23505 (UNIQUE) [refugio_pkey] | Passou |
| 009 | RF029, RN31 | Tipo do refúgio inválido | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [refugio_tipo] | Passou |
| 010 | RF029, RN31 | Tipo 'fechado' | aceita | aceitou | Passou |
| 011 | Modelo (refugio) | Nome com 1 caractere | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [refugio_nome_tamanho] | Passou |
| 012 | Modelo (refugio) | Nome com 2 caracteres (limite) | aceita | aceitou | Passou |
| 013 | Modelo (refugio) | Nome com 80 caracteres (limite) | aceita | aceitou | Passou |
| 014 | Modelo (refugio) | Nome com 81 caracteres | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [refugio_nome_tamanho] | Passou |
| 015 | Modelo (refugio) | Nome repetido, com outra caixa | recusa com 23505 (UNIQUE) | recusou com 23505 (UNIQUE) [refugio_nome_unico] | Passou |
| 016 | RF026 | Refúgio em bairro que não existe | recusa com 23503 (chave estrangeira) | recusou com 23503 (chave estrangeira) [refugio_bairro_id_fkey] | Passou |
| 017 | RN29 | Latitude fora de Santo André (-10) | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [refugio_latitude] | Passou |
| 018 | RN29 | Latitude logo abaixo do limite (-23,81) | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [refugio_latitude] | Passou |
| 019 | RN29 | Latitude no limite inferior (-23,80) | aceita | aceitou | Passou |
| 020 | RN29 | Latitude no limite superior (-23,60) | aceita | aceitou | Passou |
| 021 | RN29 | Latitude logo acima do limite (-23,59) | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [refugio_latitude] | Passou |
| 022 | RN29 | Longitude fora de Santo André (-40) | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [refugio_longitude] | Passou |
| 023 | RN29 | Longitude logo abaixo do limite (-46,63) | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [refugio_longitude] | Passou |
| 024 | RN29 | Longitude no limite inferior (-46,62) | aceita | aceitou | Passou |
| 025 | RN29 | Longitude no limite superior (-46,43) | aceita | aceitou | Passou |
| 026 | RN29 | Longitude logo acima do limite (-46,42) | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [refugio_longitude] | Passou |
| 027 | RN31 | Funcionamento 24 h (sem dias nem horário) | aceita | aceitou | Passou |
| 028 | RN31 | Funcionamento 24 h com horário preenchido | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [refugio_funcionamento] | Passou |
| 029 | RN31 | Funcionamento por horário, com dias e abre antes de fecha | aceita | aceitou | Passou |
| 030 | RN31 | Horário com abre depois de fecha | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [refugio_funcionamento] | Passou |
| 031 | RN31 | Horário com abre igual a fecha | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [refugio_funcionamento] | Passou |
| 032 | RN31 | Dia da semana inválido | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [refugio_funcionamento] | Passou |
| 033 | RN31 | Funcionamento por horário sem nenhum dia | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [refugio_funcionamento] | Passou |
| 034 | RN31 | Funcionamento por horário sem dias (nulo) | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [refugio_funcionamento] | Passou |
| 035 | Modelo (refugio) | Refúgio apagado enquanto tem dispositivo | recusa com 23503 (chave estrangeira) | recusou com 23503 (chave estrangeira) [dispositivo_refugio_id_fkey] | Passou |
| 036 | Modelo (refugio) | Refúgio sem dispositivo pode ser apagado | aceita | aceitou | Passou |

### Restrições: dispositivo e credencial

| ID | RF / RN | Caso | Resultado esperado | Resultado observado | |
|---|---|---|---|---|:---:|
| 037 | RF011, RN07 | Dispositivo válido, ligado a um refúgio sem dispositivo | aceita | aceitou | Passou |
| 038 | RN24 | O intervalo de envio padrão é de 60 s | 60 | 60 s, ativo | Passou |
| 039 | RN07 | Id do dispositivo fora do formato (DISP-1) | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [dispositivo_id_formato] | Passou |
| 040 | RN07 | Id do dispositivo com um dígito só (RC-7) | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [dispositivo_id_formato] | Passou |
| 041 | RN07 | DOIS dispositivos no mesmo refúgio | recusa com 23505 (UNIQUE) | recusou com 23505 (UNIQUE) [dispositivo_refugio_id_key] | Passou |
| 042 | RN07 | Id de dispositivo repetido | recusa com 23505 (UNIQUE) | recusou com 23505 (UNIQUE) [dispositivo_pkey] | Passou |
| 043 | RF011 | Dispositivo de um refúgio que não existe | recusa com 23503 (chave estrangeira) | recusou com 23503 (chave estrangeira) [dispositivo_refugio_id_fkey] | Passou |
| 044 | RF011 | Situação 'inativo' | aceita | aceitou | Passou |
| 045 | RF011 | Situação inválida | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [dispositivo_situacao] | Passou |
| 046 | RN24 | Intervalo de envio de 29 s | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [dispositivo_intervalo] | Passou |
| 047 | RN24 | Intervalo de envio de 30 s (limite) | aceita | aceitou | Passou |
| 048 | RN24 | Intervalo de envio de 0 | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [dispositivo_intervalo] | Passou |
| 049 | Modelo (dispositivo) | Bateria acima de 100% | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [dispositivo_bateria] | Passou |
| 050 | Modelo (dispositivo) | Bateria abaixo de 0% | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [dispositivo_bateria] | Passou |
| 051 | Modelo (dispositivo) | Bateria em 0% (limite) | aceita | aceitou | Passou |
| 052 | Modelo (dispositivo) | Bateria em 100% (limite) | aceita | aceitou | Passou |
| 053 | Modelo (dispositivo) | Bateria e sinal nulos (sem origem no MVP) | aceita | aceitou | Passou |
| 054 | Modelo (dispositivo) | Dispositivo apagado enquanto tem leituras | recusa com 23503 (chave estrangeira) | recusou com 23503 (chave estrangeira) [leitura_dispositivo_id_fkey] | Passou |
| 055 | RF012 | Segunda credencial para o mesmo dispositivo | recusa com 23505 (UNIQUE) | recusou com 23505 (UNIQUE) [credencial_dispositivo_pkey] | Passou |
| 056 | RF012 | Credencial de um dispositivo que não existe | recusa com 23503 (chave estrangeira) | recusou com 23503 (chave estrangeira) [credencial_dispositivo_dispositivo_id_fkey] | Passou |
| 057 | RF012 | Credencial válida (só o hash) | aceita | aceitou | Passou |
| 058 | RN21 | Credencial sem o hash | recusa com 23502 (NOT NULL) | recusou com 23502 (NOT NULL) | Passou |
| 059 | RN21 | Gravar o chave_final direto (é coluna gerada do hash) | recusa com 428C9 (coluna gerada) | recusou com 428C9 (coluna gerada) | Passou |
| 060 | RN21 | O chave_final é gerado dos 4 primeiros caracteres do hash, em maiúsculas | A1B2 | A1B2 | Passou |
| 061 | Modelo (credencial) | Apagar o dispositivo apaga a credencial dele | 0 credenciais | 0 credenciais | Passou |

### Restrições: leitura

| ID | RF / RN | Caso | Resultado esperado | Resultado observado | |
|---|---|---|---|---|:---:|
| 062 | RF009, RN08 | Leitura válida em operação | aceita | aceitou | Passou |
| 063 | RN20 | A leitura recebe recebida_em sozinha (a hora da recepção) | recebida_em preenchido | Wed Dec 02 2026 21:31:37 GMT-0300 (Horário Padrão de Brasília) | Passou |
| 064 | RF013, RN08 | Estado operacional inválido | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [leitura_estado] | Passou |
| 065 | RN01 | Temperatura de 80 °C (limite) | aceita | aceitou | Passou |
| 066 | RN01 | Temperatura de 81 °C | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [leitura_estado_valores] | Passou |
| 067 | RN01 | Temperatura de -40 °C (limite) | aceita | aceitou | Passou |
| 068 | RN01 | Temperatura de -41 °C | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [leitura_estado_valores] | Passou |
| 069 | RN01 | Umidade de 0% (limite) | aceita | aceitou | Passou |
| 070 | RN01 | Umidade de -1% | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [leitura_estado_valores] | Passou |
| 071 | RN01 | Umidade de 100% (limite) | aceita | aceitou | Passou |
| 072 | RN01 | Umidade de 101% | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [leitura_estado_valores] | Passou |
| 073 | RN16 | Em operação com temperatura e umidade nulas | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [leitura_estado_valores] | Passou |
| 074 | RN16 | Em operação só com a umidade nula | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [leitura_estado_valores] | Passou |
| 075 | RN16 | Em operação só com a temperatura nula | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [leitura_estado_valores] | Passou |
| 076 | RN08, RN09 | Falha de sensor com temperatura e umidade nulas | aceita | aceitou | Passou |
| 077 | RN08, RN09 | Falha de sensor com temperatura e umidade preenchidas | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [leitura_estado_valores] | Passou |
| 078 | RN08, RN09 | Falha de sensor só com a temperatura preenchida | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [leitura_estado_valores] | Passou |
| 079 | RN10, RN20 | Duas leituras do mesmo dispositivo em instantes diferentes | aceita | aceitou | Passou |
| 080 | RN10, RN20 | Duas leituras do mesmo dispositivo no mesmo instante (reenvio) | recusa com 23505 (UNIQUE) | recusou com 23505 (UNIQUE) [leitura_unica] | Passou |
| 081 | RN10 | Mesmo instante em dispositivos diferentes | aceita | aceitou | Passou |
| 082 | RF017 | Leitura de um dispositivo que não existe | recusa com 23503 (chave estrangeira) | recusou com 23503 (chave estrangeira) [leitura_dispositivo_id_fkey] | Passou |
| 083 | RF017 | Leitura sem o momento da coleta | recusa com 23502 (NOT NULL) | recusou com 23502 (NOT NULL) | Passou |

### Restrições: chamado, usuário, registro de acesso e configuração

| ID | RF / RN | Caso | Resultado esperado | Resultado observado | |
|---|---|---|---|---|:---:|
| 084 | RF019 | Chamado válido (abre sozinho com a hora atual) | aceita | aceitou | Passou |
| 085 | RF019 | Chamado de um dispositivo que não existe | recusa com 23503 (chave estrangeira) | recusou com 23503 (chave estrangeira) [chamado_dispositivo_id_fkey] | Passou |
| 086 | RF019 | Chamado sem componente | recusa com 23502 (NOT NULL) | recusou com 23502 (NOT NULL) | Passou |
| 087 | RF019 | Chamado encerrado antes de aberto | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [chamado_encerramento] | Passou |
| 088 | RF019 | Chamado encerrado depois de aberto | aceita | aceitou | Passou |
| 089 | RF019 | Chamado encerrado no mesmo instante em que abriu (limite) | aceita | aceitou | Passou |
| 090 | RF019 | Id de chamado repetido, informado à mão | recusa com 23505 (UNIQUE) | recusou com 23505 (UNIQUE) [chamado_pkey] | Passou |
| 091 | Modelo (usuario) | Id de usuário repetido, informado à mão | recusa com 23505 (UNIQUE) | recusou com 23505 (UNIQUE) [usuario_pkey] | Passou |
| 092 | RF014, RN12 | Usuário válido | aceita | aceitou | Passou |
| 093 | Modelo (usuario) | O id do usuário é gerado no formato usuario-NNN, na sequência | usuario-004 | usuario-004, ativo=true | Passou |
| 094 | Modelo (usuario) | Id do usuário fora do formato | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [usuario_id_formato] | Passou |
| 095 | Modelo (usuario) | Nome do usuário com 1 caractere | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [usuario_nome_tamanho] | Passou |
| 096 | Modelo (usuario) | Nome do usuário com 2 caracteres (limite) | aceita | aceitou | Passou |
| 097 | RF014 | E-mail sem arroba | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [usuario_email_forma] | Passou |
| 098 | RF014 | E-mail com espaço | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [usuario_email_forma] | Passou |
| 099 | RN12 | Perfil inválido | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [usuario_perfil] | Passou |
| 100 | RN12 | Perfil 'administracao' | aceita | aceitou | Passou |
| 101 | RN12 | E-mail repetido, com outra caixa | recusa com 23505 (UNIQUE) | recusou com 23505 (UNIQUE) [usuario_email_unico] | Passou |
| 102 | Modelo (usuario) | Mesmo login ligado a duas linhas (auth_id repetido) | recusa com 23505 (UNIQUE) | recusou com 23505 (UNIQUE) [usuario_auth_id_key] | Passou |
| 103 | RN12 | Quem cadastrou é um usuário que não existe | recusa com 23503 (chave estrangeira) | recusou com 23503 (chave estrangeira) [usuario_cadastrado_por_fkey] | Passou |
| 104 | RN12 | Quem cadastrou é um usuário que existe | aceita | aceitou | Passou |
| 105 | RNF05 | Registro de acesso válido | aceita | aceitou | Passou |
| 106 | RNF05 | Registro de acesso de e-mail que não existe (usuário nulo) | aceita | aceitou | Passou |
| 107 | RNF05 | Registro de acesso com resultado inválido | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [registro_acesso_resultado] | Passou |
| 108 | RNF05 | Registro de acesso sem endereço IP | recusa com 23502 (NOT NULL) | recusou com 23502 (NOT NULL) | Passou |
| 109 | RNF05 | Registro de acesso de um usuário que não existe | recusa com 23503 (chave estrangeira) | recusou com 23503 (chave estrangeira) [registro_acesso_usuario_id_fkey] | Passou |
| 110 | Modelo (configuracao) | Ligar o agora simulado | aceita | aceitou | Passou |
| 111 | Modelo (configuracao) | Segunda linha de configuração (id falso) | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [configuracao_id_check] | Passou |
| 112 | Modelo (configuracao) | Segunda linha de configuração (id repetido) | recusa com 23505 (UNIQUE) | recusou com 23505 (UNIQUE) [configuracao_pkey] | Passou |

### Valores calculados: nível, status e leitura desatualizada

| ID | RF / RN | Caso | Resultado esperado | Resultado observado | |
|---|---|---|---|---|:---:|
| 113 | RN02 | nivel_de(25, 50) | confortavel | confortavel | Passou |
| 114 | RN02 | nivel_de(28.9, 40) | confortavel | confortavel | Passou |
| 115 | RN02 | nivel_de(29, 40) | atencao | atencao | Passou |
| 116 | RN02 | nivel_de(29, 39.9) | atencao | atencao | Passou |
| 117 | RN02 | nivel_de(31.9, 50) | atencao | atencao | Passou |
| 118 | RN02 | nivel_de(25, 30) | atencao | atencao | Passou |
| 119 | RN02 | nivel_de(32, 50) | grave | grave | Passou |
| 120 | RN02 | nivel_de(25, 29.9) | grave | grave | Passou |
| 121 | RN02 | nivel_de(33, 25) | grave | grave | Passou |
| 122 | RN01, RN02 | nivel_de(null, null) | null | null | Passou |
| 123 | RN01, RN02 | nivel_de(25, null) | null | null | Passou |
| 124 | RN05, RN11 | Status de RC-01 (30 s sem mensagem) | online, desatualizada=false | online, desatualizada=false | Passou |
| 125 | RN05, RN11 | Status de RC-02 (110 s, dentro de 2 x 60 s) | online, desatualizada=false | online, desatualizada=false | Passou |
| 126 | RN05, RN11 | Status de RC-03 (121 s, passou de 2 x 60 s) | sem_comunicacao, desatualizada=true | sem_comunicacao, desatualizada=true | Passou |
| 127 | RN05, RN11 | Status de RC-04 (a última mensagem informa falha) | falha_sensor, desatualizada=false | falha_sensor, desatualizada=false | Passou |
| 128 | RN05, RN11 | Status de RC-05 (em manutenção NÃO é status: o status segue a leitura) | online, desatualizada=false | online, desatualizada=false | Passou |
| 129 | RN05 | Exatamente 2 x o intervalo (120 s) ainda é atual | online | online, desatualizada=false | Passou |
| 130 | RN05, RN11 | 120 s e 1 ms passa de 2 x o intervalo | sem_comunicacao | sem_comunicacao, desatualizada=true | Passou |
| 131 | RN05, RN24 | Com intervalo de 30 s, 61 s já é sem comunicação | sem_comunicacao | sem_comunicacao | Passou |
| 132 | RN11 | Dispositivo que nunca enviou leitura | sem_comunicacao, desatualizada=true | sem_comunicacao, desatualizada=true | Passou |
| 133 | RN20 | Leitura reenviada depois: vale a hora em que a plataforma recebeu, não a da coleta | online | online | Passou |
| 134 | Modelo (agora simulado) | Com o agora simulado 1 hora à frente, todos ficam sem comunicação | RC-01 sem_comunicacao | sem_comunicacao | Passou |
| 135 | Modelo (agora simulado) | Com o agora simulado desligado (nulo), vale o now() | RC-01 online | online | Passou |
| 136 | RF015 | ultima_leitura de RC-04 é a falha mais recente | falha_sensor, temperatura nula | falha_sensor, null | Passou |
| 137 | RN17 | ultima_leitura_valida de RC-04 é a última em operação (24 °C, 55%) | 24,0 e 55,0 | 24.0 e 55.0 | Passou |

### Visão pública do app (refugio_publico)

| ID | RF / RN | Caso | Resultado esperado | Resultado observado | |
|---|---|---|---|---|:---:|
| 138 | RF026 | O app (anon) lê a visão pública | 6 linha(s) | 6 linha(s) | Passou |
| 139 | RF028 | O app (anon) lê a lista de bairros | 2 linha(s) | 2 linha(s) | Passou |
| 140 | RN02, RN28 | refugio-001: online, 32,4 °C e 38% | online, nível grave, temperatura 32.4 | online, nível grave, temperatura 32.4 | Passou |
| 141 | RN02, RN28 | refugio-002: online, 25 °C e 50% | online, nível confortavel, temperatura 25 | online, nível confortavel, temperatura 25 | Passou |
| 142 | RN02, RN28 | refugio-003: 121 s sem mensagem: sem nível nem temperatura (RN28) | sem_comunicacao, nível nulo, temperatura nula | sem_comunicacao, nível nulo, temperatura nula | Passou |
| 143 | RN02, RN28 | refugio-004: falha de sensor: sem nível (RN28) | falha_sensor, nível nulo, temperatura nula | falha_sensor, nível nulo, temperatura nula | Passou |
| 144 | RN02, RN28 | refugio-005: online, 29 °C e 40%, com o dispositivo em manutenção | online, nível atencao, temperatura 29 | online, nível atencao, temperatura 29 | Passou |
| 145 | RN02, RN28 | refugio-006: refúgio sem dispositivo | sem_comunicacao, nível nulo, temperatura nula | sem_comunicacao, nível nulo, temperatura nula | Passou |
| 146 | RN28 | Sem leitura atual, a hora do último dado continua disponível (o app mostra 'Dado das …') | ultima_coleta_em preenchida em refugio-003 | Wed Dec 02 2026 21:29:36 GMT-0300 (Horário Padrão de Brasília) | Passou |
| 147 | RN31 | A visão traz o funcionamento (24 h, ou dias e horário) | refugio-002 com dias e horário | seg,ter,qua,qui,sex, 08:00:00 às 18:00:00 | Passou |
| 148 | RN21 | A visão NÃO tem endereço, responsável, comodidades, bateria, firmware nem chave | nenhuma dessas colunas | 15 colunas, nenhuma interna | Passou |

### Consultas do dashboard, por tela

| ID | RF / RN | Caso | Resultado esperado | Resultado observado | |
|---|---|---|---|---|:---:|
| 149 | RF015, RF018 | Visão geral e Refúgios: refugio_painel devolve os 6 refúgios | 6 linha(s) | 6 linha(s) | Passou |
| 150 | RN02, RN05, RN11 | Refúgios: refugio-001 tem nível grave e 0,4 °C acima da rua | grave, diferença 0,4 | grave, diferença 0.4 | Passou |
| 151 | RN17 | Refúgios: com falha de sensor não há nível, mas a última leitura válida vem à parte (24 °C) | nível nulo, valida_temperatura_c 24 | nível null, válida 24.0 | Passou |
| 152 | RF011 | Refúgios: o refúgio sem dispositivo aparece, sem dispositivo_id, como sem comunicação | dispositivo_id nulo, sem_comunicacao | null, sem_comunicacao | Passou |
| 153 | Modelo (refugio) | Refúgios: o detalhe traz endereço, responsável e comodidades (só o dashboard) | campos preenchidos em refugio-001 | Praça do Carmo, s/n; Equipe de gestão ambiental; Sombra,Bancos | Passou |
| 154 | RF016, RN10 | Histórico: as 4 leituras de refugio-004, em ordem cronológica | 4 linhas, em ordem | 4 linhas, ordem certa | Passou |
| 155 | RF016 | Histórico: o filtro de período (últimos 150 s) devolve só as 2 leituras mais recentes | 2 linhas | 2 linhas | Passou |
| 156 | RN08, RN09 | Histórico: a falha de sensor vem com temperatura e umidade nulas (lacuna no gráfico) | 3 falhas, todas nulas | 3 falhas | Passou |
| 157 | RN10 | Histórico: o filtro por refúgio não mistura as leituras de outro | só leituras do RC-01 em refugio-001 | RC-01 | Passou |
| 158 | RF018 | Dispositivos: dispositivo_painel devolve os 5 dispositivos | 5 linha(s) | 5 linha(s) | Passou |
| 159 | RF018, RF019 | Dispositivos: sinal, problema, manutenção e bateria baixa de cada um | RC-01 Bom; RC-02 Regular e bateria baixa; RC-03 Fraco e problema; RC-04 Sem sinal e problema; RC-05 em manutenção sem problema | RC-01:Bom RC-02:Regular+bateria RC-03:Fraco+problema RC-04:Sem sinal+problema RC-05:Sem sinal+manutenção | Passou |
| 160 | RN08 | Dispositivos: a falha atual de RC-04 começou na primeira leitura da sequência (200 s atrás) | falha_desde = 200 s atrás | Wed Dec 02 2026 21:28:17 GMT-0300 (Horário Padrão de Brasília) | Passou |
| 161 | RF019 | Dispositivos: falha_desde só existe quando o status é falha de sensor | nulo em RC-01 e RC-03 | nulo nos dois | Passou |
| 162 | RF019 | Dispositivos: o chamado aberto aparece (RC-02 → #1) e o encerrado não (RC-01) | RC-02 = 1; RC-01 nulo | RC-02=1, RC-01=null | Passou |
| 163 | RF019 | Manutenção: manutencao_painel devolve só os 4 chamados abertos (o encerrado não) | 4 linha(s) | 4 linha(s) | Passou |
| 164 | RF019, RN17 | Manutenção: prioridade (alta, média ou baixa) de cada chamado | #1 media; #2 alta; #3 alta; #4 baixa | #1 media; #2 alta; #3 alta; #4 baixa | Passou |
| 165 | RF019 | Manutenção: situação de cada chamado | #1 Em andamento; #2 Aberto, sem responsável; #3 Em andamento; #4 Em manutenção | #1 Em andamento; #2 Aberto, sem responsável; #3 Em andamento; #4 Em manutenção | Passou |
| 166 | RF019 | Manutenção: só o chamado com prazo de ontem está atrasado | #1 atrasado; os outros não | #1 true; #2 false; #3 false; #4 false | Passou |
| 167 | RN21 | Nenhuma visão do dashboard tem coluna de chave | nenhuma coluna com 'chave' | nenhuma | Passou |
| 168 | RN12 | A consulta (Willy) lê a visão refugio_painel | 6 linha(s) | 6 linha(s) | Passou |
| 169 | RN12 | A consulta (Willy) lê a visão dispositivo_painel | 5 linha(s) | 5 linha(s) | Passou |
| 170 | RN12 | A consulta (Willy) lê a visão manutencao_painel | 4 linha(s) | 4 linha(s) | Passou |
| 171 | RN12 | A consulta (Willy) lê a visão historico_refugio | 8 linha(s) | 8 linha(s) | Passou |

### Permissões: o app (anon)

| ID | RF / RN | Caso | Resultado esperado | Resultado observado | |
|---|---|---|---|---|:---:|
| 172 | RN21 | O app NÃO lê a tabela refugio | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 173 | RN21 | O app NÃO lê a tabela dispositivo | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 174 | RN21 | O app NÃO lê a tabela leitura | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 175 | RN21 | O app NÃO lê a tabela chamado | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 176 | RN21 | O app NÃO lê a tabela usuario | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 177 | RN21 | O app NÃO lê a tabela credencial_dispositivo | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 178 | RN21 | O app NÃO lê a tabela registro_acesso | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 179 | RN21 | O app NÃO lê a tabela configuracao | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 180 | RN21 | O app NÃO lê a visão refugio_painel | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 181 | RN21 | O app NÃO lê a visão historico_refugio | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 182 | RN21 | O app NÃO lê a visão dispositivo_painel | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 183 | RN21 | O app NÃO lê a visão manutencao_painel | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 184 | RN21 | O app NÃO lê a visão ultima_leitura | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 185 | RN21 | O app NÃO lê a visão ultima_leitura_valida | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 186 | RN21 | O app NÃO lê a visão dispositivo_status | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 187 | RN18, CR02 | O app NÃO insere refúgio | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 188 | RN18, CR02 | O app NÃO insere leitura | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 189 | RN18, CR02 | O app NÃO insere chamado | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 190 | RN18, CR02 | O app NÃO insere usuário | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 191 | RN18, CR02 | O app NÃO atualiza refúgio | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 192 | RN18, CR02 | O app NÃO apaga refúgio | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 193 | RN18, CR02 | O app NÃO atualiza a visão pública (a visão não aceita escrita) | recusa com 55000 (visão não atualizável) | recusou com 55000 (visão não atualizável) | Passou |
| 194 | RN18, CR02 | O app NÃO escreve em bairro | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 195 | RN21 | O app NÃO executa gerar_chave_dispositivo | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 196 | RN21 | O app NÃO executa revogar_chave_dispositivo | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 197 | RN12 | O app NÃO executa perfil_atual | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |

### Permissões: consulta (Willy) e administração (Alice)

| ID | RF / RN | Caso | Resultado esperado | Resultado observado | |
|---|---|---|---|---|:---:|
| 198 | RN12 | A consulta lê a tabela refugio | 6 linha(s) | 6 linha(s) | Passou |
| 199 | RN12 | A consulta lê a tabela dispositivo | 5 linha(s) | 5 linha(s) | Passou |
| 200 | RN12 | A consulta lê a tabela leitura | 8 linha(s) | 8 linha(s) | Passou |
| 201 | RN12 | A consulta lê a tabela chamado | 5 linha(s) | 5 linha(s) | Passou |
| 202 | RN12 | A consulta NÃO insere refúgio | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 203 | RN12 | A consulta NÃO atualiza dispositivo (a política filtra: 0 linhas) | 0 linhas atualizadas | 0 linhas | Passou |
| 204 | RN12 | A consulta NÃO insere chamado | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 205 | RN10, RN16 | A consulta NÃO altera uma leitura | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 206 | RN12 | A consulta NÃO apaga nada | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 207 | RN21 | A consulta NÃO lê a credencial (a política devolve 0 linhas) | 0 linha(s) | 0 linha(s) | Passou |
| 208 | RN21 | A consulta NÃO lê o chave_hash (permissão por coluna) | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 209 | RNF05 | A consulta NÃO lê o registro de acessos | 0 linha(s) | 0 linha(s) | Passou |
| 210 | RN12 | A consulta lê só a PRÓPRIA linha de usuário | 1 linha(s) | 1 linha(s) | Passou |
| 211 | RN12 | A consulta muda o PRÓPRIO nome | aceita | aceitou | Passou |
| 212 | RN12 | A consulta NÃO muda o próprio perfil | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 213 | RN12 | A consulta NÃO muda o próprio e-mail | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 214 | RN12 | A consulta NÃO muda o próprio vínculo com o login (auth_id) | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 215 | RN12 | A consulta NÃO desativa o próprio usuário | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 216 | RN12 | A consulta NÃO muda a linha de outro usuário (a política filtra: 0 linhas) | 0 linhas atualizadas | 0 linhas | Passou |
| 217 | RN12 | A consulta NÃO cadastra usuário | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 218 | RN21 | A consulta NÃO gera chave de dispositivo | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 219 | RN21 | A consulta NÃO revoga chave de dispositivo | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 220 | RF011 | A administração insere refúgio | aceita | aceitou | Passou |
| 221 | RF011 | A administração insere dispositivo | aceita | aceitou | Passou |
| 222 | RF019 | A administração abre chamado | aceita | aceitou | Passou |
| 223 | RF019 | A administração encerra chamado | aceita | aceitou | Passou |
| 224 | RF011 | A administração atualiza refúgio | aceita | aceitou | Passou |
| 225 | RN12 | A administração cadastra usuário (quem cadastrou: ela mesma) | aceita | aceitou | Passou |
| 226 | RN12 | A administração muda o perfil de outro usuário | aceita | aceitou | Passou |
| 227 | RN12 | A administração corrige o nome de outra administração | aceita | aceitou | Passou |
| 228 | RN12 | A administração NÃO rebaixa outra administração | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 229 | RN12 | A administração NÃO muda o e-mail de outra administração | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 230 | RN12 | Conta de consulta não pode ser a geral | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [usuario_geral_e_administracao] | Passou |
| 231 | RN12 | Só existe uma administração geral | recusa a segunda | recusou [usuario_um_so_geral] | Passou |
| 232 | RF019 | Alerta lido de chamado que não existe | recusa com 23503 (chave estrangeira) | recusou com 23503 (chave estrangeira) [alerta_lido_chamado_id_fkey] | Passou |
| 233 | RF019 | Alerta lido de usuário que não existe | recusa com 23503 (chave estrangeira) | recusou com 23503 (chave estrangeira) [alerta_lido_usuario_id_fkey] | Passou |
| 234 | RF019 | O mesmo alerta não é marcado duas vezes pela mesma pessoa | recusa a segunda | recusou [alerta_lido_pkey] | Passou |
| 235 | RN12 | A consulta marca o próprio alerta como lido | aceita | aceitou | Passou |
| 236 | RN12 | Ninguém marca alerta em nome de outra pessoa | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 237 | RN12 | O usuário INATIVO não marca alerta | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 238 | RN12 | O app (anon) não lê as marcações | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 239 | RN12 | Cada pessoa só vê as próprias marcações | só a dela | 1 linha(s) | Passou |
| 240 | RN12 | A administração NÃO se torna geral | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 241 | RN12 | A consulta NÃO se torna geral | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 242 | RN12 | A administração NÃO cadastra conta já geral | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 243 | RN12 | A administração geral rebaixa outra, mas não a própria conta | rebaixa a outra; recusa a própria | outra: aceitou; própria: 42501 (permissão negada) | Passou |
| 244 | RN12 | A administração lê todos os usuários | 3 linha(s) | 3 linha(s) | Passou |
| 245 | RNF05 | A administração lê o registro de acessos | 0 linha(s) | 0 linha(s) | Passou |
| 246 | RN21 | A administração lê a credencial SEM o hash (chave_final, datas) | 1 linha(s) | 1 linha(s) | Passou |
| 247 | RN21 | A administração NÃO lê o chave_hash | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 248 | RN21 | A administração NÃO grava credencial direto (só pela função) | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 249 | RN10, RN16 | A administração NÃO altera uma leitura (o histórico não é reescrito) | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 250 | RN10, RN16 | A administração NÃO apaga uma leitura | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 251 | RN12 | A administração NÃO apaga refúgio | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 252 | RN07 | A administração NÃO cria um segundo dispositivo no mesmo refúgio (as restrições valem para ela também) | recusa com 23505 (UNIQUE) | recusou com 23505 (UNIQUE) [dispositivo_refugio_id_key] | Passou |
| 253 | RN29 | A administração NÃO cadastra refúgio fora de Santo André | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [refugio_latitude] | Passou |
| 254 | RN12 | A administração NÃO lê a configuração | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |

### Permissões: conta sem cadastro e usuário inativo

| ID | RF / RN | Caso | Resultado esperado | Resultado observado | |
|---|---|---|---|---|:---:|
| 255 | RN12 | Conta SEM cadastro (login criado, sem linha em usuario): lê 0 linhas de refugio | 0 linha(s) | 0 linha(s) | Passou |
| 256 | RN12 | Conta SEM cadastro (login criado, sem linha em usuario): lê 0 linhas de dispositivo | 0 linha(s) | 0 linha(s) | Passou |
| 257 | RN12 | Conta SEM cadastro (login criado, sem linha em usuario): lê 0 linhas de leitura | 0 linha(s) | 0 linha(s) | Passou |
| 258 | RN12 | Conta SEM cadastro (login criado, sem linha em usuario): lê 0 linhas de chamado | 0 linha(s) | 0 linha(s) | Passou |
| 259 | RN12 | Conta SEM cadastro (login criado, sem linha em usuario): lê 0 linhas de usuario | 0 linha(s) | 0 linha(s) | Passou |
| 260 | RN12 | Conta SEM cadastro (login criado, sem linha em usuario): lê 0 linhas de registro_acesso | 0 linha(s) | 0 linha(s) | Passou |
| 261 | RN21 | Conta SEM cadastro (login criado, sem linha em usuario): lê 0 linhas da credencial | 0 linha(s) | 0 linha(s) | Passou |
| 262 | RN12 | Conta SEM cadastro (login criado, sem linha em usuario): lê 0 linhas da visão refugio_painel | 0 linha(s) | 0 linha(s) | Passou |
| 263 | RN12 | Conta SEM cadastro (login criado, sem linha em usuario): lê 0 linhas da visão historico_refugio | 0 linha(s) | 0 linha(s) | Passou |
| 264 | RN12 | Conta SEM cadastro (login criado, sem linha em usuario): lê 0 linhas da visão dispositivo_painel | 0 linha(s) | 0 linha(s) | Passou |
| 265 | RN12 | Conta SEM cadastro (login criado, sem linha em usuario): lê 0 linhas da visão manutencao_painel | 0 linha(s) | 0 linha(s) | Passou |
| 266 | RN12 | Conta SEM cadastro (login criado, sem linha em usuario): NÃO lê a visão de apoio ultima_leitura | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 267 | RN12 | Conta SEM cadastro (login criado, sem linha em usuario): NÃO lê a visão de apoio ultima_leitura_valida | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 268 | RN12 | Conta SEM cadastro (login criado, sem linha em usuario): NÃO lê a visão de apoio dispositivo_status | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 269 | RN18 | Conta SEM cadastro (login criado, sem linha em usuario): lê só a visão pública (dado público) | 6 linha(s) | 6 linha(s) | Passou |
| 270 | RN12 | Conta SEM cadastro (login criado, sem linha em usuario): NÃO insere refúgio | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 271 | RN12 | Conta SEM cadastro (login criado, sem linha em usuario): NÃO insere chamado | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 272 | RN12 | Conta SEM cadastro (login criado, sem linha em usuario): NÃO cadastra usuário | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 273 | RN21 | Conta SEM cadastro (login criado, sem linha em usuario): NÃO gera chave de dispositivo | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 274 | RN12 | Usuário INATIVO (mesmo sendo administrador): lê 0 linhas de refugio | 0 linha(s) | 0 linha(s) | Passou |
| 275 | RN12 | Usuário INATIVO (mesmo sendo administrador): lê 0 linhas de dispositivo | 0 linha(s) | 0 linha(s) | Passou |
| 276 | RN12 | Usuário INATIVO (mesmo sendo administrador): lê 0 linhas de leitura | 0 linha(s) | 0 linha(s) | Passou |
| 277 | RN12 | Usuário INATIVO (mesmo sendo administrador): lê 0 linhas de chamado | 0 linha(s) | 0 linha(s) | Passou |
| 278 | RN12 | Usuário INATIVO (mesmo sendo administrador): lê 0 linhas de usuario | 0 linha(s) | 0 linha(s) | Passou |
| 279 | RN12 | Usuário INATIVO (mesmo sendo administrador): lê 0 linhas de registro_acesso | 0 linha(s) | 0 linha(s) | Passou |
| 280 | RN21 | Usuário INATIVO (mesmo sendo administrador): lê 0 linhas da credencial | 0 linha(s) | 0 linha(s) | Passou |
| 281 | RN12 | Usuário INATIVO (mesmo sendo administrador): lê 0 linhas da visão refugio_painel | 0 linha(s) | 0 linha(s) | Passou |
| 282 | RN12 | Usuário INATIVO (mesmo sendo administrador): lê 0 linhas da visão historico_refugio | 0 linha(s) | 0 linha(s) | Passou |
| 283 | RN12 | Usuário INATIVO (mesmo sendo administrador): lê 0 linhas da visão dispositivo_painel | 0 linha(s) | 0 linha(s) | Passou |
| 284 | RN12 | Usuário INATIVO (mesmo sendo administrador): lê 0 linhas da visão manutencao_painel | 0 linha(s) | 0 linha(s) | Passou |
| 285 | RN12 | Usuário INATIVO (mesmo sendo administrador): NÃO lê a visão de apoio ultima_leitura | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 286 | RN12 | Usuário INATIVO (mesmo sendo administrador): NÃO lê a visão de apoio ultima_leitura_valida | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 287 | RN12 | Usuário INATIVO (mesmo sendo administrador): NÃO lê a visão de apoio dispositivo_status | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 288 | RN18 | Usuário INATIVO (mesmo sendo administrador): lê só a visão pública (dado público) | 6 linha(s) | 6 linha(s) | Passou |
| 289 | RN12 | Usuário INATIVO (mesmo sendo administrador): NÃO insere refúgio | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 290 | RN12 | Usuário INATIVO (mesmo sendo administrador): NÃO insere chamado | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 291 | RN12 | Usuário INATIVO (mesmo sendo administrador): NÃO cadastra usuário | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 292 | RN21 | Usuário INATIVO (mesmo sendo administrador): NÃO gera chave de dispositivo | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |

### Chave do dispositivo

| ID | RF / RN | Caso | Resultado esperado | Resultado observado | |
|---|---|---|---|---|:---:|
| 293 | RF012 | gerar_chave_dispositivo devolve a chave: 64 caracteres hexadecimais | 64 hex | 64 caracteres | Passou |
| 294 | RN21, RNF05 | No banco fica SÓ o hash: o hash (64 hex) confere com o SHA-256 da chave, e a chave não está em nenhuma coluna | hash = sha256(chave); chave ausente | hash confere=true; chave na linha=false | Passou |
| 295 | RN21 | O chave_final vem do HASH (4 primeiros caracteres), não da chave | chave_final = início do hash em maiúsculas | CFA6 de cfa6366e… | Passou |
| 296 | RN21 | O chave_final é coluna gerada pelo banco, calculada só do chave_hash | ALWAYS, expressão com chave_hash | ALWAYS: upper("left"(chave_hash, 4)) | Passou |
| 297 | RF012 | Rotacionar gera outra chave e troca o hash (a antiga deixa de valer) | chave e hash diferentes | chave diferente=true; hash diferente=true | Passou |
| 298 | RF012 | Revogar preenche revogada_em | revogada_em preenchido | Wed Dec 02 2026 21:31:37 GMT-0300 (Horário Padrão de Brasília) | Passou |
| 299 | RF012 | Gerar de novo depois de revogar limpa a revogação | revogada_em nulo | null | Passou |
| 300 | RF012 | Gerar chave de um dispositivo que não existe | recusa com P0002 (registro não existe) | recusou com P0002 (registro não existe) | Passou |
| 301 | RF011, RF012 | Cadastro completo pela administração: refúgio, dispositivo e chave, na ordem | credencial criada para o novo dispositivo | chave de 64 caracteres; credencial criada | Passou |

### Servidor (service_role, a rotina do MQTT)

| ID | RF / RN | Caso | Resultado esperado | Resultado observado | |
|---|---|---|---|---|:---:|
| 302 | RF009, RF017 | O servidor insere uma leitura | aceita | aceitou | Passou |
| 303 | RF019 | O servidor abre um chamado automático | aceita | aceitou | Passou |
| 304 | RNF05 | O servidor registra um acesso | aceita | aceitou | Passou |
| 305 | RN21 | O servidor lê o hash para conferir a chave do dispositivo | 1 linha(s) | 1 linha(s) | Passou |
| 306 | RN18 | As restrições valem para o servidor também (leitura fora da faixa) | recusa com 23514 (CHECK) | recusou com 23514 (CHECK) [leitura_estado_valores] | Passou |

### Cadastro atômico do refúgio com o dispositivo (cadastrar_refugio)

| ID | RF / RN | Caso | Resultado esperado | Resultado observado | |
|---|---|---|---|---|:---:|
| 307 | RF011, RF012 | A administração cadastra o refúgio e o dispositivo juntos, e a função devolve o id do refúgio | +1 refúgio e +1 dispositivo | refugio-039; refúgios 6→7, dispositivos 5→6 | Passou |
| 308 | RN07 | Código de dispositivo repetido: o banco recusa e NENHUM refúgio órfão fica (review do !119) | 23505 e refúgios e dispositivos como antes | 23505 (UNIQUE); refúgios 6→6, dispositivos 5→5 | Passou |
| 309 | RN29 | Latitude fora de Santo André: recusa e não grava nada | 23514 e nada gravado | 23514 (CHECK); refúgios 6→6 | Passou |
| 310 | RN24 | Intervalo de envio abaixo de 30 s no dispositivo: o refúgio já inserido é desfeito junto | 23514 e nenhum refúgio novo | 23514 (CHECK); refúgios 6→6 | Passou |
| 311 | RF011 | Bairro que não existe: recusa e não grava nada | P0002 e nada gravado | P0002 (registro não existe) | Passou |
| 312 | RN12 | A consulta NÃO cadastra (a RLS vale, a função é SECURITY INVOKER) | 42501 e nada gravado | 42501 (permissão negada) | Passou |
| 313 | RN12 | O app (anon) não executa cadastrar_refugio | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 314 | RN12 | O administrador INATIVO não cadastra | 42501 e nada gravado | 42501 (permissão negada) | Passou |
| 315 | RN12 | A administração exclui o refúgio que nunca teve leitura nem chamado, com o dispositivo | refúgios e dispositivos como antes do cadastro | excluiu; refúgios 6→6, dispositivos 5→5 | Passou |
| 316 | RF017 | Refúgio com histórico não é excluído | recusa com 23503 (chave estrangeira) | recusou com 23503 (chave estrangeira) | Passou |
| 317 | RN12 | A consulta não exclui refúgio | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 318 | RN12 | O administrador INATIVO não exclui refúgio | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 319 | RN12 | O app (anon) não executa excluir_refugio | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 320 | RN12 | Refúgio que não existe | recusa com P0002 (registro não existe) | recusou com P0002 (registro não existe) | Passou |

### Ingestão do dispositivo (registrar_leitura, chamada só pelo servidor)

| ID | RF / RN | Caso | Resultado esperado | Resultado observado | |
|---|---|---|---|---|:---:|
| 321 | RF009, RF012, RF013 | Chave certa: a leitura é gravada e a função responde 'registrada' | registrada; +1 leitura | registrada; leituras 8→9 | Passou |
| 322 | RN10, RN20 | O MESMO reenvio (mesmo dispositivo e mesma coleta) não duplica: 'duplicada' | registrada, depois duplicada; +1 leitura só | registrada, duplicada; leituras 8→9 | Passou |
| 323 | RF012, RNF05 | Chave errada, dispositivo inexistente e chave vazia dão o MESMO erro (28000), sem revelar o que existe | 28000 e mesma mensagem nos três | 28000, 28000, 28000; mensagens iguais=true | Passou |
| 324 | RF012 | Chave de OUTRO dispositivo não grava no dispositivo pedido (o dispositivo gravado é o autenticado) | 28000; nenhuma leitura | 28000; leituras 8→8 | Passou |
| 325 | RF012 | Chave REVOGADA para de valer na hora | 28000 | 28000 | Passou |
| 326 | RF012 | Chave ROTACIONADA: a antiga deixa de valer e a nova vale | antiga 28000; nova registrada | antiga 28000; nova registrada | Passou |
| 327 | RF012 | Dispositivo INATIVO não grava, mesmo com a chave certa | 28000 | 28000 | Passou |
| 328 | RN19 | Dispositivo em manutenção ainda grava (continua enviando) | registrada | registrada | Passou |
| 329 | RN20 | Coleta no futuro (mais de 5 minutos) é recusada; 4 minutos ainda passa (relógio levemente adiantado) | 22008 com +10 min; registrada com +4 min | +10 min 22008; +4 min registrada | Passou |
| 330 | RN20 | Coleta com mais de 7 dias é recusada (relógio errado); 6 dias passa (reenvio depois de uma queda longa) | 22008 com 8 dias; registrada com 6 dias | 8 dias 22008; 6 dias registrada | Passou |
| 331 | RN08, RN09 | Falha de sensor com valores nulos é aceita (nunca vira medição) | registrada | registrada | Passou |
| 332 | RN01, RN16 | As restrições da leitura valem: temperatura 99 °C, e em operação sem valor, são recusadas | 23514 nos dois | 23514 (CHECK); 23514 (CHECK) | Passou |
| 333 | RF013 | Estado operacional inválido é recusado | 23514 | 23514 (CHECK) | Passou |
| 334 | RN21, RNF05 | O app (anon) NÃO executa registrar_leitura nem chave_do_dispositivo_vale | 42501 nas duas | 42501 (permissão negada); 42501 (permissão negada) | Passou |
| 335 | RN21, RNF05 | A administração logada NÃO executa registrar_leitura nem chave_do_dispositivo_vale | 42501 nas duas | 42501 (permissão negada); 42501 (permissão negada) | Passou |
| 336 | RN21, RNF05 | A consulta logada NÃO executa registrar_leitura nem chave_do_dispositivo_vale | 42501 nas duas | 42501 (permissão negada); 42501 (permissão negada) | Passou |
| 337 | RN21 | chave_do_dispositivo_vale responde verdadeiro só para a chave certa | true com a chave; false com outra | certa=true; errada=false | Passou |

### Funções com privilégio de dono (SECURITY DEFINER)

| ID | RF / RN | Caso | Resultado esperado | Resultado observado | |
|---|---|---|---|---|:---:|
| 338 | RNF05 | TODA função SECURITY DEFINER do schema public tem search_path vazio (review do !119) | nenhuma sem search_path vazio | 9 funções, todas com search_path vazio | Passou |
| 339 | RNF05 | A criação de usuário por dentro do schema auth foi removida (criar_usuario e criar_login_interno não existem) | 0 funções | 0 funções | Passou |

### Cobertura: cada restrição do esquema foi violada por um caso

| ID | RF / RN | Caso | Resultado esperado | Resultado observado | |
|---|---|---|---|---|:---:|
| 340 | CR01 | Toda restrição (chave primária, UNIQUE, chave estrangeira e CHECK) do esquema aparece em um caso que a viola | nenhuma restrição sem caso de violação | 46 restrições, 43 violadas por casos (as 3 chaves de identidade automática ficam de fora) | Passou |

### O teste não deixa nada no banco

| ID | RF / RN | Caso | Resultado esperado | Resultado observado | |
|---|---|---|---|---|:---:|
| 341 | — | Linhas de todas as tabelas, sequências e o agora simulado voltam exatamente ao que eram antes do teste | foto antes = foto depois | iguais (15 refúgios, 2936 leituras, agora simulado desligado) | Passou |

## Falhas encontradas e o que foi feito

Os testes e as revisões acharam estas falhas, todas **corrigidas** antes do merge e cobertas pelos casos acima:

1. **O app não conseguia ler a visão pública** (`refugio_publico`): a visão chama `nivel_de()`, e o banco confere a permissão de executar funções de quem consulta, não do dono da visão. Corrigido no `acesso.sql` (permissão de executar `nivel_de` e `agora`). Casos do grupo "Visão pública do app".
2. **Estar logado bastava para ler o painel.** As políticas de leitura eram `using (true)` para qualquer pessoa autenticada, e o cadastro aberto do serviço de login permitiria a qualquer um criar uma conta e ler tudo. Corrigido: a leitura exige uma linha **ativa** em `usuario`, nas tabelas e dentro das visões do dashboard, e as visões de apoio deixaram de ser liberadas. Casos do grupo "conta sem cadastro e usuário inativo".
3. **O `chave_final` guardava um pedaço da chave** (revisão do !111). Agora é uma coluna gerada a partir do **hash**: nenhum pedaço da chave fica no banco. Casos do grupo "Chave do dispositivo".
4. **A tabela `usuario` tinha `senha_hash`** apesar de a senha ficar só no Supabase Auth (revisão do !109). A coluna foi removida.
5. **Um usuário inativo ainda lia a própria linha.** Corrigido na política de leitura de `usuario`.

## O que os casos não cobrem

- **O login em si** (Supabase Auth): o teste simula o login pelo `sub` do JWT. Criar uma conta, entrar e o cadastro aberto são configurações do painel do Supabase, fora do banco.
- **O MQTT e o envio real das leituras:** é a Sprint 3. O teste do servidor usa o papel `service_role` para inserir uma leitura.
- **Desempenho e volume:** com 14 refúgios e cerca de 1.900 leituras não há o que medir. Os índices foram conferidos nos planos de execução da carga (ver `casos-da-carga.md`).
