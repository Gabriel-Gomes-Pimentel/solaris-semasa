/**
 * Santo André contornado e em destaque, o resto apagado: o desenho comum aos mapas do painel (estilos em `mapa.css`).
 * O contorno vem dos bairros do Censo 2022 do IBGE (ver `scripts/gerar-bairros-ibge.py`).
 */
import L from "leaflet";
import contorno from "./limite-santo-andre.json";

/** Os anéis do município em [latitude, longitude], que é a ordem do Leaflet. */
export const ANEIS = contorno.map((anel) => anel.map(([lng, lat]) => [lat!, lng!] as [number, number]));
/** A parte urbana (ao norte), onde estão os refúgios: é nela que o mapa abre. */
export const PARTE_URBANA = ANEIS.reduce((a, b) => (Math.max(...b.map((p) => p[0])) > Math.max(...a.map((p) => p[0])) ? b : a));
const MUNDO: [number, number][] = [[85, -180], [85, 180], [-85, 180], [-85, -180]];

/** Cria o mapa já na cidade, com o fundo do OpenStreetMap e o limite. Por cima do calor, por baixo das bolinhas. */
export function criarMapaDeSantoAndre(caixa: HTMLElement): L.Map {
  const m = L.map(caixa, { zoomControl: true, attributionControl: true, zoomSnap: 0.25, minZoom: 10 });
  // Visto de longe, as bolinhas encolhem para não se amontoar.
  const ajustarZoom = () => caixa.classList.toggle("mapa-afastado", m.getZoom() < 13);
  m.on("zoomend", ajustarZoom);
  m.fitBounds(L.latLngBounds(PARTE_URBANA), { padding: [16, 16] });
  ajustarZoom();
  m.setMaxBounds(L.latLngBounds(ANEIS.flat()).pad(0.35));
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> · limite: IBGE',
  }).addTo(m);
  const painel = m.createPane("santo-andre");
  painel.style.zIndex = "450";
  painel.style.pointerEvents = "none";
  const base = { renderer: L.svg({ pane: "santo-andre", padding: 1 }), interactive: false };
  L.polygon([MUNDO, ...ANEIS], { ...base, stroke: false, fillRule: "evenodd", className: "fora-da-cidade" }).addTo(m);
  L.polygon(ANEIS, { ...base, fill: false, className: "limite-halo" }).addTo(m);
  L.polygon(ANEIS, { ...base, fill: false, className: "limite-cidade" }).addTo(m);
  return m;
}
