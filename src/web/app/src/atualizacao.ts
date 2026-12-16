/**
 * O que mudou entre duas leituras do banco e como dizer quando o dado foi atualizado (card #278), sem nada de tela.
 * Tudo fica só na memória: nada sobre quem usa é guardado ou enviado (RN18).
 */
import type { Refugio, StatusDispositivo } from "@solaris/compartilhado";

/** O que a pessoa vê de cada refúgio: situação, temperatura e umidade. A hora da leitura fica de fora, porque muda sempre. */
export const foto = (refugios: readonly Refugio[], status: ReadonlyMap<string, StatusDispositivo>): Map<string, string> =>
  new Map(refugios.map((r) => [r.id, `${status.get(r.id)}|${r.leitura?.temperatura_c}|${r.leitura?.umidade_pct}`]));

/** Os refúgios que já estavam na lista e agora mostram outra coisa. */
export const quaisMudaram = (antes: ReadonlyMap<string, string>, depois: ReadonlyMap<string, string>): Set<string> =>
  new Set([...depois].filter(([id, valor]) => antes.has(id) && antes.get(id) !== valor).map(([id]) => id));

/** Só diz "Atualizado" quando a última leitura deu certo; senão, o dado é antigo e não confirmado (RN20). */
export const textoAtualizacao = (hora: string, confirmado: boolean): string => (confirmado ? `Atualizado ${hora}` : `Dado ${hora.includes("/") ? "de" : "das"} ${hora}, não confirmado`);
