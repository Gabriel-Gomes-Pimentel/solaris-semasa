# Protótipos do Solaris: dashboard e app

Este arquivo registra o escopo, as telas e o contrato de dados dos dois protótipos da Sprint 2 do **Solaris**: o **dashboard** da prefeitura e o **app** da população. Ele é a base comum do design (Figma) e do código, e vale para as duas pessoas que trabalham nos dois protótipos.

Os dois protótipos usam **dados simulados** e não têm backend nem MQTT, que ficam para a Sprint 3. Os requisitos e as regras citados estão nas Seções 3.3.1 e 3.3.2 de [`document/documentacao.md`](../document/documentacao.md).

## Índice

Atalho: **[baixar o app para Android (.apk de teste)](#21-baixar-o-app-para-android)**.

- **[1. Visão geral](#1-visão-geral)**
  - [1.1 Escopo e links](#11-escopo-e-links)
  - [1.2 Decisões](#12-decisões)
  - [1.3 Fora dos protótipos](#13-fora-dos-protótipos)
- **[2. App da população](#2-app-da-população)**
  - [2.1 Baixar o app para Android](#21-baixar-o-app-para-android) — download do instalador de teste
  - [2.2 Telas do app](#22-telas-do-app)
  - [2.3 Localização no aparelho](#23-localização-no-aparelho)
  - [2.4 App instalado no Android](#24-app-instalado-no-android)
- **[3. Dashboard da gestão do SEMASA](#3-dashboard-da-gestão-do-semasa)**
  - [3.1 Telas do dashboard](#31-telas-do-dashboard)
  - [3.2 Fluxos e vídeo](#32-fluxos-e-vídeo)
  - [3.3 Login e perfis](#33-login-e-perfis)
  - [3.4 Refúgios](#34-refúgios)
  - [3.5 Histórico](#35-histórico)
  - [3.6 Dispositivos, manutenção, cadastro e perfil](#36-dispositivos-manutenção-cadastro-e-perfil)
- **[4. Dados e regras compartilhadas](#4-dados-e-regras-compartilhadas)**
  - [4.1 Contrato de dados](#41-contrato-de-dados)
  - [4.2 Dados simulados](#42-dados-simulados)
  - [4.3 Regras compartilhadas](#43-regras-compartilhadas)
  - [4.4 Design tokens](#44-design-tokens)
- **[5. Desenvolvimento](#5-desenvolvimento)**
  - [5.1 Como rodar](#51-como-rodar)
  - [5.2 Stack](#52-stack)
  - [5.3 Estrutura](#53-estrutura)
  - [5.4 Testes](#54-testes)
  - [5.5 Convenções do código](#55-convenções-do-código)
- **[6. Acessibilidade dos protótipos (card #68)](#6-acessibilidade-dos-protótipos-card-68)**
  - [6.1 O que foi ajustado](#61-o-que-foi-ajustado)
  - [6.2 Fica para a Sprint 3](#62-fica-para-a-sprint-3)
- **[7. Situação e pendências](#7-situação-e-pendências)**
  - [7.1 Situação atual](#71-situação-atual)
  - [7.2 Pendências](#72-pendências)

## 1. Visão geral

### 1.1 Escopo e links

| Item | Link |
|---|---|
| Arquivo do Figma (páginas **App (Solaris)** e **Dashboard**) | [Abrir no Figma](https://www.figma.com/design/lizQkKEP0O4rI6byw5lk88/) |
| Protótipo navegável do app | [Abrir o protótipo](https://www.figma.com/proto/lizQkKEP0O4rI6byw5lk88/Solaris?page-id=85%3A74&node-id=159-1190&starting-point-node-id=159-1190) (página App (Solaris); começa em "Primeiro acesso: pedir localização") |
| Protótipo navegável do dashboard | [Abrir o protótipo](https://www.figma.com/proto/lizQkKEP0O4rI6byw5lk88/Solaris?page-id=3%3A31776&node-id=74-1666&starting-point-node-id=74-1666) (página Dashboard) |
| Exportações das telas | `assets/prototipos/` (PNGs das telas, [`icones/`](../assets/prototipos/icones/) do app e os vídeos dos fluxos) |
| Instalador Android de teste (.apk, no Google Drive) | [Baixar](#21-baixar-o-app-para-android), com os avisos de uso |
| Checklist de consistência entre app e dashboard | [`assets/prototipos/checklist-consistencia.md`](../assets/prototipos/checklist-consistencia.md) |
| Especificações para o desenvolvimento (tokens, estilos, componentes e estados) | [`assets/prototipos/especificacoes.md`](../assets/prototipos/especificacoes.md) |

A página **Leia-me** do Figma resume o estado final. As páginas **Arquivo — App (versão azul)**, **Arquivo — App (DS)** e **Arquivo — Dashboard (Solaris 1440)** guardam versões anteriores e não valem como referência.

### 1.2 Decisões

1. **O app é complementar.** A sinalização no próprio refúgio (display e LEDs) continua sendo a interface que não exige celular, cadastro nem aplicativo. O app ajuda a **achar** o refúgio mais próximo e a ver como ele está.
2. **A localização da pessoa fica só no aparelho.** Ela é usada para ordenar os refúgios por distância e não é enviada, gravada, registrada em log nem colocada no endereço da página (RN18). Quem não quiser compartilhar a localização escolhe o bairro à mão.
3. **O app é um site que também pode ser instalado.** A pessoa usa pelo navegador e, se quiser, instala: por um instalador Android baixado direto do site. **Google Play e App Store ficam fora do escopo do projeto**, por se tratar de um MVP: não há botão de loja. Quando o app está instalado, o lugar do botão de instalar passa a ser "Compartilhar". O instalador de teste e como instalá-lo estão na seção 2.1.
   - **Como o instalador Android (.apk) é gerado:** com o **Capacitor**, que embrulha o app web num projeto Android compilado no Android Studio, e funciona com dados locais, sem servidor. O **Electron não serve** para isso, porque só empacota para computador (Windows, macOS e Linux).
   - **Requisitos para compilar:** JDK 21 e o Android SDK (plataforma 35 e build-tools 35.0.0), que o Android Studio instala, ou só as ferramentas de linha de comando; e, para um instalador que seja publicado, uma chave de assinatura do pacote (ver a seção 2.4). O Capacitor 7 funciona com o Node 20.19 ou mais novo, como o resto do código.
   - **Segurança:** como o .apk vem de fora das lojas, a página de instalação avisa que o arquivo só deve ser baixado do site oficial.
   - **Lojas e iOS (fora do escopo):** publicar na Google Play e na App Store, e gerar o app para iPhone, não fazem parte do MVP. No iPhone, quem quiser usa o app pelo navegador.
4. **Nada do que o TAPI proíbe entra nos protótipos:** sem alerta oficial (os alertas são da Defesa Civil, RN06), sem dado pessoal de quem usa os refúgios, sem monitoramento individual e sem localização em ambientes internos.
5. **A stack e o comando para rodar** estão nas seções 5.1 e 5.2: aplicativo web (Vite, React e TypeScript) com dados simulados, um comando por protótipo.

### 1.3 Fora dos protótipos

- Cadastro de usuários do dashboard (RN12): fica para a Sprint 3.
- Backend, banco de dados, MQTT e autenticação real: Sprint 3.
- Alertas oficiais, notificações e qualquer dado pessoal de quem usa os refúgios.
- Foto, telefone, cargo, setor e preferências no perfil do painel: o perfil tem só nome, e-mail institucional e senha, os dados da Tabela 3 da LGPD.
- Troca de perfil dentro do protótipo: a tela "Você não tem acesso a esta área" (perfil de consulta tentando cadastrar) é um fluxo de exceção com ponto de início próprio.
- Ícones do dashboard em SVG: não foram exportados em lote; use o Dev Mode do Figma (ver `assets/prototipos/especificacoes.md`).
- Dados reais de refúgios: os locais ainda serão definidos pelo município, então os protótipos usam locais fictícios.

## 2. App da população

### 2.1 Baixar o app para Android

O instalador de teste do app Android fica no Google Drive do grupo. Leia os avisos antes de instalar.

**Para quem só quer ver o app no celular, sem compilar nada:** [Baixar o Solaris 1.0 (.apk), no Google Drive](https://drive.google.com/file/d/1ehXnhriVjh2rooV3ZTBzN7WqwDAg7DUH/view?usp=sharing). É o mesmo código deste repositório, já compilado, para dispensar o JDK e o Android SDK.

> **Atenção: esta ainda não é uma versão assinada para distribuição.** É um `.apk` de **depuração**, assinado só com a chave de depuração pública do Android (a que qualquer ferramenta do Android gera). Serve apenas para **testar e avaliar o protótipo**. **Não repasse o arquivo, não o publique em loja nem em outro site, e baixe-o só pelo link acima**: como o instalador não vem de uma loja, o Android não tem como garantir de onde ele veio.
>
> O link está aberto a qualquer pessoa que o tenha (só leitura). Não o divulgue fora do grupo e de quem avalia o projeto.

**Como instalar** (Android 6.0 ou mais novo; **não funciona no iPhone**, onde o app se usa pelo navegador):

1. Abra o link no navegador do celular e baixe o arquivo `solaris-1.0-debug.apk`. O navegador pode avisar que um `.apk` pode ser perigoso: isso é esperado para qualquer instalador fora de loja, e a opção é manter o download.
2. Abra o arquivo baixado. Se o Android pedir, **permita a instalação de apps deste navegador** (ou do Drive) e volte.
3. O Play Protect pode avisar que o app não é reconhecido ou que não foi verificado, porque ele não vem da Google Play. Escolha "Instalar mesmo assim" (ou "Mais detalhes" e depois instalar).
4. Abra o Solaris pelo ícone. Para ver o funcionamento sem internet, ligue o modo avião e reabra o app. Depois do teste, tire a permissão de instalar apps do navegador, nas configurações do Android.

O app usa só os dados simulados do protótipo e **não envia nem guarda a sua posição**; a localização só é pedida depois do "Permitir" do app, com precisão baixa. Se o código do repositório mudar, o arquivo do Drive deixa de ser igual a ele até ser gerado e enviado de novo (passos na seção 2.4).

### 2.2 Telas do app

Persona principal: Dona Cida, aposentada de 68 anos, letramento digital de nível 2 de 5, que quer "uma cor e uma palavra" para entender na hora.

| Tela | Objetivo | Origem |
|---|---|---|
| A1. Mapa e lista de refúgios próximos | Mostrar os refúgios no mapa e em uma lista por distância, com o nível de conforto e o status de cada um, e filtros "Funcionando agora" (ligado ao abrir) e de tipo ("Ao ar livre" ou "Local fechado") | Objetivos 1.1; desafio do kickoff sobre localização e conforto dos refúgios; RN02, RN03 e RN18 |
| A2. Permissão da localização e escolha do bairro | Pergunta "Usar sua localização?" (Permitir ou Agora não); ao negar, a pessoa escolhe o bairro, e a lista é ordenada a partir do centro aproximado dele, mostrando a distância em km a partir do bairro, e o cabeçalho mostra "PERTO DE <bairro>" | RN18 |
| A3. Detalhe do refúgio | Mostrar nome, tipo, bairro, distância, nível com temperatura e umidade, data e hora da leitura e orientações nos níveis atenção e grave, com o aviso de que não é alerta oficial | RN02, RN03, RN04, RN06 e RN21 |
| A4. Estados e exceções | Tratar permissão de localização negada, sem conexão (último dado não confirmado), leitura desatualizada, dispositivo sem comunicação ou com falha de sensor, lista vazia e carregamento | RN05, RN11, RN17 e RN20 |
| A5. Sobre, privacidade e instalação | Dizer em uma frase que a localização fica só no celular e mostrar o aviso de que o app não substitui o alerta oficial. A página de instalação leva ao download do instalador Android pelo site (o Figma também mostra Google Play e App Store, que ficam fora do escopo do MVP), com as telas de baixando e de instalado (estas duas só existem no Figma: ver a seção 2.4) | RN06 e RN18 |
| A6. App instalado | Mesmas telas, com "Compartilhar" no lugar de "Instalar" na barra inferior e, em Sobre, a versão do app e o botão de compartilhar | RN06 e RN18 |

Os requisitos funcionais do app (listar por proximidade, localizar só no aparelho, escolher o bairro e detalhar o refúgio) ainda não existem na Seção 3.3.1 e serão acrescentados no card de atualização da documentação.

### 2.3 Localização no aparelho

Card #72. O app abre com a pergunta "Usar sua localização?" (Figma 159:1190).

- **Permissão:** o navegador só pede a permissão depois de "Permitir".
- **Com a posição:** a lista é ordenada por ela e o cabeçalho mostra "Perto de você".
- **Sem a posição:** com "Agora não", ou se o aparelho não entregar a posição, aparece "Escolha seu bairro" (sem erro técnico), com "Escolher bairro" e "Tentar de novo". O bairro escolhido vale mais que a posição do aparelho.
- **Privacidade (RN18):** as duas telas dizem "Sua posição não é enviada nem guardada." A posição fica só na memória da tela: não é enviada a servidor, não é gravada em armazenamento do navegador, não é registrada em log nem entra no endereço da página.
- **Privacidade do mapa (RN18):** o mapa do OpenStreetMap baixa as imagens da região em volta, então o servidor de mapas pode ver a área aproximada que a pessoa está olhando e o IP, mas não recebe as coordenadas dela; por isso a frase não promete que "nada sai do celular". O mesmo vale para o mapa do dashboard. Alternativa para o grupo avaliar: enquadrar o mapa só nos refúgios e desenhar o "Você" por cima.
- **Sem internet:** o mapa fica em branco e a lista continua funcionando.

### 2.4 App instalado no Android

O app web é embrulhado pelo **Capacitor 7**, que põe o resultado do `npm run build` (a pasta `dist`) dentro de um projeto Android em `src/app/android/`. O instalador (.apk) abre o app como aplicativo independente, sem a barra do navegador, e não precisa de servidor: a estrutura e os dados simulados vão dentro do arquivo. Quem usa vê o mesmo app; o que muda é só a barra inferior e a tela Sobre. Para instalar um `.apk` já compilado, veja a seção 2.1; esta seção explica como ele é feito.

#### 2.4.1 Telas novas

Figma A5 e A6, em `src/app/src/componentes/Instalacao.tsx`; as abas da barra inferior agora navegam:

- **Sobre:** a privacidade ("Sua posição não é enviada nem guardada"), o aviso de que não é alerta oficial e as luzes no refúgio; no app instalado, também a versão e o botão "Compartilhar o Solaris".
- **Instalar** (só no site): o **instalador Android, baixado direto do site**. A tela "Baixar para Android" mostra os três passos e o aviso de que o instalador não vem de uma loja e **o arquivo só deve ser baixado do site oficial**. Não há botão da Google Play nem da App Store (fora do escopo do MVP).
- **Compartilhar** (só no app instalado, no lugar de "Instalar"): copiar o link, enviar por mensagem (folha de envio do Android, pelo `@capacitor/share`) e mostrar o QR code do link do site. O link é só o do site (`URL_DO_SITE` em `instalacao.ts`, ou `VITE_URL_DO_SITE` no build); nenhuma posição vai junto.

#### 2.4.2 Divergências do Figma

A tela Instalar não tem os botões da Google Play e da App Store (fora do escopo do MVP), a frase de privacidade da tela Sobre é a do card #72, e as telas "Baixando" (62%) e "Solaris instalado" não existem no app, porque o download e a instalação são feitos pelo navegador e pelo Android.

#### 2.4.3 Como o app sabe que está instalado

`estaInstalado()` (em `instalacao.ts`) usa o `Capacitor.isNativePlatform()`. Para ver as telas do app instalado no navegador, gere o build com `VITE_APP_INSTALADO=1` (só para conferir o visual).

#### 2.4.4 Funcionamento sem internet (RN20)

Como a estrutura e os dados simulados estão dentro do .apk, o app abre sem rede e mostra o último dado salvo, que é o do arquivo, com a faixa "Sem internet. Dados podem estar antigos." e o nível **não confirmado** (tela de detalhe, card #74). Sem rede, o mapa fica sem as imagens do OpenStreetMap e a fonte cai para a do sistema. Quando houver servidor (Sprint 3), é preciso guardar a última resposta no aparelho, **sem a posição**.

#### 2.4.5 Como gerar o .apk

Com o JDK 21 e o Android SDK instalados (`ANDROID_HOME` e `JAVA_HOME` apontando para eles, ou o `sdk.dir` em `src/app/android/local.properties`, que não vai para o Git):

```bash
cd src
npm ci
npm run build -w @solaris/app          # compila o app para a pasta dist
cd app
npx cap sync android                   # copia o dist para o projeto Android
cd android
./gradlew assembleDebug                # no Windows: gradlew.bat assembleDebug
```

O arquivo sai em `src/app/android/app/build/outputs/apk/debug/app-debug.apk` (cerca de 5 MB). Para a página de instalação baixá-lo, ele precisa ficar no mesmo site do app com o nome `solaris.apk` (por exemplo, em `src/app/public/`, que o Vite copia para o `dist`). O .apk **não é versionado** no Git (`*.apk` está no `.gitignore`).

#### 2.4.6 Assinatura (para distribuir)

O .apk de debug é assinado com a chave de depuração do Android e serve para testar. Para distribuir pelo site é preciso um `.apk` de **release**, assinado com uma chave própria do grupo: gerar um *keystore* com `keytool -genkeypair -v -keystore solaris.jks -alias solaris -keyalg RSA -keysize 2048 -validity 10000`, configurar o `signingConfigs` em `android/app/build.gradle` com a senha em variável de ambiente e rodar `./gradlew assembleRelease`. **O keystore e as senhas nunca vão para o Git**; quem perde a chave não consegue mais atualizar o app instalado (o Android só aceita atualização assinada com a mesma chave). O `appId` (`br.edu.inteli.solaris`, em `capacitor.config.ts`) identifica o app no aparelho e não deve mudar depois que houver gente com ele instalado.

#### 2.4.7 Permissões do Android

O `AndroidManifest.xml` declara a localização aproximada e a precisa porque o Android 11 e anteriores exigem as duas para o WebView; o app só pede depois do "Permitir" da tela de pergunta, com precisão baixa, e arredonda a posição para cerca de 100 m (card #72). `allowBackup` está desligado: o app não guarda nada no aparelho.

#### 2.4.8 Fora do escopo (MVP)

A publicação na Google Play e na App Store, e o app para iPhone (que exigiria um Mac com o Xcode, uma conta paga no Apple Developer Program e a revisão da Apple). No iPhone, quem quiser usa o app pelo navegador. O Electron foi descartado para este fim porque só empacota para computador (Windows, macOS e Linux), não para celular.

## 3. Dashboard da gestão do SEMASA

### 3.1 Telas do dashboard

Personas: Alice Nunes, gestora ambiental, e Willy Moussa, técnico de manutenção urbana.

| Tela | Objetivo | Origem |
|---|---|---|
| P1. Acesso | Login com credencial individual, perfis de consulta e de administração, erro de credencial, sessão expirada e acesso negado | RF014 e RN12 |
| P2. Visão geral dos refúgios | Indicadores e gráfico de temperatura do refúgio e da rua, com a lista de refúgios e seus níveis; estados de carregando e sem conexão (dados salvos, não confirmados) | RF015, RF018, RN05, RN11 e RN20 |
| P3. Refúgios | Lista e mapa de todos os refúgios, com filtros e estado de lista sem resultado; detalhe do refúgio com última leitura, nível e status; e o detalhe com dispositivo com defeito, em que a falha de sensor é o estado atual e a última leitura não aparece como atual | RF015, RF018, RN05 e RN17 |
| P4. Histórico | Gráficos de temperatura e umidade por refúgio, com filtro de período e ocorrências; leitura inválida aparece como lacuna, com os campos nulos | RF016, RF017, RN08, RN09, RN10 e RN16 |
| P5. Dispositivos | Lista de dispositivos com status, bateria e sinal, destacando os que têm falha de sensor ou estão sem comunicação; detalhe do dispositivo (também sem comunicação e em manutenção) e a credencial, com rotacionar e revogar a chave, só para a administração | RF012, RF018, RF019, RN11 e RN21 |
| P6. Cadastro | Cadastrar o refúgio e o dispositivo vinculado a um único refúgio, só para a administração. A localização do refúgio é buscada e confirmada no mapa (buscando, encontrada e não encontrada), e a latitude e a longitude aparecem nos campos, que também podem ser preenchidos à mão. Estados de erro de vínculo e de concluído, e a lista de vínculos com a opção de desvincular | RF011, RF012, RN07 e RN12 |
| P7. Manutenção | Relatório dos componentes com defeito, com prioridade e exportação, e o chamado de manutenção de cada dispositivo com problema, em manutenção ou aberto pela gestão | RF019 e RN17 |
| P8. Perfil e configurações | Nome, e-mail institucional e senha (alterar senha) de quem usa o painel, só os dados da Tabela 3 da LGPD, sem foto, telefone, cargo, setor ou preferências; o nome aparece no menu lateral, junto do botão de sair | RF014 e RN12 |

### 3.2 Fluxos e vídeo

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

### 3.3 Login e perfis

O dashboard abre na tela de **entrada** (P1 do Figma). Sem sessão, nenhuma tela interna abre: qualquer endereço interno (`#/cadastro`, `#/refugios`…) leva à entrada. O acesso é uma **simulação**: não há servidor, não há senha real e não há dado pessoal verdadeiro (RF014 e RN12).

**Contas de demonstração** (os usuários vêm dos dados simulados; a tela de entrada também as mostra):

| E-mail | Perfil | O que vê |
|---|---|---|
| `alice.nunes@exemplo.invalid` | Administração | Tudo, inclusive o cadastro de refúgios e dispositivos |
| `willy.moussa@exemplo.invalid` | Consulta | Leituras, históricos e estados; **não** vê o cadastro |

A senha das duas é `solaris-demo`. Ela é **pública de propósito**, igual para todos e não protege nada; fica em `src/dashboard/src/acesso/autenticacao.ts` com o aviso de simulação. No sistema real, o login será feito no servidor, com senha guardada com hash (Sprint 3).

**O que acontece em cada caso**

| Caso | Resultado |
|---|---|
| E-mail ou senha errados | Aviso "E-mail ou senha incorretos. Confira e tente de novo." e "Confira o e-mail." e "Confira a senha." nos campos; a mensagem é a mesma para e-mail desconhecido e para senha errada, para não revelar quais e-mails existem |
| Campo vazio | "Informe o e-mail." ou "Informe a senha." no campo que falta |
| Sessão expirada | Depois de 30 minutos sem uso (navegar renova o prazo), a entrada mostra "Sua sessão expirou. Entre novamente para continuar." Para ver sem esperar: `http://localhost:5173/#/entrar?motivo=sessao-expirada` |
| Perfil de consulta abre o cadastro (`#/cadastro`) | Tela "Você não tem acesso a esta área", com o botão "Voltar à visão geral"; o item "Cadastro" nem aparece no menu da consulta |
| Sair | Apaga a sessão e volta à entrada |

**Como funciona:** a sessão fica no `sessionStorage` do navegador (some ao fechar a aba) e guarda só o id, o nome, o perfil e a hora em que expira (nunca a senha nem o e-mail). As regras (`entrar`, `sessaoValida`, `renovarSessao`, `podeAcessar`) ficam em `acesso/autenticacao.ts` e recebem o instante atual como parâmetro; as telas (`Login.tsx`, `AcessoNegado.tsx`, `Painel.tsx`) só as chamam. As rotas usam o `#` do endereço (`acesso/rotas.ts`), sem biblioteca. As demais telas do painel estão descritas nas seções 3.4 a 3.6.

### 3.4 Refúgios

A tela **Refúgios** (`#/refugios`) mostra os 14 refúgios simulados em **lista** ou em **mapa**, com busca (nome, bairro ou endereço, sem depender de acento) e filtros por **nível**, **bairro** e **status do dispositivo** (inclui "Em manutenção", que é a situação do cadastro). "Limpar filtros" volta a tudo, e sem resultado aparece "Nenhum refúgio encontrado". A vista e os filtros ficam guardados ao abrir um detalhe e voltar. Clicar no nome (ou em "Ver detalhes do refúgio", no mapa) abre o **detalhe** em `#/refugios/<id>`.

- **Ordem:** do nível mais grave para o mais confortável; sem nível por último.
- **Nível (RN02) e leitura desatualizada (RN05):** só há nível com leitura atual. Passou de 2× o intervalo de envio, a leitura é marcada "desatualizada" e some a temperatura atual.
- **Status (RN11):** online, sem comunicação ou falha de sensor, sempre com palavra (o selo de nível também tem ícone). "Desatualizada" é marca da leitura, não status.
- **Falha de sensor (RN17):** aparece como o estado atual (aviso no alto do detalhe), sem nível e sem temperatura atual. A **última leitura válida** vem do histórico, com a data original e a marca "desatualizada".
- **Detalhe:** leitura agora (refúgio, rua, umidade), gráfico "Temperatura hoje" (a falha abre uma lacuna, sem ligar os pontos), cadastro, dispositivo e chamado de manutenção. A chave do dispositivo não aparece (RN21).
- **Mapa:** é um mapa de verdade: **Leaflet** com os mapas do **OpenStreetMap** (sem chave de acesso e sem cadastro), e um marcador por refúgio **posicionado dinamicamente** pela latitude e longitude dos dados simulados (`refugios.json`). Trocar os dados, ou aplicar um filtro, muda os pontos, e o mapa se enquadra neles. Cada marcador é focável (Tab e Enter) e a cor nunca é a única pista do nível. **Zoom:** de longe (abaixo do nível 14) cada refúgio é um ponto só com a cor; de perto, o ponto vira o cartão com a temperatura e o nome. **Mapa de calor:** é uma terceira vista ("Mapa de calor"), à parte do mapa de pontos, que continua como está. Ela pinta o mapa com a **média ponderada** das temperaturas dos refúgios com leitura atual (peso 1 / distância²), formando focos de calor, e a cor some longe dos sensores para não inventar dado. Refúgios sem comunicação ou com falha de sensor não entram (RN17). O cálculo está em `refugios/calor.ts`. Precisa de internet para carregar o fundo do mapa; sem ela, os marcadores aparecem sobre um fundo vazio. Os endereços dos refúgios são fictícios, mas as coordenadas ficam em Santo André. O fundo não depende do SIGA da prefeitura, cujo uso como camada não foi verificado.
- **Código:** a lógica (montar, ordenar, filtrar, última leitura válida) fica em `refugios/logica.ts`, sem nada de tela, e é a parte testada. As telas são `Refugios.tsx`, `Mapa.tsx`, `DetalheRefugio.tsx`, `Grafico.tsx` e `Selos.tsx`; o estilo, em `refugios/refugios.css`.
- **Fora deste card:** exportar CSV, cadastrar refúgio, editar cadastro, abrir chamado, período do gráfico e a tela de histórico completo.

### 3.5 Histórico

A tela **Histórico** (`#/historico`, ou `#/historico/<id>` a partir de "Ver histórico completo" no detalhe de um refúgio) mostra a série de **temperatura** ou de **umidade** de um refúgio, com o **filtro de período** (RF016): 24 horas, 7 dias, 30 dias ou "Escolher datas" (de/até). A tela escreve o período mostrado ("Mostrando 24/10/2026 a 29/10/2026 · 138 leituras") e o intervalo em que há dados simulados.

- **Dados:** o histórico simulado (24/10 a 29/10, uma leitura por hora), em ordem cronológica e **separado por refúgio** (RN10 e RF017). O "agora" é 29/10, 14:35; como só há 5 dias de dados, 7 e 30 dias mostram o mesmo trecho.
- **Falha de sensor (RN08, RN09 e RN16):** a leitura não tem temperatura nem umidade. No gráfico o traço é **interrompido** (lacuna) e uma faixa "SEM LEITURA" marca o trecho; nada é ligado por cima nem repetido da leitura anterior. Esses registros ficam de fora das médias, e o aviso acima do gráfico diz de quando a quando foi a falha.
- **Gráfico:** refúgio em linha cheia e, na temperatura, a rua tracejada; faixas de Atenção (amarelo) e Grave (vermelho) com os limites escritos; unidades nos eixos e legenda. Passar o mouse, ou focar o gráfico e usar as setas, mostra a leitura de cada hora (a falha aparece como "sem leitura").
- **Números do período:** média no refúgio, média na rua, diferença média e horas acima de 32 °C (na umidade: média, mínima, horas abaixo de 40% e abaixo de 30%), e as horas fora do conforto por qualquer motivo.
- **Ocorrências:** trechos seguidos em Atenção, em Grave ou com falha de sensor, do mais grave para o mais leve, com início, motivo, pior valor e duração.
- **Código:** a lógica (janela do período, recorte por refúgio, médias, horas e ocorrências) fica em `historico/logica.ts`, sem nada de tela, e é a parte testada. As telas são `Historico.tsx` e `GraficoHistorico.tsx`; o estilo, em `historico/historico.css`.
- **Fora deste card:** "Por dia" (agrupamento diário), exportar CSV, imprimir relatório e o limite de datas além dos 5 dias simulados.

### 3.6 Dispositivos, manutenção, cadastro e perfil

Com estas telas o menu lateral abre **todas** as telas do dashboard (não há mais esqueleto "em breve").

**Dispositivos** (`#/dispositivos`, P5): resumo (online, falha de sensor, sem comunicação e bateria baixa) e a lista de todos os dispositivos com status, última leitura, bateria, sinal Wi-Fi e próxima manutenção. Os que têm **problema** (falha de sensor ou sem comunicação) vêm primeiro e em destaque, e dá para filtrar por "Com problema" e "Em manutenção" e buscar por refúgio ou código (RF018 e RF019). O status segue a RN11. **"Em manutenção" é a situação do cadastro, não um status**: o dispositivo desligado de propósito não entra na contagem de falha de comunicação. O **detalhe** (`#/dispositivos/<id>`) mostra os sensores (com falha de sensor, temperatura e umidade aparecem com defeito e o Wi-Fi continua funcionando), os dados do equipamento e o chamado. A **credencial** (rotacionar e revogar a chave, com confirmação) só aparece para a administração, e a chave nunca é mostrada inteira, nem na tela nem no console: só o final mascarado (RN12 e RN21).

**Manutenção** (`#/manutencao`, P7): os chamados dos dispositivos, da prioridade mais alta para a mais baixa. A **prioridade é calculada** (os dados não a trazem): alta se o dispositivo está sem comunicação ou com falha de sensor, média com bateria abaixo de 20%, baixa nos demais casos. Mostra o resumo, o prazo e a equipe (ou "Sem responsável") e exporta o relatório em **CSV** (sem a chave e sem dado pessoal, e com proteção contra fórmula de planilha).

**Cadastro** (`#/cadastro`, P6, só administração): cadastra o refúgio e o dispositivo vinculado a ele. A localização se escolhe **no mapa** (clicar ou arrastar o pino) ou se digita; a latitude e a longitude alimentam o mapa. Validações: campos obrigatórios, coordenadas válidas **e dentro de Santo André**, nome de refúgio único, código no formato `RC-00` e **identificador único** ("RC-03 já está vinculado a Sala Fresca Centro. Um dispositivo só pode ter um refúgio", RN07), horário de abertura antes do de fechamento e intervalo de envio entre 10 e 3600 s. **Onde grava:** só nos dados simulados da **sessão** do navegador (`dados/armazem.ts`, no `sessionStorage`): o refúgio novo aparece na lista, no mapa, na visão geral e nos dispositivos, mas some ao fechar a aba e **não altera o app nem o repositório** (o app roda em outra porta e não compartilha esse armazenamento; a integração real é do backend, Sprint 3). O refúgio novo nasce sem leitura, então aparece "Sem comunicação" até a primeira.

**Configurações do perfil** (`#/configuracoes`, P8): nome, e-mail institucional (só leitura) e troca de senha, só os dados da Tabela 3 da LGPD, sem foto, telefone, cargo ou setor. É uma **simulação**: o nome novo aparece no menu lateral só nesta sessão e a senha nova **não é guardada em lugar nenhum** (a senha de demonstração continua valendo). A troca confere a senha atual, 8 caracteres ou mais, diferente da atual e confirmação igual.

- **Código:** a lógica (status e ordem, prioridade e CSV, validação do cadastro e do perfil, dados da sessão) fica em `dispositivos/logica.ts`, `manutencao/logica.ts`, `cadastro/validacao.ts`, `perfil/logica.ts` e `dados/armazem.ts`, sem nada de tela, e é a parte testada. As telas são `Dispositivos.tsx`, `DetalheDispositivo.tsx`, `Manutencao.tsx`, `Cadastro.tsx` (com `MapaDeLocalizacao.tsx`) e `Perfil.tsx`; o estilo, em `gestao.css`.
- **Fora dos protótipos:** cadastro de usuários do dashboard (Sprint 3), desvincular dispositivo, busca de endereço por texto no mapa, atribuir equipe a um chamado e abrir chamado (o Figma mostra os botões; aqui são só leitura).

## 4. Dados e regras compartilhadas

### 4.1 Contrato de dados

O contrato descreve os dados simulados. Os nomes dos campos são os mesmos nos dois protótipos. **Nenhum campo é dado pessoal.**

#### 4.1.1 Refúgio (visto pelo app e pelo dashboard)

| Campo | Tipo | Valores e observações |
|---|---|---|
| `id` | texto | Identificador único, como `refugio-001` |
| `nome` | texto | Nome do refúgio (fictício nos protótipos) |
| `tipo` | texto | `aberto` ou `fechado` |
| `bairro` | texto | Bairro do refúgio |
| `latitude` | número | Graus decimais |
| `longitude` | número | Graus decimais |
| `funcionamento` | texto ou objeto | `"24h"` ou `{ "dias": ["seg","ter"], "abre": "08:00", "fecha": "18:00" }`, para o filtro "Funcionando agora" |
| `endereco` | texto | Referência do local, só no dashboard (fictícia nos protótipos) |
| `responsavel` | texto | Setor responsável pelo refúgio, como "Equipe de gestão ambiental", só no dashboard; nunca o nome de uma pessoa |
| `comodidades` | lista de textos | O que o local oferece, como sombra, bancos e horário, só no dashboard |
| `leitura` | objeto ou nulo | Última leitura recebida (tabela abaixo); nulo se o refúgio ainda não enviou nenhuma |

#### 4.1.2 Leitura

| Campo | Tipo | Valores e observações |
|---|---|---|
| `temperatura_c` | número ou nulo | Nulo quando o estado for `falha_sensor` (RN08 e RN09) |
| `umidade_pct` | número ou nulo | Nulo quando o estado for `falha_sensor` |
| `coletada_em` | data e hora | Formato ISO 8601 com fuso, como `2026-10-29T14:34:00-03:00` |
| `estado_operacional` | texto | `em_operacao` ou `falha_sensor` (RN08) |
| `temperatura_rua_c` | número ou nulo | Só no dashboard: temperatura da estação de referência mais próxima, para comparar com a do refúgio; não vem do dispositivo |

#### 4.1.3 Dispositivo (só no dashboard)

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
| `chave_final` | texto | Final mascarado da chave, como `•••• 4F2A`; a chave inteira nunca existe nos dados (RF012 e RN21) |

A chave (token) do dispositivo **nunca aparece em claro** (RF012 e RN21). O dashboard mostra só o final mascarado, como `•••• 4F2A`, para o perfil de administração, com as ações de rotacionar e de revogar. O app não mostra nada disso.

#### 4.1.4 Chamado de manutenção (só no dashboard)

| Campo | Tipo | Valores e observações |
|---|---|---|
| `id` | texto | Número do chamado, como `#12` |
| `dispositivo_id` | texto | Dispositivo ao qual o chamado se refere |
| `componente` | texto | O que está com defeito, como bateria ou módulo Wi-Fi |
| `diagnostico` | texto | O que o dispositivo informou |
| `aberto_em` | data e hora | Quando o chamado foi aberto, manual ou automaticamente |
| `prazo` | data ou nulo | Prazo para resolver; nulo enquanto não for definido |
| `equipe` | texto ou nulo | Equipe de campo; nulo enquanto não for atribuída |

#### 4.1.5 Histórico (só no dashboard)

Lista de leituras por refúgio, em ordem cronológica, no mesmo formato de **Leitura** (RN10).

#### 4.1.6 Usuário simulado (só no dashboard)

| Campo | Tipo | Valores e observações |
|---|---|---|
| `id` | texto | Identificador |
| `nome` | texto | Nome fictício |
| `email` | texto | Endereço fictício em domínio de exemplo, como `consulta@exemplo.invalid` |
| `perfil` | texto | `consulta` ou `administracao` (RN12). Só a administração acessa o cadastro e a credencial dos dispositivos |

O usuário só guarda o que a Tabela 3 da LGPD lista (nome, e-mail institucional e senha, esta nunca em claro): não há foto, telefone, cargo, setor nem preferências. Não há senha no código nem dado pessoal verdadeiro: o acesso é uma simulação.

#### 4.1.7 Valores calculados (não são guardados)

Os campos abaixo são calculados pelo código, com uma função compartilhada, a partir dos dados acima.

- **`nivel`**, só com leitura válida (RN02): `grave` se a temperatura for maior ou igual a 32 °C ou a umidade for menor que 30%; `atencao` se, sem condição grave, a temperatura for maior ou igual a 29 °C ou a umidade for menor que 40%; `confortavel` nos demais casos. Se o estado for `falha_sensor`, o nível é nulo. Esses limites são provisórios, até a validação do SEMASA.
- **`desatualizada`** (RN05): verdadeira quando a diferença entre o instante atual e `coletada_em` é maior que duas vezes `intervalo_envio_s`. O dashboard mostra isso com a marca "Desatualizado" ao lado do status do dispositivo, e não como um status a mais: o critério de cada status continua na RN11.
- **`status`** do dispositivo (RN11): `online` se a leitura mais recente é recente (até duas vezes o intervalo) e `em_operacao`; `falha_sensor` se a leitura mais recente é recente e informa falha; `sem_comunicacao` se passou de duas vezes o intervalo sem leitura.
- **`distancia_km`** (só no app): distância entre a posição escolhida (localização no aparelho ou bairro) e o refúgio, calculada no aparelho.

Para o resultado não mudar com o relógio, os protótipos usam um **instante atual simulado fixo** (29/10/2026, 14:35), definido em um único lugar, e os dados simulados guardam instantes de coleta em relação a ele.

#### 4.1.8 Exemplo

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

### 4.2 Dados simulados

Ficam em `src/compartilhado/src/dados/` (`refugios.json`, `dispositivos.json`, `historico.json`, `chamados.json` e `usuarios.json`) e seguem o contrato de dados (seção 4.1). Eles são **gerados** por `npm run dados` (script `scripts/gerar-dados.ts`): a geração é determinística, então rodar de novo produz os mesmos arquivos. Para mudar um caso, edite o script e gere de novo; não edite os JSON à mão.

Nos protótipos, importe de `@solaris/compartilhado`: `refugios`, `dispositivos`, `historico`, `chamados`, `usuarios`, `AGORA` e as regras.

**Cobertura** (conferida pelos testes em `dados.test.ts`): 14 refúgios, com os três níveis, os três status e leituras desatualizadas.

| Refúgio | Dispositivo | Caso que cobre |
|---|---|---|
| Praça do Carmo | RC-01 | Nível **grave** (32,4 °C), online; no histórico, uma falha de sensor em 25/10, das 13:20 às 13:40 |
| Praça IV Centenário, Parque Campestre | RC-12, RC-02 | Nível **atenção** por temperatura; o RC-02 tem bateria baixa (18%) e sinal fraco, com o chamado #12 aberto |
| Parque Celso Daniel | RC-06 | Nível **atenção** por umidade (37%, abaixo de 40%) |
| Sala Fresca Centro, Biblioteca Utinga, Paço Municipal, Praça Vila Luzita, Terminal Vila Luzita, Quadra Coberta Vila Nova | RC-03, RC-04, RC-07, RC-13, RC-08, RC-14 | Nível **confortável**; os refúgios fechados (Sala Fresca Centro, Biblioteca Utinga, Paço Municipal e Quadra Coberta Vila Nova) têm horário de funcionamento |
| Parque Central | RC-10 | **Falha de sensor** atual desde 13:52 (valores nulos, nenhum nível); chamado #14 |
| Centro Esportivo Jardim, Escola Vila Luzita | RC-05, RC-11 | **Sem comunicação** (última leitura às 13:02 e às 09:47), **leitura desatualizada**; a escola só abre aos sábados e domingos |
| Praça Quarto Centenário | RC-09 | Dispositivo **em manutenção** (desligado às 11:40), sem bateria e sem sinal; sem comunicação |

O **histórico** tem leituras de hora em hora dos 5 dias anteriores a 29/10/2026 e de hoje até a última leitura (cerca de 130 por refúgio), em ordem cronológica (RN10). Há 5 chamados de manutenção (#11 a #15) e 2 usuários simulados (um de cada perfil).

**Sem dado pessoal e sem segredo:**

- Os usuários só têm id, nome, e-mail fictício (domínio reservado `exemplo.invalid`) e perfil: não há senha, foto, telefone, cargo nem setor. O login é uma simulação (seção 3.3); nenhuma senha real entra no código.
- O responsável do refúgio é sempre um setor ("Equipe de gestão ambiental"), nunca uma pessoa.
- A chave do dispositivo **não existe** nos dados: só o final mascarado (`chave_final`, como `•••• 4F2A`), conforme a RF012 e a RN21.
- Nomes de locais, endereços e coordenadas são fictícios (as coordenadas ficam em volta do centro de Santo André).

### 4.3 Regras compartilhadas

Em `src/compartilhado/src/regras.ts`. Todas recebem o instante atual como parâmetro (as telas passam `AGORA`), então o resultado não muda com o relógio.

| Função | O que faz | Regra |
|---|---|---|
| `calcularNivel(leitura)` | Nível `grave`, `atencao` ou `confortavel`; nulo sem leitura ou com falha de sensor | RN02, RN17 |
| `leituraDesatualizada(leitura, intervalo, agora)` | Verdadeira quando passou mais de 2× o intervalo de envio sem nova mensagem (exatamente 2× ainda é atual) | RN05 |
| `calcularStatus(leitura, dispositivo, agora)` | Status `online`, `sem_comunicacao` ou `falha_sensor` | RN11 |
| `distanciaKm(a, b)` | Distância entre duas posições, em km com uma casa; calculada no aparelho | RN18 |
| `abertoAgora(funcionamento, agora)` | Se o refúgio está aberto naquele instante (horário de Brasília); base do filtro "Funcionando agora" | |
| `posicaoDoBairro(nome)` | Acha um bairro de `BAIRROS` pelo nome, sem ligar para acento ou maiúscula; o centro aproximado dele vira a posição usada na lista | RN18 |
| `posicaoDoAparelho(latitude, longitude)` | Valida e arredonda a posição lida pelo navegador para três casas (cerca de 100 m); `null` se a coordenada for inválida | RN18 |
| `lerLocalizacao(navigator.geolocation)` (em `localizacao.ts`) | Pede a posição ao navegador uma única vez (precisão baixa, sem posição antiga) e devolve a posição arredondada ou `null` em qualquer falha, sem rejeitar nem registrar o erro | RN18 |
| `textoFuncionamento`, `horaDe`, `formatarNumero` | Textos curtos e números com vírgula | |
| `ROTULO_NIVEL`, `ROTULO_STATUS` | Os mesmos nomes dos níveis e dos status nas duas interfaces | RN02, RN11 |

`BAIRROS` (em `src/compartilhado/src/bairros.ts`) é a lista fixa de bairros de Santo André, com o centro aproximado de cada um, usada em "Escolher bairro" no app. As coordenadas servem só para ordenar por distância no protótipo; todo bairro dos dados simulados precisa estar nela (`dados.test.ts` confere).

"Desatualizada" não é um status (é a marca da leitura), e "em manutenção" também não (é a `situacao` do cadastro do dispositivo).

### 4.4 Design tokens

Os tokens vêm do Figma (variáveis e estilos de texto) e estão listados em [`assets/prototipos/especificacoes.md`](../assets/prototipos/especificacoes.md). No código:

- **Fonte única:** `src/compartilhado/src/tokens.ts`, com os mesmos nomes do Figma (cores, medidas e estilos de texto do dashboard e do app).
- **CSS gerado:** `tokens.css` tem uma variável por token e uma classe por estilo de texto. Os dois protótipos o carregam em `main.tsx` (`import "@solaris/compartilhado/tokens.css"`).
- **Nomes das variáveis:** `--painel-cor-grave`, `--painel-espaco-4`, `--painel-raio-medio` (dashboard) e `--app-cor-conf`, `--app-esp-4`, `--app-alvo-toque` (app). Classes de texto: `.painel-texto-corpo`, `.app-texto-titulo`.
- **Para mudar um token:** edite `tokens.ts`, rode `npm run tokens` e confira `assets/prototipos/especificacoes.md`. O teste `tokens.test.ts` falha se o `tokens.css` não estiver igual ao gerado, então ninguém esquece de gerar. Não edite o `tokens.css` à mão.
- **As fontes do código são diferentes das do Figma** (decisão para o código; o Figma não foi alterado): o dashboard usa **Manrope** (texto) e **Playfair Display** (títulos), e o app usa só a **Atkinson Hyperlegible Next**, que foi desenhada para leitura difícil, como ao sol. O Figma tem DM Sans, Fraunces e Bricolage Grotesque. Tamanhos, alturas de linha, cores e medidas continuam os do Figma. Os selos do dashboard têm cantos pouco arredondados e os rótulos pequenos não vão em caixa-alta com espaçamento largo.
- O app e o dashboard têm estilos visuais próprios (decisão do grupo): os nomes dos níveis e dos status são iguais, os valores de cor não (ver `assets/prototipos/checklist-consistencia.md`).

## 5. Desenvolvimento

### 5.1 Como rodar

Os dois protótipos são aplicativos web (Vite + React + TypeScript) que leem **dados simulados**: não precisam de backend, banco nem internet para funcionar (só as fontes e as imagens do mapa do app, do OpenStreetMap, vêm da internet; sem internet, o mapa fica na cor de fundo e a lista funciona igual).

**Requisitos:** [Node.js](https://nodejs.org) 20.19 ou mais novo (testado com o 24) e o npm, que vem com o Node. Para baixar o vídeo do fluxo, o `git-lfs` (já vem no Git for Windows).

A partir da pasta **`src/`** do repositório (todo o código dos protótipos fica nela):

```bash
cd src
npm install          # só na primeira vez: baixa as dependências
npm run dashboard    # abre o dashboard em http://localhost:5173
npm run app          # abre o app em http://localhost:5174
```

Os dois podem rodar ao mesmo tempo, cada um em um terminal: as portas são fixas e diferentes. Cada comando abre o navegador sozinho; para parar, `Ctrl + C` no terminal.

| Comando (dentro de `src/`) | O que faz |
|---|---|
| `npm run dashboard` | Abre o protótipo do dashboard (porta 5173) |
| `npm run app` | Abre o protótipo do app (porta 5174) |
| `npm test` | Roda os testes dos três pacotes: regras, dados simulados, tokens, app e dashboard (seção 5.4) |
| `npm run tipos` | Confere os tipos do TypeScript nos três pacotes |
| `npm run build` | Gera a versão de produção dos dois protótipos em `src/dashboard/dist/` e `src/app/dist/` (pastas ignoradas pelo Git, como a `node_modules/`) |
| `npm run tokens` | Gera `src/compartilhado/src/tokens.css` a partir de `tokens.ts` |
| `npm run dados` | Gera os dados simulados (`src/compartilhado/src/dados/*.json`) |

**Instalador Android (.apk):** para instalar um já compilado, veja a seção 2.1; para gerar um, a seção 2.4.

**Abrir o app no celular:** com o computador e o celular na mesma rede Wi-Fi, rode `npm run app -- --host` e abra no celular o endereço "Network" que o terminal mostra.

**Problemas comuns**

- *"Port 5173 is already in use"*: já há um dashboard aberto (ou outro programa usa a porta). Feche o outro terminal ou programa; a porta é fixa de propósito, para o endereço ser sempre o mesmo.
- *Erro de versão do Node* ao instalar ou rodar: atualize o Node para 20.19 ou mais novo (`node -v` mostra a versão).
- *As fontes parecem diferentes* sem internet: o layout é o mesmo, mas o navegador usa a fonte padrão do sistema no lugar das fontes do código (Manrope e Playfair Display no dashboard, Atkinson Hyperlegible Next no app).

### 5.2 Stack

| Tecnologia | Para quê | Por que foi escolhida |
|---|---|---|
| Node.js e npm workspaces | Um repositório com três pacotes (`compartilhado`, `dashboard` e `app`) instalados com um só `npm install` | O código compartilhado fica em um lugar só, sem copiar arquivos entre os protótipos |
| Vite | Servidor de desenvolvimento e build | Abre rápido e quase não precisa de configuração |
| React 18 e TypeScript | Telas e tipos do contrato de dados | O TypeScript acusa na hora um campo errado ou ausente do contrato |
| CSS puro com variáveis | Estilo das telas | Os tokens do Figma viram variáveis CSS; não há biblioteca de componentes para aprender nem para divergir do Figma |
| Leaflet e react-leaflet 4 | Mapa dos refúgios no dashboard e no app, com as imagens do OpenStreetMap | Livre, sem chave nem servidor próprio; a atribuição "© OpenStreetMap" fica visível no mapa. Para uso real, trocar por um provedor de mapa contratado |
| Capacitor 7 | Embrulha o app web num projeto Android e gera o instalador (.apk) | Reaproveita o mesmo código do app, sem servidor; o Electron só empacota para computador (seção 2.4) |
| `qrcode-generator` | QR code do link do site na tela Compartilhar do app instalado | Biblioteca pequena e sem dependências; o QR é desenhado em SVG, sem imagem externa nem envio de dados |
| framer-motion | Animações do dashboard (menu, botões e balanço do erro de login) | Só onde o CSS puro não basta; a entrada dos textos é CSS (seção 5.5) |
| Vitest | Testes | Roda no mesmo ambiente do Vite, sem configuração extra |
| tsx | Scripts em TypeScript (gerar tokens e dados) | Roda `.ts` direto, sem etapa de compilação |

O app é um **site responsivo pensado primeiro para o celular**. O instalador Android (.apk) é gerado com o **Capacitor**, a partir do mesmo código (ver a Decisão 3 e "App instalado no Android"). Não há backend: os dados vêm de arquivos JSON, e o "agora" é fixo (29/10/2026, 14:35).

### 5.3 Estrutura

```text
src/
  README.md             este arquivo
  package.json          scripts (um comando por protótipo) e lista dos pacotes (workspaces)
  package-lock.json     versões exatas das dependências (fica no Git, para todos instalarem o mesmo)
  tsconfig.base.json    configuração do TypeScript compartilhada
  .gitignore            ignora node_modules e dist
  compartilhado/        pacote @solaris/compartilhado: o que os dois protótipos usam
    src/tipos.ts          tipos do contrato de dados
    src/regras.ts         nível, status, leitura desatualizada, distância, funcionamento e formatação
    src/agora.ts          o "agora" simulado e a posição padrão do app
    src/bairros.ts        bairros de Santo André com o centro aproximado (escolha do bairro, RN18)
    src/localizacao.ts    leitura da localização no aparelho, uma vez, sem guardar nem enviar (RN18)
    src/tokens.ts         design tokens do Figma (fonte única)
    src/tokens.css        variáveis e classes de texto, GERADO a partir de tokens.ts
    src/dados/            dados simulados em JSON, GERADOS, e index.ts com os tipos
    scripts/              gerar-tokens.ts e gerar-dados.ts
    src/*.test.ts         testes
  dashboard/            protótipo do dashboard (Vite + React), porta 5173
    src/acesso/           login simulado, sessão, perfis e rotas (ver "Login e perfis do dashboard")
    src/refugios/         lista, mapa e detalhe dos refúgios (ver "Refúgios no dashboard")
    src/historico/        histórico em gráficos com filtro de período (ver "Histórico no dashboard")
    src/dispositivos/     lista e detalhe dos dispositivos (ver "Dispositivos, manutenção, cadastro e perfil")
    src/manutencao/       relatório dos chamados de manutenção
    src/cadastro/         cadastro de refúgio e dispositivo
    src/perfil/           configurações do perfil
    src/dados/            dados da sessão (o que o cadastro grava)
  app/                  protótipo do app (Vite + React), porta 5174
    capacitor.config.ts   configuração do Capacitor (appId, pasta dist), card #77
    android/              projeto Android gerado pelo Capacitor; o .apk sai daqui (seção 2.4)
    src/componentes/      telas e partes do app: lista, mapa, detalhe, localização, Sobre, Instalar e Compartilhar
    src/instalacao.ts     detecção do app instalado, link do site e nome do .apk
    src/detalhe.ts        texto e situação da tela de detalhe do refúgio
    src/itens.ts          itens da lista (refúgio, nível, status e distância)
    src/useConexao.ts     se o aparelho está sem internet (RN20)
  firmware/             parte do dispositivo; não faz parte dos protótipos
assets/prototipos/      exportações das telas, checklist, especificações, ícones e vídeos
```

Regras de organização:

- As telas **só importam** de `@solaris/compartilhado`. O dashboard não importa do app, nem o contrário.
- **Nada de cor, espaçamento ou fonte solta** no CSS das telas: use as variáveis dos tokens.
- Regras de negócio (nível, status, distância) ficam em `regras.ts`, nunca dentro de uma tela.

### 5.4 Testes

`npm test` (dentro de `src/`) roda os testes dos três pacotes:

| Pacote | Testes | Onde | O que cobre |
|---|---|---|---|
| `compartilhado` | 70 | `compartilhado/src/*.test.ts` (cinco arquivos) | Regras de nível, status e distância, os dados simulados, a leitura da localização, o mapa de calor e os tokens |
| `app` | 27 | `app/src/*.test.ts` | 4 da instalação (`instalacao.test.ts`), 12 do detalhe do refúgio (`detalhe.test.ts`) e 11 casos de teste do card #78 (`casos.test.ts`, CT-A01 a CT-A11) |
| `dashboard` | 73 | `dashboard/src/**/*.test.ts` | 10 do acesso, 10 dos refúgios, 13 do histórico, 7 dos dispositivos, 6 da manutenção, 11 do cadastro e da sessão, 4 do perfil e 12 casos de teste do card #78 (`casos.test.ts`, CT-D01 a CT-D12) |

Os casos CT-A e CT-D estão descritos em [`assets/prototipos/evidencias/casos-de-teste.md`](../assets/prototipos/evidencias/casos-de-teste.md). O que cada arquivo de teste do pacote compartilhado cobre:

- `regras.test.ts`: os limites de cada nível (incluindo 32 °C, 29 °C, 30% e 40%), o limite exato de 2× o intervalo, os três status, a distância, a ordenação, os filtros, o funcionamento e a busca do bairro.
- `dados.test.ts`: a cobertura dos casos (níveis, status, desatualizada, manutenção), o contrato (um dispositivo por refúgio, campos válidos, chave só mascarada, bairros dos refúgios na lista de bairros), o histórico (5 dias, em ordem, com a lacuna de falha) e a ausência de dado pessoal.
- `localizacao.test.ts`: a leitura da posição (sucesso arredondado, leitura única com precisão baixa, falha e navegador sem suporte viram `null` sem log, desistência depois do tempo limite, nada gravado nem enviado) e uma varredura do código do app que proíbe armazenamento, envio de dados, endereço da página, `console` e `watchPosition` (CR02 do #72). Ela ignora comentários e é só uma trava contra regressão: não enxerga o que o Leaflet pede por dentro, então a conferência na aba Rede continua valendo.
- `calor.test.ts`: quais refúgios entram no mapa de calor (só com leitura atual) e a cor de cada temperatura.
- `tokens.test.ts`: o `tokens.css` em dia com `tokens.ts`, cores válidas e a mesma escala de espaçamento nos dois protótipos.

Para uma regra nova, escreva o teste ao lado em `regras.test.ts`, com um caso feliz e um caso de borda.

### 5.5 Convenções do código

- **Nomes descritivos em português**, iguais aos do contrato de dados (`temperatura_c`, `coletada_em`, `intervalo_envio_s`).
- **Comentário em cada função e em cada tipo**: o que faz e, quando existe, a regra (RN02, RN05, RN11…) de onde vem.
- **Tipos sempre** (TypeScript estrito): os dados entram tipados por `src/dados/index.ts`.
- **O instante atual é parâmetro**, nunca `new Date()` dentro de uma regra.
- **Datas em ISO 8601 com fuso** (`2026-10-29T14:34:00-03:00`).
- Sem valores soltos de cor, espaçamento ou fonte: use os tokens.
- **Usabilidade e acessibilidade:** a tipografia usa números alinhados em coluna (`tabular-nums`) nas tabelas, títulos com quebra equilibrada e antialias; os selos de nível e de status têm um ponto de cor além da palavra; o menu marca a tela ativa com uma barra; a tabela rola de lado em telas estreitas. No login há um botão para mostrar a senha, o foco vai para o campo com erro, as contas de demonstração ficam recolhidas com um botão "Usar" que preenche o formulário, e um link "Pular para o conteúdo" aparece ao navegar pelo teclado. No celular, o app respeita as áreas seguras do aparelho (entalhe e barra inferior) e dá retorno ao toque.
- **Movimento suave e opcional:** o dashboard usa o **framer-motion** (`dashboard/src/movimento.ts`) com uma curva só, um ease-out longo `cubic-bezier(0.16, 1, 0.3, 1)`, como em sites de vitrine. A entrada dos textos e das linhas é CSS puro (classe `.revela`): cada elemento sobe e aparece em sequência (700 ms, com 90 ms entre um e outro; as linhas da tabela em 35 ms). Animar texto por JavaScript fazia cada bloco sumir por um quadro ao terminar. A tela antiga sai na hora; entre as telas do painel o menu fica parado e só o conteúdo troca, enquanto o fundo do item ativo do menu desliza de um item para o outro. Os botões crescem de leve ao passar o mouse e afundam ao clicar, e o cartão de entrada balança quando a senha está errada. No app (CSS puro) os cartões entram em sequência com a mesma curva. **Quem pede "reduzir movimento"** no sistema (no Windows: Configurações > Acessibilidade > Efeitos visuais > Efeitos de animação, desligado) fica só com fades, sem deslocamentos; para ver tudo, deixe essa opção ligada. Para não travar, o movimento mexe só em opacidade e `transform`.
- Nenhuma chave, senha ou dado pessoal real no código, nos dados ou nos testes.

## 6. Acessibilidade dos protótipos (card #68)

Conferido nos dois protótipos do Figma com a fórmula de contraste do WCAG 2.1 (AA: 4,5:1 para texto normal e 3:1 para texto grande).

### 6.1 O que foi ajustado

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

### 6.2 Fica para a Sprint 3
- Pinos do mapa do app: o pino mostra número e cor. A palavra e o ícone do nível estão na linha da lista com o mesmo número. Avaliar um ícone dentro do pino.
- Camadas do app com papel e nome (ex.: "Botão — Voltar") e texto alternativo do mapa.
- Textos de 12 px do painel (legendas e eixos do gráfico): avaliar 14 px.
- Ordem de foco das telas P4 a P8 do painel, no mesmo padrão.
- Teste com leitor de tela (TalkBack e NVDA) e com pessoas idosas.

## 7. Situação e pendências

### 7.1 Situação atual

Os dois protótipos abrem, mostram os dados simulados e usam os tokens e as regras compartilhadas.

- **App, tela inicial (A1, card #70):** pronta no celular, no tablet e no computador: mapa do OpenStreetMap (Leaflet, sem chave nem servidor) com os pinos, lista por distância, filtros, estados de carregamento e de lista vazia e a escolha do bairro.
- **App, localização (A2, card #72):** localização no aparelho, com a pergunta de permissão e a escolha do bairro quando ela é negada ou falha (seção 2.3).
- **App, detalhe do refúgio (A3, card #74):** abre ao tocar numa linha da lista: nível com temperatura, umidade e hora, orientação curta (RN04), mapa de calor ao redor do refúgio (o mesmo do dashboard, só com leitura atual), funcionamento, "Como chegar" e o aviso de que não é alerta oficial. Sem comunicação, sem dado recente (leitura com mais de 3 h), falha de sensor e sem internet, a tela não mostra nível nem temperatura e explica o motivo (RN05, RN11, RN17 e RN20).
- **App, instalação (A5 e A6, card #77):** Sobre, Instalar, Baixar para Android e Compartilhar, e o instalador Android (.apk) gerado com o Capacitor (seções 2.1 e 2.4).
- **Dashboard:** todas as telas do Figma já existem (seções 3.1 a 3.6), com o login e o controle de acesso por perfil.

### 7.2 Pendências

- **Telas:** as telas A1 a A6 do app e P1 a P8 do dashboard estão implementadas. As divergências com o Figma estão nas seções 2.4 e 3.6.
- **Sprint 3:** backend, banco de dados, MQTT, autenticação real, cadastro de usuários do dashboard e guardar no aparelho a última resposta do servidor (sem a posição) para o funcionamento sem internet (seções 1.3 e 2.4).
- **Para distribuir o app:** gerar o `.apk` de release, assinado com uma chave do grupo, definir o endereço real do site (`VITE_URL_DO_SITE`) e confirmar o `appId` (seção 2.4). A Google Play, a App Store e o iOS ficam fora do escopo do MVP.
- **Para validar com o SEMASA:** os limites dos níveis (RN02), o texto de orientação do nível grave, que cita o 192, e o limite de 3 horas que separa "Sem comunicação" de "Sem dado recente" no app.
- **Documentação:** os requisitos funcionais do app (listar por proximidade, localizar só no aparelho, escolher o bairro e detalhar o refúgio) ainda não estão na Seção 3.3.1 de `document/documentacao.md`.
