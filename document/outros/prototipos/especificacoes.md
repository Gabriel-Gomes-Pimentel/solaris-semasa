# Especificações dos protótipos (para o desenvolvimento)

Resumo dos tokens, estilos, componentes e exportações do Figma (arquivo do Solaris, páginas **App (Solaris)**, **Dashboard** e **Design System**). Os valores vêm das variáveis e dos estilos do próprio arquivo, lidos na entrega da Sprint 2. Dados simulados: o "agora" é 29/10/2026, 14:35.

## Telas

| Protótipo | Tamanho do quadro | Observação |
|---|---|---|
| App (população) | 390 × 844 px | Alvo de toque de 56 px; leitura ao sol (cores fortes e texto grande) |
| Dashboard (gestão) | 1920 × 1080 px | Alvo de clique de 40 px; menu lateral fixo à esquerda |

## Cores

O app e o dashboard têm estilos visuais próprios, por decisão do grupo: o app prioriza a leitura ao sol, e o dashboard segue o estilo da prefeitura. Os **nomes** dos níveis e dos status são iguais nos dois; os valores de cor, não (ver o checklist de consistência).

### Dashboard (coleção "Solaris — cores")

| Token | Valor | Token | Valor |
|---|---|---|---|
| fundo | #F1F6ED | superficie | #FFFFFF |
| superficie-suave | #E4EDE2 | texto | #0E1F2A |
| texto-apoio | #3E5247 | borda | #CFDDD2 |
| borda-controle | #6E8A77 | acao | #2E6B45 |
| acao-pressionada | #17402B | sobre-acao | #FFFFFF |
| foco | #17402B | destaque | #F2B540 |
| painel-menu | #17402B | texto-sobre-menu | #F1F6ED |
| confortavel | #2E6B45 | confortavel-suave | #E3F1E4 |
| confortavel-texto | #1F5C36 | sobre-confortavel | #FFFFFF |
| atencao | #F2B540 | atencao-suave | #FDF1D6 |
| atencao-texto | #7A5200 | sobre-atencao | #0E1F2A |
| grave | #B23A1E | grave-suave | #FCE6DF |
| grave-texto | #A8361B | sobre-grave | #FFFFFF |
| sem-nivel | #4F5B55 | sem-nivel-suave | #ECEEEC |
| sem-nivel-texto | #4F5B55 | sobre-sem-nivel | #FFFFFF |
| temp-refugio | #2E6B45 | temp-cidade | #3E5247 |
| grafico-umidade | #8A5A00 | grafico-grade | #E4EDE2 |

### App (coleção "Solaris app — cores")

| Token | Valor | Token | Valor |
|---|---|---|---|
| papel | #FAF4E6 | superficie | #FFFFFF |
| linha | #DDD5C0 | tinta | #14221A |
| tinta-suave | #435046 | floresta | #0B4A2B |
| folha | #1F7A47 | sol | #F5A11D |
| sol-claro | #FFC857 | floresta-suave | #E3EDDF |
| sol-texto | #A86400 | | |
| sobre-floresta | #FFFFFF | conf | #1B7F46 |
| conf-suave | #E1F0E5 | sobre-conf | #FFFFFF |
| atencao | #F7B500 | atencao-suave | #FFF1C7 |
| sobre-atencao | #14221A | grave | #C23B1A |
| grave-suave | #FBE3DB | sobre-grave | #FFFFFF |
| sem-nivel | #5B6660 | sem-nivel-suave | #E8E4D8 |
| sobre-sem-nivel | #FFFFFF | mapa-base | #EFE9D6 |
| mapa-agua | #C9DDE0 | mapa-parque | #D5E3C7 |
| mapa-via | #FFFFFF | | |

## Medidas

| Token (dashboard / app) | Valor |
|---|---|
| espaco/1 ou esp/1 | 4 px |
| espaco/2 ou esp/2 | 8 px |
| espaco/3 ou esp/3 | 12 px |
| espaco/4 ou esp/4 | 16 px |
| espaco/5 ou esp/5 | 24 px |
| espaco/6 ou esp/6 | 32 px |
| espaco/7 ou esp/7 | 48 px |
| alvo/toque-app (no app: alvo/toque) | 56 px |
| alvo/toque-painel | 40 px |
| raio/pequeno | 8 px no dashboard, 6 px no app |
| raio/medio | 12 px |
| raio/grande e raio/pilula (só no dashboard) | 16 px e 999 px |

## Estilos de texto

| Estilo | Fonte | Tamanho / linha | Letra |
|---|---|---|---|
| Solaris/Número | Bricolage Grotesque ExtraBold | 88 / 88 | −2% |
| Solaris/Título | Bricolage Grotesque ExtraBold | 32 / 36 | −1% |
| Solaris/Subtítulo | Bricolage Grotesque Bold | 22 / 26 | 0 |
| Solaris/Marca | Bricolage Grotesque ExtraBold | 24 / 26 | −1% |
| Solaris/Corpo e Corpo forte | Atkinson Hyperlegible Next Regular e Bold | 18 / 26 | 0 |
| Solaris/Apoio e Apoio forte | Atkinson Hyperlegible Next Regular e SemiBold | 16 / 22 | 0 |
| Solaris/Rótulo | Atkinson Hyperlegible Next Bold | 13 / 16 | 8% |
| Painel/Indicador | DM Sans Bold | 36 / 40 | 0 |
| Painel/Título | Fraunces SemiBold | 32 / 38 | 0 |
| Painel/Seção | DM Sans SemiBold | 20 / 28 | 0 |
| Painel/Corpo e Corpo forte | DM Sans Regular e SemiBold | 16 / 24 | 0 |
| Painel/Tabela | DM Sans Regular | 14 / 20 | 0 |
| Solaris/Título grande | Bricolage Grotesque ExtraBold | 44 / 36 | −1% |
| Solaris/Corpo pequeno forte | Atkinson Hyperlegible Next Bold | 14 / 26 | 0 |
| Solaris/Apoio pequeno e Apoio pequeno forte | Atkinson Hyperlegible Next Regular e SemiBold | 14 / 22 | 0 |
| Solaris/Apoio médio forte | Atkinson Hyperlegible Next SemiBold | 15 / 22 | 0 |
| Painel/Corpo grande | DM Sans Regular | 18 / 24 | 0 |
| Painel/Tabela forte | DM Sans SemiBold | 14 / 20 | 0 |
| Painel/Tabela forte (linha 24) | DM Sans SemiBold | 14 / 24 | 0 |
| Painel/Extra — DM Sans SemiBold 24/28 e 28/28 | DM Sans SemiBold | 24 / 28 e 28 / 28 | 0 |
| Painel/Extra — Fraunces SemiBold 28/38 | Fraunces SemiBold | 28 / 38 | 0 |
| Comum/Título grande | Fraunces SemiBold | 44 / 50 | 0 |
| Comum/Rótulo pequeno e Rótulo médio | DM Sans Bold | 12 e 13 / 20 | 6% |
| Comum/Rótulo pequeno (1,5 px) | DM Sans Bold | 12 / 20 | 1,5 px |
| Comum/Sobrelinha | DM Sans Bold | 14 / 20 | 1,5 px |
| Comum/Marca | Fraunces SemiBold | 24 / 30 | 0 |

A coluna "Letra" é o espaçamento entre letras: em **%** do tamanho da fonte quando traz o sinal de porcentagem, em **px** nos demais (o valor 0 vale nos dois).

O app usa os estilos **Solaris/…** e o dashboard usa **Painel/…** e **Comum/…**. Todos os textos das telas finais têm um desses estilos vinculados. Os estilos **App/…** (DM Sans) são da versão anterior do app e não são usados nas telas finais.

### Fontes no código

As famílias da tabela acima são as do **Figma**. No **código** (escolha do desenvolvedor no card #71, sem mudar o Figma) elas são trocadas, e todo o resto (tamanho, altura de linha, espaçamento, cores e medidas) continua o da tabela:

| No Figma | No código | Onde |
|---|---|---|
| Bricolage Grotesque (estilos Solaris/…; a Atkinson do Figma continua) | Atkinson Hyperlegible Next | app |
| DM Sans (estilos Painel/… e Comum/…) | Manrope | dashboard |
| Fraunces (estilos Painel/… e Comum/…) | Playfair Display | dashboard |

A fonte de verdade do código é `src/web/compartilhado/src/tokens.ts`. Quem for comparar o código com o Figma deve esperar só essa diferença de fonte.

## Componentes e estados

### App (página App (Solaris))

| Componente | Variantes |
|---|---|
| Selo de nível | Grave, Atenção, Confortável, Sem nível |
| Botão | Primário, Secundário |
| Segmento (filtro) | Ativo, Inativo |
| Barra inferior | Refúgios, Sobre, Instalar |
| Barra inferior (instalado) | Refúgios, Sobre, Compartilhar |
| Botão de instalação | Google Play, App Store, Pelo site (no código só existe "Pelo site": as lojas ficam fora do escopo do MVP) |
| Aviso fixo | "Não é alerta oficial. Alertas: Defesa Civil." (único) |
| Linha de refúgio | Nome, distância, tipo, selo de nível e funcionamento (único) |

### Dashboard (página Dashboard)

| Componente | Variantes |
|---|---|
| Selo de nível (painel) | Confortável, Atenção, Grave, Sem nível |
| Selo de status (dispositivo) | Online, Sem comunicação e Falha de sensor (os status da RN11), mais "Em manutenção", que é a situação do cadastro e usa o mesmo selo |
| Marcador de refúgio (mapa) | Confortável, Atenção, Grave e Sem comunicação, cada um selecionado ou não |
| Selo de prioridade (manutenção) | Alta, Média, Baixa |
| Menu lateral | Visão geral, Refúgios, Histórico, Dispositivos, Manutenção, Cadastro, Configurações do perfil |
| Cartão — Refúgio (cadastro) | Confirmado, Buscando, Não encontrado |

Na página **Design System** ficam a fundação e a biblioteca de componentes reutilizados (botão, filtro, campo de texto com Normal, Foco e Erro, aviso com Informação, Atenção, Erro e Sucesso, entre outros).

## Regras de exibição (RN02, RN05 e RN11)

- **Nível** (só com leitura válida e atual): Confortável, Atenção ou Grave, sempre com **cor + palavra + ícone**. Grave: temperatura ≥ 32 °C ou umidade < 30%; Atenção: temperatura ≥ 29 °C ou umidade < 40%.
- **Status do dispositivo**: Online, Sem comunicação (mais de 2× o intervalo de envio, 60 s) ou Falha de sensor. "Em manutenção" é a situação do cadastro, separada do status.
- **Leitura desatualizada** é uma marca na leitura ("Sem dado recente"), não um status. Com falha de sensor ou sem comunicação, o nível não aparece e a última leitura não é mostrada como atual.
- **Códigos** de dispositivo: RC-01, RC-02… (dois dígitos); um dispositivo vincula-se a um único refúgio (RN07).

## Ícones

- **App:** os 23 ícones estão em [`icones/`](../../../assets/design/icones/) como SVG, com traço de 2,4 px (2,2 px nos de 30 px) e cantos arredondados. Tamanhos: 18, 20, 22, 24, 26, 28, 30 e 38 px. O nome do arquivo é o nome do ícone no Figma, sem o prefixo `icon/`. Cores: as do app (floresta, folha, tinta e branco sobre fundo colorido).
- **Dashboard:** os ícones são vetores de traço fino (busca, setas, chave, alerta, wifi, relógio, bateria, termômetro, gota, planilha e outros) usados como instâncias nas telas. Não foram exportados em lote; use o painel Dev Mode do Figma para copiar o SVG de cada um, ou uma biblioteca de ícones de traço equivalente.

## Exportações

| Arquivo | Conteúdo |
|---|---|
| `app-mapa-lista.png` | Lista, bairro, escolha de bairro, leitura desatualizada, lista vazia e carregando; lista rolada com sem comunicação e falha de sensor |
| `app-detalhe-estados.png` | Detalhe nos três níveis e estados de localização negada, sem conexão, leitura desatualizada e sem comunicação |
| `dashboard-acesso-visao-geral.png` | Login e erros, visão geral e refúgios (lista, mapa e sem resultado) |
| `dashboard-detalhe-historico-cadastro.png` | Detalhe do refúgio e do dispositivo com defeito, histórico, dispositivos e cadastro |
| `app-fluxo.mp4` e `dashboard-fluxo.mp4` | Vídeos dos fluxos navegáveis (Git LFS) |
