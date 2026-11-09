/**
 * Dados simulados DA SESSÃO do dashboard: o que o cadastro grava e as chaves rotacionadas (RF011 e RF012, RN21).
 * Não há backend: os registros novos entram nas mesmas listas que as telas já leem (`refugios` e `dispositivos` de
 * `@solaris/compartilhado`) e ficam no `sessionStorage`, então somem ao fechar a aba. O app e os dados do repositório
 * não são alterados. A chave do dispositivo nunca é guardada nem mostrada inteira: só o final mascarado.
 */
import { dispositivos, refugios, type Dispositivo, type Refugio } from "@solaris/compartilhado";
import { novaChaveMascarada } from "../cadastro/validacao.ts";

const CHAVE = "solaris.dashboard.dados";

interface Guardado {
  cadastros: { refugio: Refugio; dispositivo: Dispositivo }[];
  /** Final mascarado novo de cada dispositivo que teve a chave rotacionada. */
  chaves: Record<string, string>;
  /** Dispositivos com a chave revogada. */
  revogadas: string[];
}

type Armazenamento = Pick<Storage, "getItem" | "setItem">;
const padrao = (): Armazenamento | null => {
  try {
    return globalThis.sessionStorage ?? null;
  } catch {
    return null;
  }
};

function ler(a: Armazenamento | null): Guardado {
  try {
    const cru = a?.getItem(CHAVE);
    if (cru) return JSON.parse(cru) as Guardado;
  } catch {
    // dado quebrado no navegador: começa do zero
  }
  return { cadastros: [], chaves: {}, revogadas: [] };
}

function gravar(a: Armazenamento | null, g: Guardado) {
  try {
    a?.setItem(CHAVE, JSON.stringify(g));
  } catch {
    // sem armazenamento (aba privada): vale só até recarregar
  }
}

/** Aplica o que ficou guardado nesta aba às listas em memória. Chamar uma vez, ao abrir o dashboard. */
export function restaurar(a: Armazenamento | null = padrao()): void {
  const g = ler(a);
  for (const c of g.cadastros) {
    if (!refugios.some((r) => r.id === c.refugio.id)) refugios.push(c.refugio);
    if (!dispositivos.some((d) => d.id === c.dispositivo.id)) dispositivos.push(c.dispositivo);
  }
  for (const [id, final] of Object.entries(g.chaves)) {
    const d = dispositivos.find((x) => x.id === id);
    if (d) d.chave_final = final;
  }
}

/** Grava um refúgio novo com o seu dispositivo, nas listas em memória e na sessão. */
export function registrarCadastro(par: { refugio: Refugio; dispositivo: Dispositivo }, a: Armazenamento | null = padrao()): void {
  refugios.push(par.refugio);
  dispositivos.push(par.dispositivo);
  const g = ler(a);
  g.cadastros.push(par);
  gravar(a, g);
}

/** Troca a chave do dispositivo: só o final mascarado novo existe, e a chave volta a valer se estava revogada. */
export function rotacionarChave(id: string, a: Armazenamento | null = padrao(), sorteio?: () => number): string | null {
  const d = dispositivos.find((x) => x.id === id);
  if (!d) return null;
  d.chave_final = novaChaveMascarada(sorteio);
  const g = ler(a);
  g.chaves[id] = d.chave_final;
  g.revogadas = g.revogadas.filter((x) => x !== id);
  gravar(a, g);
  return d.chave_final;
}

export function revogarChave(id: string, a: Armazenamento | null = padrao()): void {
  const g = ler(a);
  if (!g.revogadas.includes(id)) g.revogadas.push(id);
  gravar(a, g);
}

export function chaveRevogada(id: string, a: Armazenamento | null = padrao()): boolean {
  return ler(a).revogadas.includes(id);
}
