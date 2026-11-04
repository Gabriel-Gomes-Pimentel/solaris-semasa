# Protótipos do Solaris: dashboard e app

Este arquivo registra o escopo, as telas e o contrato de dados dos dois protótipos da Sprint 2 do **Solaris**: o **dashboard** da prefeitura e o **app** da população. Ele é a base comum do design (Figma) e do código, e vale para as duas pessoas que trabalham nos dois protótipos.

Os dois protótipos usam **dados simulados** e não têm backend nem MQTT, que ficam para a Sprint 3. Os requisitos e as regras citados estão nas Seções 3.3.1 e 3.3.2 de [`document/documentacao.md`](../document/documentacao.md).

## Links

| Item | Link |
|---|---|
| Arquivo do Figma (páginas **App (Solaris)** e **Dashboard**) | [Abrir no Figma](https://www.figma.com/design/lizQkKEP0O4rI6byw5lk88/) (em construção) |
| Protótipo navegável do app | [Abrir o protótipo](https://www.figma.com/proto/lizQkKEP0O4rI6byw5lk88/Solaris?page-id=85%3A74&node-id=93-573&starting-point-node-id=93-573) (página App (Solaris)) |
| Protótipo navegável do dashboard | [Abrir o protótipo](https://www.figma.com/proto/lizQkKEP0O4rI6byw5lk88/Solaris?page-id=3%3A31776&node-id=74-1666&starting-point-node-id=74-1666) (página Dashboard) |
| Exportações das telas | `assets/prototipos/` |

A página **Leia-me** do Figma resume o estado final. As páginas **Arquivo — App (versão azul)**, **Arquivo — App (DS)** e **Arquivo — Dashboard (Solaris 1440)** guardam versões anteriores e não valem como referência.

## Fluxos e vídeo do protótipo do dashboard

O protótipo do dashboard tem pontos de início para os fluxos principais e de exceção, escolhidos na lista de fluxos do Figma (modo Apresentar). Abra os links em um computador:

| Fluxo | Link |
|---|---|
| Entrar no painel | [Abrir](https://www.figma.com/proto/lizQkKEP0O4rI6byw5lk88/Solaris?page-id=3%3A31776&node-id=74-1666&starting-point-node-id=74-1666) |
| Visão geral | [Abrir](https://www.figma.com/proto/lizQkKEP0O4rI6byw5lk88/Solaris?page-id=3%3A31776&node-id=74-1861&starting-point-node-id=74-1861) |
| Refúgios (lista) | [Abrir](https://www.figma.com/proto/lizQkKEP0O4rI6byw5lk88/Solaris?page-id=3%3A31776&node-id=74-2065&starting-point-node-id=74-2065) |
| Dispositivo com defeito | [Abrir](https://www.figma.com/proto/lizQkKEP0O4rI6byw5lk88/Solaris?page-id=3%3A31776&node-id=88-829&starting-point-node-id=88-829) |
| Cadastro de refúgio e dispositivo | [Abrir](https://www.figma.com/proto/lizQkKEP0O4rI6byw5lk88/Solaris?page-id=3%3A31776&node-id=128-1234&starting-point-node-id=128-1234) |
| Login inválido | [Abrir](https://www.figma.com/proto/lizQkKEP0O4rI6byw5lk88/Solaris?page-id=3%3A31776&node-id=74-1704&starting-point-node-id=74-1704) |
| Sessão expirada | [Abrir](https://www.figma.com/proto/lizQkKEP0O4rI6byw5lk88/Solaris?page-id=3%3A31776&node-id=74-1760&starting-point-node-id=74-1760) |
| Perfil sem permissão | [Abrir](https://www.figma.com/proto/lizQkKEP0O4rI6byw5lk88/Solaris?page-id=3%3A31776&node-id=74-1804&starting-point-node-id=74-1804) |

O vídeo [`assets/prototipos/dashboard-fluxo.mp4`](../assets/prototipos/dashboard-fluxo.mp4) mostra, em cerca de 2 minutos, o login, a visão geral, os refúgios com problema, o detalhe e o histórico, o cadastro de um dispositivo vinculado a um refúgio e os fluxos de exceção. Ele fica no Git LFS (`*.mp4`), então é preciso ter o `git-lfs` instalado para baixá-lo junto com o repositório.

## Decisões

1. **O app é complementar.** A sinalização no próprio refúgio (display e LEDs) continua sendo a interface que não exige celular, cadastro nem aplicativo. O app ajuda a **achar** o refúgio mais próximo e a ver como ele está.
2. **A localização da pessoa fica só no aparelho.** Ela é usada para ordenar os refúgios por distância e não é enviada, gravada, registrada em log nem colocada no endereço da página (RN18). Quem não quiser compartilhar a localização escolhe o bairro à mão.
3. **O app é um site que também pode ser instalado.** A pessoa usa pelo navegador e, se quiser, instala: primeiro por um instalador Android baixado direto do site, e depois pela Google Play e pela App Store, que no protótipo aparecem como "em breve". Quando o app está instalado, o lugar do botão de instalar passa a ser "Compartilhar".
   - **Como o instalador Android (.apk) é gerado:** com o **Capacitor**, que embrulha o app web num projeto Android compilado no Android Studio, e funciona com dados locais, sem servidor. O **Electron não serve** para isso, porque só empacota para computador (Windows, macOS e Linux).
   - **Requisitos para compilar:** Android Studio na máquina de quem gera o .apk e uma chave de assinatura do pacote.
   - **Segurança:** como o .apk vem de fora das lojas, a página de instalação avisa que o arquivo só deve ser baixado do site oficial.
   - **App Store (depois):** a versão iOS exige um Mac com Xcode, e o mesmo código web serve de base. Isso será confirmado quando a publicação nas lojas for decidida.
4. **Nada do que o TAPI proíbe entra nos protótipos:** sem alerta oficial (os alertas são da Defesa Civil, RN06), sem dado pessoal de quem usa os refúgios, sem monitoramento individual e sem localização em ambientes internos.
5. **A stack e o comando para rodar** serão definidos no card da base do código e registrados na seção "Como rodar", abaixo.

## Telas do app (população)

Persona principal: Dona Cida, aposentada de 68 anos, letramento digital de nível 2 de 5, que quer "uma cor e uma palavra" para entender na hora.

| Tela | Objetivo | Origem |
|---|---|---|
| A1. Mapa e lista de refúgios próximos | Mostrar os refúgios no mapa e em uma lista por distância, com o nível de conforto e o status de cada um, e filtros de "abertos agora" e de tipo (aberto ou fechado) | Objetivos 1.1; desafio do kickoff sobre localização e conforto dos refúgios; RN02, RN03 e RN18 |
| A2. Escolha do bairro | Alternativa à localização: a pessoa escolhe o bairro e a lista é ordenada por ele | RN18 |
| A3. Detalhe do refúgio | Mostrar nome, tipo, bairro, distância, nível com temperatura e umidade, data e hora da leitura e orientações nos níveis atenção e grave, com o aviso de que não é alerta oficial | RN02, RN03, RN04, RN06 e RN21 |
| A4. Estados e exceções | Tratar permissão de localização negada, sem conexão (último dado não confirmado), leitura desatualizada, dispositivo sem comunicação ou com falha de sensor, lista vazia e carregamento | RN05, RN11, RN17 e RN20 |
| A5. Sobre, privacidade e instalação | Dizer em uma frase que a localização fica só no celular e mostrar o aviso de que o app não substitui o alerta oficial. A página de instalação é universal: leva à Google Play, à App Store (ambas "em breve") ou ao download do instalador Android pelo site, com as telas de baixando e de instalado | RN06 e RN18 |
| A6. App instalado | Mesmas telas, com "Compartilhar" no lugar de "Instalar" na barra inferior e, em Sobre, a versão do app e o botão de compartilhar | RN06 e RN18 |

Os requisitos funcionais do app (listar por proximidade, localizar só no aparelho, escolher o bairro e detalhar o refúgio) ainda não existem na Seção 3.3.1 e serão acrescentados no card de atualização da documentação.

## Telas do dashboard (gestão do SEMASA)

Personas: Alice Nunes, gestora ambiental, e Willy Moussa, técnico de manutenção urbana.

| Tela | Objetivo | Origem |
|---|---|---|
| P1. Acesso | Login com credencial individual, perfis de consulta e de administração, erro de credencial, sessão expirada e acesso negado | RF014 e RN12 |
| P2. Visão geral dos refúgios | Indicadores e gráfico de temperatura do refúgio e da rua, com a lista de refúgios e seus níveis; estados de carregando e sem conexão (dados salvos, não confirmados) | RF015, RF018, RN05, RN11 e RN20 |
| P3. Refúgios | Lista e mapa de todos os refúgios, com filtros e estado de lista sem resultado; detalhe do refúgio com última leitura, nível e status; e o detalhe com dispositivo com defeito, em que a falha de sensor é o estado atual e a última leitura não aparece como atual | RF015, RF018, RN05 e RN17 |
| P4. Histórico | Gráficos de temperatura e umidade por refúgio, com filtro de período e ocorrências; leitura inválida aparece como lacuna, com os campos nulos | RF016, RF017, RN08, RN09, RN10 e RN16 |
| P5. Dispositivos | Lista de dispositivos com status, bateria e sinal, destacando os que têm falha de sensor ou estão sem comunicação; detalhe do dispositivo (também sem comunicação e em manutenção) e a credencial, com rotacionar e revogar a chave, só para a administração | RF012, RF018, RF019, RN11 e RN21 |
| P6. Cadastro | Cadastrar o refúgio e o dispositivo vinculado a um único refúgio, só para a administração. A localização do refúgio é buscada e confirmada no mapa (buscando, encontrada e não encontrada), e a latitude e a longitude aparecem nos campos, que também podem ser preenchidos à mão. Estados de erro de vínculo e de concluído, e a lista de vínculos com a opção de desvincular | RF011, RF012, RN07 e RN12 |
| P7. Manutenção | Relatório dos componentes com defeito, com prioridade e exportação, e o chamado de manutenção de cada dispositivo | RF019 e RN17 |
| P8. Perfil e configurações | Nome, e-mail institucional e senha (alterar senha) de quem usa o painel, só os dados da Tabela 3 da LGPD, sem foto, telefone, cargo, setor ou preferências; o nome aparece no menu lateral, junto do botão de sair | RF014 e RN12 |

## Fora dos protótipos

- Cadastro de usuários do dashboard (RN12): fica para a Sprint 3.
- Backend, banco de dados, MQTT e autenticação real: Sprint 3.
- Alertas oficiais, notificações e qualquer dado pessoal de quem usa os refúgios.
- Dados reais de refúgios: os locais ainda serão definidos pelo município, então os protótipos usam locais fictícios.

## Contrato de dados

O contrato descreve os dados simulados. Os nomes dos campos são os mesmos nos dois protótipos. **Nenhum campo é dado pessoal.**

### Refúgio (visto pelo app e pelo dashboard)

| Campo | Tipo | Valores e observações |
|---|---|---|
| `id` | texto | Identificador único, como `refugio-001` |
| `nome` | texto | Nome do refúgio (fictício nos protótipos) |
| `tipo` | texto | `aberto` ou `fechado` |
| `bairro` | texto | Bairro do refúgio |
| `latitude` | número | Graus decimais |
| `longitude` | número | Graus decimais |
| `funcionamento` | texto ou objeto | `"24h"` ou `{ "dias": ["seg","ter"], "abre": "08:00", "fecha": "18:00" }`, para o filtro "abertos agora" |
| `endereco` | texto | Referência do local, só no dashboard (fictícia nos protótipos) |
| `responsavel` | texto | Setor responsável pelo refúgio, como "Equipe de gestão ambiental", só no dashboard; nunca o nome de uma pessoa |
| `comodidades` | lista de textos | O que o local oferece, como sombra, bancos e horário, só no dashboard |
| `leitura` | objeto ou nulo | Última leitura recebida (tabela abaixo); nulo se o refúgio ainda não enviou nenhuma |

### Leitura

| Campo | Tipo | Valores e observações |
|---|---|---|
| `temperatura_c` | número ou nulo | Nulo quando o estado for `falha_sensor` (RN08 e RN09) |
| `umidade_pct` | número ou nulo | Nulo quando o estado for `falha_sensor` |
| `coletada_em` | data e hora | Formato ISO 8601 com fuso, como `2026-10-29T14:34:00-03:00` |
| `estado_operacional` | texto | `em_operacao` ou `falha_sensor` (RN08) |
| `temperatura_rua_c` | número ou nulo | Só no dashboard: temperatura da estação de referência mais próxima, para comparar com a do refúgio; não vem do dispositivo |

### Dispositivo (só no dashboard)

| Campo | Tipo | Valores e observações |
|---|---|---|
| `id` | texto | Identificador único do dispositivo (RN07), como `RC-01` |
| `refugio_id` | texto | Um dispositivo se vincula a um único refúgio |
| `nome` | texto | Nome do dispositivo |
| `localizacao_descritiva` | texto | Descrição do ponto onde está instalado (RF011) |
| `situacao` | texto | `ativo`, `inativo` ou `em_manutencao` (RF011) |
| `intervalo_envio_s` | número | Intervalo de envio configurado, em segundos, usado nas regras de leitura desatualizada e de status |
| `bateria_pct` | número ou nulo | Carga da bateria; nulo com o dispositivo desligado |
| `sinal_wifi_dbm` | número ou nulo | Intensidade do sinal Wi-Fi; nulo sem sinal |
| `firmware` | texto | Versão do firmware instalado |
| `proxima_manutencao` | data | Próxima manutenção prevista |

A chave (token) do dispositivo **nunca aparece em claro** (RF012 e RN21). O dashboard mostra só o final mascarado, como `•••• 4F2A`, para o perfil de administração, com as ações de rotacionar e de revogar. O app não mostra nada disso.

### Chamado de manutenção (só no dashboard)

| Campo | Tipo | Valores e observações |
|---|---|---|
| `id` | texto | Número do chamado, como `#12` |
| `dispositivo_id` | texto | Dispositivo ao qual o chamado se refere |
| `componente` | texto | O que está com defeito, como bateria ou módulo Wi-Fi |
| `diagnostico` | texto | O que o dispositivo informou |
| `aberto_em` | data e hora | Quando o chamado foi aberto, manual ou automaticamente |
| `prazo` | data | Prazo para resolver |
| `equipe` | texto ou nulo | Equipe de campo; nulo enquanto não for atribuída |

### Histórico (só no dashboard)

Lista de leituras por refúgio, em ordem cronológica, no mesmo formato de **Leitura** (RN10).

### Usuário simulado (só no dashboard)

| Campo | Tipo | Valores e observações |
|---|---|---|
| `id` | texto | Identificador |
| `nome` | texto | Nome fictício |
| `email` | texto | Endereço fictício em domínio de exemplo, como `consulta@exemplo.invalid` |
| `perfil` | texto | `consulta` ou `administracao` (RN12). Só a administração acessa o cadastro e a credencial dos dispositivos |

O usuário só guarda o que a Tabela 3 da LGPD lista (nome, e-mail institucional e senha, esta nunca em claro): não há foto, telefone, cargo, setor nem preferências. Não há senha no código nem dado pessoal verdadeiro: o acesso é uma simulação.

### Valores calculados (não são guardados)

Os campos abaixo são calculados pelo código, com uma função compartilhada, a partir dos dados acima.

- **`nivel`**, só com leitura válida (RN02): `grave` se a temperatura for maior ou igual a 32 °C ou a umidade for menor que 30%; `atencao` se, sem condição grave, a temperatura for maior ou igual a 29 °C ou a umidade for menor que 40%; `confortavel` nos demais casos. Se o estado for `falha_sensor`, o nível é nulo. Esses limites são provisórios, até a validação do SEMASA.
- **`desatualizada`** (RN05): verdadeira quando a diferença entre o instante atual e `coletada_em` é maior que duas vezes `intervalo_envio_s`. O dashboard mostra isso com a marca "Desatualizado" ao lado do status do dispositivo, e não como um status a mais: o critério de cada status continua na RN11.
- **`status`** do dispositivo (RN11): `online` se a leitura mais recente é recente (até duas vezes o intervalo) e `em_operacao`; `falha_sensor` se a leitura mais recente é recente e informa falha; `sem_comunicacao` se passou de duas vezes o intervalo sem leitura.
- **`distancia_km`** (só no app): distância entre a posição escolhida (localização no aparelho ou bairro) e o refúgio, calculada no aparelho.

Para o resultado não mudar com o relógio, os protótipos usam um **instante atual simulado fixo** (29/10/2026, 14:35), definido em um único lugar, e os dados simulados guardam instantes de coleta em relação a ele.

### Exemplo

Os valores abaixo são **fictícios**, só para mostrar o formato.

```json
{
  "refugio": {
    "id": "refugio-001",
    "nome": "Ponto de Sombra Exemplo 1",
    "tipo": "aberto",
    "bairro": "Centro",
    "latitude": -23.6600,
    "longitude": -46.5300,
    "funcionamento": "24h",
    "leitura": {
      "temperatura_c": 33.1,
      "umidade_pct": 41,
      "coletada_em": "2026-10-29T14:34:00-03:00",
      "estado_operacional": "em_operacao"
    }
  },
  "dispositivo": {
    "id": "RC-01",
    "refugio_id": "refugio-001",
    "nome": "Dispositivo do Ponto de Sombra Exemplo 1",
    "localizacao_descritiva": "Poste ao lado do banco, na praça",
    "situacao": "ativo",
    "intervalo_envio_s": 60
  }
}
```

Com esses dados, o nível calculado é `grave` (temperatura acima de 32 °C), e a leitura só é considerada atual se o instante simulado estiver a até 120 segundos de `coletada_em`.

Um refúgio com falha de sensor tem a leitura com valores nulos:

```json
{ "temperatura_c": null, "umidade_pct": null, "coletada_em": "2026-10-29T14:34:00-03:00", "estado_operacional": "falha_sensor" }
```

## Como rodar

A ser preenchido no card da base do código, com a stack escolhida e o comando para abrir cada protótipo.

## Estrutura planejada

```text
src/
  README.md             este arquivo
  firmware/             já existe na dev, é a parte do dispositivo e não faz parte dos protótipos
  compartilhado/        tokens do design, dados simulados e funções de nível, status e distância
  dashboard/            protótipo do dashboard
  app/                  protótipo do app
assets/
  prototipos/           exportações das telas, vídeos e evidências
```

## Acessibilidade dos protótipos (card #68)

Conferido nos dois protótipos do Figma com a fórmula de contraste do WCAG 2.1 (AA: 4,5:1 para texto normal e 3:1 para texto grande).

### O que foi ajustado

**App (28 telas, 508 textos)**
- Contraste: só os números dos passos em "Baixar para Android" falhavam (laranja #F5A11D sobre branco, 2,1:1). Agora usam a nova cor `sol-texto` #A86400 (4,7:1). Os demais textos e selos ficam entre 5,0:1 e 16,5:1.
- Fonte: os 23 textos de 13 px passaram para 14 px. Mínimo do app: 14 px para texto de apoio e 16 px para o texto principal. Títulos e temperatura vão de 22 a 88 px.
- Alvo de toque: no mínimo 48 px de altura em "Escolher bairro", "Trocar bairro", "Voltar", filtros e faixa "Instale o Solaris". Botões (56 px), linhas da lista (62 a 127 px) e abas (75 px) já passavam.
- Nível de conforto: o selo tem cor, palavra e ícone (Grave, Atenção, Confortável, Sem nível) na lista, no detalhe e nos estados.

**Dashboard (43 telas)**
- Contraste: nenhum texto ou selo abaixo do AA. A menor razão é 5,3:1.
- Teclado e foco: seção P9 no Figma e prancha `assets/prototipos/dashboard-teclado-foco.png` (P1 Acesso, P2 Visão geral, P3 Refúgios lista). O Tab segue a ordem numerada: pular para o conteúdo, menu lateral de cima para baixo, depois o conteúdo da esquerda para a direita e de cima para baixo. O botão desativado ("Anterior") fica fora da ordem.
- Foco visível: anel de 3 px afastado 3 px. Verde #17402B sobre fundo claro (11,6:1) e amarelo #F2B540 sobre o menu verde (6,3:1).
- Teclas: Enter ativa botões e links, as setas trocam Lista/Mapa e o período, e Esc fecha diálogos e devolve o foco a quem os abriu.
- Nome e papel para leitor de tela: os elementos interativos do painel já têm papel e nome nas camadas (ex.: "Botão — Entrar", "Campo — E-mail", "Link — Ver histórico completo").

### Fica para a Sprint 3
- Pinos do mapa do app: o pino mostra número e cor. A palavra e o ícone do nível estão na linha da lista com o mesmo número. Avaliar um ícone dentro do pino.
- Camadas do app com papel e nome (ex.: "Botão — Voltar") e texto alternativo do mapa.
- Textos de 12 px do painel (legendas e eixos do gráfico): avaliar 14 px.
- Ordem de foco das telas P4 a P8 do painel, no mesmo padrão.
- Teste com leitor de tela (TalkBack e NVDA) e com pessoas idosas.
