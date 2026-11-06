/**
 * Mapa de calor do detalhe do refúgio (card #74): pinta a região com a MÉDIA ponderada das temperaturas dos
 * refúgios (peso 1 / distância²), em vez de um círculo por ponto. Onde há refúgios próximos e quentes forma-se
 * um foco de calor; longe de todos os pontos a cor some, para não inventar dado onde não há sensor.
 *
 * Só entram refúgios com leitura atual: sem comunicação ou com falha de sensor não tem temperatura atual
 * (RN05, RN11 e RN17). O cálculo é o mesmo da camada de calor do dashboard, com as cores do app.
 */
import L from "leaflet";
import { LIMITES } from "@solaris/compartilhado";
import type { PontoCalor } from "./pontosCalor.ts";

/** Quanto o foco se espalha: a cor some a esta distância (em metros) do refúgio mais próximo. */
const ALCANCE_M = 1600;
/** Amostras por lado de um quadro de 256 px; a imagem é ampliada com suavização, o que borra a transição. */
const AMOSTRAS = 48;
const OPACIDADE_MAXIMA = 0.62;

type Cor = [number, number, number];

/** Cores da rampa (verde, amarelo, vermelho), lidas dos tokens do CSS para seguir o Figma. */
function lerCores(): Cor[] {
  const estilo = getComputedStyle(document.documentElement);
  const rgb = (nome: string): Cor => {
    const hex = estilo.getPropertyValue(nome).trim().replace("#", "");
    return [parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16)];
  };
  return [rgb("--app-cor-conf"), rgb("--app-cor-atencao"), rgb("--app-cor-grave")];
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
function metros(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const dy = (a.lat - b.lat) * 111_320;
  const dx = (a.lng - b.lng) * 111_320 * Math.cos((a.lat * Math.PI) / 180);
  return Math.hypot(dx, dy);
}

/** Camada do Leaflet que pinta a temperatura média ponderada dos pontos. */
export function camadaDeCalor(pontos: PontoCalor[], mapa: L.Map): L.GridLayer {
  const cores = lerCores();
  const Calor = L.GridLayer.extend({
    createTile(coords: L.Coords): HTMLElement {
      const tile = document.createElement("canvas");
      tile.width = tile.height = 256;
      if (pontos.length === 0) return tile;

      const pequeno = document.createElement("canvas");
      pequeno.width = pequeno.height = AMOSTRAS;
      const contexto = pequeno.getContext("2d")!;
      const imagem = contexto.createImageData(AMOSTRAS, AMOSTRAS);
      const passo = 256 / AMOSTRAS;

      for (let j = 0; j < AMOSTRAS; j++) {
        for (let i = 0; i < AMOSTRAS; i++) {
          const alvo = mapa.unproject(L.point(coords.x * 256 + (i + 0.5) * passo, coords.y * 256 + (j + 0.5) * passo), coords.z);
          let soma = 0;
          let pesos = 0;
          let menor = Infinity;
          for (const p of pontos) {
            const d = Math.max(metros(alvo, p), 1);
            if (d < menor) menor = d;
            const w = 1 / (d * d);
            soma += w * p.t;
            pesos += w;
          }
          const [r, g, b] = corDe(soma / pesos, cores);
          const alfa = Math.max(0, 1 - menor / ALCANCE_M) ** 0.8 * OPACIDADE_MAXIMA;
          imagem.data.set([r, g, b, Math.round(alfa * 255)], (j * AMOSTRAS + i) * 4);
        }
      }
      contexto.putImageData(imagem, 0, 0);
      const destino = tile.getContext("2d")!;
      destino.imageSmoothingEnabled = true;
      destino.imageSmoothingQuality = "high";
      destino.drawImage(pequeno, 0, 0, 256, 256);
      return tile;
    },
  }) as unknown as new (opcoes: L.GridLayerOptions) => L.GridLayer;
  return new Calor({ tileSize: 256, pane: "overlayPane" });
}
