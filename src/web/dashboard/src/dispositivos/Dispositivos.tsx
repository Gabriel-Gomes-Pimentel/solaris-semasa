/**
 * Tela "Dispositivos" (P5 do Figma): quantos estão online, com falha de sensor, sem comunicação ou com bateria baixa,
 * e a lista de todos com status, bateria, sinal e próxima manutenção, com os que têm problema primeiro e em destaque (RF018 e RF019).
 */
import { useState, type CSSProperties } from "react";
import { AGORA, horaDe } from "@solaris/compartilhado";
import { SeloStatus } from "../refugios/Selos.tsx";
import { dataHoraDe, haQuanto, horaDaLeitura } from "../refugios/logica.ts";
import { LIMITE_BATERIA_BAIXA, contar, falhaDesde, filtrarDispositivos, todasAsLinhasDeDispositivos, type FiltroDispositivos, type LinhaDispositivo } from "./logica.ts";
import { ORIGEM_DOS_DADOS } from "../dados/banco.ts";

const indice = (n: number): CSSProperties => ({ "--i": n }) as CSSProperties;
export const dataBr = (iso: string) => iso.split("-").reverse().join("/");

/** Selo do dispositivo: "Em manutenção" é a situação do cadastro e usa o mesmo selo do status (especificações). */
export function SeloDoDispositivo({ l }: { l: LinhaDispositivo }) {
  return l.emManutencao ? <span className="selo selo-sem-nivel">Em manutenção</span> : <SeloStatus status={l.status} />;
}

function Bateria({ pct }: { pct: number | null }) {
  if (pct === null) return <span className="apoio">—</span>;
  const baixa = pct < LIMITE_BATERIA_BAIXA;
  return (
    <span className={baixa ? "bateria bateria-baixa" : "bateria"}>
      <span className="bateria-barra" aria-hidden="true"><i style={{ width: `${pct}%` }} /></span>
      <span>{pct}%{baixa ? " · baixa" : ""}</span>
    </span>
  );
}

export function Dispositivos() {
  const [filtro, setFiltro] = useState<FiltroDispositivos>("todos");
  const [busca, setBusca] = useState("");
  const todas = todasAsLinhasDeDispositivos();
  const c = contar(todas);
  const linhas = filtrarDispositivos(todas, filtro, busca);
  const nomes = (lista: LinhaDispositivo[]) => lista.map((l) => l.refugio.nome).join(" e ") || "Nenhum";
  const falha = todas.find((l) => l.status === "falha_sensor" && !l.emManutencao);
  const baixa = todas.find((l) => l.bateriaBaixa);
  // O firmware pode não informar bateria nem sinal: sem nenhum dispositivo que informe, a coluna e o contador não aparecem.
  const comBateria = todas.some((l) => l.dispositivo.bateria_pct !== null);
  const comSinal = todas.some((l) => l.dispositivo.sinal_wifi_dbm !== null);

  return (
    <>
      <header className="cabecalho cabecalho-com-acoes revela">
        <div>
          <p className="painel-texto-sobrelinha sobrelinha">Hoje, {dataBr(AGORA.slice(0, 10))}</p>
          <h1 className="painel-texto-titulo">Dispositivos</h1>
          <p className="painel-texto-tabela apoio">Atualizado às {horaDe(AGORA)}. {ORIGEM_DOS_DADOS}. Um dispositivo fica sem comunicação após 2 intervalos de envio (2 min) sem mandar dado.</p>
        </div>
        <div className="segmento" role="group" aria-label="Filtro da lista">
          {([["todos", `Todos (${c.total})`], ["problema", `Com problema (${c.comProblema})`], ["manutencao", `Em manutenção (${c.emManutencao})`]] as const).map(([valor, rotulo]) => (
            <button key={valor} type="button" className="segmento-botao painel-texto-tabela-forte" aria-pressed={filtro === valor} onClick={() => setFiltro(valor)}>
              {rotulo}
            </button>
          ))}
        </div>
      </header>

      <section className="indicadores revela" style={indice(1)} aria-label="Resumo dos dispositivos">
        <div className="cartao"><p className="painel-texto-rotulo-medio rotulo">Online</p><p className="painel-texto-indicador">{c.online} de {c.total}</p><p className="painel-texto-tabela apoio">Enviaram dados nos últimos 2 min</p></div>
        <div className="cartao"><p className="painel-texto-rotulo-medio rotulo">Falha de sensor</p><p className={`painel-texto-indicador${c.falhaSensor ? " texto-grave" : ""}`}>{c.falhaSensor}</p><p className="painel-texto-tabela apoio">{falha ? `${falha.refugio.nome}, desde ${falhaDesde(falha.refugio.id) ? horaDaLeitura(falhaDesde(falha.refugio.id)!) : "—"}` : "Nenhum"}</p></div>
        <div className="cartao"><p className="painel-texto-rotulo-medio rotulo">Sem comunicação</p><p className={`painel-texto-indicador${c.semComunicacao ? " texto-grave" : ""}`}>{c.semComunicacao}</p><p className="painel-texto-tabela apoio">{nomes(todas.filter((l) => l.status === "sem_comunicacao" && !l.emManutencao))}</p></div>
        {comBateria ? <div className="cartao"><p className="painel-texto-rotulo-medio rotulo">Bateria baixa</p><p className={`painel-texto-indicador${c.bateriaBaixa ? " texto-atencao" : ""}`}>{c.bateriaBaixa}</p><p className="painel-texto-tabela apoio">{baixa ? `${baixa.refugio.nome} com ${baixa.dispositivo.bateria_pct}%. Trocar até ${dataBr(baixa.dispositivo.proxima_manutencao)}.` : "Nenhum"}</p></div> : null}
      </section>

      <form className="filtros revela" style={indice(2)} role="search" aria-label="Buscar dispositivo" onSubmit={(e) => e.preventDefault()}>
        <label className="campo-filtro painel-texto-tabela">
          <span>Buscar refúgio ou código</span>
          <input className="campo" type="search" placeholder="Ex.: RC-04 ou Utinga" value={busca} onChange={(e) => setBusca(e.target.value)} />
        </label>
        {filtro !== "todos" || busca ? (
          <button className="botao-texto painel-texto-tabela-forte" type="button" onClick={() => { setFiltro("todos"); setBusca(""); }}>Limpar filtros</button>
        ) : null}
      </form>

      {linhas.length === 0 ? (
        <section className="vazio revela" style={indice(3)}>
          <h2 className="painel-texto-corpo-forte">Nenhum dispositivo encontrado</h2>
          <p className="painel-texto-tabela apoio">Tente outro código ou limpe os filtros.</p>
        </section>
      ) : (
        <div className="tabela-rolavel tabela-dispositivos revela" style={indice(3)}>
          <table className="tabela painel-texto-tabela">
            <caption className="so-leitor">Dispositivos, com os que têm problema primeiro</caption>
            <thead>
              <tr><th>Refúgio</th><th>Código</th><th>Status</th><th>Última leitura</th>{comBateria ? <th>Bateria</th> : null}{comSinal ? <th>Sinal Wi-Fi</th> : null}<th>Próxima manutenção</th><th><span className="so-leitor">Detalhes</span></th></tr>
            </thead>
            <tbody>
              {linhas.map((l, i) => (
                <tr key={l.dispositivo.id} className={`revela-linha${l.comProblema ? " linha-problema" : ""}`} style={indice(i)}>
                  <td><a className="link-linha painel-texto-tabela-forte" href={`#/refugios/${l.refugio.id}`}>{l.refugio.nome}</a></td>
                  <td>{l.dispositivo.id}</td>
                  <td><SeloDoDispositivo l={l} /></td>
                  <td>
                    {l.leitura ? horaDaLeitura(l.leitura.coletada_em) : "Sem leitura"}
                    <span className="sublinha">{l.leitura ? `${haQuanto(l.leitura.coletada_em)}${l.desatualizada ? " · desatualizada" : ""}` : "Aguardando a primeira"}</span>
                  </td>
                  {comBateria ? <td><Bateria pct={l.dispositivo.bateria_pct} /></td> : null}
                  {comSinal ? <td>{l.sinal}{l.dispositivo.sinal_wifi_dbm !== null ? <span className="sublinha">{l.dispositivo.sinal_wifi_dbm} dBm</span> : null}</td> : null}
                  <td>{dataBr(l.dispositivo.proxima_manutencao)}</td>
                  <td><a className="link-linha painel-texto-tabela-forte" href={`#/dispositivos/${l.dispositivo.id}`}>Ver detalhes ›</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="painel-texto-tabela apoio revela" style={indice(4)}>Mostrando {linhas.length} de {c.total} · problemas primeiro. Última atualização: {dataHoraDe(AGORA)}.</p>
    </>
  );
}
