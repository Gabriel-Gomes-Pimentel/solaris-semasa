import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync(new URL("./tema.css", import.meta.url), "utf8");
const escuro = Object.fromEntries([...css.matchAll(/--app-cor-([a-z-]+): (#[0-9a-f]{6});/g)].map((m) => [m[1]!, m[2]!]));

const luz = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
};
const contraste = (a: string, b: string) => {
  const [maior, menor] = [luz(a), luz(b)].sort((x, y) => y - x);
  return (maior! + 0.05) / (menor! + 0.05);
};
const passa = (a: string, b: string) => expect(contraste(escuro[a]!, escuro[b]!), `${a} em ${b}`).toBeGreaterThanOrEqual(4.5);

describe("contraste do tema escuro do app (WCAG AA)", () => {
  it("texto sobre o fundo e as superfícies", () => {
    for (const t of ["tinta", "tinta-suave", "floresta", "grave"]) for (const f of ["papel", "superficie", "floresta-suave"]) passa(t, f);
  });
  it("texto sobre os botões e sobre cada nível", () => {
    passa("sobre-floresta", "floresta");
    for (const n of ["conf", "atencao", "grave", "sem-nivel"]) passa(`sobre-${n}`, n);
  });
});
