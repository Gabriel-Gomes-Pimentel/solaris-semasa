/**
 * As zonas de calor da maquete: a mesma média do mapa de calor em 2D (`amostraDeCalor`), desenhada em uma imagem que o
 * mapa 3D deita no chão. É uma estimativa entre os sensores; longe deles a cor some.
 */
import { ALCANCE_M, amostraDeCalor, type Cor, type PontoCalor } from "@solaris/compartilhado";

export type Cantos = [[number, number], [number, number], [number, number], [number, number]];

const LADO = 160; // amostras no lado maior; o mapa amplia com suavização
/** No chão da maquete, entre ruas e construções, a cor precisa de mais força do que no mapa em 2D. */
const REFORCO = 1.35;
const GRAU_M = 111_320;

/** A caixa que contém os pontos com a folga do alcance, nos cantos que o mapa pede: de cima à esquerda, no sentido horário. */
export function cantosDe(pontos: readonly PontoCalor[]): Cantos {
  const lats = pontos.map((p) => p.lat);
  const lngs = pontos.map((p) => p.lng);
  const folgaLat = ALCANCE_M / GRAU_M;
  const folgaLng = folgaLat / Math.cos((lats[0]! * Math.PI) / 180);
  const [norte, sul] = [Math.max(...lats) + folgaLat, Math.min(...lats) - folgaLat];
  const [oeste, leste] = [Math.min(...lngs) - folgaLng, Math.max(...lngs) + folgaLng];
  return [[oeste, norte], [leste, norte], [leste, sul], [oeste, sul]];
}

/** A latitude no eixo vertical do mapa (Mercator), para a imagem não escorregar em relação às ruas. */
const mercator = (lat: number) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
const latitudeDe = (y: number) => ((2 * Math.atan(Math.exp(y)) - Math.PI / 2) * 180) / Math.PI;

const rgb = (hex: string): Cor => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as Cor;

/** A imagem das zonas e onde colocá-la; `null` quando nenhum sensor tem leitura que valha. */
export function desenharZonas(pontos: readonly PontoCalor[], cores: string[]): { url: string; coordinates: Cantos } | null {
  if (!pontos.length) return null;
  const coordinates = cantosDe(pontos);
  const [[oeste, norte], [leste], [, sul]] = coordinates;
  const largura = LADO;
  const altura = Math.max(1, Math.min(LADO * 2, Math.round((LADO * (mercator(norte) - mercator(sul))) / (((leste - oeste) * Math.PI) / 180))));
  const tela = document.createElement("canvas");
  tela.width = largura;
  tela.height = altura;
  const contexto = tela.getContext("2d");
  if (!contexto) return null;
  const imagem = contexto.createImageData(largura, altura);
  const rampa = cores.map(rgb);
  for (let j = 0; j < altura; j++) {
    const lat = latitudeDe(mercator(norte) + ((j + 0.5) / altura) * (mercator(sul) - mercator(norte)));
    for (let i = 0; i < largura; i++) {
      const lng = oeste + ((i + 0.5) / largura) * (leste - oeste);
      const [r, g, b, a] = amostraDeCalor({ lat, lng }, pontos, rampa);
      imagem.data.set([r, g, b, Math.min(255, Math.round(a * REFORCO))], (j * largura + i) * 4);
    }
  }
  contexto.putImageData(imagem, 0, 0);
  return { url: tela.toDataURL(), coordinates };
}
