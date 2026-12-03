import { describe, expect, it } from "vitest";
import { AGORA, historico, refugios } from "@solaris/compartilhado";
import { todasAsLinhas } from "../refugios/logica.ts";
import { ATRASO_NA_RELEITURA_MIN, alturaDaColuna, envoltoria, instanteDe, logoNoChao, minutoDe, primeiroMinuto, quadroDe, quadros, sol, sombraDe } from "./logica.ts";
import { QUADRO_LENTO_MS, ehDesenhoPorSoftware, modoInicial, motivoDaLeve } from "./preferencia.ts";
import { cantosDe } from "./zonas.ts";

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
    for (const fraco of [{ webgl2: false }, { software: true }, { quadroMs: QUADRO_LENTO_MS + 1 }, { menosMovimento: true }, { memoriaGb: 2 }, { nucleos: 2 }]) {
      expect(modoInicial({ ...bom, ...fraco }, null)).toBe("leve");
      expect(motivoDaLeve({ ...bom, ...fraco })).not.toBeNull();
    }
  });
  it("reconhece o desenho feito pelo processador e aceita um teste rápido", () => {
    for (const nome of ["Google SwiftShader", "llvmpipe (LLVM 15.0)", "Microsoft Basic Render Driver"]) expect(ehDesenhoPorSoftware(nome)).toBe(true);
    for (const nome of ["ANGLE (Intel, Intel(R) UHD Graphics 620)", "Apple M2", "NVIDIA GeForce RTX 3060"]) expect(ehDesenhoPorSoftware(nome)).toBe(false);
    expect(modoInicial({ ...bom, quadroMs: QUADRO_LENTO_MS }, null)).toBe("3d");
  });
  it("a escolha à mão vale, menos sem 3D", () => {
    expect(modoInicial(bom, "leve")).toBe("leve");
    expect(modoInicial({ ...bom, menosMovimento: true }, "3d")).toBe("3d");
    expect(modoInicial({ ...bom, webgl2: false }, "3d")).toBe("leve");
  });
});

describe("zonas de calor", () => {
  it("a imagem cobre os sensores com folga, de cima à esquerda no sentido horário", () => {
    const [no, ne, se, so] = cantosDe([{ lat: -23.66, lng: -46.53, t: 30 }, { lat: -23.69, lng: -46.5, t: 25 }]);
    expect([no[0], so[0]]).toEqual([so[0], no[0]]);
    expect(no[1]).toBe(ne[1]);
    expect(se[1]).toBe(so[1]);
    expect(no[0]).toBeLessThan(-46.54);
    expect(ne[0]).toBeGreaterThan(-46.49);
    expect(no[1]).toBeGreaterThan(-23.65);
    expect(se[1]).toBeLessThan(-23.7);
  });
});

describe("a logo no chão", () => {
  it("cada peça fecha o contorno, cabe na largura e o sol fica no refúgio", () => {
    const p = logoNoChao(-46.53, -23.66, 120);
    const metros = (a: number, b: number) => Math.abs(a - b) * 101_900;
    for (const anel of Object.values(p)) {
      expect(anel.length).toBeGreaterThan(20);
      expect(anel[0]![0]).toBeCloseTo(anel.at(-1)![0], 9);
      expect(anel.every(([x]) => metros(x, -46.53) <= 121)).toBe(true);
    }
    const centro = p.sol.slice(0, -1).reduce((s, [x, y]) => [s[0]! + x / 24, s[1]! + y / 24], [0, 0]);
    expect(centro[0]).toBeCloseTo(-46.53, 6);
    expect(centro[1]).toBeCloseTo(-23.66, 6);
    // Como na marca, a copa fica a oeste e acima do sol.
    expect(Math.min(...p.copa.map(([x]) => x))).toBeLessThan(-46.53);
    expect(Math.max(...p.copa.map(([, y]) => y))).toBeGreaterThan(-23.66);
  });
});
