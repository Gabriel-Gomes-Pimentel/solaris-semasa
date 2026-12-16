import { describe, expect, it } from "vitest";
import { AGORA, refugios } from "@solaris/compartilhado";
import { SEM_FILTROS, dataHoraDe, filtrar, haQuanto, horaDaLeitura, precisamDeAtencao, temFiltro, todasAsLinhas, ultimaLeituraValida, ESCALA, montarLinha, posicaoNaEscala, resumirAgora, umidadeQueExplica } from "./logica.ts";

const linhas = todasAsLinhas();
const ids = (l: typeof linhas) => l.map((x) => x.refugio.id);

describe("visão geral dos refúgios", () => {
  it("traz os 14 refúgios, do mais grave para o mais confortável, com sem nível por último", () => {
    expect(linhas).toHaveLength(14);
    expect(linhas[0]!.refugio.id).toBe("refugio-001"); // o único grave
    const niveis = linhas.map((l) => l.nivel);
    expect(niveis.slice(-4)).toEqual([null, null, null, null]);
    expect(niveis.indexOf(null)).toBe(10);
  });

  it("CR01: a leitura passa a ser desatualizada só depois de 2× o intervalo e não vira nível (RN05)", () => {
    const antiga = linhas.find((l) => l.refugio.id === "refugio-011")!; // última leitura às 13:02
    expect(antiga.desatualizada).toBe(true);
    expect(antiga.status).toBe("sem_comunicacao");
    expect(antiga.nivel).toBeNull();
    expect(antiga.diferenca).toBeNull();
    expect(linhas.find((l) => l.refugio.id === "refugio-001")!.desatualizada).toBe(false);
  });

  it("CR02: falha de sensor é o estado atual, sem nível, e a última leitura válida mantém a data original (RN11 e RN17)", () => {
    const falha = linhas.find((l) => l.refugio.id === "refugio-010")!;
    expect(falha.status).toBe("falha_sensor");
    expect(falha.nivel).toBeNull();
    const valida = ultimaLeituraValida("refugio-010")!;
    expect(valida.temperatura_c).not.toBeNull();
    expect(Date.parse(valida.coletada_em)).toBeLessThan(Date.parse(refugios.find((r) => r.id === "refugio-010")!.leitura!.coletada_em));
  });
});

describe("filtros", () => {
  it("sem filtro devolve tudo e temFiltro é falso", () => {
    expect(filtrar(linhas, SEM_FILTROS)).toHaveLength(14);
    expect(temFiltro(SEM_FILTROS)).toBe(false);
  });

  it("CR03: filtra por nível, incluindo sem nível, e limpar volta a tudo", () => {
    expect(ids(filtrar(linhas, { ...SEM_FILTROS, nivel: "grave" }))).toEqual(["refugio-001"]);
    expect(filtrar(linhas, { ...SEM_FILTROS, nivel: "sem_nivel" })).toHaveLength(4);
    expect(temFiltro({ ...SEM_FILTROS, nivel: "grave" })).toBe(true);
    expect(filtrar(linhas, SEM_FILTROS)).toHaveLength(14);
  });

  it("filtra por status e por manutenção do cadastro, que não é status", () => {
    expect(ids(filtrar(linhas, { ...SEM_FILTROS, status: "falha_sensor" }))).toEqual(["refugio-010"]);
    expect(filtrar(linhas, { ...SEM_FILTROS, status: "sem_comunicacao" })).toHaveLength(3);
    expect(ids(filtrar(linhas, { ...SEM_FILTROS, status: "em_manutencao" }))).toEqual(["refugio-013"]);
  });

  it("busca por nome, bairro ou endereço sem depender de acento nem de caixa", () => {
    expect(ids(filtrar(linhas, { ...SEM_FILTROS, busca: "praca" }))).toEqual(ids(filtrar(linhas, { ...SEM_FILTROS, busca: "PRAÇA" })));
    expect(filtrar(linhas, { ...SEM_FILTROS, busca: "praca" }).length).toBeGreaterThanOrEqual(4);
    expect(ids(filtrar(linhas, { ...SEM_FILTROS, busca: "UTINGA" }))).toContain("refugio-007");
    expect(filtrar(linhas, { ...SEM_FILTROS, busca: "xyz" })).toHaveLength(0);
  });

  it("combina filtros", () => {
    expect(filtrar(linhas, { ...SEM_FILTROS, bairro: "Centro", nivel: "confortavel" }).length).toBeGreaterThan(0);
    expect(filtrar(linhas, { ...SEM_FILTROS, bairro: "Centro", nivel: "grave" })).toHaveLength(1);
    expect(filtrar(linhas, { ...SEM_FILTROS, bairro: "Utinga", nivel: "grave" })).toHaveLength(0);
  });
});

describe("apoio da tela", () => {
  it("lista primeiro quem está sem comunicação ou com falha, depois grave e atenção", () => {
    const lista = precisamDeAtencao(linhas);
    expect(lista.slice(0, 4).every((l) => l.status !== "online")).toBe(true);
    expect(lista[4]!.nivel).toBe("grave");
    expect(lista.every((l) => l.nivel !== "confortavel")).toBe(true);
  });

  it("formata data e tempo no horário de Brasília", () => {
    expect(dataHoraDe("2026-10-29T13:02:00-03:00")).toBe("29/10 13:02");
    expect(haQuanto("2026-10-29T14:33:00-03:00", AGORA)).toBe("há 2 min");
    expect(haQuanto("2026-10-29T13:02:00-03:00", AGORA)).toBe("há 1 h 33 min");
    expect(haQuanto("2026-10-29T14:34:40-03:00", AGORA)).toBe("há 20 s");
  });
});

describe("topo e escala da visão geral (card #276)", () => {
  const base = montarLinha(refugios[0]!);
  const linha = (status: typeof base.status, nivel: typeof base.nivel, t: number | null, rua: number | null, u: number | null = 50) => ({
    ...base,
    status,
    nivel,
    diferenca: status === "online" && t !== null && rua !== null ? t - rua : null,
    refugio: { ...base.refugio, leitura: { ...base.refugio.leitura!, temperatura_c: t, temperatura_rua_c: rua, umidade_pct: u } },
  });

  it("conta só quem está online e tira a média da rua só de quem informa", () => {
    const r = resumirAgora([
      linha("online", "grave", 32.4, 32), linha("online", "confortavel", 26.8, 32), linha("online", "atencao", 29, null),
      linha("sem_comunicacao", null, 20, 40), linha("falha_sensor", null, null, 40),
    ]);
    expect(r).toMatchObject({ online: 3, acimaDoConforto: 2, semComunicacao: 1, comFalha: 1, ruaMedia: 32 });
    expect(r.maisFresco?.diferenca).toBeCloseTo(-5.2);
  });
  it("sem ninguém online não inventa número", () => {
    expect(resumirAgora([linha("sem_comunicacao", null, 25, 30)])).toMatchObject({ online: 0, acimaDoConforto: 0, ruaMedia: null, maisFresco: null });
  });
  it("mostra a umidade só quando é ela que explica o nível", () => {
    expect(umidadeQueExplica(linha("online", "atencao", 28.7, 31, 37))).toBe(37);
    expect(umidadeQueExplica(linha("online", "atencao", 30, 31, 37))).toBeNull();
    expect(umidadeQueExplica(linha("online", "grave", 30, 31, 25))).toBe(25);
    expect(umidadeQueExplica(linha("online", "confortavel", 25, 31, 55))).toBeNull();
  });
  it("temperatura fora da escala fica na ponta", () => {
    expect([posicaoNaEscala(ESCALA.de - 5), posicaoNaEscala(30), posicaoNaEscala(ESCALA.ate + 5)]).toEqual([0, 50, 100]);
  });
});

it("a hora de uma leitura de outro dia leva a data (dia de Brasília)", () => {
  expect(horaDaLeitura("2026-10-29T13:02:00-03:00", AGORA)).toBe("13:02");
  expect(horaDaLeitura("2026-10-28T13:02:00-03:00", AGORA)).toBe("28/10 13:02");
  expect(horaDaLeitura("2026-10-29T23:00:00Z", "2026-10-30T01:00:00Z")).toBe("20:00");
});
