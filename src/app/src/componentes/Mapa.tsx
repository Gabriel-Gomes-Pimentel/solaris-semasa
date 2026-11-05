/**
 * Mapa da tela inicial do app (Figma A1, card #70): mapa base, um pino numerado por refúgio da lista
 * filtrada e a posição de referência ("Você").
 *
 * A posição dos pinos é uma projeção simples de latitude e longitude nos limites dos refúgios visíveis e da
 * posição, com 16 px de margem, em porcentagem da largura (o mapa estica no navegador). A posição é calculada
 * no próprio aparelho e não é enviada a lugar nenhum (RN18).
 */
import type { Posicao } from "@solaris/compartilhado";
import mapaBase from "../assets/mapa-base.svg";
import type { ItemRefugio } from "../itens.ts";

/** Margem, em px, entre os pinos e a borda do mapa. */
const MARGEM_PX = 16;

interface PropsMapa {
  itens: ItemRefugio[];
  posicao: Posicao;
}

/** Fração (0 a 1) de cada ponto dentro dos limites do conjunto; com um ponto só, fica no meio. */
function projetar(pontos: Posicao[]) {
  const lats = pontos.map((p) => p.latitude);
  const lons = pontos.map((p) => p.longitude);
  const [minLat, maxLat, minLon, maxLon] = [Math.min(...lats), Math.max(...lats), Math.min(...lons), Math.max(...lons)];
  return (p: Posicao) => ({
    x: maxLon === minLon ? 0.5 : (p.longitude - minLon) / (maxLon - minLon),
    // A latitude cresce para o norte, e o topo da tela é o norte.
    y: maxLat === minLat ? 0.5 : (maxLat - p.latitude) / (maxLat - minLat),
  });
}

/** Estilo de posição de um ponto: centro do elemento na fração dada, respeitando a margem. */
function posicaoCss({ x, y }: { x: number; y: number }) {
  return {
    left: `calc(${MARGEM_PX}px + (100% - ${2 * MARGEM_PX}px) * ${x})`,
    top: `calc(${MARGEM_PX}px + (100% - ${2 * MARGEM_PX}px) * ${y})`,
  };
}

export function Mapa({ itens, posicao }: PropsMapa) {
  const fracao = projetar([posicao, ...itens.map((i) => i.refugio)]);
  return (
    // Sem refúgios (carregando ou lista vazia), o mapa some no celular e no tablet, como no Figma, e fica
    // sem pinos no computador, onde ocupa a coluna da direita.
    <div
      className={`mapa${itens.length === 0 ? " mapa-sem-pinos" : ""}`}
      role="img"
      aria-label={itens.length === 0 ? "Mapa sem refúgios" : `Mapa com ${itens.length} refúgios perto de você`}
    >
      <img className="mapa-base" src={mapaBase} alt="" />
      <span className="mapa-voce" style={posicaoCss(fracao(posicao))} aria-hidden="true">
        <span className="mapa-voce-ponto" />
      </span>
      {itens.map(({ refugio, numero, nivel }) => (
        <span
          key={refugio.id}
          className={`pino pino-${nivel ?? "sem-nivel"} app-texto-corpo-pequeno-forte`}
          style={posicaoCss(fracao(refugio))}
          aria-hidden="true"
        >
          {numero}
        </span>
      ))}
    </div>
  );
}
