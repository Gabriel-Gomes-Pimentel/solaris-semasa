import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync(new URL("./planta.css", import.meta.url), "utf8");
const cor = (nome: string) => {
  const hex = css.match(new RegExp(`--painel-cor-${nome}: (#[0-9a-f]{6});`))![1]!;
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
};
const contraste = (a: string, b: string) => {
  const [claro, escuro] = [cor(a), cor(b)].sort((x, y) => y - x);
  return (claro! + 0.05) / (escuro! + 0.05);
};

describe("contraste do visual do painel (WCAG AA)", () => {
  const textos = ["texto", "texto-apoio", "acao", "confortavel-texto", "atencao-texto", "grave-texto", "sem-nivel-texto"];
  it("todo texto passa sobre o fundo, a superfície e a superfície suave", () => {
    for (const t of textos) for (const f of ["fundo", "superficie", "superficie-suave"]) expect(contraste(t, f), `${t} em ${f}`).toBeGreaterThanOrEqual(4.5);
  });
  it("o texto de cada nível passa sobre o fundo suave dele", () => {
    for (const n of ["confortavel", "atencao", "grave", "sem-nivel"]) expect(contraste(`${n}-texto`, `${n}-suave`), n).toBeGreaterThanOrEqual(4.5);
  });
});
