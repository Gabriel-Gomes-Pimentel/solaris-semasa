/**
 * Mapa dos refúgios: mapa de verdade (Leaflet com os mapas do OpenStreetMap, sem chave de acesso) e, por cima,
 * um marcador para cada refúgio, posicionado pela latitude e longitude dos dados simulados. Trocar os dados muda os pontos.
 * Cada marcador é focável pelo teclado (Tab e Enter) e a cor nunca é a única pista do nível.
 */
import L from "leaflet";
import { useEffect, useRef, useState } from "react";
import { LEGENDA_CALOR, POSICAO_PADRAO, formatarNumero, horaDe, pontosDeCalor, ROTULO_NIVEL, ROTULO_STATUS } from "@solaris/compartilhado";
import { camadaDeCalor } from "@solaris/compartilhado/calor-leaflet";
import { precisamDeAtencao, type LinhaRefugio } from "./logica.ts";
import { SeloNivel, SeloStatus } from "./Selos.tsx";

/** Texto do marcador: a temperatura só com leitura atual (RN17); senão a palavra do estado. */
function textoDoMarcador(l: LinhaRefugio): string {
  if (l.status === "online" && l.refugio.leitura?.temperatura_c != null) return `${formatarNumero(l.refugio.leitura.temperatura_c)} °C`;
  return l.status === "falha_sensor" ? "falha" : "sem comunic.";
}

function descricaoDoMarcador(l: LinhaRefugio): string {
  const estado = l.nivel ? ROTULO_NIVEL[l.nivel] : ROTULO_STATUS[l.status];
  return `${l.refugio.nome}, ${l.refugio.bairro}: ${estado}. ${textoDoMarcador(l)}`;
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

/** O desenho do marcador: um cartão colorido com a temperatura e o nome, centrado no ponto. */
function iconeDoMarcador(l: LinhaRefugio): L.DivIcon {
  return L.divIcon({
    className: "marcador-leaflet",
    iconSize: [0, 0],
    html: `<span class="marcador marcador-${l.nivel ?? "sem-nivel"}"><span class="marcador-temp painel-texto-tabela-forte">${escapar(textoDoMarcador(l))}</span><span class="marcador-nome painel-texto-rotulo-pequeno">${escapar(l.refugio.nome)}</span></span>`,
  });
}

/** Abaixo deste zoom os marcadores viram pontos só com a cor; de perto, mostram a temperatura e o nome. */
const ZOOM_DOS_CARTOES = 14;

interface Props {
  linhas: LinhaRefugio[];
  /** `pontos`: um marcador por refúgio. `calor`: a média das temperaturas pintada no mapa, com pontos discretos por cima. */
  modo: "pontos" | "calor";
}

export function Mapa({ linhas, modo }: Props) {
  const [escolhido, setEscolhido] = useState<string | null>(null);
  const selecionada = linhas.find((l) => l.refugio.id === escolhido) ?? linhas[0]!;
  const l = selecionada.refugio.leitura;
  const atual = selecionada.status === "online";

  const caixa = useRef<HTMLDivElement>(null);
  const mapa = useRef<L.Map | null>(null);
  const camada = useRef<L.LayerGroup | null>(null);
  const marcadores = useRef(new Map<string, L.Marker>());
  const aoEscolher = useRef(setEscolhido);
  // As linhas são recalculadas a cada desenho; o mapa só se refaz quando os refúgios mostrados mudam de fato.
  const chave = linhas.map((x) => x.refugio.id).join(",");

  // Cria o mapa uma vez e o desfaz ao sair da tela.
  useEffect(() => {
    const m = L.map(caixa.current!, { zoomControl: true, attributionControl: true }).setView([POSICAO_PADRAO.latitude, POSICAO_PADRAO.longitude], 13);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a>',
    }).addTo(m);
    camada.current = L.layerGroup().addTo(m);
    mapa.current = m;
    // Zoom baixo: só pontos coloridos; zoom alto: cartões com temperatura e nome.
    const ajustarZoom = () => caixa.current?.classList.toggle("mapa-afastado", m.getZoom() < ZOOM_DOS_CARTOES);
    m.on("zoomend", ajustarZoom);
    ajustarZoom();
    const mapaMarcadores = marcadores.current;
    return () => {
      m.remove();
      mapa.current = null;
      camada.current = null;
      mapaMarcadores.clear();
    };
  }, []);

  // Um marcador por refúgio (de novo quando os filtros mudam), nas coordenadas dos dados; o mapa enquadra todos.
  useEffect(() => {
    const m = mapa.current;
    const grupo = camada.current;
    if (!m || !grupo) return;
    grupo.clearLayers();
    marcadores.current.clear();
    for (const x of linhas) {
      const marcador = L.marker([x.refugio.latitude, x.refugio.longitude], {
        icon: iconeDoMarcador(x),
        keyboard: true,
        alt: descricaoDoMarcador(x),
        title: descricaoDoMarcador(x),
      });
      marcador.on("click", () => aoEscolher.current(x.refugio.id));
      marcador.addTo(grupo);
      const el = marcador.getElement();
      el?.setAttribute("role", "button");
      el?.setAttribute("aria-label", descricaoDoMarcador(x));
      marcadores.current.set(x.refugio.id, marcador);
    }
    m.invalidateSize(); // a caixa pode ter acabado de aparecer; sem isso o enquadramento usa um tamanho errado
    m.fitBounds(L.latLngBounds(linhas.map((x) => [x.refugio.latitude, x.refugio.longitude] as [number, number])), { padding: [40, 40], maxZoom: 15 });
  }, [chave]);

  // No modo calor, uma camada com a média das temperaturas fica sob os marcadores.
  useEffect(() => {
    const m = mapa.current;
    if (!m || modo !== "calor") return;
    const calor = camadaDeCalor(pontosDeCalor(linhas), m, ["--painel-cor-confortavel", "--painel-cor-atencao", "--painel-cor-grave"]).addTo(m);
    return () => {
      calor.remove();
    };
  }, [chave, modo]); // eslint-disable-line react-hooks/exhaustive-deps // eslint-disable-line react-hooks/exhaustive-deps

  // O marcador escolhido ganha destaque (só a classe muda, para o foco do teclado não se perder).
  useEffect(() => {
    for (const [id, marcador] of marcadores.current) {
      const el = marcador.getElement();
      el?.querySelector(".marcador")?.classList.toggle("marcador-escolhido", id === selecionada.refugio.id);
      el?.setAttribute("aria-pressed", String(id === selecionada.refugio.id));
      el?.style.setProperty("z-index", id === selecionada.refugio.id ? "1000" : "");
    }
  }, [selecionada.refugio.id, chave]);

  return (
    <div className="mapa-layout">
      <div>
        <div className={modo === "calor" ? "mapa mapa-calor" : "mapa"} ref={caixa} role="region" aria-label={modo === "calor" ? "Mapa de calor dos refúgios" : "Mapa dos refúgios"} />
        {modo === "calor" ? (
          <div className="legenda-calor painel-texto-tabela">
            <span className="legenda-calor-barra" aria-hidden="true" />
            <span>{LEGENDA_CALOR.fresco}</span>
            <span>{LEGENDA_CALOR.atencao}</span>
            <span>{LEGENDA_CALOR.grave}</span>
            <p className="apoio">{LEGENDA_CALOR.nota}</p>
          </div>
        ) : null}
        <ul className="legenda painel-texto-tabela" aria-label="Legenda do mapa">
          <li><span className="legenda-ponto legenda-confortavel" />Confortável</li>
          <li><span className="legenda-ponto legenda-atencao" />Atenção (≥ 29 °C ou umidade &lt; 40%)</li>
          <li><span className="legenda-ponto legenda-grave" />Grave (≥ 32 °C ou umidade &lt; 30%)</li>
          <li><span className="legenda-ponto legenda-sem-nivel" />Sem comunicação ou falha de sensor</li>
        </ul>
      </div>

      <aside className="mapa-lado">
        <section className="cartao" aria-label="Refúgio selecionado no mapa">
          <div className="cartao-topo">
            <p className="painel-texto-sobrelinha sobrelinha">Selecionado no mapa</p>
            <SeloNivel nivel={selecionada.nivel} />
          </div>
          <h2 className="painel-texto-secao">{selecionada.refugio.nome}</h2>
          <p className="painel-texto-tabela apoio">{selecionada.refugio.bairro}</p>
          <dl className="medidas painel-texto-tabela">
            <div><dt>No refúgio</dt><dd className="painel-texto-corpo-forte">{atual && l?.temperatura_c != null ? `${formatarNumero(l.temperatura_c)} °C` : "—"}</dd></div>
            <div><dt>Na rua</dt><dd className="painel-texto-corpo-forte">{atual && l?.temperatura_rua_c != null ? `${formatarNumero(l.temperatura_rua_c)} °C` : "—"}</dd></div>
            <div><dt>Umidade</dt><dd className="painel-texto-corpo-forte">{atual && l?.umidade_pct != null ? `${formatarNumero(l.umidade_pct)}%` : "—"}</dd></div>
          </dl>
          <p className="painel-texto-tabela apoio">
            <SeloStatus status={selecionada.status} /> {selecionada.dispositivo.id} · última leitura {l ? horaDe(l.coletada_em) : "—"}
            {selecionada.desatualizada ? " (desatualizada)" : ""}
          </p>
          <a className="botao botao-primario painel-texto-corpo-forte" href={`#/refugios/${selecionada.refugio.id}`}>
            Ver detalhes do refúgio
          </a>
        </section>

        <section className="cartao" aria-labelledby="titulo-atencao">
          <h2 id="titulo-atencao" className="painel-texto-corpo-forte">Precisam de atenção agora</h2>
          <ul className="lista-atencao">
            {precisamDeAtencao(linhas).map((x) => (
              <li key={x.refugio.id}>
                <button type="button" className="lista-atencao-item" onClick={() => setEscolhido(x.refugio.id)}>
                  <span className="painel-texto-tabela-forte">{x.refugio.nome}</span>
                  <span className="painel-texto-tabela apoio">{motivoDeAtencao(x)}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      </aside>
    </div>
  );
}
