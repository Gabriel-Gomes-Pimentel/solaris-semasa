/**
 * Mapa dos refúgios. É uma BASE PROVISÓRIA (como no Figma): um fundo esquemático, sem ruas reais, com cada refúgio
 * posicionado pela latitude e longitude dos dados simulados. Cada marcador é um botão (teclado e leitor de tela).
 */
import { useState, type CSSProperties } from "react";
import { formatarNumero, horaDe, refugios, ROTULO_NIVEL, ROTULO_STATUS } from "@solaris/compartilhado";
import { precisamDeAtencao, type LinhaRefugio } from "./logica.ts";
import { SeloNivel, SeloStatus } from "./Selos.tsx";

const LATS = refugios.map((r) => r.latitude);
const LONS = refugios.map((r) => r.longitude);
const [LAT_MIN, LAT_MAX, LON_MIN, LON_MAX] = [Math.min(...LATS), Math.max(...LATS), Math.min(...LONS), Math.max(...LONS)];

/** Posição em % dentro do mapa, com uma folga nas bordas para o marcador não ser cortado. */
function posicao(l: LinhaRefugio): CSSProperties {
  const x = 8 + ((l.refugio.longitude - LON_MIN) / (LON_MAX - LON_MIN)) * 84;
  const y = 10 + ((LAT_MAX - l.refugio.latitude) / (LAT_MAX - LAT_MIN)) * 80;
  return { left: `${x}%`, top: `${y}%` };
}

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
  return `${l.nivel ? ROTULO_NIVEL[l.nivel] : ""} · ${formatarNumero(l.refugio.leitura!.temperatura_c!)} °C · umidade ${u}%`;
}

interface Props {
  linhas: LinhaRefugio[];
}

export function Mapa({ linhas }: Props) {
  const [escolhido, setEscolhido] = useState<string | null>(null);
  const selecionada = linhas.find((l) => l.refugio.id === escolhido) ?? linhas[0]!;
  const l = selecionada.refugio.leitura;
  const atual = selecionada.status === "online";

  return (
    <div className="mapa-layout">
      <div className="mapa">
        <p className="mapa-aviso painel-texto-tabela">Base de mapa provisória · dados simulados</p>
        <svg className="mapa-fundo" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 22 C 25 30, 40 12, 100 26 M0 58 C 30 50, 55 70, 100 54 M0 82 C 35 88, 60 76, 100 90 M18 0 C 24 30, 12 60, 22 100 M52 0 C 46 30, 60 62, 50 100 M82 0 C 78 34, 90 60, 80 100" />
          <path className="mapa-parque" d="M60 8 h16 v14 h-16 Z M6 62 h14 v12 h-14 Z" />
        </svg>
        {linhas.map((x) => (
          <button
            key={x.refugio.id}
            type="button"
            className={`marcador marcador-${x.nivel ?? "sem-nivel"}${x.refugio.id === selecionada.refugio.id ? " marcador-escolhido" : ""}`}
            style={posicao(x)}
            aria-pressed={x.refugio.id === selecionada.refugio.id}
            aria-label={descricaoDoMarcador(x)}
            onClick={() => setEscolhido(x.refugio.id)}
          >
            <span className="marcador-temp painel-texto-tabela-forte">{textoDoMarcador(x)}</span>
            <span className="marcador-nome painel-texto-rotulo-pequeno">{x.refugio.nome}</span>
          </button>
        ))}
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
            <div><dt>Umidade</dt><dd className="painel-texto-corpo-forte">{atual && l?.umidade_pct != null ? `${l.umidade_pct}%` : "—"}</dd></div>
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
