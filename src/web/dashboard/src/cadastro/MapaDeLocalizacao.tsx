/**
 * Mapa pequeno do cadastro: mostra o ponto da latitude e longitude digitadas e deixa clicar no mapa (ou arrastar o pino)
 * para ajustar o ponto. Os campos de latitude e longitude continuam valendo e podem ser preenchidos à mão.
 */
import L from "leaflet";
import { useEffect, useRef } from "react";
import { POSICAO_PADRAO } from "@solaris/compartilhado";
import { lerNumero } from "./validacao.ts";

interface Props {
  latitude: string;
  longitude: string;
  /** Muda quando a busca de endereço acha um ponto: o mapa se aproxima dele. */
  foco: number;
  aoEscolher: (latitude: number, longitude: number) => void;
}

const ICONE = L.divIcon({ className: "pino-cadastro", html: '<span class="pino-cadastro-ponto"></span>', iconSize: [0, 0] });

export function MapaDeLocalizacao({ latitude, longitude, foco, aoEscolher }: Props) {
  const caixa = useRef<HTMLDivElement>(null);
  const mapa = useRef<L.Map | null>(null);
  const pino = useRef<L.Marker | null>(null);
  const escolher = useRef(aoEscolher);
  escolher.current = aoEscolher;

  useEffect(() => {
    const m = L.map(caixa.current!, { zoomControl: true }).setView([POSICAO_PADRAO.latitude, POSICAO_PADRAO.longitude], 13);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a>',
    }).addTo(m);
    m.on("click", (e: L.LeafletMouseEvent) => escolher.current(e.latlng.lat, e.latlng.lng));
    mapa.current = m;
    return () => {
      m.remove();
      mapa.current = null;
      pino.current = null;
    };
  }, []);

  // O pino acompanha os campos: só aparece quando os dois são números.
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
      pino.current = L.marker([lat, lon], { icon: ICONE, draggable: true, keyboard: false }).addTo(m);
      pino.current.on("dragend", () => {
        const p = pino.current!.getLatLng();
        escolher.current(p.lat, p.lng);
      });
    } else pino.current.setLatLng([lat, lon]);
    if (!m.getBounds().contains([lat, lon])) m.panTo([lat, lon]);
  }, [latitude, longitude]);

  // Depois do efeito do pino, para ele já estar no ponto novo.
  useEffect(() => {
    if (foco && pino.current) mapa.current?.setView(pino.current.getLatLng(), 17);
  }, [foco]);

  return <div className="mapa mapa-pequeno" ref={caixa} role="region" aria-label="Mapa para escolher a localização do refúgio (opcional: os campos de latitude e longitude fazem o mesmo)" />;
}
