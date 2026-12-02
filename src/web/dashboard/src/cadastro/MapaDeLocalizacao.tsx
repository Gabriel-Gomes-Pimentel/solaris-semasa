/**
 * Mapa do cadastro, no mesmo padrão dos outros: Santo André contornado, os refúgios que já existem como bolinhas e o ponto do
 * novo em destaque. O ponto vem da busca de endereço; clicar no mapa ou arrastar o ponto ajusta. Ninguém digita coordenadas.
 */
import L from "leaflet";
import { useEffect, useRef } from "react";
import { refugios } from "@solaris/compartilhado";
import { iconeDoMarcador } from "../refugios/Mapa.tsx";
import { montarLinha } from "../refugios/logica.ts";
import { criarMapaDeSantoAndre } from "../refugios/santoAndre.ts";
import { lerNumero } from "./validacao.ts";

interface Props {
  latitude: string;
  longitude: string;
  /** Muda quando a busca de endereço acha um ponto: o mapa voa até ele. */
  foco: number;
  aoEscolher: (latitude: number, longitude: number) => void;
}

const ICONE = L.divIcon({
  className: "marcador-leaflet marcador-novo",
  iconSize: [0, 0],
  html: '<span class="ponto ponto-escolhido"><span class="ponto-bola"></span><span class="ponto-etiqueta"><strong>Novo refúgio</strong></span></span>',
});

export function MapaDeLocalizacao({ latitude, longitude, foco, aoEscolher }: Props) {
  const caixa = useRef<HTMLDivElement>(null);
  const mapa = useRef<L.Map | null>(null);
  const pino = useRef<L.Marker | null>(null);
  const escolher = useRef(aoEscolher);
  escolher.current = aoEscolher;

  useEffect(() => {
    const m = criarMapaDeSantoAndre(caixa.current!);
    refugios.forEach((r, ordem) => {
      // Só referência: não recebem clique nem foco, para o clique no mapa continuar marcando o ponto.
      L.marker([r.latitude, r.longitude], { icon: iconeDoMarcador(montarLinha(r), ordem), interactive: false, keyboard: false }).addTo(m);
    });
    m.on("click", (e: L.LeafletMouseEvent) => escolher.current(e.latlng.lat, e.latlng.lng));
    mapa.current = m;
    return () => {
      m.remove();
      mapa.current = null;
      pino.current = null;
    };
  }, []);

  // O ponto acompanha as coordenadas guardadas no formulário.
  useEffect(() => {
    const m = mapa.current;
    if (!m) return;
    const lat = lerNumero(latitude);
    const lon = lerNumero(longitude);
    if (lat === null || lon === null) {
      pino.current?.remove();
      pino.current = null;
      return;
    }
    if (!pino.current) {
      pino.current = L.marker([lat, lon], { icon: ICONE, draggable: true, keyboard: false, zIndexOffset: 1000 }).addTo(m);
      pino.current.on("dragend", () => {
        const p = pino.current!.getLatLng();
        escolher.current(p.lat, p.lng);
      });
    } else pino.current.setLatLng([lat, lon]);
    if (!m.getBounds().contains([lat, lon])) m.panTo([lat, lon]);
  }, [latitude, longitude]);

  // Depois do efeito do ponto, para ele já estar no lugar novo.
  useEffect(() => {
    if (foco && pino.current) mapa.current?.flyTo(pino.current.getLatLng(), 17, { duration: 1.1 });
  }, [foco]);

  return (
    <>
      <div className="mapa-moldura">
        <div className="mapa mapa-cadastro" ref={caixa} role="region" aria-label="Mapa para conferir o local do refúgio" />
      </div>
      {/* Para quem usa só o teclado: o mapa anda com as setas e este botão marca o centro. */}
      <button type="button" className="botao botao-secundario painel-texto-tabela-forte" onClick={() => { const c = mapa.current?.getCenter(); if (c) escolher.current(c.lat, c.lng); }}>
        Marcar no centro do mapa
      </button>
    </>
  );
}
