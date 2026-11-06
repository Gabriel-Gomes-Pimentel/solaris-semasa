/**
 * Mapa da tela inicial do app (Figma A1, card #70): mapa real do OpenStreetMap (Leaflet), um pino numerado
 * por refúgio da lista filtrada, na cor do nível, e a marca "Você" na posição usada para medir a distância.
 *
 * - Os pinos têm o mesmo número da lista e mudam com os filtros (CR03).
 * - Tocar num pino seleciona o refúgio: a linha dele fica destacada na lista e rola até aparecer. Tocar numa
 *   linha da lista seleciona o pino e leva o mapa até ele, se estiver fora da área visível.
 * - Zoom (botões, pinça ou roda do mouse) e arrasto funcionam. Os pinos são botões para o teclado (Tab e Enter).
 * - Os mapas vêm dos servidores públicos do OpenStreetMap, sem chave nem servidor próprio. Só as imagens do
 *   mapa são baixadas: a posição da pessoa não é enviada a lugar nenhum (RN18). Sem internet, o mapa fica na
 *   cor de fundo e os pinos e a lista continuam funcionando.
 */
import { divIcon, latLng, latLngBounds, point } from "leaflet";
import { useEffect, useMemo } from "react";
import { MapContainer, Marker, TileLayer, useMap } from "react-leaflet";
import { ROTULO_NIVEL, ROTULO_STATUS, pontosDeCalor, type Posicao } from "@solaris/compartilhado";
import type { ItemRefugio } from "../itens.ts";
import { CamadaDeCalor } from "./CalorDoRefugio.tsx";

/** Endereço das imagens do mapa e atribuição exigida pelo OpenStreetMap. */
const TILES_URL = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const ATRIBUICAO = '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';

/** Zoom inicial sem refúgios e zoom máximo ao enquadrar (o OpenStreetMap vai até 19). */
const ZOOM_INICIAL = 14;
const ZOOM_MAXIMO_ENQUADRAR = 16;
const ZOOM_MAXIMO = 19;
/** Respiro, em px, entre os pinos e a borda ao enquadrar (meio pino mais a margem). */
const RESPIRO_ENQUADRAR_PX = 24;
/**
 * No mapa baixo do celular (140 px), enquadrar todos os refúgios deixaria o zoom longe demais e os pinos
 * amontoados. Se o zoom para todos ficar abaixo deste, o mapa enquadra só a posição e os mais próximos.
 */
const ZOOM_MINIMO_ENQUADRAR = 13.5;
const MAIS_PROXIMOS_ENQUADRAR = 5;
/** Passo do zoom: meio nível, para o enquadramento aproveitar melhor a área do mapa. */
const PASSO_ZOOM = 0.5;

/** Tamanhos dos ícones, em px, iguais aos do CSS (`.pino` e `.mapa-voce`). */
const TAMANHO_PINO = 32;
const TAMANHO_VOCE = 44;

interface PropsMapa {
  itens: ItemRefugio[];
  posicao: Posicao;
  /** Refúgio selecionado (pino destacado e linha destacada na lista). */
  selecionado?: string | null;
  aoSelecionar?: (refugioId: string) => void;
  /** Pinta o mapa de calor do dashboard sob os pinos (só refúgios com leitura atual). */
  calor?: boolean;
}

/** Ícone da marca "Você": o ponto de sol com o rótulo ao lado. */
const ICONE_VOCE = divIcon({
  className: "mapa-voce",
  html: '<span class="mapa-voce-ponto"></span><span class="mapa-voce-rotulo app-texto-apoio-pequeno-forte">Você</span>',
  iconSize: [TAMANHO_VOCE, TAMANHO_VOCE],
  iconAnchor: [TAMANHO_VOCE / 2, TAMANHO_VOCE / 2],
});

/** Ícone de um pino: círculo na cor do nível com o número da lista. */
function iconePino({ numero, nivel }: ItemRefugio, selecionado: boolean) {
  return divIcon({
    className: `pino pino-${nivel ?? "sem-nivel"}${selecionado ? " pino-selecionado" : ""} app-texto-corpo-pequeno-forte`,
    html: String(numero),
    iconSize: [TAMANHO_PINO, TAMANHO_PINO],
    iconAnchor: [TAMANHO_PINO / 2, TAMANHO_PINO / 2],
  });
}

/** Nome do pino para o leitor de tela: número, nome e nível (ou status, sem leitura confiável). */
function nomePino({ numero, refugio, nivel, status }: ItemRefugio): string {
  const situacao = nivel ? ROTULO_NIVEL[nivel] : status === "online" ? "Sem nível" : ROTULO_STATUS[status];
  return `${numero}. ${refugio.nome}, ${situacao}`;
}

/**
 * Enquadra a posição e os pinos sempre que eles mudam (filtros ou bairro). Os pontos vêm com a posição primeiro
 * e os refúgios do mais perto para o mais longe; se todos não cabem com um zoom bom, enquadra os mais próximos.
 */
function Enquadrar({ pontos }: { pontos: Posicao[] }) {
  const mapa = useMap();
  const chave = pontos.map((p) => `${p.latitude},${p.longitude}`).join(";");
  useEffect(() => {
    if (pontos.length === 1) {
      mapa.setView(latLng(pontos[0].latitude, pontos[0].longitude), ZOOM_INICIAL);
      return;
    }
    const respiro = point(RESPIRO_ENQUADRAR_PX, RESPIRO_ENQUADRAR_PX);
    const limitesDe = (lista: Posicao[]) => latLngBounds(lista.map((p) => latLng(p.latitude, p.longitude)));
    let limites = limitesDe(pontos);
    if (mapa.getBoundsZoom(limites, false, respiro.multiplyBy(2)) < ZOOM_MINIMO_ENQUADRAR) {
      limites = limitesDe(pontos.slice(0, 1 + MAIS_PROXIMOS_ENQUADRAR));
    }
    mapa.fitBounds(limites, { padding: respiro, maxZoom: ZOOM_MAXIMO_ENQUADRAR });
    // A chave resume os pontos: enquadra de novo só quando eles mudam, não a cada renderização.
  }, [mapa, chave]);
  return null;
}

/** Leva o mapa até o refúgio selecionado, se ele estiver fora da área visível. */
function MostrarSelecionado({ ponto }: { ponto: Posicao | null }) {
  const mapa = useMap();
  useEffect(() => {
    if (!ponto) return;
    const alvo = latLng(ponto.latitude, ponto.longitude);
    if (!mapa.getBounds().pad(-0.1).contains(alvo)) mapa.panTo(alvo);
  }, [mapa, ponto]);
  return null;
}

/**
 * Ajustes do mapa: recalcula o tamanho quando a área dele muda (troca de layout, mapa que aparece ou some) e
 * põe a atribuição do OpenStreetMap no texto de apoio do app (14 px, card #68).
 */
function AjustarMapa() {
  const mapa = useMap();
  useEffect(() => {
    mapa.attributionControl?.getContainer()?.classList.add("app-texto-apoio-pequeno");
  }, [mapa]);
  useEffect(() => {
    const observador = new ResizeObserver(() => mapa.invalidateSize());
    observador.observe(mapa.getContainer());
    return () => observador.disconnect();
  }, [mapa]);
  return null;
}

export function Mapa({ itens, posicao, selecionado = null, aoSelecionar, calor = false }: PropsMapa) {
  const pontos = useMemo(() => [posicao, ...itens.map((i) => i.refugio)], [posicao, itens]);
  const itemSelecionado = itens.find((i) => i.refugio.id === selecionado) ?? null;
  const descricao =
    itens.length === 0
      ? "Mapa sem refúgios"
      : `Mapa com ${itens.length} refúgios perto de ${posicao.nome ?? "você"}. Os pinos têm o mesmo número da lista.`;

  return (
    // Sem refúgios (carregando ou lista vazia), o mapa some no celular e no tablet, como no Figma, e fica
    // sem pinos no computador, onde ocupa a coluna da direita.
    <section className={`mapa${itens.length === 0 ? " mapa-sem-pinos" : ""}`} aria-label={descricao}>
      <MapContainer
        className="mapa-leaflet"
        center={latLng(posicao.latitude, posicao.longitude)}
        zoom={ZOOM_INICIAL}
        maxZoom={ZOOM_MAXIMO}
        zoomSnap={PASSO_ZOOM}
        zoomDelta={PASSO_ZOOM}
        scrollWheelZoom
      >
        <TileLayer url={TILES_URL} attribution={ATRIBUICAO} maxZoom={ZOOM_MAXIMO} />
        <Enquadrar pontos={pontos} />
        <MostrarSelecionado ponto={itemSelecionado?.refugio ?? null} />
        <AjustarMapa />
        {calor && <CamadaDeCalor pontos={pontosDeCalor(itens)} />}
        <Marker
          position={latLng(posicao.latitude, posicao.longitude)}
          icon={ICONE_VOCE}
          interactive={false}
          keyboard={false}
          zIndexOffset={-1000}
        />
        {itens.map((item) => {
          const ativo = item.refugio.id === selecionado;
          return (
            <Marker
              key={item.refugio.id}
              position={latLng(item.refugio.latitude, item.refugio.longitude)}
              icon={iconePino(item, ativo)}
              title={nomePino(item)}
              zIndexOffset={ativo ? 1000 : 0}
              eventHandlers={{
                click: () => aoSelecionar?.(item.refugio.id),
                // O pino é um botão (role="button" do Leaflet): Enter e espaço também selecionam.
                add: (evento) => {
                  evento.target.getElement()?.addEventListener("keydown", (tecla: KeyboardEvent) => {
                    if (tecla.key !== "Enter" && tecla.key !== " ") return;
                    tecla.preventDefault();
                    aoSelecionar?.(item.refugio.id);
                  });
                },
              }}
            />
          );
        })}
      </MapContainer>
    </section>
  );
}
