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
