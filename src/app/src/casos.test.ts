/**
 * Casos de teste do app (card #78, CT-A01 a CT-A09). Cada caso diz o RF/RN que verifica no título.
 * A execução fica registrada em `assets/prototipos/evidencias/log-app.txt` (saída do `npm test`).
 * Os casos que dependem de telas ainda não existentes nesta versão (localização, sem conexão) estão
 * em `assets/prototipos/evidencias/casos-de-teste.md` como "não executado".
 */
import { describe, expect, it } from "vitest";
import {
  AGORA,
  POSICAO_PADRAO,
  abertoAgora,
  calcularNivel,
  filtrarRefugios,
  posicaoDoBairro,
  refugios,
} from "@solaris/compartilhado";
import { montarItens } from "./itens.ts";

const SEM_FILTRO = { abertos: false, tipo: null } as const;

describe("app: lista e distância (US-10, CR01 do #70; RN18)", () => {
  it("CT-A01 ordena por proximidade da posição padrão, do mais perto ao mais longe, com números 1..n", () => {
    const itens = montarItens(refugios, SEM_FILTRO, POSICAO_PADRAO, AGORA);
    expect(itens).toHaveLength(refugios.length);
    const distancias = itens.map((i) => i.distanciaKm);
    expect([...distancias].sort((a, b) => a - b)).toEqual(distancias);
    expect(itens.map((i) => i.numero)).toEqual(itens.map((_, i) => i + 1));
  });

  it("CT-A02 ao escolher o bairro Vila Assunção, a lista é refeita a partir dele (o primeiro fica no bairro ou perto)", () => {
    const bairro = posicaoDoBairro("vila assuncao")!;
    expect(bairro.nome).toBe("Vila Assunção");
    const itens = montarItens(refugios, SEM_FILTRO, bairro, AGORA);
    expect(itens[0].distanciaKm).toBeLessThanOrEqual(itens[itens.length - 1].distanciaKm);
    expect(itens[0].distanciaKm).not.toBe(montarItens(refugios, SEM_FILTRO, POSICAO_PADRAO, AGORA)[0].distanciaKm);
  });

  it("CT-A03 busca de bairro sem acento e sem maiúscula acha o bairro; nome inexistente devolve nulo (RN18)", () => {
    expect(posicaoDoBairro("  PARAÍSO ")?.nome).toBe("Paraíso");
    expect(posicaoDoBairro("Bairro Inventado")).toBeNull();
    expect(posicaoDoBairro("   ")).toBeNull();
  });
});

describe("app: filtros da lista (US-10, CR03 do #70)", () => {
  it("CT-A04 'Funcionando agora' deixa só refúgios abertos no instante de referência", () => {
    const abertos = filtrarRefugios(refugios, { abertos: true, tipo: null }, AGORA);
    expect(abertos.length).toBeGreaterThan(0);
    expect(abertos.length).toBeLessThan(refugios.length);
    abertos.forEach((r) => expect(abertoAgora(r.funcionamento, AGORA)).toBe(true));
  });

  it("CT-A05 filtro de tipo 'Local fechado' deixa só refúgios fechados (tipo fechado)", () => {
    const fechados = filtrarRefugios(refugios, { abertos: false, tipo: "fechado" }, AGORA);
    expect(fechados.length).toBeGreaterThan(0);
    fechados.forEach((r) => expect(r.tipo).toBe("fechado"));
  });
});

describe("app: nível de conforto e exceções (RN02, RN05, RN11, RN17)", () => {
  it("CT-A06 as faixas da RN02 nas fronteiras: 28,9/40 confortável; 29/40 atenção; 32/50 grave; 25/29 grave", () => {
    const l = (t: number, u: number) => ({ temperatura_c: t, umidade_pct: u, coletada_em: AGORA, estado_operacional: "em_operacao" as const });
    expect(calcularNivel(l(28.9, 40))).toBe("confortavel");
    expect(calcularNivel(l(29, 40))).toBe("atencao");
    expect(calcularNivel(l(32, 50))).toBe("grave");
    expect(calcularNivel(l(25, 29))).toBe("grave");
  });

  it("CT-A07 refúgio com sensor com falha (Parque Central, RC-10) não mostra nível (RN01, RN17)", () => {
    const item = montarItens(refugios, SEM_FILTRO, POSICAO_PADRAO, AGORA).find((i) => i.refugio.id === "refugio-010")!;
    expect(item.status).toBe("falha_sensor");
    expect(item.nivel).toBeNull();
  });

  it("CT-A08 refúgio sem comunicação há mais de 2× o intervalo (Centro Esportivo Jardim) não mostra nível (RN05, RN11)", () => {
    const item = montarItens(refugios, SEM_FILTRO, POSICAO_PADRAO, AGORA).find((i) => i.refugio.id === "refugio-011")!;
    expect(item.status).toBe("sem_comunicacao");
    expect(item.nivel).toBeNull();
  });

  it("CT-A09 refúgio online (Praça do Carmo) mostra o nível grave da leitura, sem inventar outro", () => {
    const item = montarItens(refugios, SEM_FILTRO, POSICAO_PADRAO, AGORA).find((i) => i.refugio.id === "refugio-001")!;
    expect(item.status).toBe("online");
    expect(item.nivel).toBe("grave");
  });
});
