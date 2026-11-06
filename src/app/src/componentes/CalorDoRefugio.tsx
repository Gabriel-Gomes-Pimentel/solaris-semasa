/**
 * Mapa de calor no detalhe do refúgio (card #74): um mapa pequeno do OpenStreetMap, centrado no refúgio, com a
 * temperatura média ponderada dos refúgios com leitura atual pintada por cima, do verde ao vermelho. A camada, o
 * cálculo, as cores e a legenda são os mesmos do mapa de calor do dashboard (`@solaris/compartilhado`).
 *
 * Só aparece quando o refúgio tem nível atual. Sem comunicação, sem dado recente, falha de sensor ou sem
 * internet, o detalhe não mostra temperatura e este mapa também não aparece (CR02, RN05, RN11, RN17 e RN20).
 * O mapa não se move (é só para ver o entorno) e não envia a posição de ninguém (RN18). Sem internet, as
 * imagens do mapa não carregam e a cor do calor continua sobre o fundo.
 */
import { divIcon, latLng } from "leaflet";
import { useEffect } from "react";
import { MapContainer, Marker, TileLayer, useMap } from "react-leaflet";
import { LEGENDA_CALOR, type Nivel, type PontoCalor } from "@solaris/compartilhado";
import { camadaDeCalor } from "@solaris/compartilhado/calor-leaflet";

const TILES_URL = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const ATRIBUICAO = '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
const ZOOM = 14;
const TAMANHO_PINO = 32;

interface PropsCalor {
  nome: string;
  latitude: number;
  longitude: number;
  nivel: Nivel;
  /** Refúgios com temperatura atual (ver `pontosDeCalor`). */
  pontos: PontoCalor[];
}

/** Põe a camada de calor do dashboard sob os pinos enquanto o mapa existe (usada aqui e no mapa da tela inicial). */
export function CamadaDeCalor({ pontos }: { pontos: PontoCalor[] }) {
  const mapa = useMap();
  useEffect(() => {
    const camada = camadaDeCalor(pontos, mapa, ["--app-cor-conf", "--app-cor-atencao", "--app-cor-grave"]).addTo(mapa);
    return () => {
      camada.remove();
    };
  }, [mapa, pontos]);
  return null;
}

export function CalorDoRefugio({ nome, latitude, longitude, nivel, pontos }: PropsCalor) {
  const centro = latLng(latitude, longitude);
  const icone = divIcon({
    className: `pino pino-${nivel} pino-selecionado`,
    iconSize: [TAMANHO_PINO, TAMANHO_PINO],
    iconAnchor: [TAMANHO_PINO / 2, TAMANHO_PINO / 2],
  });
  return (
    <section className="calor" aria-label={`Mapa de calor ao redor de ${nome}`}>
      <h2 className="calor-titulo app-texto-rotulo">Calor ao redor</h2>
      <MapContainer
        className="calor-mapa"
        center={centro}
        zoom={ZOOM}
        zoomControl={false}
        dragging={false}
        touchZoom={false}
        doubleClickZoom={false}
        scrollWheelZoom={false}
        boxZoom={false}
        keyboard={false}
      >
        <TileLayer url={TILES_URL} attribution={ATRIBUICAO} />
        <CamadaDeCalor pontos={pontos} />
        <Marker position={centro} icon={icone} interactive={false} keyboard={false} />
      </MapContainer>
      <div className="calor-legenda app-texto-apoio-pequeno">
        <span className="calor-barra" aria-hidden="true" />
        <span>{LEGENDA_CALOR.fresco}</span>
        <span>{LEGENDA_CALOR.atencao}</span>
        <span>{LEGENDA_CALOR.grave}</span>
        <p className="apoio">{LEGENDA_CALOR.nota}</p>
      </div>
    </section>
  );
}
