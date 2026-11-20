# Checklist de consistência entre o app e o dashboard

Conferência feita na entrega da Sprint 2, sobre as páginas **App (Solaris)** e **Dashboard** do Figma, com os requisitos de `document/documentacao.md` (Seções 3.3.1 e 3.3.2) e o contrato de dados de [`src/README.md`](../../../src/README.md). Dados simulados: o "agora" é 29/10/2026, 14:35. Resultado: **conferido e sem pendência**; as diferenças que ficam são decisões registradas na seção final.

## 1. Nomes, níveis e status (CR01)

| Item | Resultado |
|---|---|
| Níveis: Confortável, Atenção, Grave e Sem nível (quando não há leitura confiável) | Mesmos nomes nos dois, sempre com cor, palavra e ícone. O selo sem nível se chama "Sem nível" no app e no dashboard; "Sem comunicação" é nome de status e só aparece na coluna de status |
| Status do dispositivo: Online, Sem comunicação e Falha de sensor (RN11) | Só esses três aparecem como status. "Desatualizado" deixou de ser status (é a marca "Sem dado recente" na leitura, RN05) |
| "Em manutenção" | É a situação do cadastro do dispositivo, separada do status da RN11; o dashboard a mostra no mesmo selo da lista de dispositivos, mas ela não é um quarto status |
| Falha de sensor | Do Parque Central (RC-10) no app (lista e detalhe), no dashboard e nos dados simulados; a Quadra Coberta Vila Nova está online |
| Tipo de refúgio | "Ao ar livre" e "Local fechado" no app e no cadastro do dashboard (`tipo`: aberto ou fechado) |
| Código do dispositivo | RC-01, RC-02… (dois dígitos) em todas as telas; antes havia RC-001 |
| Cores dos níveis | Mesma cor semântica (verde, amarelo, vermelho e cinza), mas valores diferentes entre app e dashboard: ver "Decisões registradas" |

## 2. Dados simulados e unidades

| Item | Resultado |
|---|---|
| Instante atual | 29/10/2026, 14:35 nos dois; a data aparece como 29/10/2026 em todo o dashboard |
| Leituras dos mesmos refúgios | Igual em app e dashboard: Praça do Carmo 32,4 °C e 38% (14:33), Parque Campestre 29,8 °C e 45% (14:34), Sala Fresca Centro 28,6 °C e 52% (14:34), Biblioteca Utinga 27,9 °C e 55% (14:34) |
| Limites de nível (RN02) | Grave a partir de 32 °C ou umidade abaixo de 30%; Atenção a partir de 29 °C ou abaixo de 40%; as leituras acima estão coerentes |
| Estado dos dispositivos | Online 10 de 14, 1 com falha de sensor (RC-10), 2 sem comunicação (RC-05 e a Escola Vila Luzita), 1 em manutenção (RC-09). A visão geral mostra "11 de 14 enviando dados" (online mais falha de sensor, que envia mensagens) |
| Parque Campestre (RC-02) e Biblioteca Utinga (RC-04) | Online às 14:34 na lista de refúgios, na lista de dispositivos e no detalhe; a bateria baixa do RC-02 (18%) mantém o chamado #12 |
| Leitura desatualizada | O detalhe "Sem dado recente · Última leitura 09:47" é da Escola Vila Luzita, que está sem comunicação no dashboard e nos dados (mais de 2 intervalos de 60 s). A lista "sem conexão" do app mostra "Dado das 14:20" porque é o app que está sem internet, não os dispositivos |
| Unidades | °C, %, km (só na lista do app), min, h, s e dBm, sempre com o espaço e o sinal corretos |
| Distância | Só na lista do app (modo localização). No modo bairro, a lista não mostra distância (RN18), e o detalhe não mostra distância em nenhum modo |
| Chamados de manutenção | #11 (RC-09), #12 (RC-02), #13 (RC-05), #14 (RC-10) e #15 (RC-01), cada um ligado ao seu dispositivo |

## 3. Textos e contrato de dados

| Item | Resultado |
|---|---|
| Aviso "Não é alerta oficial. Alertas: Defesa Civil." | Em todas as telas do app (RN06) |
| Campos do contrato (`nome`, `email`, `perfil`, `codigo`, `intervalo_envio_s`, latitude, longitude, `responsavel`) | Existem nas telas com o mesmo nome em português; intervalo de 60 s no cadastro e nas regras |
| Perfil do painel | Só nome, e-mail institucional e senha (Tabela 3 da LGPD); sem foto, telefone, cargo, setor ou preferências |
| Perfis de acesso | Consulta e administração (RN12); o cadastro só para a administração, com a tela "Você não tem acesso a esta área" |
| Ortografia | Varredura de todos os textos das duas páginas: sem "Com ar", "RC-001", "Gestora ambiental", "Desatualizado" como status, nem termos de água |

## 4. Telas e requisitos (CR02)

Cada tela do app (A1 a A6) e do dashboard (P1 a P8) tem o requisito de origem na lista de [`src/README.md`](../../../src/README.md). A tela nova de pedir a permissão da localização está em A2 (RN18) e os chamados de manutenção (#11 a #15) estão em P7 (RF019 e RN17).

## 5. Restrições do TAPI (CR04)

| Restrição | Resultado |
|---|---|
| Não identifica nem acompanha pessoas, não coleta dado pessoal da população | O app não pede cadastro, login nem dado pessoal; a localização fica só no aparelho (RN18) |
| Não aciona reposição de água, sem sensores de água | Não há sensor, nível, vazão nem bebedouro em nenhuma tela; a orientação "Beba água" no nível Atenção é preventiva (RN04) |
| Não emite alerta oficial | O aviso da Defesa Civil está em todas as telas do app; nenhum texto promete alerta |
| Não oferece localização em ambientes internos | O mapa mostra só os refúgios na cidade; os refúgios fechados aparecem como "Local fechado" |

## 6. Protótipos navegáveis

- Todas as 43 telas do dashboard (1920 × 1080) e as 28 do app têm pelo menos uma saída; nenhuma tela está sem entrada ou sem ponto de início, e nenhum link está quebrado.
- Na lista de dispositivos, todo botão "Ver detalhes" abre o detalhe do dispositivo (o RC-10 abre o defeito, o RC-05 o sem comunicação e o RC-09 o em manutenção; os demais, o detalhe com leitura, sinal e bateria).
- Fluxos de exceção do dashboard (login inválido, sessão expirada e perfil sem permissão) e do app (sem localização, sem conexão e dado desatualizado) são pontos de início do Figma.
- Os links abrem sem login (conferido em um navegador sem sessão).

## Decisões registradas (não são pendências)

1. **Cores diferentes entre app e dashboard.** O app usa cores mais fortes para a leitura ao sol, e o dashboard segue o estilo da prefeitura. Os nomes e as cores semânticas são os mesmos; os códigos estão em [`especificacoes.md`](especificacoes.md).
2. **Marcador do mapa do dashboard.** O círculo do refúgio sem comunicação diz "sem comunic." (abreviado por falta de espaço); a legenda do mapa e a lista dizem "Sem comunicação".
3. **Ícones do dashboard** não foram exportados em lote (ver `especificacoes.md`); os do app estão em `icones/`.
4. **Distância.** Sai do detalhe dos refúgios para não depender da localização quando a lista vem do modo bairro.
## Fora do escopo deste checklist (outros cards)

- A documentação ainda trata da água (RF020 a RF025, RN13, RN14, RN22 e RN23, linhas da RTM) e diz que o app está fora do MVP (OP4); isso é do card #80.
- Os requisitos funcionais do app ainda não existem na Seção 3.3.1.
- Divergência de sensor na documentação: DHT22 na Seção 3.4.1 e AHT10 na 3.4.2.
