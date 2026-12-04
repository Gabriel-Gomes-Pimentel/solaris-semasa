/**
 * Testes do mapa de calor compartilhado (card #74): quais refúgios entram (RN05, RN11, RN17) e a cor de cada
 * temperatura (RN02). A camada do Leaflet não é testada aqui porque precisa de navegador.
 */
import { describe, expect, it } from "vitest";
import { AGORA } from "./agora.ts";
import { corDe, metros, pontosDeCalor, type Cor, amostraDeCalor } from "./calor.ts";
import { refugios, dispositivos } from "./dados/index.ts";
import { calcularStatus } from "./regras.ts";

const cores: Cor[] = [[0, 255, 0], [255, 255, 0], [255, 0, 0]];
const linhas = refugios.map((refugio) => ({
  refugio,
  status: calcularStatus(refugio.leitura, dispositivos.find((d) => d.refugio_id === refugio.id)!, AGORA),
}));

describe("pontosDeCalor (RN05, RN11, RN17)", () => {
  it("só entram refúgios online; sem comunicação e falha de sensor ficam de fora", () => {
    const pontos = pontosDeCalor(linhas);
    expect(pontos).toHaveLength(linhas.filter((l) => l.status === "online").length);
    expect(pontos.length).toBeLessThan(refugios.length);
  });

  it("lista vazia não dá pontos", () => {
    expect(pontosDeCalor([])).toEqual([]);
  });
});

describe("corDe (RN02)", () => {
  it("verde até 26 °C, amarelo em 29 °C e vermelho a partir de 32 °C", () => {
    expect(corDe(20, cores)).toEqual([0, 255, 0]);
    expect(corDe(26, cores)).toEqual([0, 255, 0]);
    expect(corDe(29, cores)).toEqual([255, 255, 0]);
    expect(corDe(32, cores)).toEqual([255, 0, 0]);
    expect(corDe(40, cores)).toEqual([255, 0, 0]);
  });

  it("entre 29 °C e 32 °C a cor passa do amarelo ao vermelho", () => {
    expect(corDe(30.5, cores)).toEqual([255, 128, 0]);
  });
});

describe("metros", () => {
  it("zero para o mesmo ponto e cerca de 111 km por grau de latitude", () => {
    expect(metros({ lat: -23.66, lng: -46.53 }, { lat: -23.66, lng: -46.53 })).toBe(0);
    expect(Math.round(metros({ lat: 0, lng: 0 }, { lat: 1, lng: 0 }) / 1000)).toBe(111);
  });
});

describe("amostraDeCalor", () => {
  const cores: Cor[] = [[0, 100, 0], [200, 200, 0], [200, 0, 0]];
  it("no sensor tem a cor da temperatura dele; longe de todos fica transparente", () => {
    const ponto = { lat: -23.66, lng: -46.53, t: 33 };
    const perto = amostraDeCalor(ponto, [ponto], cores);
    expect(perto.slice(0, 3)).toEqual([200, 0, 0]);
    expect(perto[3]).toBeGreaterThan(150);
    expect(amostraDeCalor({ lat: -23.7, lng: -46.53 }, [ponto], cores)[3]).toBe(0);
    expect(amostraDeCalor(ponto, [], cores)).toEqual([0, 0, 0, 0]);
  });
});
