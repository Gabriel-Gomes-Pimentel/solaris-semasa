/**
 * Design tokens do Figma (arquivo do Solaris), lidos das variáveis e dos estilos de texto.
 *
 * Esta é a ÚNICA fonte dos tokens no código: o arquivo `tokens.css` é gerado a partir daqui
 * (`npm run tokens`) e um teste confere que os dois continuam iguais. Os nomes são os mesmos do Figma.
 * Fonte de referência: `document/outros/prototipos/especificacoes.md`.
 *
 * ATENÇÃO: as FONTES do código são diferentes das do Figma (decisão para o código, sem mudar o Figma): o Figma usa
 * DM Sans, Fraunces e Bricolage Grotesque; aqui são Manrope, Playfair Display e Atkinson Hyperlegible Next.
 * Cores, medidas, tamanhos e alturas de linha continuam os do Figma.
 *
 * Os dois protótipos têm estilos próprios, por decisão do grupo: o app prioriza a leitura ao sol
 * e o dashboard segue o estilo da prefeitura. Os NOMES dos níveis e dos status são iguais; os valores
 * de cor, não.
 */

/** Cores do dashboard (coleção "Solaris — cores"). */
export const coresPainel = {
  fundo: "#F1F6ED",
  superficie: "#FFFFFF",
  "superficie-suave": "#E4EDE2",
  texto: "#0E1F2A",
  "texto-apoio": "#3E5247",
  borda: "#CFDDD2",
  "borda-controle": "#6E8A77",
  acao: "#2E6B45",
  "acao-pressionada": "#17402B",
  "sobre-acao": "#FFFFFF",
  foco: "#17402B",
  destaque: "#F2B540",
  "painel-menu": "#17402B",
  "texto-sobre-menu": "#F1F6ED",
  confortavel: "#2E6B45",
  "sobre-confortavel": "#FFFFFF",
  "confortavel-suave": "#E3F1E4",
  "confortavel-texto": "#1F5C36",
  atencao: "#F2B540",
  "sobre-atencao": "#0E1F2A",
  "atencao-suave": "#FDF1D6",
  "atencao-texto": "#7A5200",
  grave: "#B23A1E",
  "sobre-grave": "#FFFFFF",
  "grave-suave": "#FCE6DF",
  "grave-texto": "#A8361B",
  "sem-nivel": "#4F5B55",
  "sobre-sem-nivel": "#FFFFFF",
  "sem-nivel-suave": "#ECEEEC",
  "sem-nivel-texto": "#4F5B55",
  "temp-refugio": "#2E6B45",
  "temp-cidade": "#3E5247",
  "grafico-umidade": "#8A5A00",
  "grafico-grade": "#E4EDE2",
} as const;

/** Cores do app (coleção "Solaris app — cores"). */
export const coresApp = {
  papel: "#FAF4E6",
  superficie: "#FFFFFF",
  linha: "#DDD5C0",
  tinta: "#14221A",
  "tinta-suave": "#435046",
  floresta: "#0B4A2B",
  folha: "#1F7A47",
  sol: "#F5A11D",
  "sol-claro": "#FFC857",
  /** Laranja do sol para TEXTO sobre fundo claro (4,7:1 sobre branco); o `sol` só serve para barras e preenchimentos. */
  "sol-texto": "#A86400",
  "sobre-floresta": "#FFFFFF",
  "floresta-suave": "#E3EDDF",
  conf: "#1B7F46",
  "sobre-conf": "#FFFFFF",
  "conf-suave": "#E1F0E5",
  atencao: "#F7B500",
  "sobre-atencao": "#14221A",
  "atencao-suave": "#FFF1C7",
  grave: "#C23B1A",
  "sobre-grave": "#FFFFFF",
  "grave-suave": "#FBE3DB",
  "sem-nivel": "#5B6660",
  "sobre-sem-nivel": "#FFFFFF",
  "sem-nivel-suave": "#E8E4D8",
  "mapa-base": "#EFE9D6",
  "mapa-agua": "#C9DDE0",
  "mapa-parque": "#D5E3C7",
  "mapa-via": "#FFFFFF",
  /** Anel de foco visível (card #68): o mesmo verde-escuro do dashboard, 11,6:1 sobre fundo claro. */
  foco: "#17402B",
} as const;

/** Medidas do dashboard (coleção "Solaris — medidas"), em pixels. */
export const medidasPainel = {
  "espaco-1": 4,
  "espaco-2": 8,
  "espaco-3": 12,
  "espaco-4": 16,
  "espaco-5": 24,
  "espaco-6": 32,
  "espaco-7": 48,
  "alvo-toque-app": 56,
  "alvo-toque-painel": 40,
  "raio-pequeno": 8,
  "raio-medio": 12,
  "raio-grande": 16,
  "raio-pilula": 999,
} as const;

/** Medidas do app (coleção "Solaris app — medidas"), em pixels. */
export const medidasApp = {
  "esp-1": 4,
  "esp-2": 8,
  "esp-3": 12,
  "esp-4": 16,
  "esp-5": 24,
  "esp-6": 32,
  "esp-7": 48,
  "alvo-toque": 56,
  /** Altura mínima de controles secundários (filtros, links, faixa), card #68. */
  "alvo-minimo": 48,
  /** Margem lateral das telas do app no Figma. */
  "margem-tela": 20,
  /** Espaços intermediários usados nas telas do Figma (faixa, linhas da lista e selo). */
  "esp-faixa": 10,
  "esp-linha": 14,
  /** Largura da barra de cor do nível nas linhas da lista. */
  "barra-nivel": 6,
  /** Anel de foco: espessura e afastamento (card #68). */
  "foco-anel": 3,
  /** Alturas da tela de refúgios: mapa no celular (Figma A1) e no tablet, e barra inferior. */
  "altura-mapa": 140,
  "altura-mapa-tablet": 240,
  "altura-barra-inferior": 76,
  /** Larguras do layout responsivo do app (site): coluna no tablet, coluna da lista e tela no computador. */
  "largura-tablet": 720,
  "largura-coluna-lista": 440,
  "largura-computador": 1440,
  "raio-pequeno": 6,
  "raio-medio": 12,
} as const;

/** Um estilo de texto do Figma. `espacamento` é o espaçamento entre letras (px, ou % se `espacamentoEmPercentual`). */
export interface EstiloTexto {
  familia: string;
  peso: number;
  tamanho: number;
  linha: number;
  espacamento: number;
  espacamentoEmPercentual?: boolean;
}

/** Estilos de texto do app (prefixo "Solaris/" no Figma). Fonte: Atkinson Hyperlegible Next (pensada para leitura, também ao sol). */
export const estilosTextoApp = {
  numero: { familia: "Atkinson Hyperlegible Next", peso: 800, tamanho: 88, linha: 88, espacamento: 0 },
  "titulo-grande": { familia: "Atkinson Hyperlegible Next", peso: 800, tamanho: 44, linha: 36, espacamento: 0 },
  titulo: { familia: "Atkinson Hyperlegible Next", peso: 800, tamanho: 32, linha: 36, espacamento: 0 },
  subtitulo: { familia: "Atkinson Hyperlegible Next", peso: 700, tamanho: 22, linha: 26, espacamento: 0 },
  marca: { familia: "Atkinson Hyperlegible Next", peso: 800, tamanho: 24, linha: 26, espacamento: 0 },
  corpo: { familia: "Atkinson Hyperlegible Next", peso: 400, tamanho: 18, linha: 26, espacamento: 0 },
  "corpo-forte": { familia: "Atkinson Hyperlegible Next", peso: 700, tamanho: 18, linha: 26, espacamento: 0 },
  "corpo-pequeno-forte": { familia: "Atkinson Hyperlegible Next", peso: 700, tamanho: 14, linha: 26, espacamento: 0 },
  apoio: { familia: "Atkinson Hyperlegible Next", peso: 400, tamanho: 16, linha: 22, espacamento: 0 },
  "apoio-forte": { familia: "Atkinson Hyperlegible Next", peso: 600, tamanho: 16, linha: 22, espacamento: 0 },
  "apoio-pequeno": { familia: "Atkinson Hyperlegible Next", peso: 400, tamanho: 14, linha: 22, espacamento: 0 },
  "apoio-pequeno-forte": { familia: "Atkinson Hyperlegible Next", peso: 600, tamanho: 14, linha: 22, espacamento: 0 },
  "apoio-medio-forte": { familia: "Atkinson Hyperlegible Next", peso: 600, tamanho: 15, linha: 22, espacamento: 0 },
  rotulo: { familia: "Atkinson Hyperlegible Next", peso: 700, tamanho: 14, linha: 16, espacamento: 8, espacamentoEmPercentual: true },
} as const satisfies Record<string, EstiloTexto>;

/** Estilos de texto do dashboard (prefixos "Painel/" e "Comum/" no Figma). Fontes: Manrope e Playfair Display. */
export const estilosTextoPainel = {
  indicador: { familia: "Manrope", peso: 700, tamanho: 36, linha: 40, espacamento: 0 },
  titulo: { familia: "Playfair Display", peso: 600, tamanho: 32, linha: 38, espacamento: 0 },
  "titulo-grande": { familia: "Playfair Display", peso: 600, tamanho: 44, linha: 50, espacamento: 0 },
  secao: { familia: "Manrope", peso: 600, tamanho: 20, linha: 28, espacamento: 0 },
  "corpo-grande": { familia: "Manrope", peso: 400, tamanho: 18, linha: 24, espacamento: 0 },
  corpo: { familia: "Manrope", peso: 400, tamanho: 16, linha: 24, espacamento: 0 },
  "corpo-forte": { familia: "Manrope", peso: 600, tamanho: 16, linha: 24, espacamento: 0 },
  tabela: { familia: "Manrope", peso: 400, tamanho: 14, linha: 20, espacamento: 0 },
  "tabela-forte": { familia: "Manrope", peso: 600, tamanho: 14, linha: 20, espacamento: 0 },
  "rotulo-pequeno": { familia: "Manrope", peso: 700, tamanho: 12, linha: 20, espacamento: 6, espacamentoEmPercentual: true },
  "rotulo-medio": { familia: "Manrope", peso: 700, tamanho: 13, linha: 20, espacamento: 6, espacamentoEmPercentual: true },
  sobrelinha: { familia: "Manrope", peso: 700, tamanho: 14, linha: 20, espacamento: 1.5 },
  marca: { familia: "Playfair Display", peso: 600, tamanho: 24, linha: 30, espacamento: 0 },
} as const satisfies Record<string, EstiloTexto>;
