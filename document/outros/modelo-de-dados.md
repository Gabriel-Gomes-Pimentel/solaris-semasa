# Modelo de dados do app e do dashboard (card #155)

Este documento planeja o banco de dados do Solaris: as entidades, os campos, as relações e as regras de negócio que o banco precisa garantir. Ele parte dos requisitos (Seções 3.3.1 a 3.3.3 da documentação), dos dados simulados em `src/web/compartilhado` e das telas dos dois protótipos. É um **modelo lógico**, sem diagrama formal (MER/DER). A decisão do banco e das regras de acesso é o card #156; os scripts de criação, o card #157.

Os tipos sugeridos são os do PostgreSQL, o banco do MVP (decisão registrada no #156). Nenhum campo depende de recurso exclusivo do Supabase.

## 1. Visão geral

```mermaid
erDiagram
  BAIRRO ||--o{ REFUGIO : "localiza"
  REFUGIO ||--o| DISPOSITIVO : "recebe"
  DISPOSITIVO ||--|| CREDENCIAL_DISPOSITIVO : "autentica com"
  DISPOSITIVO ||--o{ LEITURA : "envia"
  DISPOSITIVO ||--o{ CHAMADO : "gera"
  USUARIO ||--o{ REGISTRO_ACESSO : "faz"
  USUARIO |o--o{ USUARIO : "cadastra"
```

| Entidade | Para que serve | Origem principal |
|---|---|---|
| `bairro` | Lista fixa de bairros com o centro aproximado de cada um | RF028, RN26 |
| `refugio` | O refúgio climático, com o local e o funcionamento | RF011, RF026, RF029, RF030 |
| `dispositivo` | O aparelho instalado em um refúgio (um por refúgio) | RF011, RN07 |
| `credencial_dispositivo` | A chave do aparelho, só em hash | RF012, RN21, RNF05 |
| `leitura` | Cada medição (ou falha de sensor) enviada pelo dispositivo | RF009, RF013, RF017, RN08, RN10 |
| `chamado` | Chamado de manutenção de um dispositivo | RF019, RN17 |
| `usuario` | Servidor do SEMASA com acesso ao painel, e o perfil dele | RF014, RN12 |
| `registro_acesso` | Cada acesso ao painel, para auditoria | RNF05, política de privacidade (3.1.6) |

**Não ficam guardados** (são calculados a partir do que está guardado, na seção 5): o nível de conforto, o status do dispositivo, a marca "desatualizada", a prioridade do chamado, a distância e o "aberto agora".

**Nunca entram no banco** (RN18, RN25 e RN26): a posição de quem usa o app, o bairro que a pessoa escolhe no app e qualquer dado de quem usa o refúgio. Os únicos dados pessoais são os dos servidores, em `usuario` e `registro_acesso` (Tabela 3 da política de privacidade).

Convenções: **obrigatório** = `NOT NULL`; datas e horas em `timestamptz` (o banco guarda em UTC e a interface mostra em horário de Brasília, mantendo o formato ISO 8601 com fuso do contrato); `id` de texto no formato dos dados simulados, para o carregamento inicial (#158) não precisar converter.

## 2. Entidades e campos

### 2.1 `bairro`

| Campo | Tipo | Obrig. | Regra | Origem |
|---|---|:---:|---|---|
| `id` | `smallint` (identity) | sim | Chave primária | — |
| `nome` | `text` | sim | Único | RF028; lista `BAIRROS` do app |
| `latitude_centro` | `numeric(9,6)` | sim | Centro aproximado do bairro | RN26 (distância a partir do bairro) |
| `longitude_centro` | `numeric(9,6)` | sim | Idem | RN26 |

O app continua com a lista embutida (ela precisa funcionar sem internet e sem enviar nada, RN26). A tabela serve ao dashboard e à integridade de `refugio.bairro_id`. O carregamento inicial usa os bairros de `bairros.ts` (105: os 16 dos protótipos e os do IBGE dentro dos limites da RN29).

### 2.2 `refugio`

| Campo | Tipo | Obrig. | Regra | Origem |
|---|---|:---:|---|---|
| `id` | `text` | sim | Chave primária, formato `refugio-NNN`, gerado a partir de uma sequência | Contrato de dados |
| `nome` | `text` | sim | De 2 a 80 caracteres; único sem diferenciar maiúsculas e acentos | Cadastro; RF030 |
| `tipo` | `text` | sim | `aberto` ou `fechado` | RF029, RN31 |
| `bairro_id` | `smallint` | sim | Chave estrangeira de `bairro` | RF026, RF028 |
| `endereco` | `text` | sim | Endereço do local | Cadastro; Refúgios |
| `latitude` | `numeric(9,6)` | sim | Entre −23,80 e −23,60 (limites de Santo André) | RF011, **RN29** |
| `longitude` | `numeric(9,6)` | sim | Entre −46,62 e −46,43 | RF011, **RN29** |
| `funcionamento_24h` | `boolean` | sim | `true` quando funciona 24 h | RN31 |
| `dias_funcionamento` | `text[]` | não | Dias (`dom` a `sab`); obrigatório se não for 24 h | RN31 |
| `abre` / `fecha` | `time` | não | Obrigatórios se não for 24 h, com `abre` antes de `fecha` | RN31 |
| `responsavel` | `text` | não | **Setor** responsável, nunca o nome de uma pessoa | RN18; Refúgios |
| `comodidades` | `text[]` | sim | Lista de rótulos (sombra, bancos, banheiro…); padrão vazio | Refúgios |
| `criado_em` | `timestamptz` | sim | Padrão `now()` | — |

Restrições: o funcionamento é "24 h" **ou** "dias + abre + fecha" (nunca os dois; `abre < fecha`), como no contrato `Funcionamento`. A lista de comodidades fica no próprio refúgio (`text[]`) porque as telas só a mostram, sem filtrar por ela. Se o filtro por comodidade virar requisito, ela ganha tabela própria.

### 2.3 `dispositivo`

| Campo | Tipo | Obrig. | Regra | Origem |
|---|---|:---:|---|---|
| `id` | `text` | sim | Chave primária, formato `RC-NN` (dois dígitos) | RF011, **RN07** |
| `refugio_id` | `text` | sim | Chave estrangeira de `refugio`, **única**: um dispositivo por refúgio | **RN07** |
| `nome` | `text` | sim | Nome do device | RF011 |
| `localizacao_descritiva` | `text` | sim | Onde o aparelho está no refúgio | RF011 |
| `situacao` | `text` | sim | `ativo`, `inativo` ou `em_manutencao` (padrão `ativo`) | RF011 |
| `intervalo_envio_s` | `integer` | sim | **Mínimo de 30** (padrão 60) | **RN24**; base de RN05 e RN11 |
| `firmware` | `text` | não | Versão instalada, preenchida à mão no cadastro (não vem na mensagem MQTT) | Dispositivos (seção 8, item 1) |
| `proxima_manutencao` | `date` | não | Data da próxima manutenção | Dispositivos |
| `bateria_pct` | `smallint` | não | De 0 a 100; **sem origem no MVP: fica nulo** | Dispositivos (seção 8, item 1) |
| `sinal_wifi_dbm` | `smallint` | não | Intensidade não informada quando nulo; **sem origem no MVP: fica nulo**. Nulo, por si só, não comprova perda de comunicação. | Dispositivos (seção 8, item 1) |
| `criado_em` | `timestamptz` | sim | Padrão `now()` | — |

"Em manutenção" é a **situação do cadastro**, não um status (RN11). O formato `RC-NN` limita a 99 dispositivos; se a rede passar disso, o padrão passa a três dígitos (a regra de formato é uma só, no cadastro).

### 2.4 `credencial_dispositivo`

| Campo | Tipo | Obrig. | Regra | Origem |
|---|---|:---:|---|---|
| `dispositivo_id` | `text` | sim | Chave primária e estrangeira de `dispositivo` (uma credencial por device) | RF012 |
| `chave_hash` | `text` | sim | **Só o hash** da chave; a chave inteira nunca é guardada | RF012, **RN21**, RNF05 |
| `chave_final` | `char(4)` | gerada | **Coluna gerada: os 4 primeiros caracteres do `chave_hash`**, em maiúsculas. Só serve para dizer qual chave está em uso (aparece como `•••• 4F2A`). **Não é pedaço da chave**: o banco guarda só o hash | Dispositivos |
| `criada_em` | `timestamptz` | sim | Quando a chave atual foi gerada | Dispositivos |
| `revogada_em` | `timestamptz` | não | Preenchido quando a chave é revogada | Dispositivos |

Rotacionar a chave troca o hash (e, com ele, o `chave_final`), atualiza `criada_em` e limpa `revogada_em`. A chave aparece uma única vez, na hora de gerar, para ser gravada no aparelho. **Nenhum pedaço da chave fica no banco**, só o hash. Só o perfil de administração vê esta tabela.

### 2.5 `leitura`

| Campo | Tipo | Obrig. | Regra | Origem |
|---|---|:---:|---|---|
| `id` | `bigint` (identity) | sim | Chave primária | — |
| `dispositivo_id` | `text` | sim | Chave estrangeira de `dispositivo` | RF009, RF017, RN16 |
| `coletada_em` | `timestamptz` | sim | Momento da coleta, enviado pelo device | RF009, RN08, RN20 |
| `recebida_em` | `timestamptz` | sim | Momento em que a plataforma recebeu a mensagem (padrão `now()`) | RN05, RN11, RN20, RNF03 |
| `estado_operacional` | `text` | sim | `em_operacao` ou `falha_sensor` | RF013, RN08 |
| `temperatura_c` | `numeric(4,1)` | não | Ver a restrição abaixo | RF001, RN01, RN08 |
| `umidade_pct` | `numeric(4,1)` | não | Ver a restrição abaixo | RF002, RN01, RN08 |
| `temperatura_rua_c` | `numeric(4,1)` | não | Temperatura da estação de referência, que **não vem do dispositivo**; **sem carga no MVP: fica nulo** | Dashboard (seção 8, item 2) |

Restrições:

- `em_operacao`: temperatura entre −40 e 80 °C **e** umidade entre 0 e 100%, ambas preenchidas (RN01, RN08, RN16).
- `falha_sensor`: temperatura **e** umidade nulas, sem reaproveitar a última medição (RN08, RN09, RN16).
- **Única** por (`dispositivo_id`, `coletada_em`): um reenvio depois da reconexão não duplica a leitura (RN20).
- Índice por (`dispositivo_id`, `coletada_em` decrescente): serve à última leitura (RF015) e ao histórico em ordem cronológica (RN10).

Uma leitura pertence a um refúgio **por meio do dispositivo**: como o dispositivo é de um único refúgio (RN07), o histórico fica separado por refúgio (RN10) com um `JOIN`. Trocar um dispositivo de refúgio não é suportado no MVP.

### 2.6 `chamado`

| Campo | Tipo | Obrig. | Regra | Origem |
|---|---|:---:|---|---|
| `id` | `integer` (identity) | sim | Chave primária; a tela mostra `#12` | RF019 |
| `dispositivo_id` | `text` | sim | Chave estrangeira de `dispositivo` | RF019 |
| `componente` | `text` | sim | Componente com defeito (sensor, bateria, módulo Wi-Fi…) ou "A definir" | RF019 |
| `diagnostico` | `text` | sim | Descrição do problema | RF019 |
| `aberto_em` | `timestamptz` | sim | Abertura, manual ou automática (padrão `now()`) | RF019, RN17 |
| `prazo` | `date` | não | Nulo enquanto não for definido | Manutenção |
| `equipe` | `text` | não | Equipe de campo; nulo enquanto não for atribuída | Manutenção |
| `encerrado_em` | `timestamptz` | não | Nulo enquanto o chamado está aberto | Manutenção (seção 8, item 4) |

A **prioridade** e a **situação** do chamado (em manutenção, em andamento, aberto sem responsável) são calculadas, não guardadas. Chamado aberto é o que tem `encerrado_em` nulo, e a tela de Manutenção lista os abertos. O `encerrado_em` é detalhe do RF019, sem requisito novo (seção 8, item 4).

### 2.7 `usuario`

| Campo | Tipo | Obrig. | Regra | Origem |
|---|---|:---:|---|---|
| `id` | `text` | sim | Chave primária, formato `usuario-NNN` | Contrato de dados |
| `auth_id` | `uuid` | não | **Único.** Liga a linha ao login no Supabase Auth; nulo enquanto o login não foi criado | Decisão do #156 |
| `nome` | `text` | sim | De 2 a 80 caracteres | RF014; Perfil |
| `email` | `text` | sim | E-mail institucional, **único** (sem diferenciar maiúsculas); é o que o Perfil mostra. O login usa o mesmo e-mail, e a administração cadastra os dois juntos | RF014, RN12 |
| `perfil` | `text` | sim | `consulta` ou `administracao` | **RN12** |
| `ativo` | `boolean` | sim | Padrão `true`; `false` quando o vínculo do servidor termina | Política de privacidade (retenção) |
| `cadastrado_por` | `text` | não | Chave estrangeira de `usuario`: quem autorizou o cadastro | **RN12** |
| `criado_em` | `timestamptz` | sim | Padrão `now()` | — |

Só o nome e o e-mail existem, como na Tabela 3 da política de privacidade: **sem** foto, telefone, cargo ou setor.

**O login é do Supabase Auth** (decisão do #156). Quem guarda o quê:

| Dado | Onde fica |
|---|---|
| E-mail de login, senha (em hash) e sessão | **Supabase Auth.** Não ficam em nenhuma tabela do projeto |
| `auth_id` | `usuario`: é o vínculo entre a linha e o login (o vínculo é o `auth_id`, não o e-mail, para trocar o e-mail de um lado não quebrar a ligação) |
| Nome, e-mail institucional, perfil, `ativo` e `cadastrado_por` | `usuario` |

Por isso **não há `senha_hash`** nesta tabela: a senha nunca está nas tabelas do projeto. O e-mail existe nos dois lugares (no Auth, para entrar, e em `usuario.email`, para mostrar e para o RN12); a administração cadastra os dois juntos. Se a hospedagem mudar e o login deixar de ser do Supabase, a tabela ganha o campo da senha (em hash) naquele momento.

### 2.8 `registro_acesso`

| Campo | Tipo | Obrig. | Regra | Origem |
|---|---|:---:|---|---|
| `id` | `bigint` (identity) | sim | Chave primária | — |
| `usuario_id` | `text` | não | Chave estrangeira de `usuario`; nula quando o e-mail tentado não existe | RNF05 |
| `ocorrido_em` | `timestamptz` | sim | Padrão `now()` | RNF05 |
| `ip` | `inet` | sim | Endereço IP de quem acessou | Política de privacidade |
| `resultado` | `text` | sim | `sucesso` ou `falha` | RNF05 |

**Retenção de 6 meses** (Seção 3.1.6.7): os registros mais antigos são apagados. **A limpeza e o preenchimento da tabela ainda não existem** (pendência registrada em `banco-e-acesso.md`, seção 5).

### 2.9 `configuracao`

Uma linha só (`id` é sempre `true`). Não guarda dado do negócio nem dado pessoal.

| Campo | Tipo | Obrig. | Regra | Origem |
|---|---|:---:|---|---|
| `id` | `boolean` | sim | Chave primária, sempre `true`: garante uma linha só | — |
| `agora_simulado` | `timestamptz` | não | Com valor, as visões usam esse instante no lugar de `now()` (o "modo demonstração": os dados simulados são de 29/10/2026, 14:35). **Nulo = tempo real.** Desligar quando chegarem leituras reais | Decisão do #158 |

## 3. Relações

| Relação | Cardinalidade | Como o banco garante |
|---|---|---|
| `bairro` → `refugio` | 1 para N | `refugio.bairro_id` obrigatório |
| `refugio` → `dispositivo` | 1 para 0 ou 1 | `dispositivo.refugio_id` obrigatório e **único** (RN07) |
| `dispositivo` → `credencial_dispositivo` | 1 para 1 | Chave primária e estrangeira na mesma coluna |
| `dispositivo` → `leitura` | 1 para N | `leitura.dispositivo_id` obrigatório |
| `dispositivo` → `chamado` | 1 para N | `chamado.dispositivo_id` obrigatório |
| `usuario` → `registro_acesso` | 1 para N | `registro_acesso.usuario_id` (pode ser nulo) |
| `usuario` → `usuario` | 1 para N | `cadastrado_por` |

Um refúgio pode existir sem dispositivo (ainda não instalado), mas um dispositivo **sempre** tem refúgio. O cadastro do dashboard grava os dois juntos.

## 4. Regras de negócio e onde cada uma se aplica

Cada regra tem um ponto de aplicação. **Banco** = restrição (`CHECK`, `UNIQUE`, chave estrangeira) ou visão; **Ingestão** = a rotina que recebe a mensagem MQTT; **Fora do banco** = regra do dispositivo ou da interface, que o banco só precisa não impedir.

| RN | Onde se aplica | Como |
|---|---|---|
| RN01 | Banco | `CHECK` em `leitura`: temperatura de −40 a 80 e umidade de 0 a 100 em `em_operacao` |
| RN02 | Banco (visão) | O nível é calculado pela visão (seção 5); os limites ficam em um lugar só, porque são provisórios |
| RN03 | Fora do banco | Interface local do dispositivo |
| RN04 | Fora do banco | Texto das orientações, no dispositivo e no app |
| RN05 | Banco (visão) | Desatualizada se `agora − última mensagem recebida` passa de 2 × `dispositivo.intervalo_envio_s` |
| RN06 | Fora do banco | Aviso nas interfaces |
| RN07 | Banco | Chave primária de `dispositivo.id` e `UNIQUE` em `dispositivo.refugio_id` |
| RN08 | Banco | `CHECK` e colunas obrigatórias em `leitura`; os estados são `em_operacao` e `falha_sensor` |
| RN09 | Banco | `CHECK`: `falha_sensor` exige temperatura e umidade nulas |
| RN10 | Banco | `coletada_em` obrigatório, `UNIQUE` e índice por (`dispositivo_id`, `coletada_em`); leituras separadas por refúgio via dispositivo |
| RN11 | Banco (visão) | Status calculado (seção 5) |
| RN12 | Banco | `usuario.perfil`, `usuario.cadastrado_por` e e-mail único; as permissões por perfil são do #156 |
| RN13 | Futuro (Sprint 4) | Água: sem tabela no MVP |
| RN14 | Fora do banco | Não existe atuador |
| RN15 | Retirada | — |
| RN16 | Banco e ingestão | O `CHECK` de `leitura` e a ingestão rejeitam registro incompleto ou fora do estado |
| RN17 | Banco (visão) | A última leitura válida só aparece marcada como desatualizada quando a mais recente é falha |
| RN18 | Modelo | Nenhuma tabela guarda dado de quem usa o refúgio ou o app; `responsavel` é um setor |
| RN19 | Fora do banco | O dispositivo mede o ano todo; o banco não tem janela sazonal |
| RN20 | Banco | `coletada_em` (original) separada de `recebida_em`; `UNIQUE` evita duplicar o reenvio |
| RN21 | Banco | Chave só em hash (`credencial_dispositivo`); a visão do app não expõe credencial |
| RN22, RN23 | Futuro (Sprint 4) | Água: sem tabela no MVP |
| RN24 | Banco | `CHECK (intervalo_envio_s >= 30)` |
| RN25, RN26 | Fora do banco | Posição e bairro do app ficam só no aparelho; nenhuma coluna os guarda |
| RN27 | Fora do banco | Distância calculada no aparelho a partir de `refugio.latitude` e `refugio.longitude` |
| RN28 | Banco (visão) | A visão do app devolve nível e temperatura nulos quando não há leitura atual; o app mostra o motivo |
| RN29 | Banco | `CHECK` de latitude e longitude em `refugio` |
| RN30 | Fora do banco | Texto das orientações do app |
| RN31 | Banco | `tipo`, `funcionamento_24h`, `dias_funcionamento`, `abre`, `fecha`; o "aberto agora" é calculado no app no horário de Brasília |

## 5. Valores calculados (não guardados)

| Valor | Regra | Como se obtém |
|---|---|---|
| `nivel` | RN02 | `grave` com temperatura ≥ 32 ou umidade < 30; `atencao` com temperatura ≥ 29 ou umidade < 40; `confortavel` nos demais casos; **nulo** na falha de sensor e quando a leitura não é atual |
| `desatualizada` | RN05 | `agora − última recebida_em > 2 × intervalo_envio_s` (exatamente 2× ainda é atual) |
| `status` | RN11 | `sem_comunicacao` se desatualizada; senão `falha_sensor` se a última mensagem informa falha; senão `online` |
| `ultima_leitura` | RF015 | A leitura com maior `coletada_em` de cada dispositivo |
| `ultima_leitura_valida` | RN17 | A última com `em_operacao`, usada para mostrar o dado antigo marcado como desatualizado |
| `prioridade` (chamado) | Manutenção | Alta se o dispositivo está sem comunicação ou com falha; média com bateria abaixo de 20%; baixa nos demais |
| `distancia_km` | RN27 | No aparelho, a partir da posição ou do bairro |

**Visão para o app.** O app lê só o que a lista e o detalhe mostram: nome, tipo, bairro, coordenadas, funcionamento, a leitura atual e o nível e o status calculados. Para isso o banco expõe uma **visão pública** de `refugio`, com o nível e o status já calculados, sem chave, bateria, firmware, chamados nem credenciais (RN21). As permissões dessa visão são do #156.

## 6. Das telas aos campos

Cada tela só usa campos do modelo (critério CR01).

### Dashboard

| Tela | Entidades e campos | Requisitos |
|---|---|---|
| Acesso | login pelo Supabase Auth; `usuario` (`auth_id`, `perfil`, `ativo`); `registro_acesso` | RF014, RN12, RNF05 |
| Visão geral | `refugio`; `ultima_leitura`; `status` e `desatualizada` calculados | RF015, RF018, RN05, RN11 |
| Refúgios | `refugio` (inclui `endereco`, `responsavel`, `comodidades`, coordenadas); `ultima_leitura` com `temperatura_rua_c`; `dispositivo`; `chamado` | RF015, RN02, RN05, RN11, RN17 |
| Histórico | `leitura` por refúgio e período; falha de sensor como lacuna; ocorrências calculadas | RF016, RF017, RN08, RN09, RN10, RN16 |
| Dispositivos | `dispositivo` (`situacao`, `bateria_pct`, `sinal_wifi_dbm`, `firmware`, `proxima_manutencao`); `credencial_dispositivo.chave_final`; diagnóstico do AHT10 derivado do estado da leitura e comunicação derivada da chegada das mensagens. Bateria e coluna de sinal ficam ocultas sem dados; na ficha, a intensidade Wi-Fi nula é identificada como não informada enquanto houver comunicação. | RF012, RF018, RF019, RN11, RN21 |
| Manutenção | `chamado` abertos (`encerrado_em` nulo) + `dispositivo`; prioridade calculada; exportação em CSV sem a chave | RF019, RN17 |
| Cadastro | `refugio`, `dispositivo` e `credencial_dispositivo`; validações de RN07, RN24 e RN29 | RF011, RF012, RN07, RN12, RN24, RN29 |
| Perfil | `usuario` (`nome` e `email`, só leitura); a troca de senha é do Supabase Auth | RF014, RN12 |

### App

| Tela | Entidades e campos | Requisitos |
|---|---|---|
| Mapa e lista | Visão pública de `refugio` (coordenadas, `tipo`, funcionamento, nível, status) | RF026, RF029, RN27, RN31 |
| Localização e bairro | `bairro` (opcional, a lista também fica embutida); a posição da pessoa **não** é guardada | RF027, RF028, RN25, RN26 |
| Detalhe do refúgio | Visão pública: nome, tipo, bairro, distância (no aparelho), nível, temperatura, umidade, hora da leitura e funcionamento | RF030, RF031, RF032, RN28 |
| Estados (carregando, vazio, sem internet) | Nada guardado: vêm da resposta ou da falta dela | RF032, RN20, RN28 |
| Sobre, Instalar e Compartilhar | Sem dado do banco | — |

## 7. Conferência com os dados simulados

O modelo foi conferido contra os JSON de `src/web/compartilhado/src/dados/` em 11/11/2026, com um script de uso único que não foi versionado. O carregamento inicial (#158) e os testes do banco (#159) repetem essas verificações no próprio banco. O resultado:

| Verificação | Resultado |
|---|---|
| 14 refúgios, 14 dispositivos, 5 chamados, 2 usuários e 1.898 leituras | Todos cabem nas tabelas |
| Um dispositivo por refúgio (RN07) | 14 refúgios com 14 dispositivos, sem repetição |
| Identificadores `RC-NN` únicos | Sim |
| Coordenadas dentro dos limites de Santo André (RN29) | Todas |
| Nome do refúgio único e de 2 a 80 caracteres | Sim |
| Funcionamento "24 h" ou "dias + abre antes de fecha" | Todos |
| Intervalo de envio ≥ 30 s (RN24) | Todos (60 s) |
| Chamados ligados a dispositivo existente; leituras ligadas a refúgio existente | Sim |
| Leituras em ordem cronológica e sem instante repetido por refúgio (RN10, RN20) | Sim |
| 1.894 leituras `em_operacao` com temperatura e umidade nas faixas (RN01) | Todas |
| 4 leituras `falha_sensor` com temperatura e umidade nulas (RN08, RN09) | Todas |
| E-mails de usuário únicos | Sim |

Nenhuma restrição foi violada pelos dados simulados.

## 8. Lacunas e decisões pendentes

Pontos que o levantamento encontrou e que não têm resposta nos requisitos atuais. Cada linha traz a proposta do modelo e quem decide. **Nenhum bloqueia o #157**: com as propostas, as colunas sem origem ficam opcionais.

| # | Ponto | Proposta | Quem decide |
|---|---|---|---|
| 1 | **Bateria, sinal Wi-Fi e firmware.** As telas de Dispositivos preveem esses campos, mas a mensagem MQTT (RNF06) tem só cinco campos e nenhum RF os pede. A BOM não tem nada que meça a bateria. | Não estender a mensagem agora. `bateria_pct` e `sinal_wifi_dbm` ficam opcionais e nulos; sem valores, a lista oculta as colunas e a ficha oculta a bateria e o valor do sinal. Na ficha, a comunicação ativa mostra que a intensidade Wi-Fi não foi informada; sem mensagens recentes, mostra ausência de comunicação. O `firmware` é preenchido no cadastro. Estender a mensagem mudaria o RF013, o RNF06 e a RN08. | Grupo e quem faz o firmware |
| 2 | **`temperatura_rua_c`.** O dashboard a mostra no gráfico como "temperatura da cidade", mas ela vem de uma estação de referência, não do dispositivo, e nenhum RF define a fonte. Está ligada à OP2 (validar as leituras com a Defesa Civil). | Manter a coluna opcional, sem carga. Sem valor, o gráfico não mostra a linha da cidade. | SEMASA e grupo |
| 3 | **`recebida_em`.** A RN05 e a RN11 falam em mensagem **recebida**, e o contrato dos protótipos só tem `coletada_em`. Depois de uma queda de WiFi (RN20), os dois momentos diferem. | Manter o campo. O RNF03 também o usa para medir o atraso até o painel. | Grupo |
| 4 | **Encerramento de chamado.** Os protótipos não têm chamado concluído, e o RF019 só pede destacar os dispositivos que precisam de manutenção. | Acrescentar `chamado.encerrado_em` (nulo = aberto), como detalhe do RF019, sem RF novo. | Grupo |
| 5 | **Autenticação.** Onde ficam o e-mail e a senha dos servidores. | **Decidido no #156:** e-mail de login e senha (em hash) no Supabase Auth. `usuario` guarda `auth_id`, nome, e-mail institucional, perfil, `ativo` e `cadastrado_por`, **sem `senha_hash`** (seção 2.7). | Decidido (#156) |
| 6 | **Água (RF020 a RF025, RN13, RN22 e RN23).** Está na Sprint 4 e fora deste modelo. | Deixar fora até a Sprint 4. A entidade futura seria `consumo_agua` (`dispositivo_id`, `inicio`, `fim`, `volume_l` nulo sem sensor calibrado). | Grupo |
| 7 | **Trocar um dispositivo de refúgio.** A leitura aponta para o dispositivo, e o refúgio vem dele. | Não suportar no MVP. Se virar necessidade, `leitura` passa a guardar `refugio_id`. | Grupo |
| 8 | **Formato `RC-NN`.** Limita a 99 dispositivos (seção 2.3). | Manter. Como a coluna é texto, alargar o padrão depois não exige migração. | Grupo |
| 9 | **Retenção das leituras.** O RF017 manda guardar durante o "período de retenção configurado", ainda não definido. A política de privacidade diz "enquanto durar o programa". | Pedir o prazo ao SEMASA e, até lá, **não apagar leituras**. Ordem de grandeza: com envio a cada 60 s, 14 dispositivos geram cerca de 20 mil leituras por dia (7 milhões por ano); estimando 100 a 150 bytes por leitura com índice, são de 0,7 a 1 GB por ano, acima dos cerca de 500 MB do plano gratuito do Supabase (limite a confirmar). Para o piloto, com 1 a 3 aparelhos, não pesa. Para a rede inteira, seria preciso um intervalo maior (a RN24 só exige 30 s ou mais) ou guardar o dado bruto por um período e agregar por hora. | SEMASA e grupo |
| 10 | **Código de erro do detalhe do dispositivo.** A ficha atual não atribui E02 à falha do AHT10. Ela mostra `Falha informada` para o AHT10 quando a leitura indica `falha_sensor`; o firmware não envia código de erro (RNF06). O código E02 permanece no diagnóstico de um chamado simulado, que é um campo separado. | Não modelar E02 na leitura. Se virar requisito de telemetria, definir sua origem no contrato de mensagem e em `leitura`. O chamado simulado deve continuar identificado como dado de demonstração. | Grupo |

## 9. Privacidade (critério CR02)

Nenhum campo do modelo guarda dado da população: não há posição, bairro escolhido, identificação, e-mail, telefone ou IP de quem usa o refúgio ou o app. Os dados pessoais são só os dos servidores do SEMASA, os mesmos da Tabela 3 da política de privacidade:

| Onde | Dado | Retenção |
|---|---|---|
| `usuario` | Nome e e-mail institucional (a senha fica no Supabase Auth, em hash) | Enquanto durar o vínculo do servidor (`ativo`) |
| `registro_acesso` | Usuário, data e hora, IP e resultado do acesso | 6 meses |

O endereço IP do mapa do app (OpenStreetMap) não passa pelo banco: fica com o terceiro (seção 3.1.6.9 da documentação).
