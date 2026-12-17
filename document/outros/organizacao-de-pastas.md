# Organização de pastas e assets (levantamento e proposta)

Levantamento feito em 09/11/2026 sobre a `dev` (commit `34c1878`), para o card #153. Este documento **descreve e propõe**. A movimentação e a atualização dos links foram feitas no card #154 (as seções 3 e 4 descrevem o resultado; os caminhos "atuais" e "antigos" das seções 1, 4 e 5 são os de antes da mudança).

## 1. Situação atual

O repositório tem 263 arquivos rastreados. Fora de `src/`, os arquivos de imagem, vídeo e evidência estão em quatro lugares diferentes:

| Pasta | O que há hoje |
|---|---|
| `assets/` | Figuras do negócio e das personas misturadas com o logo do Inteli, o modelo de persona e dois vídeos de testes do protótipo físico |
| `assets/prototipos/` | Telas e vídeos do protótipo web, ícones, **documentos** (especificações e checklist) e as evidências de teste com logs |
| `document/assets/` | Esquemas elétricos, fotos do protótipo físico e capturas do Wokwi |
| `document/outros/` | Levantamentos e planejamentos, mais as evidências do protótipo físico (texto e fotos) |

A estrutura que o Inteli pede é: **`assets/` com os arquivos gerais do projeto** e **`document/assets/` com os arquivos da documentação**. Hoje as duas pastas misturam os dois tipos.

### Problemas encontrados

1. **Imagens da documentação em `assets/`.** Negócio, personas, jornadas e vídeos de teste do protótipo físico ficam na raiz de `assets/`, mas só a `documentacao.md` os usa.
2. **Documentos dentro de `assets/`.** `especificacoes.md`, `checklist-consistencia.md` e `casos-de-teste.md` (com logs) ficam em `assets/prototipos/`.
3. **Evidências em dois lugares.** As do protótipo web estão em `assets/prototipos/evidencias/`, e as do protótipo físico em `document/outros/evidencias-fisicas/`.
4. **Raiz de `assets/` sem agrupamento.** 16 arquivos de assuntos diferentes lado a lado. A `documentacao.md` mistura dois estilos de caminho (`../assets/...` e `assets/...`).
5. **Dois vídeos fora do Git LFS.** O `.gitattributes` manda os `.mp4` para o LFS, mas `assets/CT-17.mp4` (8,9 MB) e `assets/CT11_CT-19.mp4` (4,6 MB) foram commitados como arquivo comum (hoje `CT-13.mp4` e `CT11_CT-14.mp4`). Por isso aparecem como modificados em `git status`.
6. **Arquivos sem nenhuma citação:** `assets/prototipos/dashboard-teclado-foco.png`, `assets/template-persona.html` e `assets/template-persona.png`. Também `assets/prototipos/evidencias/app-localizacao.jpg`, cuja linha na tabela "Conferidos à mão" de `casos-de-teste.md` sumiu (seção 7).
7. **Três `placeholder.md`** do modelo do curso (`src/`, `src/firmware/` e `document/outros/`), com o texto "Apague este arquivo ao final do projeto".
8. **`src/` na raiz com três pacotes soltos:** `app/`, `dashboard/` e `compartilhado/` (os três do protótipo web, que formam um só conjunto de código), ao lado de `firmware/`. O banco de dados (cards #155 a #157) precisará de mais uma pasta.
9. **Comentários no código** citam caminhos de documentos (`assets/prototipos/especificacoes.md` e `assets/prototipos/evidencias/log-*.txt`) em 5 arquivos `.ts` e `.tsx`.

## 2. Princípios da proposta

- **`assets/` = arquivos gerais do projeto**, usados pelo README e por mais de um lugar: o logo do Inteli e as exportações de design do Figma (telas, ícones e vídeos dos fluxos).
- **`document/assets/` = arquivos da documentação**, separados **por seção** da `documentacao.md`: negócio (3.1), usuário (3.2) e protótipo físico (3.4).
- **`document/outros/` = textos de apoio**: levantamentos, especificações do design e evidências de teste (com os logs e as capturas de cada teste ao lado do texto).
- **`src/` = só o `README.md` e uma pasta por tipo de código** (`web/`, `firmware/` e `banco/`). Tudo o que configura os protótipos web (`package.json`, `tsconfig.base.json`, o lockfile e o `.gitignore`) vai para `src/web/`.
- **Menos pastas na raiz de cada uma:** `assets/` fica só com o logo e uma pasta, `document/assets/` com 3 pastas, e `src/` com 3.
- **Nomes de arquivos não mudam**, só a pasta. Assim o histórico do Git e os nomes citados no texto continuam valendo.
- **Fica onde está:** `README.md`, `document/documentacao.md`, o manual de instruções (document/ManualDeInstrucoes.md) e o PDF dele (document/ManualDeInstrucoes.pdf, com uma cópia no [Google Drive](https://drive.google.com/file/d/12nCjutMAfBeUMUHQV4rioERbgagfBq-c/view?usp=drivesdk)), os levantamentos em `document/outros/` e `assets/inteli.png`.

## 3. Estrutura proposta

```text
.
├── README.md
├── assets/                        arquivos gerais do projeto
│   ├── inteli.png
│   └── design/                    exportações do Figma: telas do app e do dashboard
│       ├── icones/                  (ícones em SVG)
│       └── videos/                  (vídeos dos fluxos)
├── document/
│   ├── documentacao.md
│   ├── ManualDeInstrucoes.md      manual de instruções do dispositivo
│   ├── ManualDeInstrucoes.pdf     manual de instruções no padrão do template do Módulo 4
│   ├── assets/                    arquivos da documentação, por seção
│   │   ├── negocio/                 3.1: cinco forças, SWOT, matriz de riscos e VPCs
│   │   ├── usuario/                 3.2: personas, jornadas, storyboard e modelo de persona
│   │   └── prototipo-fisico/        3.4: esquemas/, fotos/, wokwi/ e videos/
│   └── outros/                    textos de apoio
│       ├── levantamento-*.md, mapa-rnf-iso25010.md, planejamento-rn-rtm.md
│       ├── prototipos/              especificacoes.md e checklist-consistencia.md
│       └── evidencias/
│           ├── prototipo-web/       casos-de-teste.md, logs e capturas
│           └── prototipo-fisico/    evidencias-fisicas.md
└── src/                           só o README e uma pasta por tipo de código
    ├── README.md
    ├── web/                       protótipos web (um só conjunto de código)
    │   ├── package.json, package-lock.json, tsconfig.base.json, .gitignore
    │   ├── app/                     app da população e projeto Android
    │   ├── dashboard/               painel do SEMASA
    │   └── compartilhado/           tipos, regras, tokens e dados usados pelos dois
    ├── firmware/                  código do dispositivo (versoes/)
    └── banco/                     banco de dados (cards #155 a #157)
```

As pastas `assets/prototipos/` e `document/outros/evidencias-fisicas/` deixam de existir. `document/assets/` continua, agora organizada por seção.

## 4. Destino de cada arquivo

67 arquivos mudam de pasta (inclui 23 ícones e 5 logs agrupados). Quem aparece em "Citado por" tem o caminho para atualizar no card #154.

| Arquivo atual | Destino | Citado por |
|---|---|---|
| `assets/CT-17.mp4` | `document/assets/prototipo-fisico/videos/CT-17.mp4` (hoje `CT-13.mp4`) | `document/documentacao.md`, `document/outros/evidencias-fisicas/evidencias-fisicas.md` |
| `assets/CT11_CT-19.mp4` | `document/assets/prototipo-fisico/videos/CT11_CT-19.mp4` (hoje `CT11_CT-14.mp4`) | `document/documentacao.md`, `document/outros/evidencias-fisicas/evidencias-fisicas.md` |
| `assets/cinco-forcas-semasa.png` | `document/assets/negocio/cinco-forcas-semasa.png` | `document/documentacao.md` |
| `assets/jornada-atual-dona-cida.png` | `document/assets/usuario/jornada-atual-dona-cida.png` | `document/documentacao.md` |
| `assets/jornada-futura-dona-cida.png` | `document/assets/usuario/jornada-futura-dona-cida.png` | `document/documentacao.md` |
| `assets/matriz-riscos.png` | `document/assets/negocio/matriz-riscos.png` | `document/documentacao.md` |
| `assets/persona-gestora.png` | `document/assets/usuario/persona-gestora.png` | `document/documentacao.md` |
| `assets/persona-tecnico.png` | `document/assets/usuario/persona-tecnico.png` | `document/documentacao.md` |
| `assets/persona-usuario.png` | `document/assets/usuario/persona-usuario.png` | `document/documentacao.md` |
| `assets/prototipos/app-detalhe-estados.png` | `assets/design/app-detalhe-estados.png` | `assets/prototipos/especificacoes.md`, `document/documentacao.md`, `src/app/src/componentes/Localizacao.tsx` |
| `assets/prototipos/app-fluxo.mp4` | `assets/design/videos/app-fluxo.mp4` | `assets/prototipos/especificacoes.md` |
| `assets/prototipos/app-mapa-lista.png` | `assets/design/app-mapa-lista.png` | `assets/prototipos/especificacoes.md`, `document/documentacao.md` |
| `assets/prototipos/checklist-consistencia.md` | `document/outros/prototipos/checklist-consistencia.md` | `src/README.md` |
| `assets/prototipos/dashboard-acesso-visao-geral.png` | `assets/design/dashboard-acesso-visao-geral.png` | `assets/prototipos/especificacoes.md`, `document/documentacao.md` |
| `assets/prototipos/dashboard-detalhe-historico-cadastro.png` | `assets/design/dashboard-detalhe-historico-cadastro.png` | `assets/prototipos/especificacoes.md`, `document/documentacao.md` |
| `assets/prototipos/dashboard-fluxo.mp4` | `assets/design/videos/dashboard-fluxo.mp4` | `assets/prototipos/especificacoes.md`, `src/README.md` |
| `assets/prototipos/dashboard-teclado-foco.png` | `assets/design/dashboard-teclado-foco.png` | ninguém |
| `assets/prototipos/especificacoes.md` | `document/outros/prototipos/especificacoes.md` | `assets/prototipos/checklist-consistencia.md`, `src/README.md`, `src/compartilhado/src/tokens.ts`, `src/dashboard/src/dispositivos/logica.ts` |
| `assets/prototipos/evidencias/app-instalacao-apk.jpg` | `document/outros/evidencias/prototipo-web/app-instalacao-apk.jpg` | `assets/prototipos/evidencias/casos-de-teste.md` |
| `assets/prototipos/evidencias/app-localizacao.jpg` | `document/outros/evidencias/prototipo-web/app-localizacao.jpg` | ninguém |
| `assets/prototipos/evidencias/app-sem-conexao.jpg` | `document/outros/evidencias/prototipo-web/app-sem-conexao.jpg` | `assets/prototipos/evidencias/casos-de-teste.md` |
| `assets/prototipos/evidencias/casos-de-teste.md` | `document/outros/evidencias/prototipo-web/casos-de-teste.md` | `document/documentacao.md`, `document/outros/planejamento-rn-rtm.md`, `src/README.md`, `src/app/src/casos.test.ts` |
| `assets/storyboard-dona-cida.png` | `document/assets/usuario/storyboard-dona-cida.png` | `document/documentacao.md` |
| `assets/swot-semasa.png` | `document/assets/negocio/fofa-semasa.png` | `document/documentacao.md` |
| `assets/template-persona.html` | `document/assets/usuario/template-persona.html` | ninguém |
| `assets/template-persona.png` | `document/assets/usuario/template-persona.png` | ninguém |
| `assets/vpc-municipe.png` | `document/assets/negocio/vpc-municipe.png` | `document/documentacao.md` |
| `assets/vpc-semasa.png` | `document/assets/negocio/vpc-semasa.png` | `document/documentacao.md` |
| `document/assets/esquema_eletrico_completo.png` | `document/assets/prototipo-fisico/esquemas/esquema_eletrico_completo.png` | `document/documentacao.md` |
| `document/assets/prototipo_fisico/prototipo-fisico-off.jpeg` | `document/assets/prototipo-fisico/fotos/prototipo-fisico-off.jpeg` | `document/documentacao.md` |
| `document/assets/prototipo_fisico/prototipo-fisico-on.jpeg` | `document/assets/prototipo-fisico/fotos/prototipo-fisico-on.jpeg` | `document/documentacao.md` |
| `document/assets/wokwi/ct_01.png` | `document/assets/prototipo-fisico/wokwi/ct_01.png` | `document/documentacao.md` |
| `document/assets/wokwi/ct_03.png` | `document/assets/prototipo-fisico/wokwi/ct_03.png` | `document/documentacao.md` |
| `document/assets/wokwi/ct_07.png` | `document/assets/prototipo-fisico/wokwi/ct_07.png` | `document/documentacao.md` |
| `document/assets/wokwi/ct_09.png` | `document/assets/prototipo-fisico/wokwi/ct_09.png` | `document/documentacao.md` |
| `document/assets/wokwi/esquema_eletrico_wokwi.png` | `document/assets/prototipo-fisico/esquemas/esquema_eletrico_wokwi.png` | `document/documentacao.md` |
| `document/outros/evidencias-fisicas/evidencias-fisicas.md` | `document/outros/evidencias/prototipo-fisico/evidencias-fisicas.md` | ninguém |
| `document/outros/evidencias-fisicas/montagem/montagem-vista-lateral.jpeg` | `document/assets/prototipo-fisico/fotos/montagem-vista-lateral.jpeg` | `document/outros/evidencias-fisicas/evidencias-fisicas.md` |
| `document/outros/evidencias-fisicas/montagem/montagem-vista-superior.jpeg` | `document/assets/prototipo-fisico/fotos/montagem-vista-superior.jpeg` | `document/outros/evidencias-fisicas/evidencias-fisicas.md` |
| `assets/prototipos/icones/` (23 SVG) | `assets/design/icones/` | `assets/prototipos/especificacoes.md`, `assets/prototipos/checklist-consistencia.md` |
| `assets/prototipos/evidencias/log-*.txt` (5 arquivos) | `document/outros/evidencias/prototipo-web/` | `casos-de-teste.md`, `src/app/src/casos.test.ts`, `src/dashboard/src/casos.test.ts` |
| `src/app/`, `src/dashboard/`, `src/compartilhado/` | `src/web/app/`, `src/web/dashboard/`, `src/web/compartilhado/` | `src/README.md`, `document/documentacao.md`, `document/outros/planejamento-rn-rtm.md`, `casos-de-teste.md`, `especificacoes.md` |
| `src/package.json`, `src/package-lock.json`, `src/tsconfig.base.json`, `src/.gitignore` | `src/web/` (mesmos nomes) | os comandos `cd src` do `README.md`, `document/documentacao.md` e `src/README.md` |
| `src/placeholder.md`, `src/firmware/placeholder.md`, `document/outros/placeholder.md` | apagados neste card (seção 7) | ninguém |

Os arquivos que não aparecem na tabela ficam onde estão. `src/package.json`, `src/package-lock.json`, `src/tsconfig.base.json` e `src/.gitignore` vão para `src/web/`, junto do código que configuram. Os comandos passam a rodar em `src/web`: `cd src/web`, `npm install` e `npm run ...`.

**`.gitignore`:** o da raiz (do modelo do curso) fica como está. O de `src/` (`node_modules/`, `dist/`, `*.apk`, chaves de assinatura) só vale para o código web, então vai para `src/web/.gitignore`; os padrões são relativos à pasta e continuam corretos (inclusive `app/dist-inst/`). O banco (`src/banco/`) terá o próprio `.gitignore`, com `.env`, no card #157.

## 5. O que quebra ao mover (a atualizar no card #154)

| Onde | O que atualizar |
|---|---|
| `document/documentacao.md` | Cerca de 35 caminhos de imagens, vídeos e links para evidências, mais 4 citações de `src/app/...` e `src/compartilhado/...` |
| `src/README.md` | As 11 linhas que citam `assets/prototipos/...` e as 9 que citam `src/app`, `src/dashboard` e `src/compartilhado` |
| `README.md` | Árvore de pastas (o logo `assets/inteli.png` não muda) |
| `casos-de-teste.md`, `especificacoes.md`, `checklist-consistencia.md`, `evidencias-fisicas.md` | Links relativos entre si e para as imagens, vídeos e logs (cada um vai para uma pasta diferente) |
| `document/outros/planejamento-rn-rtm.md` | Link para `casos-de-teste.md` e 4 citações de arquivos de teste em `src/` |
| Comentários de 5 arquivos em `src/` | Caminhos de `especificacoes.md` e dos `log-*.txt` |
| `cd src` nos comandos | `README.md` (linha 80), `document/documentacao.md` (1124) e `src/README.md` (109 e 230) passam a `cd src/web` |
| `package.json`, `tsconfig.base.json` e `package-lock.json` | **Nada a editar.** Eles movem junto com os três pacotes, então os `workspaces` (`compartilhado`, `dashboard`, `app`) e o `extends` dos `tsconfig.json` (`../tsconfig.base.json`) continuam relativos e corretos |
| Ícones do app | `src/app/src/assets/` tem os ícones usados no código, e `assets/prototipos/icones/` tem os do Figma. São conjuntos diferentes e nada no código aponta para os do Figma |

Depois de mover, o card #154 precisa rodar `npm install` (em `src/web`), `npm test`, `npm run build` e uma varredura de links nos `.md`. O projeto Android (`src/app/android/`) segue o `app/` para `src/web/app/android/`, e a compilação do `.apk` deve ser conferida uma vez (o `capacitor.config.ts` usa só caminhos relativos ao próprio pacote).

## 6. Cuidados

1. **Vídeos em LFS.** Ao mover `CT-17.mp4` e `CT11_CT-19.mp4` (hoje `CT-13.mp4` e `CT11_CT-14.mp4`), o ideal é commitá-los de novo já como ponteiros do LFS. O arquivo comum de 13 MB continua no histórico (só reescrever o histórico o tiraria, e não é recomendado).
2. **Conflito com MRs.** Nenhum MR está aberto agora. O card #154 deve ser feito em uma única janela, avisando o grupo para não abrir MR que mexa em `assets/`, `document/` ou `src/` até o merge.
3. **Dependências dos outros cards.** O banco (#157) e o manual (#164) usam as pastas novas (`src/banco/` e `document/assets/prototipo-fisico/`). Por isso a reorganização vem antes deles, no mesmo dia (09/11).

## 7. Decisões do grupo

Decididas em 09/11/2026 e já executadas neste card, porque nenhum arquivo é citado por outro e não há link a atualizar:

1. **Os três `placeholder.md`** (`src/`, `src/firmware/` e `document/outros/`) foram apagados.
2. **Os três arquivos sem citação foram movidos, sem apagar:** `dashboard-teclado-foco.png` para `assets/design/`, e `template-persona.html` e `template-persona.png` para `document/assets/usuario/`. Eles saem da tabela da seção 4 como pendentes: o resto da movimentação é o card #154.

3. **Código em `src/web/`** (decidido em 09/11/2026): os três pacotes, o `package.json`, o `tsconfig.base.json`, o lockfile e o `.gitignore` vão para `src/web/`. Em `src/` ficam só o `README.md` e as pastas `web/`, `firmware/` e `banco/`. A movimentação é do card #154.
4. **Linha sumida da evidência de localização** no `casos-de-teste.md`: corrigida em 09/11/2026, em commit à parte neste mesmo branch.
