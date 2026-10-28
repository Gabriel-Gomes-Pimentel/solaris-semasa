# Protótipos do dashboard e do app

Este arquivo registra o escopo, as telas e o contrato de dados dos dois protótipos da Sprint 2: o **dashboard** da prefeitura e o **app** da população. Ele é a base comum do design (Figma) e do código, e vale para as duas pessoas que trabalham nos dois protótipos.

Os dois protótipos usam **dados simulados** e não têm backend nem MQTT, que ficam para a Sprint 3. Os requisitos e as regras citados estão nas Seções 3.3.1 e 3.3.2 de [`document/documentacao.md`](../document/documentacao.md).

## Links

| Item | Link |
|---|---|
| Arquivo do Figma (páginas **App**, **Dashboard** e **Design System**) | [Abrir no Figma](https://www.figma.com/design/lizQkKEP0O4rI6byw5lk88/) (em construção) |
| Protótipo navegável do app | a preencher (card de protótipo do app) |
| Protótipo navegável do dashboard | a preencher (card de protótipo do dashboard) |
| Exportações das telas | `assets/prototipos/` |

## Decisões

1. **O app é complementar.** A sinalização no próprio refúgio (display e LEDs) continua sendo a interface que não exige celular, cadastro nem aplicativo. O app ajuda a **achar** o refúgio mais próximo e a ver como ele está.
2. **A localização da pessoa fica só no aparelho.** Ela é usada para ordenar os refúgios por distância e não é enviada, gravada, registrada em log nem colocada no endereço da página (RN18). Quem não quiser compartilhar a localização escolhe o bairro à mão.
3. **O app é um site que vira PWA instalável.** O Electron só empacota para computador e não gera aplicativo móvel, então o caminho para o celular é o PWA, com o Capacitor como opção futura se a publicação nas lojas for exigida.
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
| A5. Sobre, privacidade e instalação | Dizer em uma frase que a localização fica só no celular, mostrar o aviso de que o app não substitui o alerta oficial e oferecer a instalação do PWA | RN06 e RN18 |

Os requisitos funcionais do app (listar por proximidade, localizar só no aparelho, escolher o bairro e detalhar o refúgio) ainda não existem na Seção 3.3.1 e serão acrescentados no card de atualização da documentação.

## Telas do dashboard (gestão do SEMASA)

Personas: Alice Nunes, gestora ambiental, e Willy Moussa, técnico de manutenção urbana.

| Tela | Objetivo | Origem |
|---|---|---|
| P1. Acesso | Login com credencial individual, perfis de consulta e de administração, sessão expirada e acesso negado | RF014 e RN12 |
| P2. Visão geral dos refúgios | Mapa e lista de todos os refúgios com nível, status do dispositivo e marca de leitura desatualizada, com filtros por status e por nível | RF015, RF018, RN05 e RN11 |
| P3. Detalhe do refúgio | Última leitura com data e hora, nível e status; falha de sensor como estado atual, sem apresentar a última leitura como atual | RF015, RN05 e RN17 |
| P4. Histórico | Gráficos de temperatura e umidade por refúgio, com filtro de período; registros com falha aparecem como lacuna | RF016, RF017, RN08, RN09, RN10 e RN16 |
| P5. Dispositivos e manutenção | Lista de dispositivos com status, destacando os que têm falha de sensor ou estão sem comunicação | RF018, RF019 e RN11 |
| P6. Cadastro de dispositivo e refúgio | Cadastrar o dispositivo vinculado a um único refúgio, com nome, tipo, latitude e longitude do refúgio, só para a administração; a chave do dispositivo não aparece em tela | RF011, RF012, RN07, RN12 e RN21 |

## Fora dos protótipos

- Cadastro de usuários do dashboard (RN12): fica para a Sprint 3.
- Monitoramento da água nos pontos de hidratação (RF020 a RF025): é um estudo de viabilidade.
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
| `leitura` | objeto ou nulo | Última leitura recebida (tabela abaixo); nulo se o refúgio ainda não enviou nenhuma |

### Leitura

| Campo | Tipo | Valores e observações |
|---|---|---|
| `temperatura_c` | número ou nulo | Nulo quando o estado for `falha_sensor` (RN08 e RN09) |
| `umidade_pct` | número ou nulo | Nulo quando o estado for `falha_sensor` |
| `coletada_em` | data e hora | Formato ISO 8601 com fuso, como `2026-10-27T14:30:00-03:00` |
| `estado_operacional` | texto | `em_operacao` ou `falha_sensor` (RN08) |

### Dispositivo (só no dashboard)

| Campo | Tipo | Valores e observações |
|---|---|---|
| `id` | texto | Identificador único do dispositivo (RN07) |
| `refugio_id` | texto | Um dispositivo se vincula a um único refúgio |
| `nome` | texto | Nome do dispositivo |
| `localizacao_descritiva` | texto | Descrição do ponto onde está instalado (RF011) |
| `situacao` | texto | `ativo`, `inativo` ou `em_manutencao` (RF011) |
| `intervalo_envio_s` | número | Intervalo de envio configurado, em segundos, usado nas regras de leitura desatualizada e de status |

A chave (token) do dispositivo **não existe** nos dados do protótipo e não aparece em nenhuma tela (RF012 e RN21).

### Histórico (só no dashboard)

Lista de leituras por refúgio, em ordem cronológica, no mesmo formato de **Leitura** (RN10).

### Usuário simulado (só no dashboard)

| Campo | Tipo | Valores e observações |
|---|---|---|
| `id` | texto | Identificador |
| `nome_exibicao` | texto | Nome fictício |
| `email` | texto | Endereço fictício em domínio de exemplo, como `consulta@exemplo.invalid` |
| `perfil` | texto | `consulta` ou `administracao` (RN12) |

Não há senha no código nem dado pessoal verdadeiro: o acesso é uma simulação.

### Valores calculados (não são guardados)

Os campos abaixo são calculados pelo código, com uma função compartilhada, a partir dos dados acima.

- **`nivel`**, só com leitura válida (RN02): `grave` se a temperatura for maior ou igual a 32 °C ou a umidade for menor que 30%; `atencao` se, sem condição grave, a temperatura for maior ou igual a 29 °C ou a umidade for menor que 40%; `confortavel` nos demais casos. Se o estado for `falha_sensor`, o nível é nulo. Esses limites são provisórios, até a validação do SEMASA.
- **`desatualizada`** (RN05): verdadeira quando a diferença entre o instante atual e `coletada_em` é maior que duas vezes `intervalo_envio_s`.
- **`status`** do dispositivo (RN11): `online` se a leitura mais recente é recente (até duas vezes o intervalo) e `em_operacao`; `falha_sensor` se a leitura mais recente é recente e informa falha; `sem_comunicacao` se passou de duas vezes o intervalo sem leitura.
- **`distancia_km`** (só no app): distância entre a posição escolhida (localização no aparelho ou bairro) e o refúgio, calculada no aparelho.

Para o resultado não mudar com o relógio, os protótipos usam um **instante atual simulado fixo**, definido em um único lugar, e os dados simulados guardam instantes de coleta em relação a ele.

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
      "coletada_em": "2026-10-27T14:30:00-03:00",
      "estado_operacional": "em_operacao"
    }
  },
  "dispositivo": {
    "id": "dispositivo-001",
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
{ "temperatura_c": null, "umidade_pct": null, "coletada_em": "2026-10-27T14:29:00-03:00", "estado_operacional": "falha_sensor" }
```

## Como rodar

A ser preenchido no card da base do código, com a stack escolhida e o comando para abrir cada protótipo.

## Estrutura planejada

```text
src/
  README.md             este arquivo
  compartilhado/        tokens do design, dados simulados e funções de nível, status e distância
  dashboard/            protótipo do dashboard
  app/                  protótipo do app
assets/
  prototipos/           exportações das telas, vídeos e evidências
```
