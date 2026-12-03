import { afterEach, describe, expect, it, vi } from "vitest";
import { refugios } from "@solaris/compartilhado";
import { carregarDoBanco, refugioPublicoDe, statusDoBanco } from "./banco.ts";

const linha = {
  id: "refugio-021", nome: "Praça", tipo: "aberto", bairro: "Centro", latitude: "-23.65662", longitude: -46.52866,
  funcionamento_24h: true, dias_funcionamento: null, abre: null, fecha: null,
  status: "online", ultima_coleta_em: "2026-10-29T17:33:00+00:00", temperatura_c: 32.4, umidade_pct: 38, nivel: "grave",
};

function ambiente(resposta: (url: string) => unknown | Error) {
  const guardado = new Map<string, string>();
  const chamadas: { url: string; init?: RequestInit }[] = [];
  vi.stubGlobal("localStorage", { getItem: (k: string) => guardado.get(k) ?? null, setItem: (k: string, v: string) => void guardado.set(k, v) });
  vi.stubGlobal("fetch", async (url: string, init?: RequestInit) => {
    chamadas.push({ url, init });
    const r = resposta(url);
    if (r instanceof Error) throw r;
    return { ok: true, status: 200, json: async () => r };
  });
  return chamadas;
}
const banco = (url: string) => (url.includes("rpc/agora") ? "2026-10-29T17:35:00+00:00" : [linha]);

afterEach(() => vi.unstubAllGlobals());

describe("leitura dos refúgios no banco (app)", () => {
  it("não mostra os refúgios simulados da carga inicial", async () => {
    ambiente((url) => (url.includes("rpc/agora") ? "2026-10-29T17:35:00+00:00" : [{ ...linha, id: "refugio-001" }, { ...linha, id: "refugio-014" }, linha, { ...linha, id: "refugio-015" }]));
    await carregarDoBanco();
    expect(refugios.map((r) => r.id)).toEqual(["refugio-021", "refugio-015"]);
    expect([...statusDoBanco.keys()]).toEqual(["refugio-021", "refugio-015"]);
  });

  it("converte a linha pública: hora em Brasília; sem temperatura quando não está online", () => {
    const r = refugioPublicoDe(linha);
    expect(r.leitura).toMatchObject({ coletada_em: "2026-10-29T14:33:00-03:00", temperatura_c: 32.4, estado_operacional: "em_operacao" });
    const f = refugioPublicoDe({ ...linha, status: "falha_sensor", temperatura_c: null, umidade_pct: null });
    expect(f.leitura).toMatchObject({ temperatura_c: null, estado_operacional: "falha_sensor" });
    expect(refugioPublicoDe({ ...linha, ultima_coleta_em: null }).leitura).toBeNull();
  });

  it("só faz GET, sem corpo, e a requisição não leva posição (CR01 e CR02)", async () => {
    const chamadas = ambiente(banco);
    expect(await carregarDoBanco()).toBe("banco");
    expect(chamadas.length).toBe(2);
    for (const c of chamadas) {
      expect(c.init?.method).toBe("GET");
      expect(c.init?.body).toBeUndefined();
      expect(c.url).not.toMatch(/lat|lon|geo|posic/i);
    }
    expect(refugios.map((r) => r.id)).toEqual(["refugio-021"]);
    expect(statusDoBanco.get("refugio-021")).toBe("online");
  });

  it("sem resposta do banco usa o último dado guardado (não confirmado); sem nada guardado, lista vazia (CR03)", async () => {
    ambiente(banco);
    await carregarDoBanco(); // guarda
    vi.stubGlobal("fetch", async () => { throw new Error("sem rede"); });
    refugios.splice(0, refugios.length);
    expect(await carregarDoBanco()).toBe("cache");
    expect(refugios).toHaveLength(1);
    vi.stubGlobal("localStorage", { getItem: () => null, setItem: () => {} });
    expect(await carregarDoBanco()).toBe("vazio");
    expect(refugios).toHaveLength(0);
  });
});
