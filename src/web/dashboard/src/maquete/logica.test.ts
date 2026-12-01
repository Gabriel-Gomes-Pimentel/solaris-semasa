import { describe, expect, it } from "vitest";
import { AGORA, historico, refugios } from "@solaris/compartilhado";
import { todasAsLinhas } from "../refugios/logica.ts";
import { ATRASO_NA_RELEITURA_MIN, alturaDaColuna, envoltoria, instanteDe, minutoDe, primeiroMinuto, quadroDe, quadros, sol, sombraDe } from "./logica.ts";
import { modoInicial, motivoDaLeve } from "./preferencia.ts";

const agora = Date.parse(AGORA);

describe("o que a maquete mostra", () => {
  it("no presente segue as mesmas regras do painel: sem leitura atual não há valor", () => {
    const linhas = new Map(todasAsLinhas().map((l) => [l.refugio.id, l]));
    for (const q of quadros(agora)) {
      const l = linhas.get(q.refugio.id)!;
      expect([q.status, q.nivel]).toEqual([l.status, l.nivel]);
      if (q.status !== "online") expect([q.temperatura, q.rua]).toEqual([null, null]);
    }
  });
  it("voltando no dia, a leitura vale por um tempo e depois some", () => {
    const refugio = refugios[0]!;
    const valida = historico[refugio.id]!.find((x) => x.temperatura_c !== null)!;
    const t = Date.parse(valida.coletada_em);
    expect(quadroDe(refugio, t).temperatura).toBe(valida.temperatura_c);
    const antes = Date.parse(historico[refugio.id]![0]!.coletada_em) - 60_000;
    expect(quadroDe(refugio, antes)).toMatchObject({ status: "sem_comunicacao", temperatura: null });
    const ultima = Date.parse(historico[refugio.id]!.at(-1)!.coletada_em);
    expect(quadroDe(refugio, ultima + (ATRASO_NA_RELEITURA_MIN + 1) * 60_000, "2027-01-01T00:00:00-03:00").temperatura).toBeNull();
  });
  it("a régua vai da primeira leitura de hoje até o agora, no horário de Brasília", () => {
    expect(minutoDe(Date.parse("2026-10-29T14:35:00-03:00"))).toBe(875);
    expect(instanteDe(875, "2026-10-29T14:35:00-03:00")).toBe(Date.parse("2026-10-29T14:35:00-03:00"));
    expect(primeiroMinuto()).toBeLessThanOrEqual(minutoDe(agora) - 360);
  });
});

describe("sol, colunas e sombras", () => {
  it("em Santo André o sol de manhã está a leste, ao meio-dia alto e à tarde a oeste", () => {
    const [manha, meio, tarde] = ["08:00", "12:00", "17:00"].map((h) => sol(Date.parse(`2026-10-29T${h}:00-03:00`)));
    expect(meio!.altura).toBeGreaterThan(70);
    expect(manha!.azimute).toBeGreaterThan(60);
    expect(manha!.azimute).toBeLessThan(120);
    expect(tarde!.azimute).toBeGreaterThan(240);
    expect(tarde!.altura).toBeLessThan(25);
  });
  it("coluna cresce com a temperatura e fica na ponta fora da escala", () => {
    expect(alturaDaColuna(30)).toBeGreaterThan(alturaDaColuna(26));
    expect(alturaDaColuna(22)).toBeGreaterThan(alturaDaColuna(18));
    expect(alturaDaColuna(52.8)).toBe(alturaDaColuna(36));
    expect(alturaDaColuna(null)).toBeLessThan(alturaDaColuna(20));
  });
  it("sombra fica do lado oposto ao sol", () => {
    const quadrado: [number, number][] = [[0, 0], [0.0001, 0], [0.0001, 0.0001], [0, 0.0001], [0, 0]];
    const s = sombraDe(quadrado, 20, { altura: 45, azimute: 90 }); // sol a leste: sombra para oeste
    expect(Math.min(...s.map((p) => p[0]))).toBeLessThan(-0.0001);
    expect(Math.max(...s.map((p) => p[0]))).toBeCloseTo(0.0001);
    expect(envoltoria([[0, 0], [1, 0], [0.5, 0.2], [1, 1], [0, 1]])).toHaveLength(5);
  });
});

describe("maquete ou versão leve", () => {
  const bom = { webgl2: true, menosMovimento: false, memoriaGb: 8, nucleos: 8 };
  it("a leve entra sozinha sem 3D, em aparelho fraco ou com menos movimento", () => {
    expect(modoInicial(bom, null)).toBe("3d");
    for (const fraco of [{ webgl2: false }, { menosMovimento: true }, { memoriaGb: 2 }, { nucleos: 2 }]) {
      expect(modoInicial({ ...bom, ...fraco }, null)).toBe("leve");
      expect(motivoDaLeve({ ...bom, ...fraco })).not.toBeNull();
    }
  });
  it("a escolha à mão vale, menos sem 3D", () => {
    expect(modoInicial(bom, "leve")).toBe("leve");
    expect(modoInicial({ ...bom, menosMovimento: true }, "3d")).toBe("3d");
    expect(modoInicial({ ...bom, webgl2: false }, "3d")).toBe("leve");
  });
});
