/**
 * Ponto de entrada do pacote `@solaris/compartilhado`.
 *
 * Reúne o que o dashboard e o app usam em comum: tipos do contrato, regras (nível, status, desatualizada,
 * distância), bairros de Santo André e leitura da localização no aparelho (RN18), tokens do Figma, o "agora" simulado e os dados simulados.
 * O CSS dos tokens é importado à parte: `import "@solaris/compartilhado/tokens.css"`.
 */
export * from "./tipos.ts";
export * from "./regras.ts";
export * from "./bairros.ts";
export * from "./calor.ts";
export * from "./localizacao.ts";
export * from "./tokens.ts";
export * from "./agora.ts";
export * from "./banco.ts";
export * from "./dados/index.ts";
