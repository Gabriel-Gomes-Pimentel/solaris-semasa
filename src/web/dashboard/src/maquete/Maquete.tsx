/**
 * Maquete do calor (tela inicial, card #276): os refúgios em um mapa 3D, com uma coluna pela temperatura de cada um,
 * sombras estimadas pelas construções e a régua das horas de hoje. A lista ao lado diz o mesmo em texto, para quem não
 * usa o mapa. Se o 3D falhar, avisa quem chamou para abrir a versão leve. Mapa: OpenFreeMap (dados do OpenStreetMap).
 */
import { AttributionControl, Map as Mapa3D, Marker, setWorkerUrl, type GeoJSONSource, type ImageSource, type StyleSpecification } from "maplibre-gl";
import urlDoWorker from "maplibre-gl/dist/maplibre-gl-worker.mjs?url";
import "maplibre-gl/dist/maplibre-gl.css";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { AGORA, LEGENDA_CALOR, ROTULO_NIVEL, ROTULO_STATUS, formatarNumero } from "@solaris/compartilhado";
import { haQuanto, horaDaLeitura } from "../refugios/logica.ts";
import { ORIGEM_DOS_DADOS } from "../dados/banco.ts";
import { dataBr } from "../dispositivos/Dispositivos.tsx";
import {
  ESCALA_DA_COLUNA, alturaDaColuna, horaDoMinuto, instanteDe, minutoDe, parteDaEscala, primeiroMinuto, logoNoChao, quadros, sol, sombraDe, type PecaDaLogo, type Ponto, type Quadro,
} from "./logica.ts";
import "./maquete.css";
import { desenharZonas } from "./zonas.ts";
import { paletaDe, type Paleta } from "./paleta.ts";
import contorno from "../refugios/limite-santo-andre.json";
import { useTemaEscuro } from "../tema.ts";
import { Logo } from "../marca/Logo.tsx";
import { menosMovimento } from "../movimento.ts";

setWorkerUrl(urlDoWorker);

type Colecao = Parameters<GeoJSONSource["setData"]>[0];
const VAZIO = { type: "FeatureCollection" as const, features: [] };
const CENTRO: [number, number] = [-46.531, -23.66];

const classeDe = (q: Quadro) => (q.status === "online" ? `nivel-${q.nivel ?? "sem"}` : "nivel-problema");
const situacaoDe = (q: Quadro) =>
  q.status !== "online"
    ? ROTULO_STATUS[q.status]
    : `${q.nivel ? ROTULO_NIVEL[q.nivel] : "Sem nível"}${q.umidade !== null ? `, umidade ${formatarNumero(q.umidade, 0)}%` : ""}`;
const graus = (v: number | null) => (v === null ? "—" : `${formatarNumero(v)}°`);

/** A cor do token em vigor, para o mapa (que não entende variáveis CSS). */
const token = (nome: string) => getComputedStyle(document.documentElement).getPropertyValue(`--painel-cor-${nome}`).trim();
const corDe = (q: Quadro) => token(q.status !== "online" ? "sem-nivel" : q.nivel === "atencao" ? "atencao" : q.nivel === "grave" ? "grave" : "confortavel");

/** O que fica fora de Santo André: o mundo com a cidade recortada. */
const FORA_DA_CIDADE = {
  type: "Feature" as const, properties: {},
  geometry: { type: "Polygon" as const, coordinates: [[[-180, -85], [180, -85], [180, 85], [-180, 85], [-180, -85]], ...contorno] },
};
const LIMITE_DA_CIDADE = { type: "Feature" as const, properties: {}, geometry: { type: "MultiLineString" as const, coordinates: contorno } };

function estilo(p: Paleta): StyleSpecification {
  const largura = ["interpolate", ["exponential", 1.6], ["zoom"], 12, 0.6, 17, 11];
  return {
    version: 8,
    glyphs: "https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf",
    sources: {
      omt: { type: "vector", url: "https://tiles.openfreemap.org/planet" },
      sombras: { type: "geojson", data: VAZIO },
      colunas: { type: "geojson", data: VAZIO },
      fora: { type: "geojson", data: FORA_DA_CIDADE },
      limite: { type: "geojson", data: LIMITE_DA_CIDADE },
    },
    layers: [
      { id: "chao", type: "background", paint: { "background-color": p.chao } },
      { id: "verde", type: "fill", source: "omt", "source-layer": "park", paint: { "fill-color": p.parque } },
      { id: "mato", type: "fill", source: "omt", "source-layer": "landcover", filter: ["in", "class", "grass", "wood"], paint: { "fill-color": p.mato } },
      { id: "agua", type: "fill", source: "omt", "source-layer": "water", paint: { "fill-color": p.agua } },
      { id: "ruas", type: "line", source: "omt", "source-layer": "transportation", paint: { "line-color": p.rua, "line-width": largura as never } },
      { id: "fora", type: "fill", source: "fora", paint: { "fill-color": p.fora, "fill-opacity": 0.66 } },
      { id: "limite-brilho", type: "line", source: "limite", paint: { "line-color": p.limite, "line-width": 14, "line-blur": 9, "line-opacity": 0.5 } },
      { id: "limite", type: "line", source: "limite", paint: { "line-color": p.limite, "line-width": 2.5 } },
      { id: "sombras", type: "fill", source: "sombras", paint: { "fill-color": p.sombra, "fill-opacity": 0.2, "fill-antialias": false } },
      {
        id: "nomes", type: "symbol", source: "omt", "source-layer": "transportation_name", minzoom: 15.5,
        layout: { "symbol-placement": "line", "text-field": ["get", "name"], "text-font": ["Noto Sans Regular"], "text-size": 11 },
        paint: { "text-color": p.nomeDaRua, "text-halo-color": p.rua, "text-halo-width": 1.4 },
      },
      {
        id: "predios", type: "fill-extrusion", source: "omt", "source-layer": "building", minzoom: 13,
        paint: {
          "fill-extrusion-color": p.predio,
          "fill-extrusion-height": ["interpolate", ["linear"], ["zoom"], 13, 0, 14.2, ["coalesce", ["get", "render_height"], 5]],
          "fill-extrusion-opacity": 0.92,
        },
      },
      { id: "colunas", type: "fill-extrusion", source: "colunas", paint: { "fill-extrusion-color": ["get", "cor"], "fill-extrusion-height": ["get", "altura"], "fill-extrusion-opacity": 0.96 } },
    ],
  };
}

/** Troca as cores de um mapa já desenhado (hora do dia ou tema). */
function pintar(m: Mapa3D, p: Paleta): void {
  const cores: [string, Parameters<Mapa3D["setPaintProperty"]>[1], string][] = [
    ["chao", "background-color", p.chao], ["verde", "fill-color", p.parque], ["mato", "fill-color", p.mato], ["agua", "fill-color", p.agua],
    ["ruas", "line-color", p.rua], ["fora", "fill-color", p.fora], ["limite-brilho", "line-color", p.limite], ["limite", "line-color", p.limite],
    ["sombras", "fill-color", p.sombra], ["nomes", "text-color", p.nomeDaRua], ["nomes", "text-halo-color", p.rua], ["predios", "fill-extrusion-color", p.predio],
  ];
  for (const [camada, propriedade, cor] of cores) m.setPaintProperty(camada, propriedade, cor);
  m.setSky({ "sky-color": p.ceu, "horizon-color": p.horizonte, "fog-color": p.horizonte, "sky-horizon-blend": 0.7, "horizon-fog-blend": 0.7, "fog-ground-blend": 0.82 });
}

/** A logo no chão: largura em metros (a do refúgio escolhido é maior) e a altura de cada peça verde. */
const LARGURA_DA_LOGO = 120;
const LARGURA_DA_LOGO_ESCOLHIDA = 175;
const ALTURA_DA_PECA = [14, 10, 7];
const PECAS_VERDES: PecaDaLogo[] = ["copa", "folha", "colina"];
/** A logo se forma: um refúgio depois do outro, e em cada um as peças em ordem, com o sol (a coluna) por último. */
const ATRASO_POR_REFUGIO_MS = 70;
const ATRASO_POR_PECA_MS = 230;
const CRESCIMENTO_MS = 650;

/** Os painéis sobre o mapa, que se recolhem um a um ou todos de uma vez. */
type Painel = "ficha" | "lista" | "horas";
type Visiveis = Record<Painel, boolean> & { cheia: boolean };
const TODOS_OS_PAINEIS: Record<Painel, boolean> = { ficha: true, lista: true, horas: true };

/** A alça de um painel: fica na beira dele e o recolhe; recolhido, fica na beira da tela e o traz de volta. */
function Aba({ painel, aberto, rotulo, nome, aoAlternar }: { painel: Painel; aberto: boolean; rotulo: string; nome: string; aoAlternar: () => void }) {
  return (
    <button type="button" className={`maquete-aba maquete-aba-${painel}`} aria-expanded={aberto} aria-label={`${aberto ? "Recolher" : "Mostrar"} ${nome}`} title={`${aberto ? "Recolher" : "Mostrar"} ${nome}`} onClick={aoAlternar}>
      <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M10 3 5 8l5 5" /></svg>
      <span>{rotulo}</span>
    </button>
  );
}

/** O espaço que os painéis ocupam sobre o mapa, para o refúgio escolhido ficar no meio do que sobra. */
const folga = (v: Visiveis) =>
  window.innerWidth <= 900
    ? { top: 20, bottom: 20, left: 0, right: 0 }
    : { top: v.cheia ? 30 : 90, bottom: v.horas ? 150 : 60, left: v.ficha ? Math.min(380, window.innerWidth * 0.3) : 0, right: v.lista ? 290 : 0 };

/** O número grande desliza até o valor novo; com menos movimento, troca na hora. */
function Contador({ valor, calmo }: { valor: number; calmo: boolean }) {
  const [mostrado, setMostrado] = useState(valor);
  const atual = useRef(valor);
  // Pelo relógio, não por quadros: em um computador lento o número não fica para trás mostrando a temperatura antiga.
  useEffect(() => {
    const de = atual.current;
    const inicio = performance.now();
    let quadro = 0;
    const passo = (t: number) => {
      const k = calmo || document.hidden ? 1 : Math.min(1, Math.max(0, (t - inicio) / 450));
      atual.current = de + (valor - de) * (1 - (1 - k) ** 3);
      setMostrado(atual.current);
      if (k < 1) quadro = requestAnimationFrame(passo);
    };
    if (calmo || document.hidden) passo(inicio);
    else quadro = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(quadro);
  }, [valor, calmo]);
  return <>{formatarNumero(mostrado)}</>;
}

export function Maquete({ aoFalhar }: { aoFalhar: (motivo: string) => void }) {
  const [calmo] = useState(menosMovimento);
  const escuro = useTemaEscuro();
  const agora = Date.parse(AGORA);
  const fim = minutoDe(agora);
  const [volta, setVolta] = useState<number | null>(null); // `null` = agora
  const [tocando, setTocando] = useState(false);
  const [vista, setVista] = useState<"colunas" | "calor">("colunas");
  // A lista entra deslizando só uma vez: depois, mudar de ordem não pode fazer os nomes sumirem e voltarem.
  const [listaChegou, setListaChegou] = useState(false);
  useEffect(() => {
    const espera = window.setTimeout(() => setListaChegou(true), 2200);
    return () => window.clearTimeout(espera);
  }, []);
  const [paineis, setPaineis] = useState(TODOS_OS_PAINEIS);
  const [legenda, setLegenda] = useState(true);
  const [cheia, setCheia] = useState(false);
  const raiz = useRef<HTMLDivElement>(null);
  const algumAberto = paineis.ficha || paineis.lista || paineis.horas || (vista === "calor" && legenda);
  const alternar = (p: Painel) => setPaineis((v) => ({ ...v, [p]: !v[p] }));
  const recolherOuMostrarTudo = () => {
    const abrir = !algumAberto;
    setPaineis({ ficha: abrir, lista: abrir, horas: abrir });
    setLegenda(abrir);
  };

  /** Tela cheia: a do navegador quando ele deixa; senão, a maquete cobre a janela. Nos dois casos o menu some. */
  const alternarTelaCheia = () => {
    if (!cheia) raiz.current?.requestFullscreen?.().catch(() => undefined);
    else if (document.fullscreenElement) void document.exitFullscreen();
    setCheia(!cheia);
  };
  useEffect(() => {
    // Quem sai pelo Esc ou pelo navegador volta à tela normal.
    const aoMudar = () => !document.fullscreenElement && setCheia(false);
    const aoTeclar = (e: KeyboardEvent) => e.key === "Escape" && setCheia(false);
    document.addEventListener("fullscreenchange", aoMudar);
    document.addEventListener("keydown", aoTeclar);
    return () => {
      document.removeEventListener("fullscreenchange", aoMudar);
      document.removeEventListener("keydown", aoTeclar);
      if (document.fullscreenElement) void document.exitFullscreen();
    };
  }, []);
  const minuto = volta === null ? fim : Math.min(volta, fim);
  const presente = minuto >= fim;
  const instante = presente ? agora : instanteDe(minuto);
  const lista = quadros(instante);
  const [escolhido, setEscolhido] = useState(() => quadros(agora)[0]?.refugio.id ?? "");
  const atual = lista.find((q) => q.refugio.id === escolhido) ?? lista[0];

  const caixa = useRef<HTMLDivElement>(null);
  const mapa = useRef<Mapa3D | null>(null);
  const [pronto, setPronto] = useState(false);
  const marcadores = useRef(new globalThis.Map<string, Marker>());
  const alturas = useRef<Record<string, number>>({});
  const visiveis: Visiveis = { ...paineis, cheia };
  const dados = useRef({ lista, escolhido, instante, vista, visiveis, escuro });
  dados.current = { lista, escolhido, instante, vista, visiveis, escuro };
  const falhar = useRef(aoFalhar);
  falhar.current = aoFalhar;
  const orbita = useRef(0);
  const pararOrbita = () => cancelAnimationFrame(orbita.current);
  const primeiroVoo = useRef(true);

  /** Sombras das construções à vista, para o sol do instante escolhido. */
  const sombrear = useRef(() => {});
  sombrear.current = () => {
    const m = mapa.current;
    const fonte = m?.getSource<GeoJSONSource>("sombras");
    if (!m || !fonte) return;
    const posicao = sol(dados.current.instante);
    if (m.getZoom() < 14 || posicao.altura <= 0) return void fonte.setData(VAZIO);
    // Das construções carregadas, não só das desenhadas: as da clareira do refúgio continuam fazendo sombra nele.
    const aVista = m.getBounds();
    const construcoes = m.querySourceFeatures("omt", { sourceLayer: "building" }).filter((p) => {
      const g = p.geometry;
      const ponto = g.type === "Polygon" ? g.coordinates[0]?.[0] : g.type === "MultiPolygon" ? g.coordinates[0]?.[0]?.[0] : undefined;
      return ponto !== undefined && aVista.contains(ponto as Ponto);
    });
    const features = construcoes.slice(0, 1400).flatMap((p) => {
      const g = p.geometry;
      const aneis = g.type === "Polygon" ? [g.coordinates[0]!] : g.type === "MultiPolygon" ? g.coordinates.map((c) => c[0]!) : [];
      return aneis.map((a) => ({
        type: "Feature" as const, properties: {},
        geometry: { type: "Polygon" as const, coordinates: [sombraDe(a as Ponto[], Number(p.properties.render_height) || 5, posicao)] },
      }));
    });
    fonte.setData({ type: "FeatureCollection", features } as Colecao);
  };

  useEffect(() => {
    let m: Mapa3D;
    try {
      m = new Mapa3D({
        container: caixa.current!, style: estilo(paletaDe(dados.current.escuro, "dia")), center: CENTRO, zoom: 12.4, pitch: calmo ? 55 : 0, bearing: -48, maxPitch: 70,
        attributionControl: false, canvasContextAttributes: { antialias: true },
      });
    } catch {
      falhar.current("este navegador não conseguiu desenhar o mapa em 3D");
      return;
    }
    m.addControl(new AttributionControl({ compact: false }), "bottom-left");
    mapa.current = m;
    const marcas = marcadores.current;
    // Só desiste se nada do mapa chegou: em uma aba escondida o navegador não desenha, e isso não é falha.
    let chegou = false;
    m.on("sourcedata", (e) => (chegou ||= e.sourceId === "omt"));
    const prazo = window.setTimeout(() => {
      if (!chegou && !document.hidden) falhar.current("o mapa não carregou");
    }, 15_000);
    m.once("load", () => {
      window.clearTimeout(prazo);
      setPronto(true);
      m.once("idle", () => sombrear.current());
    });
    m.on("moveend", () => sombrear.current());
    m.on("webglcontextlost", () => falhar.current("o navegador interrompeu o desenho em 3D"));
    for (const evento of ["mousedown", "touchstart", "wheel", "keydown"]) caixa.current!.addEventListener(evento, pararOrbita, { passive: true });
    return () => {
      window.clearTimeout(prazo);
      pararOrbita();
      marcas.clear();
      mapa.current = null;
      inicioDaFormacao.current = null; // um mapa novo forma as logos de novo
      setPronto(false); // um mapa novo só é desenhado depois de carregar o dele
      m.remove();
    };
  }, [calmo]);

  // Os pinos: um por refúgio, com a temperatura (e o nome no escolhido).
  useEffect(() => {
    const m = mapa.current;
    if (!m || !pronto) return;
    for (const q of lista) {
      let marca = marcadores.current.get(q.refugio.id);
      if (!marca) {
        const botao = document.createElement("button");
        botao.type = "button";
        botao.append(document.createElement("span"));
        botao.style.setProperty("--i", String(marcadores.current.size));
        botao.addEventListener("click", () => setEscolhido(q.refugio.id));
        marca = new Marker({ element: botao, anchor: "bottom" }).setLngLat([q.refugio.longitude, q.refugio.latitude]).addTo(m);
        marcadores.current.set(q.refugio.id, marca);
      }
      const el = marca.getElement();
      const ativo = q.refugio.id === escolhido;
      for (const c of ["nivel-confortavel", "nivel-atencao", "nivel-grave", "nivel-sem", "nivel-problema"]) el.classList.toggle(c, c === classeDe(q));
      el.classList.add("pino");
      el.classList.toggle("pino-ativo", ativo);
      el.setAttribute("aria-label", `${q.refugio.nome}: ${situacaoDe(q)}${q.temperatura === null ? "" : `, ${graus(q.temperatura)}`}`);
      el.setAttribute("aria-pressed", String(ativo));
      el.firstElementChild!.textContent = ativo ? `${q.refugio.nome} ${graus(q.temperatura)}` : graus(q.temperatura);
    }
  });

  // A logo no chão de cada refúgio e a coluna que sai do sol dela, até a altura da hora.
  const assinatura = lista.map((q) => `${q.refugio.id}:${q.temperatura}:${q.status}:${q.nivel}`).sort().join("|") + escolhido + escuro;
  const inicioDaFormacao = useRef<number | null>(null);
  const desenhos = useRef(new globalThis.Map<string, ReturnType<typeof logoNoChao>>());
  useEffect(() => {
    const m = mapa.current;
    if (!m || !pronto || !m.getLayer("predios")) return; // sem as camadas, o estilo ainda não carregou
    // Uma clareira em volta de cada refúgio, para a logo aparecer entre as construções.
    m.setFilter("predios", [">", ["distance", { type: "MultiPoint", coordinates: dados.current.lista.map((q) => [q.refugio.longitude, q.refugio.latitude]) }], 70]);
  }, [pronto, lista.length]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!pronto) return;
    let quadro = 0;
    let anterior: number | null = null;
    const passo = (agoraMs: number) => {
      // Quanto falta andar depende do tempo passado, não do número de quadros: em um computador lento a coluna não atrasa.
      const avanco = 1 - 0.86 ** (Math.min(1000, agoraMs - (anterior ?? agoraMs - 16.7)) / 16.7);
      anterior = agoraMs;
      const { lista: todos, escolhido: id, vista: atualDaVista, escuro: noEscuro } = dados.current;
      inicioDaFormacao.current ??= agoraMs;
      const passado = agoraMs - inicioDaFormacao.current;
      const cores = paletaDe(noEscuro, "dia").logo;
      // A ordem de formação não muda quando a lista se reordena pela temperatura.
      const ordem = todos.map((q) => q.refugio.id).sort();
      let falta = false;
      const features = todos.flatMap((q) => {
        const ativo = q.refugio.id === id;
        const largura = ativo ? LARGURA_DA_LOGO_ESCOLHIDA : LARGURA_DA_LOGO;
        const chave = `${q.refugio.id}:${largura}`;
        let logo = desenhos.current.get(chave);
        if (!logo) desenhos.current.set(chave, (logo = logoNoChao(q.refugio.longitude, q.refugio.latitude, largura)));
        const crescido = (peca: number) => {
          if (calmo) return 1;
          const k = Math.min(1, Math.max(0, (passado - ordem.indexOf(q.refugio.id) * ATRASO_POR_REFUGIO_MS - peca * ATRASO_POR_PECA_MS) / CRESCIMENTO_MS));
          falta ||= k < 1;
          return 1 - (1 - k) ** 3;
        };
        // Nas zonas de calor tudo desce até o chão.
        const calor = atualDaVista === "calor";
        const alvo = calor ? 0 : alturaDaColuna(q.temperatura) * crescido(3);
        const antes = alturas.current[q.refugio.id] ?? 0;
        const depois = calmo || Math.abs(alvo - antes) < 0.5 ? alvo : antes + (alvo - antes) * avanco;
        falta ||= depois !== alvo;
        alturas.current[q.refugio.id] = depois;
        const pecas = PECAS_VERDES.map((peca, k) => ({ anel: logo[peca], cor: cores[k]!, altura: calor ? 0 : ALTURA_DA_PECA[k]! * (ativo ? 1.4 : 1) * crescido(k) }));
        return [...pecas, { anel: logo.sol, cor: corDe(q), altura: depois }]
          .filter((x) => x.altura > 0.3)
          .map((x) => ({ type: "Feature" as const, properties: { cor: x.cor, altura: x.altura }, geometry: { type: "Polygon" as const, coordinates: [x.anel] } }));
      });
      mapa.current?.getSource<GeoJSONSource>("colunas")?.setData({ type: "FeatureCollection", features });
      if (falta) quadro = requestAnimationFrame(passo);
    };
    // A primeira formação espera a câmera começar a descer.
    const espera = window.setTimeout(() => (quadro = requestAnimationFrame(passo)), calmo || inicioDaFormacao.current !== null ? 0 : 1600);
    return () => {
      window.clearTimeout(espera);
      cancelAnimationFrame(quadro);
    };
  }, [assinatura, vista, pronto, calmo]);

  // Zonas de calor: a mesma conta do mapa de calor, pintada no chão, com as construções mais transparentes.
  const calorDaHora = lista.map((q) => `${q.refugio.id}:${q.temperatura}`).sort().join("|");
  useEffect(() => {
    const m = mapa.current;
    if (!m || !pronto || !m.getLayer("predios")) return;
    const calor = vista === "calor";
    m.setPaintProperty("predios", "fill-extrusion-opacity", calor ? 0.42 : 0.92);
    if (!calor) {
      if (m.getLayer("zonas")) m.setPaintProperty("zonas", "raster-opacity", 0);
      return;
    }
    const pontos = dados.current.lista.flatMap((q) => (q.temperatura === null ? [] : [{ lat: q.refugio.latitude, lng: q.refugio.longitude, t: q.temperatura }]));
    const imagem = desenharZonas(pontos, [token("confortavel"), token("atencao"), token("grave")]);
    if (!imagem) return void (m.getLayer("zonas") && m.setPaintProperty("zonas", "raster-opacity", 0));
    const fonte = m.getSource<ImageSource>("zonas");
    if (fonte) fonte.updateImage(imagem);
    else {
      m.addSource("zonas", { type: "image", ...imagem });
      m.addLayer({ id: "zonas", type: "raster", source: "zonas", paint: { "raster-opacity": 0, "raster-opacity-transition": { duration: calmo ? 0 : 900 }, "raster-fade-duration": 0 } }, "nomes");
    }
    m.setPaintProperty("zonas", "raster-opacity", 1);
  }, [vista, calorDaHora, pronto, calmo, escuro]);

  // Ao trocar de vista a câmera se afasta para as zonas, ou volta ao refúgio escolhido.
  const primeiraVista = useRef(true);
  useEffect(() => {
    const m = mapa.current;
    if (primeiraVista.current) return void (primeiraVista.current = false);
    const q = dados.current.lista.find((x) => x.refugio.id === dados.current.escolhido);
    if (!m || !q) return;
    pararOrbita();
    const destino = vista === "calor"
      ? { center: [q.refugio.longitude, q.refugio.latitude] as [number, number], zoom: 13.1, pitch: 42, padding: folga(dados.current.visiveis) }
      : { center: [q.refugio.longitude, q.refugio.latitude] as [number, number], zoom: 15.9, pitch: 61, padding: folga(dados.current.visiveis) };
    if (calmo) m.jumpTo(destino);
    else m.flyTo({ ...destino, duration: 2200, curve: 1.3 });
  }, [vista, calmo]);

  // Ao recolher um painel ou mudar de tela, o refúgio volta para o meio do espaço que sobrou.
  const primeiraFolga = useRef(true);
  useEffect(() => {
    if (primeiraFolga.current) return void (primeiraFolga.current = false);
    // Um instante para o mapa assumir o tamanho novo.
    const espera = window.setTimeout(() => {
      pararOrbita();
      mapa.current?.easeTo({ padding: folga(dados.current.visiveis), duration: calmo ? 0 : 700 });
    }, 150);
    return () => window.clearTimeout(espera);
  }, [paineis, cheia, calmo]);

  // A hora muda o sol (luz e sombras) e, com o tema, as cores da cidade e do céu.
  useEffect(() => {
    const m = mapa.current;
    if (!m || !pronto || !m.getLayer("predios")) return; // sem as camadas, o estilo ainda não carregou
    const s = sol(instante);
    const p = paletaDe(escuro, s.altura <= 0 ? "noite" : s.altura < 25 ? "manha" : "dia");
    pintar(m, p);
    m.setLight({ anchor: "map", position: [1.4, s.azimute, Math.min(80, Math.max(20, 90 - s.altura))], color: p.luz, intensity: 0.45 });
    const espera = window.setTimeout(() => sombrear.current(), 80);
    return () => window.clearTimeout(espera);
  }, [instante, pronto, escuro]);

  // Escolher um refúgio leva a câmera até ele, que depois gira devagar por alguns segundos.
  useEffect(() => {
    const m = mapa.current;
    const q = dados.current.lista.find((x) => x.refugio.id === escolhido);
    if (!m || !pronto || !q) return;
    pararOrbita();
    const calor = dados.current.vista === "calor";
    const destino = { center: [q.refugio.longitude, q.refugio.latitude] as [number, number], zoom: calor ? 13.6 : 15.9, pitch: calor ? 42 : 61, bearing: m.getBearing() + (calor ? 0 : 55), padding: folga(dados.current.visiveis) };
    if (calmo) return void m.jumpTo(destino);
    const chegada = primeiroVoo.current;
    primeiroVoo.current = false;
    m.flyTo({ ...destino, duration: chegada ? 4200 : 2600, curve: 1.5 });
    if (calor) return;
    m.once("moveend", () => {
      const inicio = performance.now();
      let antes = inicio;
      const girar = (t: number) => {
        m.setBearing(m.getBearing() + (t - antes) * 0.002);
        antes = t;
        if (t - inicio < 15_000) orbita.current = requestAnimationFrame(girar);
      };
      orbita.current = requestAnimationFrame(girar);
    });
  }, [escolhido, pronto, calmo]);

  useEffect(() => {
    if (!tocando) return;
    const id = window.setInterval(() => {
      setVolta((v) => {
        const proximo = (v ?? fim) + 5;
        if (proximo < fim) return proximo;
        setTocando(false);
        return null;
      });
    }, 140);
    return () => window.clearInterval(id);
  }, [tocando, fim]);

  if (!atual) return <p className="painel-texto-corpo">Nenhum refúgio cadastrado.</p>;
  const inicio = primeiroMinuto();
  const dentroRua = atual.temperatura !== null && atual.rua !== null ? atual.rua - atual.temperatura : null;

  const ceu = sol(instante);
  const periodo = ceu.altura <= 0 ? "noite" : ceu.altura < 25 ? "manha" : "dia";

  return (
    <div
      ref={raiz}
      className={["maquete", `maquete-${periodo}`, cheia ? "maquete-cheia" : "", ...(["ficha", "lista", "horas"] as const).map((p) => (paineis[p] ? "" : `sem-${p}`))].filter(Boolean).join(" ")}
    >
      <div className="maquete-mapa">
        <div ref={caixa} className="maquete-tela" role="application" aria-label="Maquete em três dimensões dos refúgios de Santo André" />
        <div className="maquete-veu" aria-hidden="true" />
        {pronto ? null : (
          <div className="maquete-carregando" role="status">
            <Logo className="estado-logo" repetir />
            <p>Desenhando a cidade…</p>
          </div>
        )}
      </div>

      <Aba painel="ficha" aberto={paineis.ficha} rotulo="Refúgio" nome="a ficha do refúgio" aoAlternar={() => alternar("ficha")} />
      <section className="maquete-ficha" aria-live={tocando ? "off" : "polite"} key={atual.refugio.id}>
        <p className="maquete-bairro">{atual.refugio.bairro}</p>
        <h2 className="maquete-nome">{atual.refugio.nome}</h2>
        <p className={`maquete-numero ${classeDe(atual)}`}>
          {atual.temperatura === null ? "—" : <Contador valor={atual.temperatura} calmo={calmo} />}
          {atual.temperatura === null ? null : <span>°C</span>}
        </p>
        <p className={`maquete-situacao ${classeDe(atual)}`}>{situacaoDe(atual)}</p>
        <p className="maquete-frase">
          {dentroRua === null
            ? atual.temperatura === null ? "Sem leitura que valha neste horário." : "Sem temperatura da rua para comparar."
            : `Na rua faz ${graus(atual.rua)}. Aqui dentro está ${formatarNumero(Math.abs(dentroRua))}° ${dentroRua >= 0 ? "mais fresco" : "mais quente"}.`}
        </p>
        <p className="maquete-apoio">
          {presente
            ? atual.coletadaEm ? `Última leitura ${horaDaLeitura(atual.coletadaEm).includes("/") ? "em" : "às"} ${horaDaLeitura(atual.coletadaEm)}, ${haQuanto(atual.coletadaEm)}${atual.status === "sem_comunicacao" ? " (desatualizada)" : ""}.` : "Nunca enviou leitura."
            : "Releitura do histórico, não é a condição atual."}
        </p>
        <a className="botao botao-primario painel-texto-corpo-forte maquete-abrir" href={`#/refugios/${atual.refugio.id}`}>Abrir o refúgio</a>
      </section>

      <Aba painel="lista" aberto={paineis.lista} rotulo="Lista" nome="a lista dos refúgios" aoAlternar={() => alternar("lista")} />
      <div className="maquete-fila">
        <p className="maquete-fila-topo">Refúgios · {lista.length}</p>
        <ol className={listaChegou ? "assentada" : undefined} aria-label="Refúgios do mais quente ao mais fresco">
        {lista.map((q, i) => (
          <li key={q.refugio.id} style={{ "--i": i } as CSSProperties}>
            <button type="button" className={classeDe(q)} aria-pressed={q.refugio.id === atual.refugio.id} onClick={() => setEscolhido(q.refugio.id)}>
              <span className="maquete-fila-nome">{q.refugio.nome}</span>
              <b key={presente ? q.coletadaEm : null} className={presente ? "leitura-nova" : undefined}>{graus(q.temperatura)}</b>
              <small>
                <i aria-hidden="true" style={{ "--v": q.temperatura === null ? 0 : parteDaEscala(q.temperatura) } as CSSProperties} />
                {situacaoDe(q)}
              </small>
            </button>
          </li>
        ))}
        </ol>
      </div>

      <div className="maquete-vistas">
        <div className="maquete-controles">
        <div className="segmento" role="group" aria-label="O que o mapa mostra">
          {(["colunas", "calor"] as const).map((v) => (
            <button key={v} type="button" className="segmento-botao painel-texto-tabela-forte" aria-pressed={vista === v} onClick={() => setVista(v)}>
              {v === "colunas" ? "Colunas" : "Zonas de calor"}
            </button>
          ))}
        </div>
          <button type="button" className="maquete-botao" onClick={recolherOuMostrarTudo}>{algumAberto ? "Recolher tudo" : "Mostrar tudo"}</button>
          <button type="button" className="maquete-botao" aria-pressed={cheia} onClick={alternarTelaCheia}>
            <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
              <path d={cheia ? "M6 2v4H2M10 2v4h4M6 14v-4H2M10 14v-4h4" : "M2 6V2h4M14 6V2h-4M2 10v4h4M14 10v4h-4"} />
            </svg>
            {cheia ? "Sair da tela cheia" : "Tela cheia"}
          </button>
        </div>
        {vista === "calor" ? (
          <button type="button" className="maquete-botao" aria-expanded={legenda} onClick={() => setLegenda(!legenda)}>{legenda ? "Recolher legenda" : "Mostrar legenda"}</button>
        ) : null}
        {vista === "calor" && legenda ? (
          <div className="maquete-escala">
            <span className="legenda-calor-barra" aria-hidden="true" />
            <span className="maquete-escala-pontas"><span>até 26 °C</span><span>29 °C</span><span>32 °C ou mais</span></span>
            <span>{LEGENDA_CALOR.nota}</span>
          </div>
        ) : null}
      </div>

      <Aba painel="horas" aberto={paineis.horas} rotulo="Horas" nome="a régua das horas" aoAlternar={() => alternar("horas")} />
      <div className="maquete-base">
        <p className="maquete-legenda">
          {vista === "colunas" ? `Cada refúgio é a logo no chão; o sol dela sobe com a temperatura, de ${ESCALA_DA_COLUNA.de} a ${ESCALA_DA_COLUNA.ate} °C. ` : "Zonas estimadas a partir dos sensores dos refúgios. "}
          {ORIGEM_DOS_DADOS}. Não é alerta oficial. Alertas: Defesa Civil.
        </p>
        <div className="maquete-regua" style={{ "--parte": (minuto - inicio) / Math.max(1, fim - inicio) } as CSSProperties}>
          <button
            type="button" className="maquete-tocar" aria-label={tocando ? "Pausar" : "Rever o dia"} aria-pressed={tocando}
            onClick={() => {
              if (!tocando && presente) setVolta(inicio);
              setTocando(!tocando);
            }}
          >
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              {tocando ? <path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" /> : <path d="M8 5.2v13.6L19 12z" />}
            </svg>
          </button>
          <span className="maquete-ponta" aria-hidden="true">{horaDoMinuto(inicio)}</span>
          <input
            type="range" min={inicio} max={fim} step={5} value={minuto} aria-label="Hora de hoje"
            aria-valuetext={presente ? `agora, ${horaDoMinuto(fim)}` : horaDoMinuto(minuto)}
            onChange={(e) => { setTocando(false); const v = Number(e.target.value); setVolta(v >= fim - 4 ? null : v); }}
          />
          <p className="maquete-relogio" title={dataBr(AGORA.slice(0, 10))}>
            <strong>{horaDoMinuto(minuto)}</strong>
            <span>{presente ? "agora" : "releitura"}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
