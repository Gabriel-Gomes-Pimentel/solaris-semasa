/**
 * Instante atual SIMULADO e posição padrão dos protótipos.
 *
 * Para o resultado não mudar com o relógio (níveis, status e leituras desatualizadas), os protótipos usam
 * um "agora" fixo, definido AQUI e em nenhum outro lugar. Todo cálculo que depende do tempo recebe
 * o instante como parâmetro, e as telas passam esta constante.
 */
import type { Posicao } from "./tipos.ts";

/** "Agora" simulado: 29/10/2026, 14:35 (horário de Brasília, UTC−3), no formato ISO 8601 com fuso. */
export let AGORA = "2026-10-29T14:35:00-03:00";

/** Só o dashboard ligado ao banco usa: troca o "agora" pelo do banco (`agora()`), que é o simulado ou o real. Os demais não chamam. */
export function definirAgora(iso: string): void {
  AGORA = iso;
}

/** Posição padrão do app antes de a pessoa permitir a localização ou escolher o bairro: o centro de Santo André. */
export const POSICAO_PADRAO: Posicao = { latitude: -23.66, longitude: -46.53, nome: "Centro" };
