import { describe, expect, it } from "vitest";
import { chamadoDe, dispositivoDe, funcionamentoDe, historicoDe, paraBrasilia, refugioDe } from "./mapeamento.ts";

const painel = {
  id: "refugio-001", nome: "Praça", tipo: "aberto", bairro: "Centro", endereco: "Rua A", latitude: "-23.65662", longitude: -46.52866,
  funcionamento_24h: true, dias_funcionamento: null, abre: null, fecha: null, responsavel: null, comodidades: ["Sombra"],
  ultima_coleta_em: "2026-10-29T17:33:00+00:00", ultima_estado: "em_operacao", temperatura_c: 32.4, umidade_pct: 38, temperatura_rua_c: null,
};

describe("mapeamento do banco para o contrato", () => {
  it("converte o instante UTC para Brasília", () => {
    expect(paraBrasilia("2026-10-29T17:35:00+00:00")).toBe("2026-10-29T14:35:00-03:00");
    expect(paraBrasilia("2026-10-30T01:00:00Z")).toBe("2026-10-29T22:00:00-03:00");
  });
  it("refúgio com leitura; sem leitura fica nulo", () => {
    const r = refugioDe(painel);
    expect(r.latitude).toBe(-23.65662);
    expect(r.responsavel).toBeUndefined();
    expect(r.leitura).toMatchObject({ coletada_em: "2026-10-29T14:33:00-03:00", temperatura_c: 32.4, estado_operacional: "em_operacao" });
    expect(refugioDe({ ...painel, ultima_coleta_em: null }).leitura).toBeNull();
  });
  it("funcionamento 24h ou por horário (corta os segundos)", () => {
    expect(funcionamentoDe({ funcionamento_24h: true })).toBe("24h");
    expect(funcionamentoDe({ funcionamento_24h: false, dias_funcionamento: ["seg"], abre: "08:00:00", fecha: "18:30:00" })).toEqual({ dias: ["seg"], abre: "08:00", fecha: "18:30" });
  });
  it("dispositivo: só o final mascarado da chave; sem credencial, 'sem chave'", () => {
    const base = { id: "RC-01", refugio_id: "refugio-001", nome: "D", localizacao_descritiva: "x", situacao: "ativo", intervalo_envio_s: 60, bateria_pct: null, sinal_wifi_dbm: null, firmware: "1.0.2", proxima_manutencao: "2026-11-18" };
    expect(dispositivoDe(base, { "RC-01": "4F2A" }).chave_final).toBe("•••• 4F2A");
    expect(dispositivoDe(base, {}).chave_final).toBe("sem chave");
    expect(dispositivoDe(base, {}).bateria_pct).toBeNull();
  });
  it("chamado vira #número e o histórico sai em ordem cronológica por refúgio", () => {
    expect(chamadoDe({ chamado_id: 11, dispositivo_id: "RC-09", componente: "c", diagnostico: "d", aberto_em: "2026-10-29T14:35:00Z", prazo: null, equipe: null })).toMatchObject({ id: "#11", prazo: null, equipe: null });
    const l = (t: string, v: number | null) => ({ refugio_id: "r", coletada_em: t, temperatura_c: v, umidade_pct: v, estado_operacional: v === null ? "falha_sensor" : "em_operacao", temperatura_rua_c: null });
    const h = historicoDe([l("2026-10-29T13:00:00Z", 30), l("2026-10-29T12:00:00Z", null)]);
    expect(h.r.map((x) => x.coletada_em)).toEqual(["2026-10-29T09:00:00-03:00", "2026-10-29T10:00:00-03:00"]);
    expect(h.r[0].temperatura_c).toBeNull();
  });
});
