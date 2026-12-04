import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { coresPainel } from "../../compartilhado/src/tokens.ts";

type Nome = keyof typeof coresPainel;
type Cores = Record<string, string>;

const css = readFileSync(new URL("./escuro.css", import.meta.url), "utf8");
const claro: Cores = { ...coresPainel, "tinta-forte": coresPainel["painel-menu"] };
const escuro: Cores = {
  ...Object.fromEntries([...css.matchAll(/--painel-cor-([a-z-]+): (#[0-9a-f]{6});/g)].map((m) => [m[1]!, m[2]!])),
  "tinta-forte": css.match(/--tinta-forte: (#[0-9a-f]{6});/)![1]!,
};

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

describe.each([["claro", claro], ["escuro", escuro]])("contraste do tema %s (WCAG AA)", (_, cores) => {
  const passa = (a: string, b: string) => expect(contraste(cores[a]!, cores[b]!), `${a} em ${b}`).toBeGreaterThanOrEqual(4.5);
  it("tem todas as cores do painel", () => {
    for (const nome of Object.keys(coresPainel) as Nome[]) expect(cores[nome], nome).toMatch(/^#[0-9a-fA-F]{6}$/);
  });
  it("texto sobre o fundo e as superfícies", () => {
    const textos = ["texto", "texto-apoio", "tinta-forte", "acao", "confortavel", "confortavel-texto", "atencao-texto", "grave-texto", "sem-nivel-texto"];
    for (const t of textos) for (const f of ["fundo", "superficie", "superficie-suave"]) passa(t, f);
  });
  it("texto de cada nível sobre o fundo suave dele", () => {
    for (const n of ["confortavel", "atencao", "grave", "sem-nivel"]) passa(`${n}-texto`, `${n}-suave`);
  });
  it("texto sobre o verde do menu, a gota do item escolhido, o âmbar e as cores de nível", () => {
    passa("texto-sobre-menu", "painel-menu");
    passa("painel-menu", "texto-sobre-menu");
    for (const n of ["confortavel", "atencao", "grave", "sem-nivel"]) passa(`sobre-${n}`, n);
    passa("sobre-acao", "acao");
  });
});
