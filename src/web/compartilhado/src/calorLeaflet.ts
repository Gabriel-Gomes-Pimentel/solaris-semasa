/**
 * Camada do Leaflet do mapa de calor, a mesma no dashboard e no app. Importe por
 * `@solaris/compartilhado/calor-leaflet`: fica fora do `index.ts` para quem não usa mapa não carregar o Leaflet.
 */
import L from "leaflet";
import { AMOSTRAS, amostraDeCalor, type Cor, type PontoCalor } from "./calor.ts";

/** Nomes das variáveis de CSS com as três cores da rampa (confortável, atenção e grave) de cada protótipo. */
export type VariaveisDeCor = [confortavel: string, atencao: string, grave: string];

/** Cores da rampa, lidas dos tokens do CSS para seguir o Figma. */
function lerCores(variaveis: VariaveisDeCor): Cor[] {
  const estilo = getComputedStyle(document.documentElement);
  const rgb = (nome: string): Cor => {
    const hex = estilo.getPropertyValue(nome).trim().replace("#", "");
    return [parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16)];
  };
  return variaveis.map(rgb);
}

/** Camada que pinta a temperatura média ponderada dos pontos; a cor some longe de todos os refúgios. */
export function camadaDeCalor(pontos: PontoCalor[], mapa: L.Map, variaveis: VariaveisDeCor): L.GridLayer {
  const cores = lerCores(variaveis);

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
          const ponto = L.point(coords.x * 256 + (i + 0.5) * passo, coords.y * 256 + (j + 0.5) * passo);
          imagem.data.set(amostraDeCalor(mapa.unproject(ponto, coords.z), pontos, cores), (j * AMOSTRAS + i) * 4);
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
