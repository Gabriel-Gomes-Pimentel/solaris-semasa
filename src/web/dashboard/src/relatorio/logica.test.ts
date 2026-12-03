import { describe, expect, it } from "vitest";
import type { Leitura } from "@solaris/compartilhado";
import { dispositivos, refugios } from "@solaris/compartilhado";
import bairros from "./bairros-ibge.json";
import { aMelhorar, alivioPorCaracteristica, bairrosSemCobertura, csvDoRelatorio, dentroDoAnel, diaADia, diaDe, linhasDoPeriodo, medir, pctSemArvore, periodoAnterior, periodoDe, rede } from "./logica.ts";

const l = (coletada_em: string, temperatura_c: number | null, temperatura_rua_c: number | null = null, umidade_pct: number | null = 50): Leitura => ({
  coletada_em, temperatura_c, temperatura_rua_c, umidade_pct: temperatura_c === null ? null : umidade_pct, estado_operacional: temperatura_c === null ? "falha_sensor" : "em_operacao",
});
const faixa = (p: { de: number; ate: number }) => [diaDe(p.de), diaDe(p.ate - 1)];
const AGORA = Date.parse("2026-12-01T12:00:00-03:00");

describe("períodos no calendário de Brasília", () => {
  it("dia, semana de segunda a domingo e mês, com o anterior", () => {
    expect(faixa(periodoDe("dia", "2026-11-30"))).toEqual(["2026-11-30", "2026-11-30"]);
    expect(faixa(periodoDe("semana", "2026-11-29"))).toEqual(["2026-11-23", "2026-11-29"]); // domingo fecha a semana
    expect(faixa(periodoDe("semana", "2026-11-30"))).toEqual(["2026-11-30", "2026-12-06"]);
    expect(faixa(periodoDe("mes", "2026-12-15"))).toEqual(["2026-12-01", "2026-12-31"]);
    expect(faixa(periodoAnterior(periodoDe("mes", "2026-01-10")))).toEqual(["2025-12-01", "2025-12-31"]);
    expect(faixa(periodoAnterior(periodoDe("semana", "2026-11-30")))).toEqual(["2026-11-23", "2026-11-29"]);
  });
  it("23:59 de Brasília fica no dia, e 00:00 já é o seguinte", () => {
    const p = periodoDe("dia", "2026-11-30");
    const m = medir([l("2026-11-30T23:59:00-03:00", 25), l("2026-12-01T00:00:00-03:00", 40)], p, AGORA);
    expect([m.leituras, m.temperaturaMaxima]).toEqual([1, 25]);
  });
});

describe("medidas", () => {
  const p = periodoDe("dia", "2026-11-30");
  it("sem leitura não inventa valor", () => {
    expect(medir([], p, AGORA)).toMatchObject({ leituras: 0, temperaturaMedia: null, alivio: null, pctFora: null, cobertura: 0 });
  });
  it("conta horas, falha, alívio só com rua quente e cobertura do período", () => {
    const m = medir([
      l("2026-11-30T12:00:00-03:00", 27, 31), l("2026-11-30T12:30:00-03:00", 30, 31), l("2026-11-30T13:00:00-03:00", 25, 26), l("2026-11-30T14:00:00-03:00", null),
    ], p, AGORA);
    expect(m).toMatchObject({ horasComLeitura: 2, horasFora: 1, pctFora: 50, falhas: 1, alivioAmostras: 2, alivio: 2.5 });
    expect(m.cobertura).toBeCloseTo((100 * 2) / 24);
  });
  it("sem temperatura da rua o alívio é não medido", () => {
    expect(medir([l("2026-11-30T12:00:00-03:00", 31)], p, AGORA).alivio).toBeNull();
  });
  it("período em curso mede a cobertura só até agora", () => {
    const hoje = periodoDe("dia", "2026-12-01");
    expect(medir([l("2026-12-01T11:00:00-03:00", 25)], hoje, AGORA).cobertura).toBeCloseTo(100 / 13);
  });
});

describe("relatório sobre os dados simulados", () => {
  const historico = { [refugios[0]!.id]: [l("2026-10-28T14:00:00-03:00", 31, 30), l("2026-10-29T14:00:00-03:00", 33, 31)] };
  const linhas = linhasDoPeriodo(refugios, dispositivos, historico, periodoDe("dia", "2026-10-29"), AGORA);
  it("compara com o período anterior e marca simulação", () => {
    const x = linhas[0]!;
    expect([x.atual.temperaturaMedia, x.anterior.temperaturaMedia, x.simulado]).toEqual([33, 31, true]);
  });
  it("período em andamento compara com o mesmo trecho do anterior", () => {
    const hoje = { [refugios[0]!.id]: [l("2026-11-30T09:00:00-03:00", 22), l("2026-11-30T18:00:00-03:00", 32), l("2026-12-01T09:00:00-03:00", 24)] };
    const [x] = linhasDoPeriodo(refugios, dispositivos, hoje, periodoDe("dia", "2026-12-01"), AGORA);
    expect([x!.atual.temperaturaMedia, x!.anterior.temperaturaMedia]).toEqual([24, 22]);
  });
  it("na rede cada refúgio pesa igual e a bancada é marcada", () => {
    const p = periodoDe("dia", "2026-11-30");
    const a = medir([l("2026-11-30T10:00:00-03:00", 20), l("2026-11-30T11:00:00-03:00", 20), l("2026-11-30T12:00:00-03:00", 20)], p, AGORA);
    const b = medir([l("2026-11-30T10:00:00-03:00", 30)], p, AGORA);
    expect(rede([a, b, medir([], p, AGORA)])).toMatchObject({ refugios: 2, leituras: 4, temperaturaMedia: 25, temperaturaMaxima: 30, alivio: null, horasComLeitura: 4, horasFora: 1 });
    const bancada = linhasDoPeriodo([refugios[0]!], [{ ...dispositivos[0]!, id: "RC-90", refugio_id: refugios[0]!.id }], {}, p, AGORA)[0]!;
    expect([bancada.bancada, bancada.simulado, linhas[0]!.simulado]).toEqual([true, false, true]);
  });
  it("o que melhorar traz o motivo com número e avisa pouco dado", () => {
    const [m] = aMelhorar(linhas);
    expect(m!.motivos.join("; ")).toContain("fora do conforto em 1 de 1 horas");
    expect(m!.motivos.join("; ")).toContain("2 °C acima da rua");
    expect(m!.poucoDado).toBe(true);
    expect(alivioPorCaracteristica(linhas)[0]).toMatchObject({ alivio: -2, refugios: 1 });
  });
  it("CSV identifica a origem e não troca o não medido por zero", () => {
    const [cabecalho, primeira, segunda] = csvDoRelatorio(linhas, periodoDe("dia", "2026-10-29")).split("\r\n");
    expect(cabecalho).toContain('"Anterior: Temperatura média (°C)"');
    expect(primeira).toContain('"Simulado";"1";"33"');
    expect(primeira).toContain('"-2"');
    expect(segunda).toContain('"0";"Não medido";"Não medido"');
  });
  it("dia a dia da semana vai até o agora", () => {
    const semana = periodoDe("semana", "2026-12-01");
    expect(diaADia(linhas, historico, semana, AGORA).map((d) => d.dia)).toEqual(["2026-11-30", "2026-12-01"]);
  });
});

describe("onde falta refúgio", () => {
  const quadrado = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 0]];
  it("ponto dentro e fora do contorno", () => {
    expect([dentroDoAnel(0.5, 0.5, quadrado), dentroDoAnel(1.5, 0.5, quadrado)]).toEqual([true, false]);
  });
  it("arborização é uma parte entre 0 e 100, ou não medida", () => {
    const partes = bairros.map(pctSemArvore);
    expect(partes.filter((p) => p !== null)).toHaveLength(96); // nos outros 17 o IBGE não traz o entorno (".")
    expect(partes.every((p) => p === null || (p >= 0 && p <= 100))).toBe(true);
    expect(pctSemArvore({ ...bairros[0]!, domicilios_observados: null, domicilios_sem_arvore: null })).toBeNull();
  });
  it("ordena por pessoas de 60 anos ou mais e ignora o ponto de bancada", () => {
    const linhas = linhasDoPeriodo(refugios, dispositivos, {}, periodoDe("dia", "2026-10-29"), AGORA);
    const sem = bairrosSemCobertura(bairros, linhas);
    expect(bairros).toHaveLength(113);
    expect(sem.length).toBeGreaterThan(0);
    expect(sem.length).toBeLessThan(113);
    expect(sem.map((s) => s.bairro.idosos)).toEqual([...sem.map((s) => s.bairro.idosos)].sort((a, b) => b - a));
    expect(sem.every((s) => (s.maisProximo?.km ?? 99) > 0.8)).toBe(true);
  });
});
