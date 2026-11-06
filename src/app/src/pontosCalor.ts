/**
 * Pontos do mapa de calor do detalhe (card #74), sem nada de mapa: quais refúgios entram e com que temperatura.
 * Fica separado de `calor.ts` (que usa o Leaflet) para poder ser testado sem navegador.
 */
import type { ItemRefugio } from "./itens.ts";

/** Um refúgio com temperatura atual: posição e graus Celsius. */
export interface PontoCalor {
  lat: number;
  lng: number;
  t: number;
}

/**
 * Pontos do mapa de calor: só refúgios online (leitura atual) com temperatura (RN05, RN11 e RN17).
 * Refúgio sem comunicação, com falha de sensor ou sem leitura fica de fora.
 */
export function pontosDeCalor(itens: readonly ItemRefugio[]): PontoCalor[] {
  return itens
    .filter((i) => i.status === "online" && i.refugio.leitura?.temperatura_c != null)
    .map((i) => ({ lat: i.refugio.latitude, lng: i.refugio.longitude, t: i.refugio.leitura!.temperatura_c! }));
}
