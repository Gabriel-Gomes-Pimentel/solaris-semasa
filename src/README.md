# Protótipos do Solaris: dashboard e app

Código dos dois protótipos do **Solaris**: o **dashboard** da prefeitura (gestão do SEMASA) e o **app** da população. Eles usam **dados simulados** e não têm backend nem MQTT. Os requisitos (RF) e as regras de negócio (RN) citados estão nas Seções 3.3.1 e 3.3.2 de [`document/documentacao.md`](../document/documentacao.md).

## Índice

Atalho: **[baixar o app para Android (.apk de teste)](#21-baixar-o-app-para-android)**.

- **[1. Visão geral](#1-visão-geral)**
  - [1.1 Links](#11-links)
  - [1.2 Decisões](#12-decisões)
- **[2. App da população](#2-app-da-população)**
  - [2.1 Baixar o app para Android](#21-baixar-o-app-para-android) — download do instalador de teste
  - [2.2 Telas do app](#22-telas-do-app)
  - [2.3 Localização e privacidade](#23-localização-e-privacidade)
  - [2.4 Gerar o instalador Android](#24-gerar-o-instalador-android)
- **[3. Dashboard da gestão](#3-dashboard-da-gestão)**
  - [3.1 Telas do dashboard](#31-telas-do-dashboard)
  - [3.2 Acesso de demonstração](#32-acesso-de-demonstração)
  - [3.3 Fluxos e vídeo do protótipo do dashboard](#33-fluxos-e-vídeo-do-protótipo-do-dashboard)
- **[4. Dados e regras](#4-dados-e-regras)**
  - [4.1 Contrato de dados](#41-contrato-de-dados)
  - [4.2 Regras compartilhadas](#42-regras-compartilhadas)
  - [4.3 Design tokens](#43-design-tokens)
  - [4.4 Banco de dados](#44-banco-de-dados)
- **[5. Desenvolvimento](#5-desenvolvimento)**
  - [5.1 Como rodar](#51-como-rodar)
  - [5.2 Stack](#52-stack)
  - [5.3 Estrutura](#53-estrutura)
  - [5.4 Testes](#54-testes)
  - [5.5 Convenções](#55-convenções)
- **[6. Acessibilidade](#6-acessibilidade)**
- **[7. Fora dos protótipos](#7-fora-dos-protótipos)**

## 1. Visão geral

### 1.1 Links

| Item | Link |
|---|---|
| Arquivo do Figma (páginas **App (Solaris)** e **Dashboard**) | [Abrir no Figma](https://www.figma.com/design/lizQkKEP0O4rI6byw5lk88/) |
| Protótipo navegável do app | [Abrir](https://www.figma.com/proto/lizQkKEP0O4rI6byw5lk88/Solaris?page-id=85%3A74&node-id=159-1190&starting-point-node-id=159-1190) |
| Protótipo navegável do dashboard | [Abrir](https://www.figma.com/proto/lizQkKEP0O4rI6byw5lk88/Solaris?page-id=3%3A31776&node-id=74-1666&starting-point-node-id=74-1666) |
| Instalador Android de teste (.apk) | [Baixar](#21-baixar-o-app-para-android), com os avisos de uso |
| Exportações das telas, ícones e vídeos dos fluxos | [`assets/design/`](../assets/design/) (os vídeos ficam no Git LFS: é preciso o `git-lfs` para baixá-los) |
| Tokens, estilos, componentes e estados | [`document/outros/prototipos/especificacoes.md`](../document/outros/prototipos/especificacoes.md) |
| Consistência entre app e dashboard | [`document/outros/prototipos/checklist-consistencia.md`](../document/outros/prototipos/checklist-consistencia.md) |
| Casos de teste e evidências | [`document/outros/evidencias/prototipo-web/casos-de-teste.md`](../document/outros/evidencias/prototipo-web/casos-de-teste.md) |

As outras páginas do Figma (versões anteriores) não valem como referência; a página **Leia-me** resume o estado final.

### 1.2 Decisões

1. **O app é complementar.** O display e os LEDs do refúgio continuam sendo a interface que não exige celular, cadastro nem aplicativo. O app ajuda a **achar** o refúgio mais próximo e a ver como ele está.
2. **A localização fica só no aparelho** (RN18): ordena a lista por distância e não é enviada, gravada, registrada em log nem colocada no endereço. Quem não quiser compartilhá-la escolhe o bairro.
3. **O app é um site que também pode ser instalado.** O instalador Android (.apk) é baixado direto do site e gerado com o **Capacitor**, a partir do mesmo código. O Electron foi descartado porque só empacota para computador.
4. **Nada do que o TAPI proíbe:** sem alerta oficial (os alertas são da Defesa Civil, RN06), sem dado pessoal de quem usa os refúgios e sem monitoramento individual.

## 2. App da população

### 2.1 Baixar o app para Android

O instalador de teste fica no Google Drive do grupo: **[Baixar o Solaris 1.2 (.apk)](https://drive.google.com/file/d/1U--Hc6vMPRofe43IIK7Vl_fx1MVmUgv-/view?usp=sharing)**. É o mesmo código deste repositório, já compilado, para dispensar o JDK e o Android SDK.

> **Atenção: esta ainda não é uma versão assinada para distribuição.** É um `.apk` de **depuração**, assinado só com a chave de depuração pública do Android. Serve apenas para **testar e avaliar o protótipo**. **Não repasse o arquivo, não o publique em loja nem em outro site, e baixe-o só pelo link acima**: como o instalador não vem de uma loja, o Android não tem como garantir de onde ele veio.
>
> O link está aberto a qualquer pessoa que o tenha (só leitura). Não o divulgue fora do grupo e de quem avalia o projeto.

**Como instalar** (Android 6.0 ou mais novo; **não funciona no iPhone**, onde o app se usa pelo navegador):

1. Abra o link no navegador do celular e baixe o arquivo `solaris-1.2-debug.apk`. O navegador pode avisar que um `.apk` pode ser perigoso: isso é esperado para instalador fora de loja; mantenha o download.
2. Abra o arquivo. Se o Android pedir, **permita a instalação de apps deste navegador** (ou do Drive) e volte.
3. O Play Protect pode avisar que o app não é reconhecido, porque ele não vem da Google Play. Escolha "Instalar mesmo assim".
4. Abra o Solaris pelo ícone. Para ver o funcionamento sem internet, ligue o modo avião e reabra o app. Depois do teste, tire a permissão de instalar apps do navegador.

O arquivo do Drive só é igual ao código do repositório até o código mudar; depois disso é preciso gerar e enviar de novo (seção 2.4).

> **O site oficial do app não foi publicado no MVP:** ele depende da hospedagem definitiva, que fica para depois da entrega. Por isso, **o Drive é o único lugar de download** do instalador. A tela "Instalar" do app e o "Compartilhar" (link, mensagem e QR code) usam um endereço de exemplo (`solaris.exemplo.invalid`) que não abre: servem para mostrar o fluxo, não para distribuir.

### 2.2 Telas do app

Persona principal: Dona Cida, que quer "uma cor e uma palavra" para entender na hora.

| Tela | O que faz | Regras |
|---|---|---|
| **Mapa e lista** | Refúgios no mapa e em lista por distância, com nível de conforto e status, e filtros "Funcionando agora" e de tipo. Há um mapa de calor | RN02, RN03, RN18 |
| **Localização e bairro** | Pergunta "Usar sua localização?"; sem ela, a pessoa escolhe o bairro | RN18 |
| **Detalhe do refúgio** | Nível com temperatura, umidade e hora da leitura, orientação curta, funcionamento e "Como chegar". Sem leitura atual (sem comunicação, sem dado recente, falha de sensor ou sem internet), não mostra nível nem temperatura e explica o motivo | RN02, RN04, RN05, RN06, RN11, RN17, RN20 |
| **Estados** | Carregando, lista vazia e sem internet (faixa "Sem internet" e nível não confirmado) | RN05, RN11, RN17, RN20 |
| **Sobre** | Privacidade, aviso de que não é alerta oficial e as luzes no refúgio | RN06, RN18 |
| **Instalar** (só no site) | Download do instalador Android, com os três passos e o aviso de que o arquivo só deve ser baixado do site oficial | RN06 |
| **Compartilhar** (só no app instalado, no lugar de "Instalar") | Copiar o link, enviar por mensagem e mostrar o QR code do link do site | RN18 |

O app instalado mostra a versão na tela Sobre. Divergências com o Figma: não há botões da Google Play e da App Store (fora do escopo), a frase de privacidade é a da seção 2.3 e as telas "Baixando" e "Solaris instalado" não existem, porque o download e a instalação são feitos pelo navegador e pelo Android.

### 2.3 Localização e privacidade

- A posição só é pedida **depois do "Permitir"** do app, lida uma vez, com precisão baixa, e arredondada para cerca de 100 m (`lerLocalizacao`). Falha, "Agora não" e navegador sem suporte levam à escolha do bairro, sem erro técnico.
- A posição fica **só na memória da tela**: não é enviada, gravada, registrada em log nem colocada no endereço (RN18). Um teste varre o código do app e falha se ele usar armazenamento, envio de dados, `console` ou `watchPosition`, **menos** no arquivo `dados/banco.ts` (a leitura dos refúgios no banco, seção 4.4), que tem um teste próprio: só `GET`, sem corpo e sem citar posição. É uma trava contra regressão: não enxerga o que o Leaflet pede por dentro.
- **O mapa não é 100% local:** o OpenStreetMap recebe o pedido das imagens da região em volta, então o servidor de mapas vê a área aproximada e o IP, mas não as coordenadas. Por isso as telas dizem "Sua posição não é enviada nem guardada" e não "nada sai do celular". O mesmo vale para o mapa do dashboard. Alternativa a avaliar: enquadrar o mapa só nos refúgios e desenhar o "Você" por cima.
- O link compartilhado é só o do site (`URL_DO_SITE`, ou `VITE_URL_DO_SITE` no build); nenhuma posição vai junto. Como o site não foi publicado no MVP, ele é um endereço de exemplo que não abre.

### 2.4 Gerar o instalador Android

O **Capacitor 7** põe o resultado do `npm run build` (a pasta `dist`) num projeto Android em `src/web/app/android/`. O app abre em tela cheia, sem a barra do navegador, e **funciona sem internet**: a estrutura e os dados simulados vão dentro do arquivo. Sem rede, o mapa perde as imagens do OpenStreetMap e a fonte cai para a do sistema.

**Requisitos:** JDK 21 e o Android SDK (plataforma 35 e build-tools 35.0.0), pelo Android Studio ou só pelas ferramentas de linha de comando, com `ANDROID_HOME` e `JAVA_HOME` apontando para eles (ou `sdk.dir` em `src/web/app/android/local.properties`, que não vai para o Git).

```bash
cd src/web
npm ci
npm run build -w @solaris/app          # compila o app para a pasta dist
cd app
npx cap sync android                   # copia o dist para o projeto Android
cd android
./gradlew assembleDebug                # no Windows: gradlew.bat assembleDebug
```

O arquivo sai em `src/web/app/android/app/build/outputs/apk/debug/app-debug.apk` (cerca de 5 MB). Para a página "Instalar" baixá-lo, ele precisa estar no mesmo site com o nome `solaris.apk` (por exemplo, em `src/web/app/public/`); isso só será possível quando o site for publicado, na Sprint 5. Até lá, o download é pelo Drive (seção 2.1). O `.apk` **não é versionado** no Git.

- **Detecção do app instalado:** `estaInstalado()` (em `src/web/app/src/instalacao.ts`) usa `Capacitor.isNativePlatform()`. Para ver no navegador as telas do app instalado, gere o build com `VITE_APP_INSTALADO=1`.
- **Assinatura para distribuir:** o `.apk` de debug só serve para testar. Para distribuir é preciso um de **release**, assinado com uma chave do grupo: gerar o *keystore* com `keytool -genkeypair -v -keystore solaris.jks -alias solaris -keyalg RSA -keysize 2048 -validity 10000`, configurar o `signingConfigs` em `android/app/build.gradle` com a senha em variável de ambiente e rodar `./gradlew assembleRelease`. **O keystore e as senhas nunca vão para o Git**; sem a chave não há como atualizar o app instalado.
- **`appId`:** `br.edu.inteli.solaris` (em `capacitor.config.ts`); não deve mudar depois que houver gente com o app instalado.
- **Permissões** (`AndroidManifest.xml`): internet, estado da rede (sem ela o WebView nunca avisa que ficou sem internet) e localização aproximada e precisa (o Android 11 ou anterior exige as duas para o WebView; o app pede só depois do "Permitir"). `allowBackup` está desligado.
- **Fora do escopo:** publicar na Google Play e na App Store, e o app para iPhone (exigiria um Mac com Xcode e conta paga da Apple).

## 3. Dashboard da gestão

### 3.1 Telas do dashboard

Personas: Alice Nunes, gestora ambiental, e Willy Moussa, técnico de manutenção urbana. As rotas usam o `#` do endereço (`#/refugios`, `#/historico/<id>`...).

| Tela | O que faz | Regras |
|---|---|---|
| **Acesso** | Login, erro de credencial, sessão expirada e acesso negado | RF014, RN12 |
| **Visão geral** | **Maquete 3D** da cidade em tela cheia: cada refúgio como a **logo do Solaris deitada no chão**, com o sol dela subindo em coluna pela temperatura, Santo André contornado, céu e cores conforme a hora, ou as **zonas de calor** pintadas no chão, sombras estimadas, a lista do mais quente ao mais fresco e a régua para rever as horas do dia. A ficha, a lista, a régua e a legenda se recolhem uma a uma ou todas de uma vez, e a **tela cheia** deixa só o mapa, sem o menu (sai pelo botão ou pelo Esc). Onde o computador não aguenta, abre a **versão leve** em 2D. No automático, o painel confere WebGL 2, uso da placa de vídeo, um teste de desenho, memória, processador e o pedido de menos movimento; a escolha à mão fica em Configurações | RF015, RF018, RN05, RN06, RN11, RN17 |
| **Refúgios** (`#/refugios`) | Lista, mapa e mapa de calor, com Santo André contornado e em destaque (limite montado dos bairros do IBGE) e uma bolinha por refúgio, com o desenho do nível e o nome ao apontar; busca e filtros de nível, bairro e status; detalhe com leitura agora, gráfico do dia, dispositivo e chamado | RF015, RN02, RN05, RN11, RN17 |
| **Histórico** (`#/historico`) | Temperatura ou umidade por refúgio, com período de 24 h, 7 dias, 30 dias ou datas; a falha de sensor aparece como lacuna, fora das médias; ocorrências; exportação do período em CSV | RF016, RF017, RN08, RN09, RN10, RN16 |
| **Dispositivos** (`#/dispositivos`) | Status, bateria e sinal, com os que têm problema em destaque; detalhe com sensores e credencial (rotacionar e revogar a chave, só administração; a chave nunca aparece inteira) | RF012, RF018, RF019, RN11, RN21 |
| **Manutenção** (`#/manutencao`) | Chamados por prioridade (calculada: alta se sem comunicação ou falha de sensor, média com bateria abaixo de 20%) e exportação em CSV, sem a chave | RF019, RN17 |
| **Relatório** (`#/relatorio`) | Um dia, uma semana ou um mês, comparado com o período anterior: temperatura, umidade, horas fora do conforto e diferença para a rua, no conjunto e por refúgio; o que funciona, onde melhorar e os bairros sem refúgio por perto (Censo 2022, com arborização); exporta em CSV e em PDF pela impressão. Não faz previsão. Fontes e limites em [`levantamento-dados-investimento.md`](../document/outros/levantamento-dados-investimento.md) | RN02, RN06, RN08 |
| **Cadastro** (`#/cadastro`, só administração) | Cadastra refúgio e dispositivo: o **CEP ou o endereço** preenchem rua, bairro e coordenadas (ViaCEP e Photon), a pessoa completa número e complemento e pode ajustar o pino; o bairro precisa ser um dos que estão no banco; valida o código `RC-00` único, as coordenadas dentro de Santo André e o vínculo de um dispositivo por refúgio. Com o banco ligado, grava no banco; sem ele, **só na sessão do navegador** (`sessionStorage`) | RF011, RF012, RN07, RN12 |
| **Usuários** (`#/usuarios`, só administração, só com o banco) | Lista com busca, e páginas para cadastrar (`/novo`) e editar (`/<id>`) nome, e-mail e perfil; exclui contas de consulta, com confirmação. **Conta de administração não pode ser excluída** e nela só o nome muda | RF014, RN12 |
| **Perfil** (`#/configuracoes`) | Aparência (tema claro, escuro ou o do sistema, que é o padrão) e tela inicial e desempenho, guardados só no navegador; nome, e-mail institucional (só leitura) e troca de senha simulada, só com os dados da LGPD | RF014, RN12 |

Regras que valem em todas as telas: **só há nível com leitura atual**; leitura com mais de 2× o intervalo de envio é "desatualizada" e some a temperatura atual; **falha de sensor** é o estado atual, sem nível e sem temperatura; "em manutenção" é a situação do cadastro, não um status.

### 3.2 Acesso de demonstração

Sem as variáveis do banco no `.env` do dashboard (seção 4.4), o acesso é uma **simulação**: não há servidor, senha real nem dado pessoal. Com elas, o login é o **Supabase Auth**: a administração cadastra os usuários na tela **Usuários** e cada um troca a própria senha em **Configurações do perfil**. Sem sessão, nenhuma tela interna abre.

| E-mail | Perfil | O que vê |
|---|---|---|
| `alice.nunes@exemplo.invalid` | Administração | Tudo, inclusive o cadastro |
| `willy.moussa@exemplo.invalid` | Consulta | Leituras, históricos e estados; **não** vê o cadastro |

A senha das duas é `solaris-demo`: **pública de propósito**, igual para todos e não protege nada (fica em `src/web/dashboard/src/acesso/autenticacao.ts`). A sessão dura 30 minutos sem uso e fica no `sessionStorage` (só id, nome, perfil e validade). Para ver a sessão expirada sem esperar: `http://localhost:5173/#/entrar?motivo=sessao-expirada`.

### 3.3 Fluxos e vídeo do protótipo do dashboard

O protótipo do Figma tem pontos de início para os fluxos principais e de exceção (modo Apresentar). Abra os links em um computador:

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

O vídeo [`assets/design/videos/dashboard-fluxo.mp4`](../assets/design/videos/dashboard-fluxo.mp4) mostra, em cerca de 2 minutos, o login, a visão geral, os refúgios com problema, o detalhe e o histórico, o cadastro de um dispositivo e os fluxos de exceção. Ele fica no Git LFS (`*.mp4`): é preciso ter o `git-lfs` instalado para baixá-lo junto com o repositório.

## 4. Dados e regras

### 4.1 Contrato de dados

Os nomes dos campos são os mesmos nos dois protótipos e **nenhum campo é dado pessoal**. Os dados simulados ficam em `src/web/compartilhado/src/dados/` e são **gerados** por `npm run dados` (determinístico; não edite os JSON à mão).

| Entidade | Campos principais |
|---|---|
| **Refúgio** | `id`, `nome`, `tipo` (`aberto`/`fechado`), `bairro`, `latitude`, `longitude`, `funcionamento` (`"24h"` ou dias e horários), `leitura`; no dashboard também `endereco`, `responsavel` (sempre um setor) e `comodidades` |
| **Leitura** | `temperatura_c` e `umidade_pct` (nulos na falha de sensor, RN08 e RN09), `coletada_em` (ISO 8601 com fuso), `estado_operacional` (`em_operacao`/`falha_sensor`), `temperatura_rua_c` (só no dashboard) |
| **Dispositivo** (dashboard) | `id` (`RC-01`), `refugio_id` (um dispositivo por refúgio, RN07), `situacao`, `intervalo_envio_s`, `bateria_pct`, `sinal_wifi_dbm`, `firmware`, `proxima_manutencao` e `chave_final` (só o final mascarado, como `•••• 4F2A`: a chave inteira não existe nos dados, RF012 e RN21) |
| **Chamado** (dashboard) | `id`, `dispositivo_id`, `componente`, `diagnostico`, `aberto_em`, `prazo` e `equipe` (os dois últimos podem ser nulos) |
| **Histórico** (dashboard) | Leituras por refúgio, em ordem cronológica (RN10) |
| **Usuário** (dashboard) | `id`, `nome` fictício, `email` em `exemplo.invalid` e `perfil` (`consulta`/`administracao`); sem foto, telefone, cargo, setor nem senha em claro |

**Valores calculados** (não são guardados):

- **`nivel`** (RN02, só com leitura válida): `grave` com temperatura ≥ 32 °C ou umidade < 30%; `atencao` com temperatura ≥ 29 °C ou umidade < 40%; `confortavel` nos demais casos; nulo na falha de sensor. Os limites são provisórios, até a validação do SEMASA.
- **`desatualizada`** (RN05): a diferença entre o instante atual e `coletada_em` é maior que 2× `intervalo_envio_s`.
- **`status`** (RN11): `online`, `falha_sensor` (leitura recente que informa falha) ou `sem_comunicacao` (passou de 2× o intervalo sem leitura).
- **`distancia_km`** (só no app): calculada no aparelho a partir da posição ou do bairro.

Para o resultado não mudar com o relógio, os protótipos usam um **instante atual simulado fixo**: 29/10/2026, 14:35 (`AGORA`). Os 14 refúgios simulados cobrem os três níveis, os três status, leitura desatualizada, falha de sensor e dispositivo em manutenção; os locais e as coordenadas (em volta do centro de Santo André) são fictícios.

### 4.2 Regras compartilhadas

Em `src/web/compartilhado/src/regras.ts`. Todas recebem o instante atual como parâmetro, então o resultado não muda com o relógio.

| Função | O que faz | Regra |
|---|---|---|
| `calcularNivel(leitura)` | Nível `grave`, `atencao` ou `confortavel`; nulo sem leitura ou com falha | RN02, RN17 |
| `leituraDesatualizada(leitura, intervalo, agora)` | Mais de 2× o intervalo sem nova mensagem (exatamente 2× ainda é atual) | RN05 |
| `calcularStatus(leitura, dispositivo, agora)` | `online`, `sem_comunicacao` ou `falha_sensor` | RN11 |
| `distanciaKm(a, b)` | Distância em km com uma casa, calculada no aparelho | RN18 |
| `abertoAgora(funcionamento, agora)` | Se o refúgio está aberto (horário de Brasília); base do filtro "Funcionando agora" | |
| `posicaoDoBairro(nome)` | Acha o bairro em `BAIRROS` (sem ligar para acento); o centro dele vira a posição | RN18 |
| `posicaoDoAparelho(lat, lng)` | Valida e arredonda a posição lida para 3 casas; `null` se inválida | RN18 |
| `lerLocalizacao(navigator.geolocation)` | Leitura única, precisão baixa; devolve a posição ou `null` em qualquer falha, sem registrar o erro | RN18 |
| `pontosDeCalor(linhas)` | Refúgios com leitura atual, que alimentam o mapa de calor | RN17 |
| `ROTULO_NIVEL`, `ROTULO_STATUS` | Os mesmos nomes nas duas interfaces | RN02, RN11 |

`BAIRROS` (`src/web/compartilhado/src/bairros.ts`) é a lista fixa de bairros de Santo André com o centro aproximado de cada um; todo bairro dos dados simulados precisa estar nela.

### 4.3 Design tokens

- **Fonte única:** `src/web/compartilhado/src/tokens.ts`, com os nomes do Figma. O `tokens.css` (uma variável por token e uma classe por estilo de texto) é **gerado** por `npm run tokens`: não o edite à mão (o teste falha se estiver diferente).
- **Nomes:** `--painel-cor-grave`, `--painel-espaco-4` (dashboard); `--app-cor-conf`, `--app-esp-4`, `--app-alvo-toque` (app). Classes de texto: `.painel-texto-corpo`, `.app-texto-titulo`.
- **As fontes do código diferem das do Figma:** o app usa Atkinson Hyperlegible Next (feita para leitura difícil, como ao sol). O Figma tem DM Sans, Fraunces e Bricolage Grotesque. No app, tamanhos, alturas de linha, cores e medidas são os do Figma.
- **O dashboard tem visual próprio, feito direto no código** (card #276), sem passar pelo Figma: mantém as cores dos tokens `--painel-*` e, em `dashboard/src/tema.css`, muda formas (cantos tirados da folha da logo), fontes (Fraunces nos títulos e no nome, Bricolage Grotesque no resto) e movimento. A logo em vetor, que se forma na abertura e nas telas, está em `dashboard/src/marca/`. As animações seguem o "reduzir movimento" do sistema; nesse caso o menu oferece um botão para ligá-las naquele navegador. O tema escuro fica em `dashboard/src/escuro.css` e a impressão sai sempre clara. Um teste confere o contraste dos dois temas. Capturas de antes e depois em [`redesenho/`](../document/outros/evidencias/prototipo-web/redesenho/).
- O app e o dashboard têm estilos visuais próprios: os nomes dos níveis e dos status são iguais, os valores de cor não.

### 4.4 Banco de dados

**Decisão:** PostgreSQL, hospedado no **Supabase (plano gratuito)** durante o MVP. A hospedagem definitiva fica para depois da entrega do MVP. Os motivos, as alternativas, os riscos do plano gratuito e as regras de acesso estão em [`banco-e-acesso.md`](../document/outros/banco-e-acesso.md). Só o arquivo de acesso (`acesso.sql`) e o de operações (`operacoes.sql`) dependem do Supabase.

**Modelo e dicionário de dados** (campo a campo, com tipo, obrigatoriedade, regra e a RN de origem: [`modelo-de-dados.md`](../document/outros/modelo-de-dados.md), seção 2):

| Tabela | O que guarda | Dado pessoal? |
|---|---|:---:|
| `bairro` | Os 105 bairros (os 16 dos protótipos e os do IBGE) e o centro de cada um | Não |
| `refugio` | Nome, tipo, bairro, endereço, coordenadas e funcionamento | Não |
| `dispositivo` | Um por refúgio: situação, intervalo de envio, firmware | Não |
| `credencial_dispositivo` | **Só o hash** da chave do dispositivo (e o final, gerado do hash) | Não |
| `leitura` | Temperatura, umidade, estado e hora de cada leitura | Não |
| `chamado` | Chamados de manutenção | Não |
| `usuario` | Servidores com acesso ao painel: nome, e-mail institucional, perfil | **Sim** |
| `registro_acesso` | Acessos ao painel (data, IP, resultado), retenção de 6 meses | **Sim** |
| `configuracao` | Uma linha: o "agora simulado" dos dados de demonstração | Não |

A senha dos servidores **não está em nenhuma tabela**: fica no Supabase Auth, em hash. O app só lê a visão pública `refugio_publico`; o dashboard lê uma visão por tela (`refugio_painel`, `historico_refugio`, `dispositivo_painel`, `manutencao_painel`), só com cadastro ativo.

**Como subir o banco** (detalhes, erros comuns e o passo a passo completo em [`banco/README.md`](banco/README.md)):

```bash
cd src/banco
npm install
cp .env.example .env        # preencha DATABASE_URL (Session pooler) e DATABASE_CA (certificado do Supabase)
npm run criar               # esquema, visões, acesso e operações
npm run carregar            # carga inicial: a partir dos dados simulados dos protótipos
npm run criar-usuario -- alice.nunes@exemplo.invalid   # o primeiro administrador (pede a senha, sem mostrá-la)
npm run testar              # 318 casos; e npm run testar:carga (88 casos)
```

Depois, desligue o "Allow new users to sign up" no painel do Supabase e **ligue o app e o dashboard**: em `src/web/app/` e `src/web/dashboard/`, copie o `.env.example` para `.env` e preencha `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY` (a chave **pública**; a secreta nunca vai para o navegador). Sem essas duas variáveis, os dois protótipos seguem com os dados simulados.

**O que está ligado e o que falta:**

| | Situação |
|---|---|
| Dashboard (visão geral, refúgios, histórico, relatório, dispositivos, manutenção, cadastro, usuários) | Ligado ao banco (#160) |
| App (lista, mapa e detalhe) | Ligado ao banco, só leitura, sem a posição na requisição (#161) |
| Recebimento das leituras por MQTT | Feito no servidor `src/servidor` (broker que confere a chave de cada dispositivo no banco), **ainda não hospedado** e não testado com um ESP32 de verdade |
| Entrega da chave do dispositivo | O dashboard a mostra **uma única vez**, ao gerar, com botão de copiar |
| `registro_acesso` e a limpeza dos 6 meses | **Falta**: nada preenche a tabela |
| Perfil de produção, backup e hospedagem definitiva | **Falta** (plano gratuito: 500 MB, pausa após 1 semana sem uso, sem backup automático) |

## 5. Desenvolvimento

### 5.1 Como rodar

**Requisitos:** [Node.js](https://nodejs.org) 20.19 ou mais novo e o npm. Os protótipos não precisam de backend nem de internet, a menos que sejam ligados ao banco (seção 4.4); só as fontes e os mapas vêm da internet; sem ela, o mapa fica na cor de fundo, a maquete dá lugar à versão leve e a lista funciona igual).

```bash
cd src/web
npm install          # só na primeira vez
npm run dashboard    # http://localhost:5173
npm run app          # http://localhost:5174
```

| Comando (dentro de `src/web/`) | O que faz |
|---|---|
| `npm run dashboard` / `npm run app` | Abre o protótipo (portas fixas 5173 e 5174; podem rodar juntos) |
| `npm test` | Roda os testes dos três pacotes (seção 5.4) |
| `npm run tipos` | Confere os tipos do TypeScript nos três pacotes |
| `npm run build` | Gera a versão de produção em `dashboard/dist/` e `app/dist/` (ignoradas pelo Git) |
| `npm run tokens` | Gera `tokens.css` a partir de `tokens.ts` |
| `npm run dados` | Gera os dados simulados |

Para abrir o app no celular, com os dois na mesma rede: `npm run app -- --host` e abra o endereço "Network". Se aparecer *"Port 5173 is already in use"*, já há um dashboard aberto: a porta é fixa de propósito.

### 5.2 Stack

| Tecnologia | Para quê |
|---|---|
| Node.js e npm workspaces | Três pacotes (`compartilhado`, `dashboard`, `app`) com um só `npm install`; o código comum fica em um lugar só |
| Vite, React 18 e TypeScript | Servidor, build e telas; o TypeScript acusa um campo errado do contrato |
| CSS puro com variáveis | Os tokens do Figma viram variáveis CSS, sem biblioteca de componentes |
| Leaflet e react-leaflet 4 | Mapas com imagens do OpenStreetMap (sem chave nem servidor). Para uso real, trocar por um provedor contratado |
| Capacitor 7 | Embrulha o app como instalador Android (seção 2.4) |
| `qrcode-generator` | QR code do link do site, desenhado em SVG |
| framer-motion | Animações do dashboard (menu, botões e erro de login) |
| MapLibre GL JS 6 e [OpenFreeMap](https://openfreemap.org) | Maquete 3D do dashboard, baixada só quando aparece; dados do OpenStreetMap, sem chave (termos do serviço ainda não conferidos) |
| [ViaCEP](https://viacep.com.br) e [Photon](https://photon.komoot.io) | Busca de endereço no cadastro: CEP, sugestões e coordenadas (OpenStreetMap), sem chave. Só o texto buscado sai do navegador. Serviços públicos sem garantia, com limite de uso (termos do ViaCEP não conferidos) |
| Vitest e `tsx` | Testes e scripts em TypeScript (tokens e dados) |

### 5.3 Estrutura

```text
src/
  README.md             este guia
  firmware/             parte do dispositivo; não faz parte dos protótipos
  banco/                banco de dados PostgreSQL no Supabase: scripts SQL (ver o README da pasta)
  servidor/             servidor Node: broker MQTT dos dispositivos e criação de usuários (ver o README da pasta)
  web/                  protótipos web (rode os comandos desta pasta)
    package.json          scripts e lista dos pacotes (workspaces)
    package-lock.json     versões exatas das dependências (fica no Git)
    tsconfig.base.json    configuração do TypeScript, herdada pelos três pacotes
    compartilhado/        pacote @solaris/compartilhado: o que os dois protótipos usam
      src/tipos.ts          tipos do contrato de dados
      src/regras.ts         nível, status, desatualizada, distância e funcionamento
      src/localizacao.ts    leitura da localização no aparelho (RN18)
      src/bairros.ts        bairros de Santo André
      src/calor.ts          cálculo do mapa de calor (a camada do Leaflet fica em calorLeaflet.ts)
      src/tokens.ts         design tokens (fonte única); tokens.css é gerado
      src/dados/            dados simulados em JSON (gerados)
    dashboard/            protótipo do dashboard, porta 5173 (acesso, refugios, historico, dispositivos, manutencao, cadastro, usuarios, perfil, dados = ligação ao banco)
    app/                  protótipo do app, porta 5174
      capacitor.config.ts   configuração do Capacitor
      android/              projeto Android gerado pelo Capacitor
      src/componentes/      telas do app (lista, mapa, detalhe, localização, Sobre, Instalar, Compartilhar)
      src/instalacao.ts     detecção do app instalado, link do site e nome do .apk
```

As telas **só importam** de `@solaris/compartilhado` (o dashboard não importa do app, nem o contrário). Regras de negócio ficam em `regras.ts`, nunca dentro de uma tela, e **nada de cor, espaçamento ou fonte solta** no CSS: use os tokens.

### 5.4 Testes

`npm test` roda os testes dos três pacotes:

| Pacote | Testes | O que cobre |
|---|---|---|
| `compartilhado` | 70 | Limites de cada nível, o limite exato de 2× o intervalo, os três status, distância, filtros, bairros, a leitura da localização (e a varredura de privacidade do app), o mapa de calor, os dados simulados (cobertura, contrato, ausência de dado pessoal) e os tokens |
| `app` | 27 | Instalação e compartilhamento, texto do detalhe em cada situação e casos de teste CT-A01 a CT-A11 |
| `dashboard` | 73 | Acesso, refúgios, histórico, dispositivos, manutenção, cadastro, perfil e casos de teste CT-D01 a CT-D12 |

Para uma regra nova, escreva o teste ao lado, com um caso feliz e um de borda. Os casos CT estão descritos em [`casos-de-teste.md`](../document/outros/evidencias/prototipo-web/casos-de-teste.md).

### 5.5 Convenções

- **Nomes descritivos em português**, iguais aos do contrato de dados (`temperatura_c`, `coletada_em`).
- **Comentário em cada função e tipo**: o que faz e, quando existe, a regra (RN02, RN05, RN11…) de onde vem.
- **TypeScript estrito**; **o instante atual é parâmetro**, nunca `new Date()` dentro de uma regra; **datas em ISO 8601 com fuso**.
- **Movimento suave e opcional:** a entrada dos textos e das linhas é CSS puro (animar texto por JavaScript fazia o bloco piscar); o framer-motion fica só no menu, nos botões e no erro de login. Quem pede "reduzir movimento" no sistema fica só com fades.
- Nenhuma chave, senha ou dado pessoal real no código, nos dados ou nos testes.

## 6. Acessibilidade

Conferida nos dois protótipos com a fórmula de contraste do WCAG 2.1 (AA: 4,5:1 para texto normal e 3:1 para texto grande).

- **Contraste:** nenhum texto ou selo abaixo do AA. O laranja do sol só serve para barras; texto laranja usa o token `sol-texto` (#A86400, 4,7:1).
- **Tamanho e toque:** mínimo de 14 px no app (16 px no texto principal) e alvo de toque de pelo menos 48 px.
- **Cor nunca é a única pista:** o nível tem cor, palavra e ícone.
- **Teclado e foco:** anel de foco de 3 px afastado 3 px, ordem de Tab lógica, "Pular para o conteúdo" e Esc fecha diálogos devolvendo o foco. O título de cada tela nova recebe o foco ao abrir.
- **Leitor de tela:** botões, campos e links do painel têm papel e nome.
- **Pendente:** ícone do nível dentro do pino do mapa, texto alternativo do mapa, textos de 12 px do painel, ordem de foco de algumas telas do painel e teste com leitor de tela (TalkBack e NVDA) e com pessoas idosas.

## 7. Fora dos protótipos

- **Fora dos protótipos:** MQTT (o recebimento das leituras reais); alertas oficiais e notificações; dado pessoal de quem usa os refúgios; Google Play, App Store e iOS.
- **Dados:** os locais dos refúgios são fictícios (serão definidos pelo município). Sem o banco, o cadastro grava só na sessão do navegador e não chega ao app; com o banco, ele é gravado e o app o mostra.
- **Offline:** sem o banco, o "último dado salvo" do app instalado é o dos dados simulados que vão dentro do arquivo. Com o banco, o app guarda no aparelho a última resposta (sem a posição) e a mostra como não confirmada. O `.apk` 1.2 (seção 2.1) foi gerado com o `.env` e usa o banco; sem esse arquivo, a compilação sai só com os dados simulados.
- **A validar com o SEMASA:** os limites dos níveis, o texto de orientação do nível grave (cita o 192) e as 3 horas que separam "Sem comunicação" de "Sem dado recente" no app.
- **Site oficial:** não foi publicado no MVP; depende da hospedagem definitiva, que fica para depois da entrega. Por isso o link, o QR code e a mensagem do "Compartilhar" usam um endereço de exemplo que não abre, e a página "Instalar" não consegue entregar o `.apk` (o download é pelo Drive, seção 2.1).
- **Para distribuir o app:** gerar o `.apk` de release (seção 2.4), publicar o site e definir o endereço real no build (`VITE_URL_DO_SITE`).
