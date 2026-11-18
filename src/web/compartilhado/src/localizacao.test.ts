/**
 * Testes da leitura da localização no aparelho (RN18, card #72): sucesso, falhas que viram `null` sem erro
 * técnico, leitura única e nada guardado nem registrado. O navegador é simulado.
 */
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  FOLGA_LOCALIZACAO_MS,
  OPCOES_LOCALIZACAO,
  TEMPO_LIMITE_LOCALIZACAO_MS,
  lerLocalizacao,
  type CoordenadasLidas,
  type Geolocalizacao,
} from "./localizacao.ts";
import { NOME_POSICAO_APARELHO } from "./regras.ts";

/** Navegador simulado que responde com a posição dada, com uma falha ou não responde. */
function navegador(resposta: { latitude: number; longitude: number } | "falha" | "sem-resposta" | "lanca") {
  const getCurrentPosition = vi.fn<Geolocalizacao["getCurrentPosition"]>((sucesso, erro) => {
    if (resposta === "lanca") throw new Error("Only secure origins are allowed");
    if (resposta === "falha") erro?.({ code: 1, message: "User denied Geolocation" });
    else if (resposta !== "sem-resposta") sucesso({ coords: resposta } satisfies CoordenadasLidas);
  });
  return { getCurrentPosition };
}

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("lerLocalizacao (RN18, card #72)", () => {
  it("lê a posição uma única vez, com precisão baixa, e devolve arredondada", async () => {
    const geo = navegador({ latitude: -23.654321, longitude: -46.531987 });
    await expect(lerLocalizacao(geo)).resolves.toEqual({
      latitude: -23.654,
      longitude: -46.532,
      nome: NOME_POSICAO_APARELHO,
    });
    expect(geo.getCurrentPosition).toHaveBeenCalledTimes(1);
    expect(geo.getCurrentPosition.mock.calls[0][2]).toEqual(OPCOES_LOCALIZACAO);
    expect(OPCOES_LOCALIZACAO).toMatchObject({ enableHighAccuracy: false, maximumAge: 0 });
  });

  it("devolve null quando a permissão é negada, sem registrar o erro", async () => {
    const espiaErro = vi.spyOn(console, "error").mockImplementation(() => {});
    const espiaAviso = vi.spyOn(console, "warn").mockImplementation(() => {});
    const espiaLog = vi.spyOn(console, "log").mockImplementation(() => {});
    await expect(lerLocalizacao(navegador("falha"))).resolves.toBeNull();
    expect(espiaErro).not.toHaveBeenCalled();
    expect(espiaAviso).not.toHaveBeenCalled();
    expect(espiaLog).not.toHaveBeenCalled();
  });

  it("devolve null sem suporte no navegador, quando ele lança erro ou com coordenada inválida", async () => {
    await expect(lerLocalizacao(undefined)).resolves.toBeNull();
    await expect(lerLocalizacao(navegador("lanca"))).resolves.toBeNull();
    await expect(lerLocalizacao(navegador({ latitude: Number.NaN, longitude: 0 }))).resolves.toBeNull();
  });

  it("desiste depois do tempo limite e da folga se o navegador não responde", async () => {
    vi.useFakeTimers();
    let resultado: unknown = "pendente";
    void lerLocalizacao(navegador("sem-resposta")).then((r) => (resultado = r));
    await vi.advanceTimersByTimeAsync(TEMPO_LIMITE_LOCALIZACAO_MS + FOLGA_LOCALIZACAO_MS - 1);
    expect(resultado).toBe("pendente");
    await vi.advanceTimersByTimeAsync(1);
    expect(resultado).toBeNull();
  });

  it("não guarda a posição em armazenamento nem a põe no endereço", async () => {
    const gravados: string[] = [];
    const armazenamento = { setItem: (chave: string) => gravados.push(chave) };
    vi.stubGlobal("localStorage", armazenamento);
    vi.stubGlobal("sessionStorage", armazenamento);
    const enderecos: string[] = [];
    vi.stubGlobal("history", {
      pushState: (_e: unknown, _t: string, url: string) => enderecos.push(url),
      replaceState: (_e: unknown, _t: string, url: string) => enderecos.push(url),
    });
    const envios: unknown[] = [];
    vi.stubGlobal("fetch", (...args: unknown[]) => envios.push(args));
    await lerLocalizacao(navegador({ latitude: -23.65, longitude: -46.53 }));
    expect(gravados).toEqual([]);
    expect(enderecos).toEqual([]);
    expect(envios).toEqual([]);
    vi.unstubAllGlobals();
  });
});

/** Tira os comentários, para a varredura olhar só o código (um comentário que cita `fetch(` não é uso). */
function semComentarios(texto: string): string {
  return texto.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:])\/\/[^\n]*/g, "$1");
}

/** Todos os arquivos de código do app (`app/src`), com o caminho e o conteúdo, sem os comentários. */
function codigoDoApp(): { arquivo: string; texto: string }[] {
  const raiz = join(import.meta.dirname, "..", "..", "app", "src");
  return readdirSync(raiz, { recursive: true, encoding: "utf8" })
    .filter((arquivo) => /\.(ts|tsx)$/.test(arquivo))
    .map((arquivo) => ({ arquivo, texto: semComentarios(readFileSync(join(raiz, arquivo), "utf8")) }));
}

describe("o app não tira a localização do aparelho (RN18, CR02 do card #72)", () => {
  it("o código do app não usa armazenamento, envio de dados, endereço da página nem log", () => {
    // Qualquer uso destes recursos poderia levar a posição para fora da memória da tela. É uma trava contra
    // regressão no código do app, não uma prova de que nada sai do aparelho: não enxerga o que o Leaflet pede
    // por dentro (para isso vale a conferência na aba Rede, descrita no README).
    const proibidos: (string | RegExp)[] = [
      "localStorage",
      "sessionStorage",
      "indexedDB",
      "document.cookie",
      "fetch(",
      "XMLHttpRequest",
      "sendBeacon",
      "WebSocket",
      "pushState",
      "replaceState",
      /(?<![\w.])location\./, // não pega `navigator.geolocation.`
      "console.",
      "watchPosition",
    ];
    // Única exceção (card #161): a leitura dos refúgios no banco busca (`fetch(`) e guarda o último dado (`localStorage`).
    // O teste seguinte confere que esse arquivo nunca toca na posição, só em GET e sem corpo.
    const permitido: Record<string, string[]> = { "dados/banco.ts": ["fetch(", "localStorage"], "dados/banco.test.ts": ["localStorage"] };
    const achados = codigoDoApp().flatMap(({ arquivo, texto }) =>
      proibidos
        .filter((termo) => (typeof termo === "string" ? texto.includes(termo) : termo.test(texto)))
        .filter((termo) => !permitido[arquivo.replaceAll("\\", "/")]?.includes(String(termo)))
        .map((termo) => `${arquivo}: ${termo}`),
    );
    expect(achados).toEqual([]);
  });

  it("a leitura do banco do app só faz GET, sem corpo, e nunca toca na posição (CR01 e CR02 do card #161)", () => {
    const banco = codigoDoApp().find(({ arquivo }) => arquivo.replaceAll("\\", "/") === "dados/banco.ts")!.texto;
    expect(banco).toContain('method: "GET"');
    for (const termo of ["body", "POST", "PUT", "PATCH", "DELETE", "geolocation", "lerLocalizacao", "Posicao", "posicao", "POSICAO_PADRAO", "distanciaKm"]) {
      expect(banco, termo).not.toContain(termo);
    }
    expect(banco.match(/fetch\(/g)).toHaveLength(1); // uma só porta de saída, a `pegar`
  });

  it("o app só lê a posição pela função lerLocalizacao", () => {
    const usos = codigoDoApp()
      .filter(({ texto }) => texto.includes("navigator.geolocation"))
      .map(({ arquivo }) => arquivo);
    expect(usos).toEqual(["App.tsx"]);
  });
});
