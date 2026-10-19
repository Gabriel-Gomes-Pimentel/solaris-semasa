# Levantamento para a Matriz de Riscos (Seção 3.1.5)

Riscos do **projeto** (o dispositivo IoT para os refúgios climáticos do SEMASA), não da autarquia.
Escopo atual: só sensores de temperatura e umidade, indicador local e painel em nuvem.
Escala de 1 (muito baixa/o) a 5 (muito alta/o); exposição = probabilidade × impacto. Ajustar as
faixas ao template da turma ao montar a matriz (#20).

## Riscos

| # | Risco | P | I | Exp. | Justificativa | Resposta | Fonte |
|---|---|---|---|---|---|---|---|
| R1 | Furto ou depredação do dispositivo | 4 | 5 | 20 | Santo André lidera o ABC em furto de cabos; estações de coleta sofrem invasões noturnas | **Mitigar:** instalar em próprios públicos com servidor presente, como já faz a Defesa Civil; invólucro fechado e fixado | DIÁRIO DO GRANDE ABC, 2025; SEMASA, 2026c |
| R2 | Interrupção da série de temperatura e umidade | 3 | 5 | 15 | É o requisito que o parceiro pediu para não parar; sem série não há indicador | **Mitigar:** armazenamento local, sinal de vida periódico e aviso de falha no painel | SEMASA, 2026c |
| R3 | Falta de energia no ponto externo | 4 | 4 | 16 | Refúgios em área aberta podem não ter tomada | **Mitigar:** priorizar área coberta do parque com tomada; avaliar bateria e painel solar | SEMASA, 2026c |
| R4 | Perda de conectividade | 3 | 4 | 12 | Áreas periféricas e remotas têm cobertura irregular | **Mitigar:** guardar leituras e reenviar ao reconectar; usar o Wi-Fi público onde houver | SEMASA, 2026c; ABC DO ABC, 2026 |
| R5 | Leitura distorcida por sol direto e calor do invólucro | 4 | 4 | 16 | Sensor sem abrigo mede a radiação, não o ar; o erro é maior justamente nos dias de calor extremo | **Mitigar:** abrigo ventilado contra radiação e calibração contra estação de referência | WORLD METEOROLOGICAL ORGANIZATION, 2024 |
| R6 | Interface difícil para a população | 3 | 4 | 12 | O parceiro relatou que a população tem dificuldade com o SIGA | **Mitigar:** linguagem simples e teste com a persona do munícipe | SEMASA, 2026c |
| R7 | Informação tomada como alerta oficial | 2 | 4 | 8 | Alerta é atribuição da Defesa Civil, fora do escopo | **Evitar:** aviso explícito na interface e remissão à Defesa Civil | SEMASA, 2026a |
| R8 | Coleta indevida de dado pessoal | 2 | 5 | 10 | O TAPI veda identificar usuários; a LGPD se aplica ao poder público | **Evitar:** não coletar identificação; feedback anônimo; ver Seção 3.1.6 | SEMASA, 2026a; BRASIL, 2018 |
| R9 | Locais de instalação indefinidos | 3 | 3 | 9 | O parceiro ainda vai enviar parques e os três pontos com hidratação | **Aceitar:** projetar para área aberta e fechada; confirmar locais na Sprint 2 | SEMASA, 2026c |
| R10 | Aumento de escopo | 4 | 3 | 12 | Novos pedidos surgiram no kickoff: jardim de chuva, integração com a Defesa Civil, refúgios noturnos | **Aceitar e registrar:** tratar como evolução, fora do MVP, acordado com o parceiro | SEMASA, 2026c |

## Oportunidades (se o template pedir)

| # | Oportunidade | Fonte |
|---|---|---|
| OP1 | Comparar a temperatura do refúgio com a rede de monitoramento da Defesa Civil, o que gera o indicador de efetividade que o parceiro não tem | DIÁRIO DO GRANDE ABC, 2026c; SEMASA, 2026c |
| OP2 | Dados do dispositivo podem sustentar o selo Ponto de Sombra e a expansão pelo Mutirão contra o Calor Extremo | SEMASA, 2026c; SANTO ANDRÉ, 2025 |

## Leitura

Os riscos de maior exposição são físicos e operacionais (R1, R3, R5) e de continuidade dos dados
(R2), e não de tecnologia. A principal resposta, instalar em próprios públicos com servidor
presente, vem da prática que o próprio parceiro já adota com a Defesa Civil.

## Referências

ABC DO ABC. Santo André atinge 50 pontos de Wi-Fi gratuito. **ABC do ABC**, 22 jan. 2026.
Disponível em: https://abcdoabc.com.br/santo-andre-oferece-de-wi-fi-gratuito/. Acesso em: 19 out. 2026.

BRASIL. **Lei nº 13.709, de 14 de agosto de 2018**. Lei Geral de Proteção de Dados Pessoais (LGPD).
Brasília, DF: Presidência da República, 2018. Disponível em:
https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm. Acesso em: 19 out. 2026.

DIÁRIO DO GRANDE ABC. Grande ABC registra queda de 42% em furtos de cabos, mas ainda soma 440 casos.
**Diário do Grande ABC**, Santo André, 1 ago. 2025. Disponível em:
https://www.dgabc.com.br/Noticia/4249009/grande-abc-registra-queda-de-42-em-furtos-de-cabos-mas-ainda-soma-440-casos.
Acesso em: 19 out. 2026.

DIÁRIO DO GRANDE ABC. Santo André tem diferença de 7,5 °C de temperatura. **Diário do Grande ABC**,
Santo André, 29 ago. 2026c. Disponível em:
https://www.dgabc.com.br/Noticia/4343965/santo-andre-tem-diferenca-de-7-5%C2%B0c-de-temperatura.
Acesso em: 19 out. 2026.

SANTO ANDRÉ (Município). Serviço Municipal de Saneamento Ambiental. Santo André se junta a 185
cidades no Mutirão Global Contra o Calor Extremo. **Portal SEMASA**, Santo André, 21 nov. 2025.
Disponível em:
https://portais.santoandre.sp.gov.br/semasa/2025/11/21/santo-andre-se-junta-a-185-cidades-no-mutirao-global-contra-o-calor-extremo/.
Acesso em: 19 out. 2026.

SEMASA. **Dispositivo IoT para refúgios climáticos**: Termo de Abertura do Projeto Inteli (TAPI),
1AMD4 – Solução para IoT. Santo André: SEMASA, 2026a.

SEMASA. **Reunião de kickoff do projeto de refúgios climáticos com o Inteli**. São Paulo, out. 2026c.
Informação verbal.

WORLD METEOROLOGICAL ORGANIZATION. **Guide to Instruments and Methods of Observation**: volume I,
measurement of meteorological variables. Geneva: WMO, 2024. (WMO-No. 8). Disponível em:
https://community.wmo.int/node/37733. Acesso em: 19 out. 2026.
