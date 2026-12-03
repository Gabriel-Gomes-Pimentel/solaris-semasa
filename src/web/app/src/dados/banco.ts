/**
 * Leitura dos refúgios no banco (Supabase), só leitura (card #161). Só liga quando o `.env` do app tem `VITE_SUPABASE_URL` e
 * `VITE_SUPABASE_PUBLISHABLE_KEY` (a chave PÚBLICA); sem elas, o app segue com os dados simulados.
 *
 * - Só GET, na visão pública `refugio_publico`: o app não grava nada e não vê dispositivo, chamado nem usuário (RN21).
 * - A requisição não leva posição nenhuma: o app baixa todos os refúgios e a distância é calculada no aparelho (RN18).
 * - Cada leitura boa fica guardada no aparelho (`localStorage`, só dados públicos dos refúgios). Se a próxima falhar, o app
 *   usa o último dado e o mostra como NÃO confirmado, como já faz sem internet (RN20).
 * O status vem pronto do banco, porque o app não conhece o intervalo de envio do dispositivo.
 */
import { definirAgora, funcionamentoDe, paraBrasilia, refugios, type Refugio, type StatusDispositivo } from "@solaris/compartilhado";

const URL = import.meta.env?.VITE_SUPABASE_URL as string | undefined;
const CHAVE_PUBLICA = import.meta.env?.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;
const CACHE = "solaris.app.refugios";

export const MODO_BANCO = Boolean(URL && CHAVE_PUBLICA);

/** Status de cada refúgio, como o banco calculou (vazio com os dados simulados: o app calcula). */
export const statusDoBanco = new Map<string, StatusDispositivo>();

type Linha = Record<string, unknown>;

/** Uma linha de `refugio_publico`. A temperatura só vem com o dispositivo online; nos outros casos fica a hora do último sinal. */
export function refugioPublicoDe(r: Linha): Refugio {
  const status = r.status as StatusDispositivo;
  return {
    id: String(r.id),
    nome: String(r.nome),
    tipo: r.tipo as Refugio["tipo"],
    bairro: String(r.bairro),
    latitude: Number(r.latitude),
    longitude: Number(r.longitude),
    funcionamento: funcionamentoDe(r),
    leitura:
      typeof r.ultima_coleta_em === "string"
        ? {
            temperatura_c: r.temperatura_c === null ? null : Number(r.temperatura_c),
            umidade_pct: r.umidade_pct === null ? null : Number(r.umidade_pct),
            coletada_em: paraBrasilia(r.ultima_coleta_em),
            estado_operacional: status === "falha_sensor" ? "falha_sensor" : "em_operacao",
          }
        : null,
  };
}

/** Passado este tempo a leitura é dada como perdida: o "Atualizando…" nunca fica para sempre. */
const ESPERA_MAXIMA_MS = 8000;

async function pegar(caminho: string): Promise<unknown> {
  // AbortController e não AbortSignal.timeout: o WebView de celulares antigos não tem o segundo.
  const controle = new AbortController();
  const prazo = setTimeout(() => controle.abort(), ESPERA_MAXIMA_MS);
  try {
    const r = await fetch(`${URL}/rest/v1/${caminho}`, { method: "GET", headers: { apikey: CHAVE_PUBLICA!, Range: "0-999" }, signal: controle.signal });
    if (!r.ok) throw new Error(`falha ${r.status}`);
    return await r.json();
  } finally {
    clearTimeout(prazo);
  }
}

/**
 * Os 14 refúgios da carga inicial são simulados: com o banco ligado o app mostra só os reais, como o dashboard.
 * shortcut: a visão pública não traz o dispositivo, então a origem sai do id do refúgio; com mais refúgios reais, marcar a origem no banco.
 */
const SIMULADO = /^refugio-0(0[1-9]|1[0-4])$/;

interface Guardado {
  linhas: Linha[];
  agora: string;
}

function aplicar(g: Guardado): void {
  const reais = g.linhas.filter((l) => !SIMULADO.test(String(l.id)));
  refugios.splice(0, refugios.length, ...reais.map(refugioPublicoDe));
  statusDoBanco.clear();
  for (const l of reais) statusDoBanco.set(String(l.id), l.status as StatusDispositivo);
  definirAgora(g.agora);
}

/** Lê o banco e troca o conteúdo da lista dos refúgios. "cache" = o banco não respondeu e vale o último dado guardado. */
export async function carregarDoBanco(): Promise<"banco" | "cache" | "vazio"> {
  try {
    const [linhas, agora] = await Promise.all([pegar("refugio_publico?select=*&order=id"), pegar("rpc/agora")]);
    if (!Array.isArray(linhas) || typeof agora !== "string") throw new Error("resposta inesperada");
    const g: Guardado = { linhas: linhas as Linha[], agora: paraBrasilia(agora) };
    aplicar(g);
    try {
      localStorage.setItem(CACHE, JSON.stringify(g));
    } catch {
      // sem armazenamento: só não guarda para a próxima vez
    }
    return "banco";
  } catch {
    try {
      const g = JSON.parse(localStorage.getItem(CACHE) ?? "null") as Guardado | null;
      if (g) {
        aplicar(g);
        return "cache";
      }
    } catch {
      // dado guardado quebrado: ignora
    }
    refugios.splice(0, refugios.length); // sem banco e sem nada guardado: lista vazia, e nunca os dados simulados no lugar
    return "vazio";
  }
}
