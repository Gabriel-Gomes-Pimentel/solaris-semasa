/**
 * Maquete 3D ou versão leve (card #276). A leve entra sozinha sem WebGL 2, com pedido de menos movimento ou em aparelho
 * fraco; a escolha feita à mão fica guardada neste navegador e vale sobre o automático (menos sem WebGL 2).
 */
import { menosMovimento } from "../movimento.ts";

export type Modo = "3d" | "leve";

export interface Aparelho {
  webgl2: boolean;
  menosMovimento: boolean;
  memoriaGb?: number | undefined;
  nucleos?: number | undefined;
}

const CHAVE = "solaris.visao";

/** Por que a leve entraria sozinha neste aparelho; `null` quando a maquete pode abrir. */
export function motivoDaLeve(a: Aparelho): string | null {
  if (!a.webgl2) return "este navegador não desenha em 3D";
  if (a.menosMovimento) return "o sistema pede menos movimento";
  if ((a.memoriaGb !== undefined && a.memoriaGb < 4) || (a.nucleos !== undefined && a.nucleos < 4)) return "o aparelho tem pouca memória ou processador";
  return null;
}

export const modoInicial = (a: Aparelho, escolha: Modo | null): Modo => (!a.webgl2 ? "leve" : (escolha ?? (motivoDaLeve(a) ? "leve" : "3d")));

export function lerAparelho(): Aparelho {
  let webgl2 = false;
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    webgl2 = gl !== null;
    gl?.getExtension("WEBGL_lose_context")?.loseContext(); // solta o contexto de teste na hora
  } catch {
    // sem WebGL
  }
  const n = navigator as Navigator & { deviceMemory?: number };
  return { webgl2, menosMovimento: menosMovimento(), memoriaGb: n.deviceMemory, nucleos: n.hardwareConcurrency };
}

export function lerEscolha(): Modo | null {
  try {
    const v = window.localStorage.getItem(CHAVE);
    return v === "3d" || v === "leve" ? v : null;
  } catch {
    return null;
  }
}

export function guardarEscolha(modo: Modo): void {
  try {
    window.localStorage.setItem(CHAVE, modo);
  } catch {
    // navegador sem armazenamento: a escolha vale só agora
  }
}
