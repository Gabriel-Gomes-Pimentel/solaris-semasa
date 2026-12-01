/**
 * Rotas do dashboard, em um endereço com `#` (ex.: `#/visao-geral`), sem biblioteca de roteamento:
 * o protótipo tem poucas telas e o `#` funciona abrindo o arquivo em qualquer lugar.
 */
import type { Rota } from "./autenticacao.ts";

/** Telas do dashboard: as internas (que pedem sessão) e as de acesso. */
export type Tela = Rota | "entrar" | "acesso-negado";

const TELAS_INTERNAS: Rota[] = ["visao-geral", "refugios", "historico", "dispositivos", "manutencao", "relatorio", "cadastro", "usuarios", "configuracoes"];

/** Motivos que a tela de entrada pode mostrar (vêm no endereço: `#/entrar?motivo=sessao-expirada`). */
export type MotivoDeEntrada = "sessao-expirada" | null;

export interface RotaAtual {
  tela: Tela;
  motivo: MotivoDeEntrada;
  /** Refúgio aberto em `#/refugios/<id>` ou escolhido em `#/historico/<id>`. */
  itemId: string | null;
}

/** Lê o `#` do endereço. Endereço vazio ou desconhecido vira a tela de entrada. */
export function lerRota(hash: string): RotaAtual {
  const [caminho, consulta = ""] = hash.replace(/^#\/?/, "").split("?");
  const motivo = new URLSearchParams(consulta).get("motivo") === "sessao-expirada" ? "sessao-expirada" : null;
  if (caminho === "acesso-negado") return { tela: "acesso-negado", motivo: null, itemId: null };
  const [tela, itemId = null] = (caminho ?? "").split("/");
  const interna = TELAS_INTERNAS.find((t) => t === tela);
  return { tela: interna ?? "entrar", motivo, itemId: ["refugios", "historico", "dispositivos", "usuarios"].includes(interna ?? "") ? itemId : null };
}

/** Vai para uma tela (troca o `#`, o que dispara `hashchange`). */
export function ir(tela: Tela, motivo?: "sessao-expirada"): void {
  window.location.hash = `#/${tela}${motivo ? `?motivo=${motivo}` : ""}`;
}

/** Telas que pedem sessão (tudo menos entrar e acesso negado). */
export function telaInterna(tela: Tela): tela is Rota {
  return tela !== "entrar" && tela !== "acesso-negado";
}
