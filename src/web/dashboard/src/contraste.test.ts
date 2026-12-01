import { describe, expect, it } from "vitest";
import { coresPainel } from "../../compartilhado/src/tokens.ts";

const luz = (nome: keyof typeof coresPainel) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(coresPainel[nome].slice(i, i + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
};
const contraste = (a: keyof typeof coresPainel, b: keyof typeof coresPainel) => {
  const [claro, escuro] = [luz(a), luz(b)].sort((x, y) => y - x);
  return (claro! + 0.05) / (escuro! + 0.05);
};

describe("contraste das combinações do painel (WCAG AA)", () => {
  it("texto sobre o fundo e as superfícies", () => {
    const textos = ["texto", "texto-apoio", "painel-menu", "confortavel", "confortavel-texto", "atencao-texto", "grave-texto", "sem-nivel-texto"] as const;
    for (const t of textos) for (const f of ["fundo", "superficie", "superficie-suave"] as const) expect(contraste(t, f), `${t} em ${f}`).toBeGreaterThanOrEqual(4.5);
  });
  it("texto sobre o verde do menu, sobre o âmbar e sobre as cores de nível dos pinos", () => {
    const pares = [
      ["texto-sobre-menu", "painel-menu"], ["painel-menu", "fundo"], ["painel-menu", "destaque"], ["sobre-confortavel", "confortavel"],
      ["sobre-atencao", "atencao"], ["sobre-grave", "grave"], ["sobre-sem-nivel", "sem-nivel"],
    ] as const;
    for (const [a, b] of pares) expect(contraste(a, b), `${a} em ${b}`).toBeGreaterThanOrEqual(4.5);
  });
});
