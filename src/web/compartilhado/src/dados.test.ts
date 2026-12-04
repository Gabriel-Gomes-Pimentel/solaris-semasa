/**
 * Testes dos dados simulados: seguem o contrato, cobrem os casos de exceção e não têm dado pessoal.
 */
import { describe, expect, it } from "vitest";
import { AGORA, POSICAO_PADRAO } from "./agora.ts";
import { BAIRROS } from "./bairros.ts";
import { chamados, dispositivoDoRefugio, dispositivos, historico, refugios, usuarios } from "./dados/index.ts";
import { calcularNivel, calcularStatus, distanciaKm, leituraDesatualizada } from "./regras.ts";

describe("dados simulados: cobertura", () => {
  it("tem pelo menos 8 refúgios", () => {
    expect(refugios.length).toBeGreaterThanOrEqual(8);
  });
  it("cobre os três níveis", () => {
    const niveis = new Set(refugios.map((r) => calcularNivel(r.leitura)).filter(Boolean));
    expect(niveis).toEqual(new Set(["confortavel", "atencao", "grave"]));
  });
  it("cobre os três status", () => {
    const status = new Set(refugios.map((r) => calcularStatus(r.leitura, dispositivoDoRefugio(r.id)!, AGORA)));
    expect(status).toEqual(new Set(["online", "sem_comunicacao", "falha_sensor"]));
  });
  it("tem leituras desatualizadas e leituras atuais", () => {
    const flags = refugios.map((r) => leituraDesatualizada(r.leitura, dispositivoDoRefugio(r.id)!.intervalo_envio_s, AGORA));
    expect(flags).toContain(true);
    expect(flags).toContain(false);
  });
  it("tem dispositivo em manutenção, refúgio ao ar livre e fechado, e 24h e com horário", () => {
    expect(dispositivos.some((d) => d.situacao === "em_manutencao")).toBe(true);
    expect(new Set(refugios.map((r) => r.tipo))).toEqual(new Set(["aberto", "fechado"]));
    expect(refugios.some((r) => r.funcionamento === "24h")).toBe(true);
    expect(refugios.some((r) => r.funcionamento !== "24h")).toBe(true);
  });
  it("a falha de sensor tem valores nulos e nenhum nível", () => {
    const comFalha = refugios.filter((r) => r.leitura?.estado_operacional === "falha_sensor");
    expect(comFalha.length).toBeGreaterThan(0);
    for (const r of comFalha) {
      expect(r.leitura?.temperatura_c).toBeNull();
      expect(r.leitura?.umidade_pct).toBeNull();
      expect(calcularNivel(r.leitura)).toBeNull();
    }
  });
  it("as distâncias do app batem com o protótipo (Centro como referência)", () => {
    const km = (nome: string) => distanciaKm(POSICAO_PADRAO, refugios.find((r) => r.nome === nome)!);
    expect(km("Praça do Carmo")).toBeCloseTo(0.4, 1);
    expect(km("Sala Fresca Centro")).toBeCloseTo(0.6, 1);
    expect(km("Parque Campestre")).toBeCloseTo(1.3, 1);
    expect(km("Biblioteca Utinga")).toBeCloseTo(1.8, 1);
    expect(km("Centro Esportivo Jardim")).toBeCloseTo(2.4, 1);
    expect(km("Parque Central")).toBeCloseTo(3.1, 1); // a falha de sensor do app é do Parque Central
  });
});

describe("dados simulados: contrato", () => {
  it("todo bairro dos refúgios está na lista de bairros escolhíveis, sem nome repetido (RN18)", () => {
    const nomes = BAIRROS.map((b) => b.nome);
    expect(new Set(nomes).size).toBe(nomes.length);
    for (const r of refugios) expect(nomes).toContain(r.bairro);
  });
  it("os bairros ficam dentro dos limites aceitos para um refúgio em Santo André (RN29)", () => {
    for (const b of BAIRROS) {
      expect(b.latitude >= -23.8 && b.latitude <= -23.6 && b.longitude >= -46.62 && b.longitude <= -46.43, b.nome).toBe(true);
    }
  });
  it("cada refúgio tem um único dispositivo e cada dispositivo um único refúgio (RN07)", () => {
    const ids = dispositivos.map((d) => d.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const r of refugios) expect(dispositivos.filter((d) => d.refugio_id === r.id)).toHaveLength(1);
    for (const d of dispositivos) expect(refugios.some((r) => r.id === d.refugio_id)).toBe(true);
  });
  it("os campos têm os valores do contrato", () => {
    for (const r of refugios) {
      expect(["aberto", "fechado"]).toContain(r.tipo);
      expect(typeof r.latitude).toBe("number");
      expect(typeof r.longitude).toBe("number");
      if (r.leitura) {
        expect(["em_operacao", "falha_sensor"]).toContain(r.leitura.estado_operacional);
        expect(r.leitura.coletada_em).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}-03:00$/);
      }
    }
    for (const d of dispositivos) {
      expect(d.id).toMatch(/^RC-\d{2}$/);
      expect(["ativo", "inativo", "em_manutencao"]).toContain(d.situacao);
      expect(d.proxima_manutencao).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });
  it("a chave do dispositivo nunca aparece em claro: só o final mascarado (RN21)", () => {
    for (const d of dispositivos) expect(d.chave_final).toMatch(/^•••• [0-9A-F]{4}$/);
    expect(Object.keys(dispositivos[0])).not.toContain("chave");
    expect(Object.keys(dispositivos[0])).not.toContain("token");
  });
  it("os chamados apontam para dispositivos que existem", () => {
    for (const c of chamados) expect(dispositivos.some((d) => d.id === c.dispositivo_id)).toBe(true);
  });
});

describe("dados simulados: histórico (RN10)", () => {
  it("cada refúgio tem histórico de pelo menos 5 dias, em ordem cronológica", () => {
    for (const r of refugios) {
      const serie = historico[r.id];
      expect(serie.length).toBeGreaterThan(5 * 24);
      const tempos = serie.map((l) => Date.parse(l.coletada_em));
      expect([...tempos].sort((a, b) => a - b)).toEqual(tempos);
      const dias = new Set(serie.map((l) => l.coletada_em.slice(0, 10)));
      expect(dias.size).toBeGreaterThanOrEqual(5);
    }
  });
  it("a última leitura do histórico é a leitura do refúgio", () => {
    for (const r of refugios) expect(historico[r.id].at(-1)).toEqual(r.leitura);
  });
  it("o histórico tem uma lacuna de falha de sensor com valores nulos", () => {
    const falhas = historico["refugio-001"].filter((l) => l.estado_operacional === "falha_sensor");
    expect(falhas.length).toBeGreaterThan(0);
    for (const l of falhas) expect(l.temperatura_c).toBeNull();
  });
});

describe("dados simulados: sem dado pessoal", () => {
  it("os usuários só têm nome, e-mail fictício e perfil", () => {
    for (const u of usuarios) {
      expect(Object.keys(u).sort()).toEqual(["email", "id", "nome", "perfil"]);
      expect(u.email).toMatch(/@exemplo\.invalid$/);
      expect(["consulta", "administracao"]).toContain(u.perfil);
    }
    expect(new Set(usuarios.map((u) => u.perfil))).toEqual(new Set(["consulta", "administracao"]));
  });
  it("nenhum dado tem campo de senha, foto, telefone, cargo, CPF ou token", () => {
    const todos = JSON.stringify({ refugios, dispositivos, chamados, usuarios });
    for (const proibido of ["senha", "password", "foto", "telefone", "cargo", "cpf", "token"]) {
      expect(todos.toLowerCase()).not.toContain(`"${proibido}"`);
    }
  });
  it("o responsável do refúgio é um setor, não uma pessoa", () => {
    for (const r of refugios) expect(r.responsavel).toMatch(/^Equipe /);
  });
});
