import { describe, expect, it } from "vitest";
import { AGORA, historico } from "@solaris/compartilhado";
import { csvDoHistorico, dataCompleta, duracao, duracaoDeHoras, falhasNoPeriodo, janelaDe, leiturasNoPeriodo, ocorrencias, primeiroDia, resumir, ultimoDia, ultimoDiaComDados, valorDe } from "./logica.ts";

const semana = janelaDe("7d", "", "")!;

describe("período", () => {
  it("24 horas, 7 dias e 30 dias terminam no agora simulado", () => {
    expect(janelaDe("24h", "", "")).toEqual({ de: Date.parse(AGORA) - 86_400_000, ate: Date.parse(AGORA) });
    expect(janelaDe("30d", "", "")!.ate).toBe(Date.parse(AGORA));
    expect(janelaDe("7d", "", "")!.ate - janelaDe("7d", "", "")!.de).toBe(7 * 86_400_000);
  });

  it("CR02: as datas escolhidas viram o intervalo, e datas inválidas não viram janela", () => {
    const j = janelaDe("datas", "2026-10-25", "2026-10-26")!;
    expect(dataCompleta(j.de)).toBe("25/10/2026");
    expect(dataCompleta(j.ate)).toBe("26/10/2026");
    expect(janelaDe("datas", "2026-10-27", "2026-10-25")).toBeNull();
    expect(janelaDe("datas", "", "2026-10-25")).toBeNull();
    expect(janelaDe("datas", "2026-10-28", "2026-12-31")!.ate).toBe(Date.parse(AGORA)); // não passa do agora
  });

  it("o histórico simulado vai de 24/10 a 29/10", () => {
    expect(primeiroDia()).toBe("2026-10-24");
    expect(ultimoDia()).toBe("2026-10-29");
  });

  it("o último dia com dados é o da leitura mais recente, e não o de hoje", () => {
    expect(ultimoDiaComDados() <= ultimoDia()).toBe(true);
    expect(ultimoDiaComDados()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});

describe("leituras do período", () => {
  it("CR01: são do refúgio escolhido e estão em ordem cronológica", () => {
    for (const id of ["refugio-001", "refugio-007", "refugio-010"]) {
      const ls = leiturasNoPeriodo(id, semana);
      expect(ls.length).toBeGreaterThan(0);
      ls.forEach((l) => expect(historico[id]).toContain(l)); // nenhuma leitura de outro refúgio
      const tempos = ls.map((l) => Date.parse(l.coletada_em));
      expect([...tempos].sort((a, b) => a - b)).toEqual(tempos);
    }
  });

  it("CR02: um período menor traz menos pontos", () => {
    const dia = leiturasNoPeriodo("refugio-001", janelaDe("24h", "", "")!);
    const tudo = leiturasNoPeriodo("refugio-001", semana);
    expect(dia.length).toBeLessThan(tudo.length);
    expect(dia.length).toBeGreaterThanOrEqual(24);
  });

  it("refúgio que não existe devolve lista vazia", () => {
    expect(leiturasNoPeriodo("refugio-999", semana)).toEqual([]);
  });
});

describe("falha de sensor (RN08, RN09 e RN16)", () => {
  const falha = leiturasNoPeriodo("refugio-001", semana).filter((l) => l.estado_operacional === "falha_sensor");

  it("CR03: a leitura com falha não tem valor (lacuna), nem para temperatura nem para umidade", () => {
    expect(falha.length).toBeGreaterThan(0);
    falha.forEach((l) => {
      expect(valorDe(l, "temperatura")).toBeNull();
      expect(valorDe(l, "umidade")).toBeNull();
    });
  });

  it("não entra nas médias e não vira zero nem repete a leitura anterior", () => {
    const ls = leiturasNoPeriodo("refugio-001", semana);
    const r = resumir(ls, "temperatura", semana);
    expect(r.leituras).toBe(ls.length);
    expect(r.comValor).toBe(ls.length - falha.length);
    expect(r.minimo).toBeGreaterThan(10); // um zero escondido derrubaria o mínimo
    expect(r.mediaRefugio).toBeGreaterThanOrEqual(r.minimo!);
    expect(r.mediaRefugio).toBeLessThanOrEqual(r.maximo!);
  });

  it("aparece como ocorrência e o aviso do período diz de quando a quando", () => {
    const o = ocorrencias(leiturasNoPeriodo("refugio-001", semana), semana);
    expect(o.some((x) => x.motivo === "Falha de sensor" && x.nivel === null && x.piorValor === null)).toBe(true);
    const aviso = falhasNoPeriodo(leiturasNoPeriodo("refugio-001", semana))!;
    expect(Date.parse(aviso.inicio)).toBeLessThanOrEqual(Date.parse(aviso.fim));
    expect(falhasNoPeriodo(leiturasNoPeriodo("refugio-007", semana))).toBeNull();
  });
});

describe("resumo e ocorrências", () => {
  it("a diferença média é a média de refúgio menos rua e só existe para temperatura", () => {
    const ls = leiturasNoPeriodo("refugio-005", semana); // local fechado: mais fresco que a rua
    const r = resumir(ls, "temperatura", semana);
    expect(r.diferencaMedia!).toBeCloseTo(r.mediaRefugio! - r.mediaRua!, 0);
    expect(r.diferencaMedia!).toBeLessThan(0);
    expect(resumir(ls, "umidade", semana).diferencaMedia).toBeNull();
  });

  it("conta as horas fora do conforto e as horas em Grave", () => {
    const r = resumir(leiturasNoPeriodo("refugio-001", semana), "temperatura", semana);
    expect(r.horasForaDoConforto).toBeGreaterThan(0);
    expect(r.horasTemperaturaGrave).toBeLessThanOrEqual(r.horasForaDoConforto);
    expect(r.horasUmidadeAbaixo30).toBeLessThanOrEqual(r.horasUmidadeAbaixo40);
  });

  it("lista as ocorrências do mais grave para o mais leve, com duração", () => {
    const o = ocorrencias(leiturasNoPeriodo("refugio-001", semana), semana);
    expect(o.length).toBeGreaterThan(0);
    const ordem = { grave: 0, atencao: 1 } as Record<string, number>;
    const niveis = o.filter((x) => x.nivel).map((x) => ordem[x.nivel!]!);
    expect([...niveis].sort((a, b) => a - b)).toEqual(niveis);
    o.forEach((x) => expect(x.duracaoMin).toBeGreaterThan(0));
  });
});

describe("formatação", () => {
  it("duração", () => {
    expect(duracao(80)).toBe("1 h 20 min");
    expect(duracao(50)).toBe("50 min");
    expect(duracao(120)).toBe("2 h");
    expect(duracao(0)).toBe("0 h");
    expect(duracaoDeHoras(1.5)).toBe("1 h 30 min");
  });
});

describe("exportar o histórico", () => {
  it("usa o horário de Brasília e deixa vazio o que não foi medido", () => {
    const linhas = csvDoHistorico("Praça", [
      { coletada_em: "2026-10-30T01:05:00Z", temperatura_c: 25.4, umidade_pct: 60, temperatura_rua_c: -0.5, estado_operacional: "em_operacao" },
      { coletada_em: "2026-10-30T02:05:00Z", temperatura_c: null, umidade_pct: null, estado_operacional: "falha_sensor" },
    ]).split("\r\n");
    expect(linhas[1]).toBe('"29/10/2026";"22:05";"Praça";"25,4";"60";"-0,5";"Em operação"');
    expect(linhas[2]).toBe('"29/10/2026";"23:05";"Praça";"";"";"";"Falha de sensor"');
  });
});
