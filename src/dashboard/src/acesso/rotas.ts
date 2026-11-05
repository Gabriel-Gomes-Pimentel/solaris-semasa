/**
 * Rotas do dashboard, em um endereço com `#` (ex.: `#/visao-geral`), sem biblioteca de roteamento:
 * o protótipo tem poucas telas e o `#` funciona abrindo o arquivo em qualquer lugar.
 */
import { flushSync } from "react-dom";
import type { Rota } from "./autenticacao.ts";

/** Telas do dashboard: as internas (que pedem sessão) e as de acesso. */
export type Tela = Rota | "entrar" | "acesso-negado";

const TELAS_INTERNAS: Rota[] = ["visao-geral", "refugios", "historico", "dispositivos", "manutencao", "cadastro", "configuracoes"];

/** Motivos que a tela de entrada pode mostrar (vêm no endereço: `#/entrar?motivo=sessao-expirada`). */
export type MotivoDeEntrada = "sessao-expirada" | null;

export interface RotaAtual {
  tela: Tela;
  motivo: MotivoDeEntrada;
}

/** Lê o `#` do endereço. Endereço vazio ou desconhecido vira a tela de entrada. */
export function lerRota(hash: string): RotaAtual {
  const [caminho, consulta = ""] = hash.replace(/^#\/?/, "").split("?");
  const motivo = new URLSearchParams(consulta).get("motivo") === "sessao-expirada" ? "sessao-expirada" : null;
  if (caminho === "acesso-negado") return { tela: "acesso-negado", motivo: null };
  const interna = TELAS_INTERNAS.find((t) => t === caminho);
  return { tela: interna ?? "entrar", motivo };
}

/** Vai para uma tela (troca o `#`, o que dispara `hashchange`). */
export function ir(tela: Tela, motivo?: "sessao-expirada"): void {
  window.location.hash = `#/${tela}${motivo ? `?motivo=${motivo}` : ""}`;
}

/** Telas que pedem sessão (tudo menos entrar e acesso negado). */
export function telaInterna(tela: Tela): tela is Rota {
  return tela !== "entrar" && tela !== "acesso-negado";
}

/**
 * Troca a tela com uma transição suave entre a antiga e a nova (API View Transitions), quando o navegador a tem
 * e a pessoa não pediu menos movimento. Sem isso, troca na hora (e o CSS faz um fade de entrada).
 * `flushSync` faz o React desenhar a tela nova antes de o navegador tirar a "foto" do depois.
 */
export function comTransicao(atualizar: () => void): void {
  const iniciar = (document as Document & { startViewTransition?: (rodar: () => void) => unknown }).startViewTransition;
  const menosMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!iniciar || menosMovimento) {
    atualizar();
    return;
  }
  iniciar.call(document, () => flushSync(atualizar));
}
