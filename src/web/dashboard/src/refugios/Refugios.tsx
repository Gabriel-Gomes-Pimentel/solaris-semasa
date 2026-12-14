/**
 * Tela "Refúgios": todos os refúgios em lista ou em mapa, com busca e filtros por nível, bairro e status (P3 do Figma).
 * Os filtros e a vista ficam no `App` para sobreviver a ir ao detalhe e voltar.
 */
import { lazy, type CSSProperties } from "react";
import { AGORA, formatarNumero, horaDe } from "@solaris/compartilhado";
import { MapaSobDemanda } from "../MapaSobDemanda.tsx";
import { AvisoOficial, SeloNivel, SeloStatus } from "./Selos.tsx";
import { bairros, filtrar, SEM_FILTROS, temFiltro, todasAsLinhas, type Filtros, type FiltroNivel, type FiltroStatus, horaDaLeitura } from "./logica.ts";
import { ORIGEM_DOS_DADOS } from "../dados/banco.ts";
import { dataBr } from "../dispositivos/Dispositivos.tsx";

const Mapa = lazy(() => import("./Mapa.tsx").then((m) => ({ default: m.Mapa })));

export type Vista = "lista" | "mapa" | "calor";

interface Props {
  vista: Vista;
  aoMudarVista: (v: Vista) => void;
  filtros: Filtros;
  aoMudarFiltros: (f: Filtros) => void;
}

const NIVEIS: { valor: FiltroNivel; rotulo: string }[] = [
  { valor: "todos", rotulo: "Todos os níveis" },
  { valor: "grave", rotulo: "Grave" },
  { valor: "atencao", rotulo: "Atenção" },
  { valor: "confortavel", rotulo: "Confortável" },
  { valor: "sem_nivel", rotulo: "Sem nível" },
];

const STATUS: { valor: FiltroStatus; rotulo: string }[] = [
  { valor: "todos", rotulo: "Todos os status" },
  { valor: "online", rotulo: "Online" },
  { valor: "sem_comunicacao", rotulo: "Sem comunicação" },
  { valor: "falha_sensor", rotulo: "Falha de sensor" },
  { valor: "em_manutencao", rotulo: "Em manutenção" },
];

export function Refugios({ vista, aoMudarVista, filtros, aoMudarFiltros }: Props) {
  const todas = todasAsLinhas();
  const linhas = filtrar(todas, filtros);
  const mudar = (parcial: Partial<Filtros>) => aoMudarFiltros({ ...filtros, ...parcial });

  return (
    <>
      <header className="cabecalho cabecalho-com-acoes revela">
        <div>
          <p className="painel-texto-sobrelinha sobrelinha">Hoje, {dataBr(AGORA.slice(0, 10))}</p>
          <h1 className="painel-texto-titulo">Refúgios</h1>
          <p className="painel-texto-tabela apoio" aria-live="polite">
            {linhas.length === todas.length
              ? `${todas.length} ${todas.length === 1 ? "refúgio cadastrado" : "refúgios cadastrados"}.`
              : linhas.length === 0
                ? "Nenhum refúgio com esses filtros."
                : `${linhas.length} de ${todas.length} refúgios com esses filtros.`}{" "}
            Atualizado às {horaDe(AGORA)}. {ORIGEM_DOS_DADOS}.
          </p>
        </div>
        <div className="segmento" role="group" aria-label="Forma de exibição">
          {(["lista", "mapa", "calor"] as const).map((v) => (
            <button key={v} type="button" className="segmento-botao painel-texto-tabela-forte" aria-pressed={vista === v} onClick={() => aoMudarVista(v)}>
              {v === "lista" ? "Lista" : v === "mapa" ? "Mapa" : "Mapa de calor"}
            </button>
          ))}
        </div>
      </header>

      <form className="filtros revela" style={{ "--i": 1 } as CSSProperties} role="search" aria-label="Filtros dos refúgios" onSubmit={(e) => e.preventDefault()}>
        <label className="campo-filtro painel-texto-tabela">
          <span>Buscar refúgio</span>
          <input className="campo" type="search" placeholder="Nome, bairro ou endereço" value={filtros.busca} onChange={(e) => mudar({ busca: e.target.value })} />
        </label>
        <label className="campo-filtro painel-texto-tabela">
          <span>Nível agora</span>
          <select className="campo" value={filtros.nivel} onChange={(e) => mudar({ nivel: e.target.value as FiltroNivel })}>
            {NIVEIS.map((n) => <option key={n.valor} value={n.valor}>{n.rotulo}</option>)}
          </select>
        </label>
        <label className="campo-filtro painel-texto-tabela">
          <span>Bairro</span>
          <select className="campo" value={filtros.bairro} onChange={(e) => mudar({ bairro: e.target.value })}>
            <option value="todos">Todos os bairros</option>
            {bairros().map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
        </label>
        <label className="campo-filtro painel-texto-tabela">
          <span>Dispositivo</span>
          <select className="campo" value={filtros.status} onChange={(e) => mudar({ status: e.target.value as FiltroStatus })}>
            {STATUS.map((s) => <option key={s.valor} value={s.valor}>{s.rotulo}</option>)}
          </select>
        </label>
        {temFiltro(filtros) ? (
          <button className="botao-texto painel-texto-tabela-forte" type="button" onClick={() => aoMudarFiltros(SEM_FILTROS)}>
            Limpar filtros
          </button>
        ) : null}
      </form>

      {linhas.length === 0 ? (
        <section className="vazio revela" style={{ "--i": 2 } as CSSProperties}>
          <h2 className="painel-texto-corpo-forte">Nenhum refúgio encontrado</h2>
          <p className="painel-texto-tabela apoio">Tente outro nome ou limpe os filtros.</p>
          <button className="botao botao-primario painel-texto-corpo-forte" type="button" onClick={() => aoMudarFiltros(SEM_FILTROS)}>
            Limpar filtros
          </button>
        </section>
      ) : vista !== "lista" ? (
        <div className="revela" style={{ "--i": 2 } as CSSProperties}>
          <MapaSobDemanda className="mapa">
            <Mapa key={vista} linhas={linhas} modo={vista === "calor" ? "calor" : "pontos"} />
          </MapaSobDemanda>
        </div>
      ) : (
        <div className="tabela-rolavel revela" style={{ "--i": 2 } as CSSProperties}>
          <table className="tabela painel-texto-tabela">
            <caption className="so-leitor">Refúgios, do nível mais grave para o mais confortável</caption>
            <thead>
              <tr>
                <th>Refúgio</th>
                <th>Bairro</th>
                <th>Nível</th>
                <th className="numero">No refúgio</th>
                <th className="numero">Umidade</th>
                <th className="numero">Na rua</th>
                <th className="numero">Diferença</th>
                <th>Dispositivo</th>
              </tr>
            </thead>
            <tbody>
              {linhas.map((x, i) => {
                const l = x.refugio.leitura;
                const atual = x.status === "online";
                return (
                  <tr key={x.refugio.id} className="revela-linha" style={{ "--i": i } as CSSProperties}>
                    <td>
                      <a className="link-linha painel-texto-tabela-forte" href={`#/refugios/${x.refugio.id}`}>{x.refugio.nome}</a>
                      <span className="sublinha">{x.refugio.tipo === "aberto" ? "Ao ar livre" : "Local fechado"}</span>
                    </td>
                    <td>{x.refugio.bairro}</td>
                    <td><SeloNivel nivel={x.nivel} /></td>
                    <td className="numero">{atual && l?.temperatura_c != null ? `${formatarNumero(l.temperatura_c)} °C` : "—"}</td>
                    <td className="numero">{atual && l?.umidade_pct != null ? `${formatarNumero(l.umidade_pct)}%` : "—"}</td>
                    <td className="numero">{atual && l?.temperatura_rua_c != null ? `${formatarNumero(l.temperatura_rua_c)} °C` : "—"}</td>
                    <td className="numero">{x.diferenca != null ? `${x.diferenca > 0 ? "+" : x.diferenca < 0 ? "−" : ""}${formatarNumero(Math.abs(x.diferenca))} °C` : "—"}</td>
                    <td>
                      <SeloStatus status={x.status} />
                      <span className="sublinha">
                        {l ? `Última leitura ${horaDaLeitura(l.coletada_em)}${x.desatualizada ? " · desatualizada" : ""}` : "Aguardando a primeira leitura"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      <AvisoOficial />
    </>
  );
}
