/**
 * Mapa dos refúgios (Leaflet com o OpenStreetMap, sem chave de acesso): Santo André contornado e em destaque, o resto
 * apagado, e uma bolinha por refúgio. A bolinha tem a cor e o desenho do nível; o nome e a temperatura aparecem ao
 * passar o mouse, com o foco do teclado ou no escolhido. No modo calor, a média das temperaturas é pintada por baixo.
 * O contorno vem dos bairros do Censo 2022 do IBGE (ver `scripts/gerar-bairros-ibge.py`).
 */
import L from "leaflet";
import { useEffect, useRef, useState } from "react";
import { LEGENDA_CALOR, formatarNumero, horaDe, pontosDeCalor, ROTULO_NIVEL, ROTULO_STATUS } from "@solaris/compartilhado";
import { camadaDeCalor } from "@solaris/compartilhado/calor-leaflet";
import { precisamDeAtencao, type LinhaRefugio } from "./logica.ts";
import { DESENHO_DO_NIVEL, SeloNivel, SeloStatus } from "./Selos.tsx";
import contorno from "./limite-santo-andre.json";
import { useTemaEscuro } from "../tema.ts";

/** Os anéis do município em [latitude, longitude], que é a ordem do Leaflet. */
const ANEIS = contorno.map((anel) => anel.map(([lng, lat]) => [lat!, lng!] as [number, number]));
/** A parte urbana (ao norte), onde estão os refúgios: é nela que o mapa abre. */
const PARTE_URBANA = ANEIS.reduce((a, b) => (Math.max(...b.map((p) => p[0])) > Math.max(...a.map((p) => p[0])) ? b : a));
const MUNDO: [number, number][] = [[85, -180], [85, 180], [-85, 180], [-85, -180]];

const temperaturaAtual = (l: LinhaRefugio) => (l.status === "online" ? (l.refugio.leitura?.temperatura_c ?? null) : null);

/** O que a etiqueta da bolinha diz além do nome: a temperatura só com leitura atual (RN17); senão o estado. */
function resumoDe(l: LinhaRefugio): string {
  const t = temperaturaAtual(l);
  const estado = l.nivel ? ROTULO_NIVEL[l.nivel] : ROTULO_STATUS[l.status];
  return t === null ? estado : `${formatarNumero(t)} °C · ${estado}`;
}

function motivoDeAtencao(l: LinhaRefugio): string {
  const hora = l.refugio.leitura ? horaDe(l.refugio.leitura.coletada_em) : "—";
  if (l.status === "sem_comunicacao") return `Sem comunicação desde ${hora}`;
  if (l.status === "falha_sensor") return `Falha de sensor informada às ${hora}`;
  const u = l.refugio.leitura?.umidade_pct;
  return `${l.nivel ? ROTULO_NIVEL[l.nivel] : ""} · ${formatarNumero(l.refugio.leitura!.temperatura_c!)} °C · umidade ${u == null ? "—" : formatarNumero(u)}%`;
}

const ESCAPE: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
const escapar = (texto: string) => texto.replace(/[&<>"]/g, (c) => ESCAPE[c]!);

/** O desenho da bolinha, centrado no ponto, com a etiqueta que só aparece quando é preciso. */
function iconeDoMarcador(l: LinhaRefugio, ordem: number): L.DivIcon {
  const nivel = l.status === "online" && l.nivel ? l.nivel : "sem-nivel";
  return L.divIcon({
    className: "marcador-leaflet",
    iconSize: [0, 0],
    html:
      `<span class="ponto ponto-${nivel}" style="--i:${ordem}">` +
      `<span class="ponto-bola"><svg viewBox="0 0 16 16" aria-hidden="true">${DESENHO_DO_NIVEL[nivel === "sem-nivel" ? "sem" : nivel]}</svg></span>` +
      `<span class="ponto-etiqueta"><strong>${escapar(l.refugio.nome)}</strong><span>${escapar(resumoDe(l))}</span></span></span>`,
  });
}

interface Props {
  linhas: LinhaRefugio[];
  /** `pontos`: um marcador por refúgio. `calor`: a média das temperaturas pintada no mapa, com as bolinhas menores. */
  modo: "pontos" | "calor";
}

export function Mapa({ linhas, modo }: Props) {
  const [escolhido, setEscolhido] = useState<string | null>(null);
  const selecionada = linhas.find((l) => l.refugio.id === escolhido) ?? linhas[0]!;
  const l = selecionada.refugio.leitura;
  const t = temperaturaAtual(selecionada);
  const atencao = precisamDeAtencao(linhas);
  const escuro = useTemaEscuro();

  const caixa = useRef<HTMLDivElement>(null);
  const mapa = useRef<L.Map | null>(null);
  const camada = useRef<L.LayerGroup | null>(null);
  const marcadores = useRef(new Map<string, L.Marker>());
  // As linhas são recalculadas a cada desenho; o mapa só se refaz quando os refúgios mostrados mudam de fato.
  const chave = linhas.map((x) => x.refugio.id).join(",");
  // O que muda a bolinha (nível, estado ou temperatura), para ela acompanhar a releitura sem piscar à toa.
  const estados = linhas.map((x) => `${x.refugio.id}:${x.status}:${x.nivel}:${temperaturaAtual(x)}`).join("|");

  const verACidade = () => mapa.current?.flyToBounds(L.latLngBounds(PARTE_URBANA), { padding: [16, 16], duration: 0.9 });

  // Cria o mapa uma vez e o desfaz ao sair da tela.
  useEffect(() => {
    const m = L.map(caixa.current!, { zoomControl: true, attributionControl: true, zoomSnap: 0.25, minZoom: 10 });
    // Visto de longe, as bolinhas encolhem para não se amontoar.
    const ajustarZoom = () => caixa.current?.classList.toggle("mapa-afastado", m.getZoom() < 13);
    m.on("zoomend", ajustarZoom);
    m.fitBounds(L.latLngBounds(PARTE_URBANA), { padding: [16, 16] });
    ajustarZoom();
    m.setMaxBounds(L.latLngBounds(ANEIS.flat()).pad(0.35));
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> · limite: IBGE',
    }).addTo(m);
    // Por cima do mapa e do calor, por baixo das bolinhas: apaga o que está fora de Santo André e traça o limite.
    const painel = m.createPane("santo-andre");
    painel.style.zIndex = "450";
    painel.style.pointerEvents = "none";
    const desenho = L.svg({ pane: "santo-andre", padding: 1 });
    const base = { renderer: desenho, interactive: false };
    L.polygon([MUNDO, ...ANEIS], { ...base, stroke: false, fillRule: "evenodd", className: "fora-da-cidade" }).addTo(m);
    L.polygon(ANEIS, { ...base, fill: false, className: "limite-halo" }).addTo(m);
    L.polygon(ANEIS, { ...base, fill: false, className: "limite-cidade" }).addTo(m);
    camada.current = L.layerGroup().addTo(m);
    mapa.current = m;
    const mapaMarcadores = marcadores.current;
    return () => {
      m.remove();
      mapa.current = null;
      camada.current = null;
      mapaMarcadores.clear();
    };
  }, []);

  // Uma bolinha por refúgio (de novo quando os filtros ou os estados mudam), nas coordenadas dos dados.
  useEffect(() => {
    const m = mapa.current;
    const grupo = camada.current;
    if (!m || !grupo) return;
    grupo.clearLayers();
    marcadores.current.clear();
    linhas.forEach((x, ordem) => {
      const rotulo = `${x.refugio.nome}, ${x.refugio.bairro}: ${resumoDe(x)}`;
      const marcador = L.marker([x.refugio.latitude, x.refugio.longitude], { icon: iconeDoMarcador(x, ordem), keyboard: true, riseOnHover: true });
      marcador.on("click", () => {
        setEscolhido(x.refugio.id);
        m.flyTo(marcador.getLatLng(), Math.max(m.getZoom(), 14.5), { duration: 0.9 });
      });
      marcador.addTo(grupo);
      const el = marcador.getElement();
      el?.setAttribute("role", "button");
      el?.setAttribute("aria-label", rotulo);
      marcadores.current.set(x.refugio.id, marcador);
    });
    m.invalidateSize(); // a caixa pode ter acabado de aparecer; sem isso o enquadramento usa um tamanho errado
  }, [estados]); // eslint-disable-line react-hooks/exhaustive-deps

  // No modo calor, uma camada com a média das temperaturas fica sob o limite e as bolinhas.
  useEffect(() => {
    const m = mapa.current;
    if (!m || modo !== "calor") return;
    const calor = camadaDeCalor(pontosDeCalor(linhas), m, ["--painel-cor-confortavel", "--painel-cor-atencao", "--painel-cor-grave"]).addTo(m);
    return () => {
      calor.remove();
    };
  }, [estados, modo, escuro]); // eslint-disable-line react-hooks/exhaustive-deps

  // A escolhida ganha destaque (só a classe muda, para o foco do teclado não se perder).
  useEffect(() => {
    for (const [id, marcador] of marcadores.current) {
      const el = marcador.getElement();
      const ativo = id === escolhido;
      el?.querySelector(".ponto")?.classList.toggle("ponto-escolhido", ativo);
      el?.setAttribute("aria-pressed", String(ativo));
      marcador.setZIndexOffset(ativo ? 1000 : 0);
    }
  }, [escolhido, estados, chave]);

  return (
    <div className="mapa-layout">
      <div>
        <div className="mapa-moldura">
          <div className="mapa" data-modo={modo} ref={caixa} role="region" aria-label={modo === "calor" ? "Mapa de calor de Santo André" : "Mapa dos refúgios em Santo André"} />
          <button type="button" className="mapa-cidade painel-texto-tabela-forte" onClick={() => { setEscolhido(null); verACidade(); }}>Ver a cidade</button>
        </div>
        {modo === "calor" ? (
          <div className="legenda-calor painel-texto-tabela">
            <span className="legenda-calor-barra" aria-hidden="true" />
            <span>{LEGENDA_CALOR.fresco}</span>
            <span>{LEGENDA_CALOR.atencao}</span>
            <span>{LEGENDA_CALOR.grave}</span>
            <p className="apoio">{LEGENDA_CALOR.nota}</p>
          </div>
        ) : (
          <ul className="legenda painel-texto-tabela" aria-label="Legenda do mapa">
            {(["confortavel", "atencao", "grave", "sem"] as const).map((n) => (
              <li key={n}>
                <span className={`ponto ponto-legenda ponto-${n === "sem" ? "sem-nivel" : n}`} aria-hidden="true">
                  <span className="ponto-bola"><svg viewBox="0 0 16 16" dangerouslySetInnerHTML={{ __html: DESENHO_DO_NIVEL[n] }} /></span>
                </span>
                {n === "sem" ? "Sem leitura atual" : ROTULO_NIVEL[n]}
              </li>
            ))}
          </ul>
        )}
      </div>

      <aside className="mapa-lado">
        <section className="cartao mapa-ficha" aria-label="Refúgio selecionado no mapa" aria-live="polite" key={selecionada.refugio.id}>
          <div className="cartao-topo">
            <p className="painel-texto-tabela apoio">{selecionada.refugio.bairro}</p>
            <SeloNivel nivel={selecionada.nivel} />
          </div>
          <h2 className="painel-texto-secao">{selecionada.refugio.nome}</h2>
          <p className="painel-texto-indicador">{t === null ? "—" : `${formatarNumero(t)} °C`}</p>
          {t === null ? (
            <p className="painel-texto-tabela"><SeloStatus status={selecionada.status} /></p>
          ) : (
            <p className="painel-texto-tabela apoio">
              {l?.temperatura_rua_c != null ? `Na rua ${formatarNumero(l.temperatura_rua_c)} °C · ` : ""}
              {l?.umidade_pct != null ? `umidade ${formatarNumero(l.umidade_pct, 0)}%` : ""}
            </p>
          )}
          <p className="painel-texto-tabela apoio">Última leitura {l ? horaDe(l.coletada_em) : "—"}{selecionada.desatualizada ? " (desatualizada)" : ""}</p>
          <a className="botao botao-primario painel-texto-corpo-forte" href={`#/refugios/${selecionada.refugio.id}`}>
            Ver detalhes do refúgio
          </a>
        </section>

        {atencao.length ? (
          <details className="cartao mapa-atencao">
            <summary className="painel-texto-corpo-forte">Precisam de atenção agora ({atencao.length})</summary>
            <ul className="lista-atencao">
              {atencao.map((x) => (
                <li key={x.refugio.id}>
                  <button
                    type="button" className="lista-atencao-item"
                    onClick={() => {
                      setEscolhido(x.refugio.id);
                      mapa.current?.flyTo([x.refugio.latitude, x.refugio.longitude], 14.5, { duration: 0.9 });
                    }}
                  >
                    <span className="painel-texto-tabela-forte">{x.refugio.nome}</span>
                    <span className="painel-texto-tabela apoio">{motivoDeAtencao(x)}</span>
                  </button>
                </li>
              ))}
            </ul>
          </details>
        ) : null}
      </aside>
    </div>
  );
}
