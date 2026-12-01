/**
 * O que este computador aguenta e como a tela inicial deve abrir: maquete 3D ou versão leve (card #276). No automático, a
 * leve entra sem WebGL 2, com o desenho feito pelo processador, em um teste de desenho lento, com pouca memória ou
 * processador, ou com pedido de menos movimento. A escolha feita em Configurações fica neste navegador e vale sobre o
 * automático (menos sem WebGL 2).
 */
import { menosMovimento } from "../movimento.ts";

export type Modo = "3d" | "leve";

export interface Aparelho {
  webgl2: boolean;
  /** O navegador desenha pelo processador, sem usar a placa de vídeo. */
  software?: boolean;
  /** Tempo de um quadro no teste de desenho, em milissegundos. */
  quadroMs?: number | undefined;
  menosMovimento: boolean;
  memoriaGb?: number | undefined;
  nucleos?: number | undefined;
}

/** Acima disto por quadro no teste, a maquete ficaria aos trancos (menos de uns 25 quadros por segundo). */
export const QUADRO_LENTO_MS = 40;

const CHAVE = "solaris.visao";
const CHAVE_DO_TESTE = "solaris.desenho";

/** Por que a leve entraria sozinha neste aparelho; `null` quando a maquete pode abrir. */
export function motivoDaLeve(a: Aparelho): string | null {
  if (!a.webgl2) return "este navegador não desenha em 3D";
  if (a.software) return "o navegador está desenhando pelo processador, sem a placa de vídeo";
  if (a.quadroMs !== undefined && a.quadroMs > QUADRO_LENTO_MS) return "o teste de desenho deste computador foi lento";
  if ((a.memoriaGb !== undefined && a.memoriaGb < 4) || (a.nucleos !== undefined && a.nucleos < 4)) return "o aparelho tem pouca memória ou processador";
  if (a.menosMovimento) return "o sistema pede menos movimento";
  return null;
}

export const modoInicial = (a: Aparelho, escolha: Modo | null): Modo => (!a.webgl2 ? "leve" : (escolha ?? (motivoDaLeve(a) ? "leve" : "3d")));

/** O desenho é feito pelo processador? (pelo nome que o próprio navegador dá a quem desenha) */
export const ehDesenhoPorSoftware = (nome: string): boolean => /swiftshader|llvmpipe|softpipe|software|basic render/i.test(nome);

const TRABALHO = `#version 300 es
precision highp float;
uniform float semente;
out vec4 cor;
void main() {
  vec2 p = gl_FragCoord.xy * 0.002 + semente;
  float v = 0.0;
  for (int i = 0; i < 48; i++) { p = vec2(sin(p.y * 1.7) + p.x * 0.98, cos(p.x * 1.3) + p.y * 0.98); v += length(p) * 0.01; }
  cor = vec4(fract(v), fract(v * 0.7), fract(v * 0.3), 1.0);
}`;
const CANTOS = `#version 300 es
void main() { gl_Position = vec4(vec2((gl_VertexID << 1) & 2, gl_VertexID & 2) * 2.0 - 1.0, 0.0, 1.0); }`;

/** Desenha alguns quadros pesados fora da tela e devolve o tempo do mais rápido; `undefined` se não deu para medir. */
export function medirDesenho(gl: WebGL2RenderingContext): number | undefined {
  const programa = gl.createProgram();
  for (const [tipo, fonte] of [[gl.VERTEX_SHADER, CANTOS], [gl.FRAGMENT_SHADER, TRABALHO]] as const) {
    const s = gl.createShader(tipo);
    if (!programa || !s) return undefined;
    gl.shaderSource(s, fonte);
    gl.compileShader(s);
    gl.attachShader(programa, s);
  }
  if (!programa) return undefined;
  gl.linkProgram(programa);
  if (!gl.getProgramParameter(programa, gl.LINK_STATUS)) return undefined;
  gl.useProgram(programa);
  const semente = gl.getUniformLocation(programa, "semente");
  const pixel = new Uint8Array(4);
  const tempos: number[] = [];
  const comeco = performance.now();
  // O primeiro quadro só prepara o desenho. Em um computador lento o teste para em 600 ms.
  for (let i = 0; i < 12 && (i < 3 || performance.now() - comeco < 600); i++) {
    const antes = performance.now();
    gl.uniform1f(semente, i * 0.01);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel); // espera a placa terminar
    if (i > 0) tempos.push(performance.now() - antes);
  }
  // O aquecimento e o que mais estiver rodando só deixam um quadro mais lento: o mais rápido é o que mostra a máquina.
  return tempos.length ? Math.min(...tempos) : undefined;
}

function lerTeste(): number | undefined {
  try {
    const v = Number(window.localStorage.getItem(CHAVE_DO_TESTE));
    return v > 0 ? v : undefined;
  } catch {
    return undefined;
  }
}

/** Confere o computador. O teste de desenho roda uma vez por navegador; `testarDeNovo` repete. */
export function lerAparelho(testarDeNovo = false): Aparelho {
  let webgl2 = false;
  let software = false;
  let quadroMs = testarDeNovo ? undefined : lerTeste();
  try {
    const tela = document.createElement("canvas");
    tela.width = 960;
    tela.height = 540;
    const gl = tela.getContext("webgl2");
    if (gl) {
      webgl2 = true;
      const nome = gl.getExtension("WEBGL_debug_renderer_info");
      software = ehDesenhoPorSoftware(String(gl.getParameter(nome ? nome.UNMASKED_RENDERER_WEBGL : gl.RENDERER)));
      if (quadroMs === undefined) {
        quadroMs = medirDesenho(gl);
        try {
          if (quadroMs !== undefined) window.localStorage.setItem(CHAVE_DO_TESTE, String(Math.max(0.1, Math.round(quadroMs * 10) / 10)));
        } catch {
          // sem armazenamento, o teste roda de novo na próxima vez
        }
      }
      gl.getExtension("WEBGL_lose_context")?.loseContext(); // solta o contexto de teste na hora
    }
  } catch {
    // sem WebGL
  }
  const n = navigator as Navigator & { deviceMemory?: number };
  return { webgl2, software, quadroMs, menosMovimento: menosMovimento(), memoriaGb: n.deviceMemory, nucleos: n.hardwareConcurrency };
}

/** A escolha feita em Configurações; `null` = automático. */
export function lerEscolha(): Modo | null {
  try {
    const v = window.localStorage.getItem(CHAVE);
    return v === "3d" || v === "leve" ? v : null;
  } catch {
    return null;
  }
}

export function guardarEscolha(modo: Modo | null): void {
  try {
    if (modo) window.localStorage.setItem(CHAVE, modo);
    else window.localStorage.removeItem(CHAVE);
  } catch {
    // navegador sem armazenamento: a escolha vale só agora
  }
}
