/**
 * Tema do painel: claro, escuro ou o do sistema (padrão). A escolha fica neste navegador. A página recebe
 * `data-tema="claro"` ou `"escuro"` já resolvido, que o CSS usa; quem desenha fora do CSS (os mapas) assina a mudança.
 * O mesmo cálculo roda no `index.html`, antes do primeiro desenho, para a tela não piscar clara.
 */
import { useSyncExternalStore } from "react";

export type EscolhaDeTema = "claro" | "escuro" | "sistema";

const CHAVE = "solaris.tema";
const EVENTO = "solaris:tema";
const SISTEMA_ESCURO = "(prefers-color-scheme: dark)";

export const temaEfetivo = (escolha: EscolhaDeTema, sistemaEscuro: boolean): "claro" | "escuro" =>
  escolha === "sistema" ? (sistemaEscuro ? "escuro" : "claro") : escolha;

export function lerTema(): EscolhaDeTema {
  try {
    const v = window.localStorage.getItem(CHAVE);
    return v === "claro" || v === "escuro" ? v : "sistema";
  } catch {
    return "sistema";
  }
}

function aplicar(escolha: EscolhaDeTema): void {
  document.documentElement.dataset.tema = temaEfetivo(escolha, window.matchMedia(SISTEMA_ESCURO).matches);
  window.dispatchEvent(new Event(EVENTO));
}

export function guardarTema(escolha: EscolhaDeTema): void {
  try {
    if (escolha === "sistema") window.localStorage.removeItem(CHAVE);
    else window.localStorage.setItem(CHAVE, escolha);
  } catch {
    // navegador sem armazenamento: vale só agora
  }
  aplicar(escolha);
}

/** Aplica o tema na abertura e acompanha o sistema enquanto a escolha for "sistema". */
export function iniciarTema(): void {
  aplicar(lerTema());
  window.matchMedia(SISTEMA_ESCURO).addEventListener("change", () => aplicar(lerTema()));
}

const assinar = (aoMudar: () => void) => {
  window.addEventListener(EVENTO, aoMudar);
  return () => window.removeEventListener(EVENTO, aoMudar);
};

/** O painel está escuro agora? Redesenha quem usa quando o tema muda. */
export const useTemaEscuro = (): boolean => useSyncExternalStore(assinar, () => document.documentElement.dataset.tema === "escuro");
