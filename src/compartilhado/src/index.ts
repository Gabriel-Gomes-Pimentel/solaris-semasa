/**
 * Ponto de entrada do pacote `@solaris/compartilhado`.
 *
 * Reúne o que o dashboard e o app usam em comum: tipos do contrato, regras (nível, status, desatualizada,
 * distância), tokens do Figma, o "agora" simulado e os dados simulados.
 * O CSS dos tokens é importado à parte: `import "@solaris/compartilhado/tokens.css"`.
 */
export * from "./tipos.ts";
export * from "./regras.ts";
export * from "./tokens.ts";
export * from "./agora.ts";
export * from "./dados/index.ts";
