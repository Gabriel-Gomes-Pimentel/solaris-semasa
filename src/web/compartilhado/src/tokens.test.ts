/**
 * Testes dos tokens: o `tokens.css` gravado é o mesmo que `npm run tokens` geraria, e os níveis e status
 * existem nos dois protótipos com os mesmos nomes.
 */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { montarCss } from "../scripts/gerar-tokens.ts";
import { coresApp, coresPainel, estilosTextoApp, estilosTextoPainel, medidasApp, medidasPainel } from "./tokens.ts";

describe("tokens do Figma", () => {
  it("tokens.css está em dia com tokens.ts (rode `npm run tokens` se este teste falhar)", () => {
    // O Git pode trocar as quebras de linha no Windows (CRLF); o conteúdo é o que importa.
    const gravado = readFileSync(new URL("./tokens.css", import.meta.url), "utf-8").replaceAll("\r\n", "\n");
    expect(gravado).toBe(montarCss());
  });
  it("as cores dos níveis existem no app e no dashboard (nomes diferentes de variável, mesma função)", () => {
    expect(coresPainel.confortavel).toBeDefined();
    expect(coresPainel.atencao).toBeDefined();
    expect(coresPainel.grave).toBeDefined();
    expect(coresPainel["sem-nivel"]).toBeDefined();
    expect(coresApp.conf).toBeDefined();
    expect(coresApp.atencao).toBeDefined();
    expect(coresApp.grave).toBeDefined();
    expect(coresApp["sem-nivel"]).toBeDefined();
  });
  it("todas as cores são hexadecimais de 6 dígitos", () => {
    for (const cor of [...Object.values(coresPainel), ...Object.values(coresApp)]) expect(cor).toMatch(/^#[0-9A-F]{6}$/);
  });
  it("a escala de espaçamento é a mesma nos dois (4, 8, 12, 16, 24, 32 e 48 px)", () => {
    const painel = [1, 2, 3, 4, 5, 6, 7].map((n) => medidasPainel[`espaco-${n}` as keyof typeof medidasPainel]);
    const app = [1, 2, 3, 4, 5, 6, 7].map((n) => medidasApp[`esp-${n}` as keyof typeof medidasApp]);
    expect(painel).toEqual([4, 8, 12, 16, 24, 32, 48]);
    expect(app).toEqual(painel);
  });
  it("o alvo de toque do app é 56 px e o do dashboard 40 px", () => {
    expect(medidasApp["alvo-toque"]).toBe(56);
    expect(medidasPainel["alvo-toque-painel"]).toBe(40);
  });
  it("os estilos de texto têm fonte, tamanho e altura de linha", () => {
    for (const e of [...Object.values(estilosTextoApp), ...Object.values(estilosTextoPainel)]) {
      expect(e.familia.length).toBeGreaterThan(0);
      expect(e.tamanho).toBeGreaterThan(0);
      expect(e.linha).toBeGreaterThan(0);
    }
  });
});
