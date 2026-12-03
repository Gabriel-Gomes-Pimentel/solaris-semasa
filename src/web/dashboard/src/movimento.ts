/**
 * Movimento feito com framer-motion: indicador do menu, botões e balanço do erro de login.
 * A entrada dos textos e das linhas é CSS puro (`.revela` em estilo.css): animar texto por JavaScript fazia cada bloco
 * sumir por um quadro ao terminar. Quem pede "reduzir movimento" no sistema recebe só fades (`MotionConfig` da raiz).
 */
import { cubicBezier, type Transition } from "framer-motion";

/** cubic-bezier(0.16, 1, 0.3, 1): a mesma curva do CSS (`--curva`). */
export const CURVA = cubicBezier(0.16, 1, 0.3, 1);

/** Mola do indicador do menu: um pouco macia, sem balançar demais. */
export const MOLA: Transition = { type: "spring", stiffness: 380, damping: 32, mass: 0.9 };

/** Botões: crescem de leve ao passar o mouse e afundam ao clicar. */
export const botao = {
  whileHover: { scale: 1.02 },
  whileTap: { scale: 0.97 },
  transition: { type: "spring", stiffness: 420, damping: 26 } as Transition,
};

/**
 * Por padrão o painel segue o "reduzir movimento" do sistema. Quem quiser pode ligar as animações só neste navegador
 * (botão no menu); a escolha vira `data-animacoes="ligadas"` na página, que o CSS e as telas consultam.
 */
const CHAVE_ANIMACOES = "solaris.animacoes";

export const sistemaPedeMenosMovimento = (): boolean => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function animacoesLigadas(): boolean {
  try {
    return window.localStorage.getItem(CHAVE_ANIMACOES) === "ligadas";
  } catch {
    return false;
  }
}

/** Aplica a escolha na página e, quando `ligadas` vem, guarda. */
export function aplicarAnimacoes(ligadas: boolean): void {
  if (ligadas) document.documentElement.dataset.animacoes = "ligadas";
  else delete document.documentElement.dataset.animacoes;
  try {
    window.localStorage.setItem(CHAVE_ANIMACOES, ligadas ? "ligadas" : "sistema");
  } catch {
    // navegador sem armazenamento: vale só agora
  }
}

/** Deve haver menos movimento agora? */
export const menosMovimento = (): boolean => sistemaPedeMenosMovimento() && document.documentElement.dataset.animacoes !== "ligadas";
