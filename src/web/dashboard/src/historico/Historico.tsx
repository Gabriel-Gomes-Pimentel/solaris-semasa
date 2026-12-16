/**
 * Tela "Histórico" (`#/historico`, ou `#/historico/<id>` vindo do detalhe de um refúgio): gráfico de temperatura ou de
 * umidade de um refúgio por período, com os números do período e as ocorrências (Atenção, Grave e falha de sensor).
 * O período mostrado fica escrito na tela. Os dados são o histórico simulado (RN10 e RF017).
 */
import { useState, type CSSProperties } from "react";
import { LIMITES, formatarNumero, refugios } from "@solaris/compartilhado";
import { AvisoOficial, SeloNivel } from "../refugios/Selos.tsx";
import { GraficoHistorico } from "./GraficoHistorico.tsx";
import { ORIGEM_DOS_DADOS } from "../dados/banco.ts";
import { baixarCsv } from "../dados/csv.ts";
import {
  csvDoHistorico,
  dataCompleta,
  duracao,
  duracaoDeHoras,
  falhasNoPeriodo,
  janelaDe,
  leiturasNoPeriodo,
  ocorrencias,
  primeiroDia,
  resumir,
  rotuloDeData,
  ultimoDia,
  ultimoDiaComDados,
  type Medida,
  type Periodo,
} from "./logica.ts";

const PERIODOS: { valor: Periodo; rotulo: string }[] = [
  { valor: "24h", rotulo: "24 horas" },
  { valor: "7d", rotulo: "7 dias" },
  { valor: "30d", rotulo: "30 dias" },
  { valor: "datas", rotulo: "Escolher datas" },
];

const indice = (n: number): CSSProperties => ({ "--i": n }) as CSSProperties;

export function Historico({ refugioInicial }: { refugioInicial: string | null }) {
  // Sem nenhum refúgio não há o que desenhar.
  if (!refugios.length) return <p className="painel-texto-tabela apoio">Nenhum refúgio cadastrado.</p>;
  return <HistoricoDosRefugios refugioInicial={refugioInicial} />;
}

function HistoricoDosRefugios({ refugioInicial }: { refugioInicial: string | null }) {
  // Montada a cada desenho: com o banco, a lista só existe depois da leitura e muda quando um refúgio é cadastrado.
  const opcoes = [...refugios].sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
  const [refugioId, setRefugioId] = useState(opcoes.some((r) => r.id === refugioInicial) ? refugioInicial! : opcoes[0]!.id); // nunca um id fixo: com o banco os simulados não existem
  const [periodo, setPeriodo] = useState<Periodo>("7d");
  const [medida, setMedida] = useState<Medida>("temperatura");
  const [inicio, setInicio] = useState(primeiroDia());
  const [fim, setFim] = useState(ultimoDia());
  // O aviso de "nada para exportar" vale só para o recorte em que foi pedido.
  const [semDados, setSemDados] = useState<string | null>(null);

  const refugio = refugios.find((r) => r.id === refugioId)!;
  const janela = janelaDe(periodo, inicio, fim);
  const leituras = janela ? leiturasNoPeriodo(refugioId, janela) : [];
  const resumo = janela ? resumir(leituras, medida, janela) : null;
  const lista = janela ? ocorrencias(leituras, janela) : [];
  const falha = falhasNoPeriodo(leituras);
  const unidade = medida === "temperatura" ? "°C" : "%";
  const casas = medida === "umidade" ? 0 : 1;
  const numero = (v: number | null) => (v === null ? "—" : `${formatarNumero(v, casas)} ${unidade}`);

  const recorte = `${refugioId}/${periodo}/${inicio}/${fim}`;
  function exportar() {
    if (!leituras.length) return setSemDados(recorte);
    setSemDados(null);
    baixarCsv(`historico-solaris-${refugioId}-${leituras[0]!.coletada_em.slice(0, 10)}.csv`, csvDoHistorico(refugio.nome, leituras));
  }

  const primeira = leituras[0];
  const ultima = leituras[leituras.length - 1];

  return (
    <>
      <header className="cabecalho cabecalho-com-acoes revela">
        <div>
          <p className="painel-texto-sobrelinha sobrelinha">Histórico</p>
          <h1 className="painel-texto-titulo">Como o refúgio protegeu do calor</h1>
          <p className="painel-texto-tabela apoio">
            Compare {medida === "temperatura" ? "a temperatura dentro do refúgio com a da rua" : "a umidade dentro do refúgio com os limites"} e veja quando ele entrou em Atenção ou Grave. {ORIGEM_DOS_DADOS}.
          </p>
        </div>
        <button className="botao botao-secundario painel-texto-corpo-forte" type="button" onClick={exportar}>Exportar CSV</button>
      </header>
      {semDados === recorte ? <p className="aviso aviso-atencao painel-texto-tabela" role="alert">Não há leituras neste período para exportar.</p> : null}

      <section className="filtros revela" style={indice(1)} aria-label="Período, refúgio e medida">
        <div className="campo-filtro painel-texto-tabela" role="group" aria-label="Período">
          <span>Período</span>
          <div className="segmento">
            {PERIODOS.map((p) => (
              <button key={p.valor} type="button" className="segmento-botao painel-texto-tabela-forte" aria-pressed={periodo === p.valor} onClick={() => setPeriodo(p.valor)}>
                {p.rotulo}
              </button>
            ))}
          </div>
        </div>
        {periodo === "datas" ? (
          <>
            <label className="campo-filtro painel-texto-tabela">
              <span>De</span>
              <input className="campo" type="date" min={primeiroDia()} max={ultimoDia()} value={inicio} onChange={(e) => setInicio(e.target.value)} />
            </label>
            <label className="campo-filtro painel-texto-tabela">
              <span>Até</span>
              <input className="campo" type="date" min={primeiroDia()} max={ultimoDia()} value={fim} onChange={(e) => setFim(e.target.value)} />
            </label>
          </>
        ) : null}
        <label className="campo-filtro painel-texto-tabela">
          <span>Refúgio</span>
          <select className="campo" value={refugioId} onChange={(e) => setRefugioId(e.target.value)}>
            {opcoes.map((r) => <option key={r.id} value={r.id}>{r.nome}</option>)}
          </select>
        </label>
        <div className="campo-filtro painel-texto-tabela" role="group" aria-label="Medida">
          <span>Medida</span>
          <div className="segmento">
            {(["temperatura", "umidade"] as const).map((m) => (
              <button key={m} type="button" className="segmento-botao painel-texto-tabela-forte" aria-pressed={medida === m} onClick={() => setMedida(m)}>
                {m === "temperatura" ? "Temperatura" : "Umidade"}
              </button>
            ))}
          </div>
        </div>
      </section>

      <p className="painel-texto-tabela apoio periodo-mostrado revela" style={indice(2)} aria-live="polite">
        {!janela
          ? "Escolha uma data inicial que não seja depois da data final."
          : primeira && ultima
            ? `Mostrando ${dataCompleta(Date.parse(primeira.coletada_em))} a ${dataCompleta(Date.parse(ultima.coletada_em))} · ${leituras.length} leituras · ${refugio.nome}. Há dados de ${dataCompleta(Date.parse(`${primeiroDia()}T12:00:00-03:00`))} a ${dataCompleta(Date.parse(`${ultimoDiaComDados()}T12:00:00-03:00`))}.`
            : `Nenhuma leitura de ${refugio.nome} neste período. Há dados de ${dataCompleta(Date.parse(`${primeiroDia()}T12:00:00-03:00`))} a ${dataCompleta(Date.parse(`${ultimoDiaComDados()}T12:00:00-03:00`))}.`}
      </p>

      {falha ? (
        <p className="aviso aviso-grave painel-texto-tabela revela" role="status" style={indice(2)}>
          Falha de sensor em {refugio.nome} entre {rotuloDeData(falha.inicio)} e {rotuloDeData(falha.fim)}: sem leituras nesse trecho. O gráfico mostra a lacuna, não liga os pontos e os valores ficam de fora das médias.
        </p>
      ) : null}

      {janela && resumo && leituras.length > 0 ? (
        <>
          <section className="indicadores revela" style={indice(3)} aria-label="Resumo do período">
            <div className="cartao">
              <p className="painel-texto-rotulo-medio rotulo">Média no refúgio</p>
              <p className="painel-texto-indicador">{numero(resumo.mediaRefugio)}</p>
              <p className="painel-texto-tabela apoio">{resumo.comValor} de {resumo.leituras} leituras com valor</p>
            </div>
            <div className="cartao">
              <p className="painel-texto-rotulo-medio rotulo">{medida === "temperatura" ? "Média na rua" : "Mínima do período"}</p>
              <p className="painel-texto-indicador">{numero(medida === "temperatura" ? resumo.mediaRua : resumo.minimo)}</p>
              <p className="painel-texto-tabela apoio">{medida === "temperatura" ? "Estação de referência mais próxima" : `Máxima: ${numero(resumo.maximo)}`}</p>
            </div>
            {medida === "temperatura" ? (
              <div className="cartao">
                <p className="painel-texto-rotulo-medio rotulo">Diferença média</p>
                <p className="painel-texto-indicador">
                  {resumo.diferencaMedia === null ? "—" : `${resumo.diferencaMedia > 0 ? "+" : resumo.diferencaMedia < 0 ? "−" : ""}${formatarNumero(Math.abs(resumo.diferencaMedia))} °C`}
                </p>
                <p className="painel-texto-tabela apoio">{resumo.diferencaMedia !== null && resumo.diferencaMedia < 0 ? "Mais fresco dentro do refúgio" : "Refúgio igual ou mais quente que a rua"}</p>
              </div>
            ) : (
              <div className="cartao">
                <p className="painel-texto-rotulo-medio rotulo">Horas abaixo de {LIMITES.atencaoUmidadePct}%</p>
                <p className="painel-texto-indicador">{duracaoDeHoras(resumo.horasUmidadeAbaixo40)}</p>
                <p className="painel-texto-tabela apoio">Limite de Atenção da umidade</p>
              </div>
            )}
            <div className="cartao">
              <p className="painel-texto-rotulo-medio rotulo">{medida === "temperatura" ? `Horas acima de ${LIMITES.graveTemperaturaC} °C` : `Horas abaixo de ${LIMITES.graveUmidadePct}%`}</p>
              <p className="painel-texto-indicador">{duracaoDeHoras(medida === "temperatura" ? resumo.horasTemperaturaGrave : resumo.horasUmidadeAbaixo30)}</p>
              <p className="painel-texto-tabela apoio">{`Fora do conforto, por qualquer motivo: ${duracaoDeHoras(resumo.horasForaDoConforto)}`}</p>
            </div>
          </section>

          <div className="detalhe-grade detalhe-grade-historico revela" style={indice(4)}>
            <section className="cartao" aria-labelledby="titulo-serie">
              <h2 id="titulo-serie" className="painel-texto-secao">{medida === "temperatura" ? "Temperatura" : "Umidade"} por hora: refúgio{medida === "temperatura" ? " x rua" : ""}</h2>
              <p className="painel-texto-tabela apoio">{refugio.nome} · {dataCompleta(Date.parse(primeira!.coletada_em))} a {dataCompleta(Date.parse(ultima!.coletada_em))}</p>
              <GraficoHistorico leituras={leituras} medida={medida} janela={janela} nome={refugio.nome} />
            </section>

            <section className="cartao" aria-labelledby="titulo-ocorrencias">
              <h2 id="titulo-ocorrencias" className="painel-texto-secao">Ocorrências no período</h2>
              <p className="painel-texto-tabela apoio">Quando o refúgio saiu do nível Confortável ou perdeu a leitura.</p>
              {lista.length === 0 ? (
                <p className="painel-texto-tabela apoio">Nenhuma ocorrência neste período.</p>
              ) : (
                <div className="tabela-rolavel tabela-interna">
                  <table className="tabela painel-texto-tabela">
                    <thead>
                      <tr><th>Início</th><th>Nível</th><th>Motivo</th><th className="numero">Pior valor</th><th className="numero">Duração</th></tr>
                    </thead>
                    <tbody>
                      {lista.slice(0, 8).map((o) => (
                        <tr key={o.inicio}>
                          <td>{rotuloDeData(o.inicio)}</td>
                          <td><SeloNivel nivel={o.nivel} /></td>
                          <td>{o.motivo}</td>
                          <td className="numero">{o.piorValor === null ? "—" : `${formatarNumero(o.piorValor, o.unidade === "%" ? 0 : 1)} ${o.unidade}`}</td>
                          <td className="numero">{duracao(o.duracaoMin)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              <p className="painel-texto-tabela apoio">Mostrando {Math.min(lista.length, 8)} de {lista.length} · ordenado por gravidade</p>
            </section>
          </div>
        </>
      ) : janela ? (
        <section className="vazio revela" style={indice(3)}>
          <h2 className="painel-texto-corpo-forte">Sem leituras neste período</h2>
          <p className="painel-texto-tabela apoio">Escolha outro período ou outro refúgio.</p>
        </section>
      ) : null}
      <AvisoOficial />
    </>
  );
}
