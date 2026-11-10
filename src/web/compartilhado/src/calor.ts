/**
 * Mapa de calor (usado pelo dashboard e pelo app): a parte sem tela. Escolhe quais refúgios entram, calcula a
 * cor de cada temperatura e traz os textos da legenda. A camada que pinta o mapa do Leaflet está em
 * `calorLeaflet.ts` (importada à parte, para os testes e o resto do código não carregarem o Leaflet).
 *
 * A cor é a MÉDIA ponderada das temperaturas dos refúgios (peso 1 / distância²), em vez de um círculo por ponto.
 * Só entram refúgios com leitura atual: sem comunicação ou com falha de sensor não tem temperatura atual (RN17).
 */
import { LIMITES } from "./regras.ts";
import type { Refugio, StatusDispositivo } from "./tipos.ts";

/** Um refúgio com temperatura atual: posição e graus Celsius. */
export interface PontoCalor {
  lat: number;
  lng: number;
  t: number;
}

/** Cor em RGB. */
export type Cor = [number, number, number];

/** Quanto o foco se espalha: a cor some a esta distância (em metros) do refúgio mais próximo. */
export const ALCANCE_M = 1600;
/** Amostras por lado de um quadro de 256 px; a imagem é ampliada com suavização, o que borra a transição. */
export const AMOSTRAS = 48;
export const OPACIDADE_MAXIMA = 0.62;

/** Textos da legenda do mapa de calor, iguais no dashboard e no app. */
export const LEGENDA_CALOR = {
  fresco: "Mais fresco (até 26 °C)",
  atencao: "29 °C: Atenção",
  grave: "32 °C ou mais: Grave",
  nota: "Média das temperaturas dos refúgios com leitura atual; a cor some longe dos sensores. Sem comunicação e falha de sensor não entram.",
} as const;

/** Qualquer linha que tenha o refúgio e o status do dispositivo (a do dashboard e a do app servem). */
export interface ComStatus {
  status: StatusDispositivo;
  refugio: Pick<Refugio, "latitude" | "longitude" | "leitura">;
}

/** Refúgios online com temperatura: os únicos que entram no mapa de calor (RN05, RN11 e RN17). */
export function pontosDeCalor(linhas: readonly ComStatus[]): PontoCalor[] {
  return linhas
    .filter((l) => l.status === "online" && l.refugio.leitura?.temperatura_c != null)
    .map((l) => ({ lat: l.refugio.latitude, lng: l.refugio.longitude, t: l.refugio.leitura!.temperatura_c! }));
}

/** Cor de uma temperatura: confortável até 3 °C abaixo do limite de Atenção, amarelo nele, vermelho no limite de Grave (RN02). */
export function corDe(t: number, cores: Cor[]): Cor {
  const [verde, amarelo, vermelho] = cores;
  const pontos: [number, Cor][] = [
    [LIMITES.atencaoTemperaturaC - 3, verde!],
    [LIMITES.atencaoTemperaturaC, amarelo!],
    [LIMITES.graveTemperaturaC, vermelho!],
  ];
  if (t <= pontos[0]![0]) return pontos[0]![1];
  for (let i = 1; i < pontos.length; i++) {
    const [t1, c1] = pontos[i]!;
    const [t0, c0] = pontos[i - 1]!;
    if (t <= t1) {
      const f = (t - t0) / (t1 - t0);
      return [0, 1, 2].map((k) => Math.round(c0[k]! + (c1[k]! - c0[k]!) * f)) as Cor;
    }
  }
  return pontos[pontos.length - 1]![1];
}

/** Distância aproximada em metros (plano local; basta para o tamanho de uma cidade). */
export function metros(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const dy = (a.lat - b.lat) * 111_320;
  const dx = (a.lng - b.lng) * 111_320 * Math.cos((a.lat * Math.PI) / 180);
  return Math.hypot(dx, dy);
}
