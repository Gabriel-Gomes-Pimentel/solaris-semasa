# Casos de teste da carga inicial e das consultas (card #159)

Casos de teste da **carga inicial** e das **consultas com os dados reais** do banco do Solaris. Os casos das restrições, das permissões e da chave do dispositivo estão em [`casos-de-teste.md`](casos-de-teste.md).

## Como foram executados

- **Comando:** `npm run testar:carga`, em `src/banco`, depois de `npm run carregar`. O código dos casos está em `src/banco/testes/carga.mjs` e `esperado.ts`.
- **O esperado vem dos protótipos.** O `esperado.ts` executa a **lógica TypeScript dos protótipos** (a mesma das telas) sobre os mesmos dados simulados, e o relatório compara cada linha dela com o que o banco devolve: status, leitura desatualizada, nível, diferença de temperatura, problema, manutenção, bateria, sinal, início da falha, chamado, prioridade, situação, atraso e a quantidade de leituras.
- **Os números de linhas vêm dos arquivos JSON** (`src/web/compartilhado/src/dados`), não de valores escritos no teste.
- **Tudo em uma transação desfeita no fim.** Para consultar as visões do dashboard o teste liga, dentro da transação, a Alice ao login de teste; isso some no rollback. O último caso confere que as linhas, as sequências e o agora simulado voltaram ao que eram.
- A coluna "Resultado observado" é o que o banco devolveu naquela execução.

Última execução: **12/11/2026, 15:10** (horário de Brasília), commit `bd66fdf`. **88 de 88 casos passaram.**

## Resumo

| Grupo | Casos | Passaram | Falharam |
|---|---:|---:|---:|
| Carga: quantidades (as do JSON dos protótipos) | 10 | 10 | 0 |
| Carga: credenciais e usuários de demonstração | 6 | 6 | 0 |
| Cobertura do seed (CR01 do card #158) | 8 | 8 | 0 |
| Comparação com a lógica dos protótipos: refúgios (visão geral e refúgios) | 14 | 14 | 0 |
| Comparação com a lógica dos protótipos: dispositivos e manutenção | 20 | 20 | 0 |
| Comparação com a lógica dos protótipos: histórico | 15 | 15 | 0 |
| Índices das consultas (planos de execução) | 4 | 4 | 0 |
| Permissões com os dados reais | 10 | 10 | 0 |
| O teste não deixa nada no banco | 1 | 1 | 0 |
| **Total** | **88** | **88** | **0** |

## Casos

### Carga: quantidades (as do JSON dos protótipos)

| ID | RF / RN | Caso | Resultado esperado | Resultado observado | |
|---|---|---|---|---|:---:|
| 001 | RF011 | Linhas em refugio | 14 | 14 | Passou |
| 002 | RF011 | Linhas em dispositivo | 14 | 14 | Passou |
| 003 | RF012 | Linhas em credencial_dispositivo | 14 | 14 | Passou |
| 004 | RF017 | Linhas em leitura | 1898 | 1898 | Passou |
| 005 | RF019 | Linhas em chamado | 5 | 5 | Passou |
| 006 | RF014 | Linhas em usuario | 2 | 2 | Passou |
| 007 | RF028 | Bairros: os mesmos da lista BAIRROS do app | 16 | 16 bairros | Passou |
| 008 | RN07 | Um dispositivo por refúgio: cada um dos refúgios tem exatamente um | 14 refúgios, cada um com 1 dispositivo | 14 pares, 14 refúgios distintos | Passou |
| 009 | RF017 | A quantidade de leituras de cada refúgio é a do JSON | 14 refúgios conferidos | 14 refúgios | Passou |
| 010 | RN08, RN09 | Toda falha de sensor da carga tem temperatura e umidade nulas | 0 violações | 0 violações | Passou |

### Carga: credenciais e usuários de demonstração

| ID | RF / RN | Caso | Resultado esperado | Resultado observado | |
|---|---|---|---|---|:---:|
| 011 | RN21, CR03 | As credenciais têm só o hash (64 hexadecimais), e o chave_final é gerado dele | 14 credenciais corretas | 14 de 14 certas | Passou |
| 012 | RN21 | Nenhuma chave funciona até a administração gerar uma: as credenciais da carga não têm chave conhecida | hashes todos diferentes entre si | 14 hashes distintos | Passou |
| 013 | CR03, RNF05 | A tabela usuario não tem coluna de senha | nenhuma coluna senha, password ou hash | nenhuma | Passou |
| 014 | RN12 | Os usuários de demonstração: um de administração e um de consulta, sem login ligado | administração, consulta, auth_id nulo | administracao,consulta; 0 sem login ligado agora (os 2 de teste foram ligados dentro da transação) | Passou |
| 015 | Modelo (agora simulado) | O agora simulado está ligado em 29/10/2026 14:35 (-03:00), o instante dos protótipos | 2026-10-29T14:35:00-03:00 | 2026-10-29 17:35:00+00 | Passou |
| 016 | Modelo | As sequências foram ajustadas depois da carga (refugio 14, usuario 2, chamado 15) | 14, 2 e 15 | 14, 2 e 15 | Passou |

### Cobertura do seed (CR01 do card #158)

| ID | RF / RN | Caso | Resultado esperado | Resultado observado | |
|---|---|---|---|---|:---:|
| 017 | RN02 | O seed tem ao menos um refúgio no nível confortavel | pelo menos 1 | 6 (níveis: grave=1, atencao=3, confortavel=6, sem_nivel=4) | Passou |
| 018 | RN02 | O seed tem ao menos um refúgio no nível atencao | pelo menos 1 | 3 (níveis: grave=1, atencao=3, confortavel=6, sem_nivel=4) | Passou |
| 019 | RN02 | O seed tem ao menos um refúgio no nível grave | pelo menos 1 | 1 (níveis: grave=1, atencao=3, confortavel=6, sem_nivel=4) | Passou |
| 020 | RN11 | O seed tem ao menos um refúgio com o status online | pelo menos 1 | 10 (status: online=10, sem_comunicacao=3, falha_sensor=1) | Passou |
| 021 | RN11 | O seed tem ao menos um refúgio com o status sem_comunicacao | pelo menos 1 | 3 (status: online=10, sem_comunicacao=3, falha_sensor=1) | Passou |
| 022 | RN11 | O seed tem ao menos um refúgio com o status falha_sensor | pelo menos 1 | 1 (status: online=10, sem_comunicacao=3, falha_sensor=1) | Passou |
| 023 | RN05 | O seed tem leituras desatualizadas | pelo menos 1 | 3 refúgios com leitura desatualizada | Passou |
| 024 | RN11 | O seed tem um dispositivo em manutenção (a situação do cadastro, não um status) | pelo menos 1 | 1 | Passou |

### Comparação com a lógica dos protótipos: refúgios (visão geral e refúgios)

| ID | RF / RN | Caso | Resultado esperado | Resultado observado | |
|---|---|---|---|---|:---:|
| 025 | RN02, RN05, RN11, RN17 | refugio-001: status, desatualizada, nível e diferença de temperatura | online, desatualizada=false, nível grave, diferença 0.4 | painel online, false, grave, 0.4; app online, grave | Passou |
| 026 | RN02, RN05, RN11, RN17 | refugio-003: status, desatualizada, nível e diferença de temperatura | online, desatualizada=false, nível atencao, diferença -2.0 | painel online, false, atencao, -2; app online, atencao | Passou |
| 027 | RN02, RN05, RN11, RN17 | refugio-004: status, desatualizada, nível e diferença de temperatura | online, desatualizada=false, nível atencao, diferença -2.9 | painel online, false, atencao, -2.9; app online, atencao | Passou |
| 028 | RN02, RN05, RN11, RN17 | refugio-002: status, desatualizada, nível e diferença de temperatura | online, desatualizada=false, nível atencao, diferença -1.9 | painel online, false, atencao, -1.9; app online, atencao | Passou |
| 029 | RN02, RN05, RN11, RN17 | refugio-007: status, desatualizada, nível e diferença de temperatura | online, desatualizada=false, nível confortavel, diferença -3.7 | painel online, false, confortavel, -3.7; app online, confortavel | Passou |
| 030 | RN02, RN05, RN11, RN17 | refugio-008: status, desatualizada, nível e diferença de temperatura | online, desatualizada=false, nível confortavel, diferença -5.2 | painel online, false, confortavel, -5.2; app online, confortavel | Passou |
| 031 | RN02, RN05, RN11, RN17 | refugio-006: status, desatualizada, nível e diferença de temperatura | online, desatualizada=false, nível confortavel, diferença -2.8 | painel online, false, confortavel, -2.8; app online, confortavel | Passou |
| 032 | RN02, RN05, RN11, RN17 | refugio-014: status, desatualizada, nível e diferença de temperatura | online, desatualizada=false, nível confortavel, diferença -3.8 | painel online, false, confortavel, -3.8; app online, confortavel | Passou |
| 033 | RN02, RN05, RN11, RN17 | refugio-005: status, desatualizada, nível e diferença de temperatura | online, desatualizada=false, nível confortavel, diferença -3.5 | painel online, false, confortavel, -3.5; app online, confortavel | Passou |
| 034 | RN02, RN05, RN11, RN17 | refugio-009: status, desatualizada, nível e diferença de temperatura | online, desatualizada=false, nível confortavel, diferença -3.4 | painel online, false, confortavel, -3.4; app online, confortavel | Passou |
| 035 | RN02, RN05, RN11, RN17 | refugio-011: status, desatualizada, nível e diferença de temperatura | sem_comunicacao, desatualizada=true, nível nulo, diferença nula | painel sem_comunicacao, true, nulo, nula; app sem_comunicacao, nulo | Passou |
| 036 | RN02, RN05, RN11, RN17 | refugio-012: status, desatualizada, nível e diferença de temperatura | sem_comunicacao, desatualizada=true, nível nulo, diferença nula | painel sem_comunicacao, true, nulo, nula; app sem_comunicacao, nulo | Passou |
| 037 | RN02, RN05, RN11, RN17 | refugio-010: status, desatualizada, nível e diferença de temperatura | falha_sensor, desatualizada=false, nível nulo, diferença nula | painel falha_sensor, false, nulo, nula; app falha_sensor, nulo | Passou |
| 038 | RN02, RN05, RN11, RN17 | refugio-013: status, desatualizada, nível e diferença de temperatura | sem_comunicacao, desatualizada=true, nível nulo, diferença nula | painel sem_comunicacao, true, nulo, nula; app sem_comunicacao, nulo | Passou |

### Comparação com a lógica dos protótipos: dispositivos e manutenção

| ID | RF / RN | Caso | Resultado esperado | Resultado observado | |
|---|---|---|---|---|:---:|
| 039 | RF018, RF019, RN11 | RC-05: status, problema, manutenção, bateria baixa, sinal, início da falha e chamado | sem_comunicacao, problema=true, manutenção=false, bateria baixa=false, sinal Sem sinal, falha desde —, chamado #13 | sem_comunicacao, true, false, false, Sem sinal, —, 13 | Passou |
| 040 | RF018, RF019, RN11 | RC-11: status, problema, manutenção, bateria baixa, sinal, início da falha e chamado | sem_comunicacao, problema=true, manutenção=false, bateria baixa=false, sinal Sem sinal, falha desde —, chamado — | sem_comunicacao, true, false, false, Sem sinal, —, — | Passou |
| 041 | RF018, RF019, RN11 | RC-10: status, problema, manutenção, bateria baixa, sinal, início da falha e chamado | falha_sensor, problema=true, manutenção=false, bateria baixa=false, sinal Regular, falha desde 2026-10-29T13:52:00-03:00, chamado #14 | falha_sensor, true, false, false, Regular, 2026-10-29T16:52:00.000Z, 14 | Passou |
| 042 | RF018, RF019, RN11 | RC-09: status, problema, manutenção, bateria baixa, sinal, início da falha e chamado | sem_comunicacao, problema=false, manutenção=true, bateria baixa=false, sinal Sem sinal, falha desde —, chamado #11 | sem_comunicacao, false, true, false, Sem sinal, —, 11 | Passou |
| 043 | RF018, RF019, RN11 | RC-02: status, problema, manutenção, bateria baixa, sinal, início da falha e chamado | online, problema=false, manutenção=false, bateria baixa=true, sinal Fraco, falha desde —, chamado #12 | online, false, false, true, Fraco, —, 12 | Passou |
| 044 | RF018, RF019, RN11 | RC-04: status, problema, manutenção, bateria baixa, sinal, início da falha e chamado | online, problema=false, manutenção=false, bateria baixa=false, sinal Regular, falha desde —, chamado — | online, false, false, false, Regular, —, — | Passou |
| 045 | RF018, RF019, RN11 | RC-07: status, problema, manutenção, bateria baixa, sinal, início da falha e chamado | online, problema=false, manutenção=false, bateria baixa=false, sinal Bom, falha desde —, chamado — | online, false, false, false, Bom, —, — | Passou |
| 046 | RF018, RF019, RN11 | RC-06: status, problema, manutenção, bateria baixa, sinal, início da falha e chamado | online, problema=false, manutenção=false, bateria baixa=false, sinal Bom, falha desde —, chamado — | online, false, false, false, Bom, —, — | Passou |
| 047 | RF018, RF019, RN11 | RC-01: status, problema, manutenção, bateria baixa, sinal, início da falha e chamado | online, problema=false, manutenção=false, bateria baixa=false, sinal Bom, falha desde —, chamado #15 | online, false, false, false, Bom, —, 15 | Passou |
| 048 | RF018, RF019, RN11 | RC-12: status, problema, manutenção, bateria baixa, sinal, início da falha e chamado | online, problema=false, manutenção=false, bateria baixa=false, sinal Bom, falha desde —, chamado — | online, false, false, false, Bom, —, — | Passou |
| 049 | RF018, RF019, RN11 | RC-13: status, problema, manutenção, bateria baixa, sinal, início da falha e chamado | online, problema=false, manutenção=false, bateria baixa=false, sinal Bom, falha desde —, chamado — | online, false, false, false, Bom, —, — | Passou |
| 050 | RF018, RF019, RN11 | RC-14: status, problema, manutenção, bateria baixa, sinal, início da falha e chamado | online, problema=false, manutenção=false, bateria baixa=false, sinal Bom, falha desde —, chamado — | online, false, false, false, Bom, —, — | Passou |
| 051 | RF018, RF019, RN11 | RC-03: status, problema, manutenção, bateria baixa, sinal, início da falha e chamado | online, problema=false, manutenção=false, bateria baixa=false, sinal Bom, falha desde —, chamado — | online, false, false, false, Bom, —, — | Passou |
| 052 | RF018, RF019, RN11 | RC-08: status, problema, manutenção, bateria baixa, sinal, início da falha e chamado | online, problema=false, manutenção=false, bateria baixa=false, sinal Bom, falha desde —, chamado — | online, false, false, false, Bom, —, — | Passou |
| 053 | RF019, RN17 | Chamado #14 (RC-10): prioridade, situação e atraso | alta, Aberto, sem responsável, atrasado=false | alta, Aberto, sem responsável, atrasado=false | Passou |
| 054 | RF019, RN17 | Chamado #13 (RC-05): prioridade, situação e atraso | alta, Aberto, sem responsável, atrasado=false | alta, Aberto, sem responsável, atrasado=false | Passou |
| 055 | RF019, RN17 | Chamado #12 (RC-02): prioridade, situação e atraso | media, Aberto, sem responsável, atrasado=false | media, Aberto, sem responsável, atrasado=false | Passou |
| 056 | RF019, RN17 | Chamado #15 (RC-01): prioridade, situação e atraso | baixa, Aberto, sem responsável, atrasado=false | baixa, Aberto, sem responsável, atrasado=false | Passou |
| 057 | RF019, RN17 | Chamado #11 (RC-09): prioridade, situação e atraso | baixa, Em manutenção, atrasado=false | baixa, Em manutenção, atrasado=false | Passou |
| 058 | RF019 | A tela de manutenção lista exatamente os chamados dos protótipos | 5 chamados | 5 chamados | Passou |

### Comparação com a lógica dos protótipos: histórico

| ID | RF / RN | Caso | Resultado esperado | Resultado observado | |
|---|---|---|---|---|:---:|
| 059 | RF016, RN10 | refugio-001: quantidade de leituras no histórico | 138 | 138 | Passou |
| 060 | RF016, RN10 | refugio-002: quantidade de leituras no histórico | 136 | 136 | Passou |
| 061 | RF016, RN10 | refugio-003: quantidade de leituras no histórico | 136 | 136 | Passou |
| 062 | RF016, RN10 | refugio-004: quantidade de leituras no histórico | 136 | 136 | Passou |
| 063 | RF016, RN10 | refugio-005: quantidade de leituras no histórico | 136 | 136 | Passou |
| 064 | RF016, RN10 | refugio-006: quantidade de leituras no histórico | 136 | 136 | Passou |
| 065 | RF016, RN10 | refugio-007: quantidade de leituras no histórico | 136 | 136 | Passou |
| 066 | RF016, RN10 | refugio-008: quantidade de leituras no histórico | 136 | 136 | Passou |
| 067 | RF016, RN10 | refugio-009: quantidade de leituras no histórico | 136 | 136 | Passou |
| 068 | RF016, RN10 | refugio-010: quantidade de leituras no histórico | 137 | 137 | Passou |
| 069 | RF016, RN10 | refugio-011: quantidade de leituras no histórico | 135 | 135 | Passou |
| 070 | RF016, RN10 | refugio-012: quantidade de leituras no histórico | 131 | 131 | Passou |
| 071 | RF016, RN10 | refugio-013: quantidade de leituras no histórico | 133 | 133 | Passou |
| 072 | RF016, RN10 | refugio-014: quantidade de leituras no histórico | 136 | 136 | Passou |
| 073 | RN10 | O histórico de cada refúgio vem em ordem cronológica | sem leitura fora de ordem | 0 fora de ordem | Passou |

### Índices das consultas (planos de execução)

| ID | RF / RN | Caso | Resultado esperado | Resultado observado | |
|---|---|---|---|---|:---:|
| 074 | RF016 | Histórico de um refúgio por período usa índice, não varre a tabela de leituras | Index Scan, sem Seq Scan | usa o índice leitura_unica | Passou |
| 075 | RF015 | A última leitura de um dispositivo usa o índice único de leitura | leitura_unica | usa leitura_unica | Passou |
| 076 | RF019 | Os chamados abertos usam o índice parcial | chamado_abertos_idx | usa chamado_abertos_idx | Passou |
| 077 | RF011 | A busca de dispositivo por refúgio usa o índice único | índice de dispositivo.refugio_id | usa índice | Passou |

### Permissões com os dados reais

| ID | RF / RN | Caso | Resultado esperado | Resultado observado | |
|---|---|---|---|---|:---:|
| 078 | RF026 | O app (anon) lê a visão pública: todos os refúgios | 14 linha(s) | 14 linha(s) | Passou |
| 079 | RN21 | O app NÃO lê a visão do dashboard refugio_painel | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 080 | RN21 | O app NÃO lê a visão do dashboard historico_refugio | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 081 | RN21 | O app NÃO lê a visão do dashboard dispositivo_painel | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 082 | RN21 | O app NÃO lê a visão do dashboard manutencao_painel | recusa com 42501 (permissão negada) | recusou com 42501 (permissão negada) | Passou |
| 083 | RN12 | A consulta (Willy) lê refugio_painel: todos os refúgios | 14 linha(s) | 14 linha(s) | Passou |
| 084 | RN12 | A consulta (Willy) lê historico_refugio: todas as leituras | 1898 linha(s) | 1898 linha(s) | Passou |
| 085 | RN21 | A consulta (Willy) NÃO lê a credencial | 0 linha(s) | 0 linha(s) | Passou |
| 086 | RN12 | Uma conta SEM cadastro lê 0 linhas de refugio_painel | 0 linha(s) | 0 linha(s) | Passou |
| 087 | RN21 | Nenhuma visão tem coluna de chave | nenhuma coluna com 'chave' | nenhuma | Passou |

### O teste não deixa nada no banco

| ID | RF / RN | Caso | Resultado esperado | Resultado observado | |
|---|---|---|---|---|:---:|
| 088 | — | Linhas, sequências, o agora simulado e os vínculos de login voltam ao que eram antes do teste | foto antes = foto depois | iguais (14 refúgios, 1898 leituras, 0 vínculos de login) | Passou |

## Cobertura do critério CR01 do card #158

O seed cobre os **três níveis** (confortável, atenção e grave), os **três status** (online, sem comunicação e falha de sensor) e **leituras desatualizadas**: os casos do grupo "Cobertura do seed" medem isso no banco.

## O que os casos não cobrem

- **O login em si** (Supabase Auth): as credenciais de demonstração não têm login criado. O teste liga um login simulado dentro da transação.
- **Dados reais de campo:** o MQTT é da Sprint 3. Enquanto o "agora simulado" estiver ligado, o banco mostra os dados como em 29/10/2026.
