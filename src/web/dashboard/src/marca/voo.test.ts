import { describe, expect, it } from "vitest";
import { desenhoNaCaixa, transformacao } from "./voo.ts";

describe("o voo da logo", () => {
  it("o desenho fica inteiro e centrado na caixa", () => {
    const d = desenhoNaCaixa({ x: 10, y: 20, largura: 113, altura: 200 });
    expect([d.largura, d.altura].map((v) => Math.round(v * 10) / 10)).toEqual([113, 123.6]);
    expect([d.x, Math.round(d.y * 10) / 10]).toEqual([10, 58.2]);
  });
  it("a transformação põe o desenho em cima do alvo", () => {
    const elemento = { x: 100, y: 100 };
    const desenho = { x: 110, y: 130 };
    const alvo = { x: 20, y: 30 };
    const [dx, dy, k] = transformacao(elemento, desenho, alvo, 0.5).match(/-?\d+(\.\d+)?/g)!.map(Number) as [number, number, number];
    // Com a origem no canto do elemento, um ponto vai para canto + k × (ponto − canto) + deslocamento.
    expect([elemento.x + k * (desenho.x - elemento.x) + dx, elemento.y + k * (desenho.y - elemento.y) + dy]).toEqual([alvo.x, alvo.y]);
  });
});
