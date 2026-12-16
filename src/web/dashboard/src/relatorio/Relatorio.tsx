/**
 * Tela "Relatório" (`#/relatorio`, card #281): como foi um dia, uma semana ou um mês nos refúgios, comparado com o
 * período anterior, e o que isso sugere sobre onde investir. Cada número traz a regra e a quantidade de dados; o que não
 * foi medido aparece como não medido. Não há previsão. Exporta em PDF (pela impressão do navegador) e em CSV.
 */
import { useState, type CSSProperties, type ReactNode } from "react";
import { AGORA, LIMITES, dispositivos, formatarNumero, historico, horaDe, refugios } from "@solaris/compartilhado";
import { AvisoOficial } from "../refugios/Selos.tsx";
import { ORIGEM_DOS_DADOS } from "../dados/banco.ts";
import { baixarCsv } from "../dados/csv.ts";
import { dataCompleta } from "../historico/logica.ts";
import bairros from "./bairros-ibge.json";
import {
  LONGE_KM,
  MINIMO_DE_COBERTURA_PCT,
  aMelhorar,
  alivioPorCaracteristica,
  bairrosSemCobertura,
  csvDoRelatorio,
  diaADia,
  diaDe,
  linhasDoPeriodo,
  pctSemArvore,
  periodoDe,
  rede,
  type LinhaDoRelatorio,
  type Periodo,
  type Tipo,
} from "./logica.ts";
import "./relatorio.css";

const TIPOS: { valor: Tipo; rotulo: string }[] = [
  { valor: "dia", rotulo: "Dia" },
  { valor: "semana", rotulo: "Semana" },
  { valor: "mes", rotulo: "Mês" },
];

/** Faixas de estudos publicados (fontes e limites em document/outros/levantamento-dados-investimento.md). */
const ESTUDOS = [
  { intervencao: "Parque ou jardim", faixa: "0,8 °C em média, durante o dia" },
  { intervencao: "Árvores de rua", faixa: "cerca de 0,2 a 0,6 °C em média, durante o dia (máximo de 1,5 °C em Melbourne)" },
  { intervencao: "30% de cobertura de árvores", faixa: "0,4 °C em média (modelo em 93 cidades europeias)" },
];
const FONTE_DOS_ESTUDOS = "https://auf.isa-arbor.com/content/early/2026/01/12/jauf.2026.003";

const INVESTIMENTOS = [
  {
    data: "05/11/2026",
    texto: "R$ 1,85 milhão (R$ 1,83 milhão federal, do FNMA, e R$ 19 mil do município): R$ 499,5 mil para o Plano Local de Enfrentamento ao Calor Urbano e cerca de R$ 1,35 milhão em arborização na Vila Guaraciaba e no Condomínio Maracanã.",
    fonte: "Diário do Grande ABC",
    link: "https://www.dgabc.com.br/Noticia/4367109/santo-andre-tera-rs-1-85-milhao-para-arborizacao-e-combate-ao-calor",
  },
  {
    data: "10/10/2026",
    texto: "Obra de R$ 200 mil na Rua Senador Fláquer, com canteiros esponja e jardim de chuva. A origem do recurso não é informada.",
    fonte: "ABC Agora",
    link: "https://abcagora.com.br/2026/10/10/santo-andre-jardins-de-chuva-centro/",
  },
];

const indice = (n: number): CSSProperties => ({ "--i": n }) as CSSProperties;
const valor = (v: number | null, unidade: string, casas = 1) => (v === null ? "Não medido" : `${formatarNumero(v, casas)}${unidade}`);
const mudanca = (a: number | null, b: number | null, unidade: string, casas = 1) =>
  a === null || b === null ? "—" : `${a - b > 0 ? "+" : ""}${formatarNumero(a - b, casas)}${unidade}`;
const nomeDoTipo = (l: LinhaDoRelatorio) => (l.refugio.tipo === "aberto" ? "Ao ar livre" : "Local fechado");

function tituloDe(p: Periodo): string {
  if (p.tipo === "dia") return `Dia ${dataCompleta(p.de)}`;
  if (p.tipo === "semana") return `Semana de ${dataCompleta(p.de)} a ${dataCompleta(p.ate - 1)}`;
  const mes = new Date(p.de).toLocaleDateString("pt-BR", { month: "long", year: "numeric", timeZone: "America/Sao_Paulo" });
  return mes.charAt(0).toUpperCase() + mes.slice(1);
}

type Rede = ReturnType<typeof rede>;
const INDICADORES: { nome: string; de: (r: Rede) => number | null; unidade: string; diferenca?: string; casas?: number; regra: string }[] = [
  { nome: "Temperatura média no refúgio", de: (r) => r.temperaturaMedia, unidade: " °C", regra: "Média das médias de cada refúgio com leitura." },
  { nome: "Temperatura máxima", de: (r) => r.temperaturaMaxima, unidade: " °C", regra: "A maior leitura de qualquer refúgio." },
  { nome: "Umidade média", de: (r) => r.umidadeMedia, unidade: "%", diferenca: " pontos", casas: 0, regra: "Média das médias de cada refúgio com leitura." },
  { nome: "Umidade mínima", de: (r) => r.umidadeMinima, unidade: "%", diferenca: " pontos", casas: 0, regra: "A menor leitura de qualquer refúgio." },
  {
    nome: "Horas fora do conforto", de: (r) => r.pctFora, unidade: "%", diferenca: " pontos",
    regra: `Horas com Atenção ou Grave (a partir de ${LIMITES.atencaoTemperaturaC} °C ou umidade abaixo de ${LIMITES.atencaoUmidadePct}%) sobre as horas com leitura, somando os refúgios.`,
  },
  {
    nome: "Quanto o refúgio ficou mais fresco que a rua", de: (r) => r.alivio, unidade: " °C",
    regra: `Rua menos dentro, só nas leituras com a rua a partir de ${LIMITES.atencaoTemperaturaC} °C; média entre os refúgios que medem a rua. Negativo: mais quente que a rua.`,
  },
  { nome: "Leituras com falha de sensor", de: (r) => (r.leituras ? r.falhas : null), unidade: "", casas: 0, regra: "Contagem de leituras marcadas como falha." },
  { nome: "Período com leitura", de: (r) => r.cobertura, unidade: "%", diferenca: " pontos", casas: 0, regra: "Horas com alguma leitura válida sobre as horas do período, média de todos os refúgios, com ou sem leitura." },
];

function Secao({ titulo, children, i }: { titulo: string; children: ReactNode; i: number }) {
  return (
    <section className="relatorio-secao revela" style={indice(i)}>
      <h2 className="painel-texto-secao">{titulo}</h2>
      {children}
    </section>
  );
}

/** O aviso de origem, repetido em cada seção que usa dado simulado. */
function Simulados({ linhas }: { linhas: LinhaDoRelatorio[] }) {
  const comDado = linhas.filter((l) => l.atual.leituras > 0);
  const n = comDado.filter((l) => l.simulado).length;
  if (!n) return null;
  return <p className="marca painel-texto-tabela">Inclui dados simulados: {n} de {comDado.length} refúgios com leitura.</p>;
}

function Tabela({ colunas, children }: { colunas: string[]; children: ReactNode }) {
  return (
    <div className="tabela-rolavel">
      <table className="tabela painel-texto-tabela">
        <thead>
          <tr>{colunas.map((c) => <th key={c} scope="col">{c}</th>)}</tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

export function Relatorio() {
  const agora = Date.parse(AGORA);
  const [tipo, setTipo] = useState<Tipo>("semana");
  const [escolhido, setEscolhido] = useState<string | null>(null);
  const [todosOsBairros, setTodosOsBairros] = useState(false);

  const periodo = periodoDe(tipo, escolhido ?? diaDe(agora));
  const emAndamento = agora >= periodo.de && agora < periodo.ate;
  const linhas = linhasDoPeriodo(refugios, dispositivos, historico, periodo, agora);
  const cidade = linhas.filter((l) => !l.bancada);
  const atual = rede(cidade.map((l) => l.atual));
  const anterior = rede(cidade.map((l) => l.anterior));
  const dias = tipo === "dia" ? [] : diaADia(cidade, historico, periodo, agora);
  const protegem = cidade.filter((l) => (l.atual.alivio ?? 0) > 0).sort((a, b) => b.atual.alivio! - a.atual.alivio!).slice(0, 3);
  const caracteristicas = alivioPorCaracteristica(cidade);
  const melhorar = aMelhorar(cidade);
  const semCobertura = bairrosSemCobertura(bairros, linhas);
  const instantes = Object.values(historico).flat().map((l) => Date.parse(l.coletada_em));
  const primeiro = instantes.length ? instantes.reduce((a, b) => Math.min(a, b)) : null;
  const ultimo = instantes.length ? instantes.reduce((a, b) => Math.max(a, b)) : null;
  const ordenadas = [...linhas].sort(
    (a, b) => (b.atual.pctFora ?? -1) - (a.atual.pctFora ?? -1) || a.refugio.nome.localeCompare(b.refugio.nome, "pt-BR"),
  );

  return (
    <>
      <header className="cabecalho cabecalho-com-acoes revela">
        <div>
          <p className="painel-texto-sobrelinha sobrelinha">Relatório</p>
          <h1 className="painel-texto-titulo">{tituloDe(periodo)}</h1>
          <p className="painel-texto-tabela apoio">
            {emAndamento ? `Em andamento, até ${horaDe(AGORA)}: comparado com o mesmo trecho do período anterior.` : "Comparado com o período anterior."} {ORIGEM_DOS_DADOS}.
          </p>
        </div>
        <div className="relatorio-acoes sem-impressao">
          <button className="botao botao-primario painel-texto-corpo-forte" type="button" onClick={() => window.print()}>Salvar em PDF</button>
          <button
            className="botao botao-secundario painel-texto-corpo-forte" type="button"
            onClick={() => baixarCsv(`relatorio-solaris-${tipo}-${diaDe(periodo.de)}.csv`, csvDoRelatorio(linhas, periodo))}
          >
            Exportar CSV
          </button>
        </div>
      </header>

      <div className="filtros sem-impressao revela" style={indice(1)} role="group" aria-label="Período do relatório">
        <div className="segmento">
          {TIPOS.map((t) => (
            <button key={t.valor} type="button" className="segmento-botao painel-texto-tabela-forte" aria-pressed={tipo === t.valor} onClick={() => setTipo(t.valor)}>
              {t.rotulo}
            </button>
          ))}
        </div>
        <label className="campo-filtro painel-texto-tabela">
          <span>Data dentro do período</span>
          <input className="campo" type="date" max={diaDe(agora)} value={escolhido ?? diaDe(agora)} onChange={(e) => setEscolhido(e.target.value || null)} />
        </label>
        <button className="botao botao-secundario painel-texto-tabela-forte" type="button" onClick={() => setEscolhido(diaDe(periodo.de - 1))}>Anterior</button>
        <button className="botao botao-secundario painel-texto-tabela-forte" type="button" disabled={periodo.ate > agora} onClick={() => setEscolhido(diaDe(periodo.ate))}>Seguinte</button>
      </div>

      {atual.refugios === 0 ? (
        <p className="aviso aviso-atencao relatorio-secao painel-texto-corpo" role="status">
          Nenhuma leitura dos refúgios neste período.
          {primeiro !== null ? ` Há leituras de ${dataCompleta(primeiro)} a ${dataCompleta(ultimo!)}.` : ""}
        </p>
      ) : (
        <>
          <Secao titulo="Como foi o período" i={2}>
            <Simulados linhas={cidade} />
            <Tabela
              colunas={[
                "Indicador",
                `Neste período (${atual.refugios} refúgios, ${atual.leituras} leituras)`,
                `Anterior (${anterior.refugios} refúgios, ${anterior.leituras} leituras)`,
                "Mudança",
                "Como é calculado",
              ]}
            >
              {INDICADORES.map((x) => {
                const a = x.de(atual);
                // Sem leitura no período anterior não há o que comparar, nem mesmo a cobertura.
                const b = anterior.leituras ? x.de(anterior) : null;
                return (
                  <tr key={x.nome}>
                    <th scope="row">{x.nome}</th>
                    <td className="relatorio-valor">{valor(a, x.unidade, x.casas)}</td>
                    <td className="relatorio-valor">{valor(b, x.unidade, x.casas)}</td>
                    <td className="relatorio-valor">{mudanca(a, b, x.diferenca ?? x.unidade, x.casas)}</td>
                    <td className="relatorio-regra">{x.regra}</td>
                  </tr>
                );
              })}
            </Tabela>
          </Secao>

          {dias.length ? (
            <Secao titulo="Dia a dia" i={3}>
              <Simulados linhas={cidade} />
              <Tabela colunas={["Dia", "Temperatura média", "Máxima", "Umidade média", "Horas fora do conforto", "Refúgios com leitura"]}>
                {dias.map((d) => (
                  <tr key={d.dia}>
                    <th scope="row">{dataCompleta(Date.parse(`${d.dia}T12:00:00-03:00`))}</th>
                    {d.refugios ? (
                      <>
                        <td>{valor(d.temperaturaMedia, " °C")}</td>
                        <td>{valor(d.temperaturaMaxima, " °C")}</td>
                        <td>{valor(d.umidadeMedia, "%", 0)}</td>
                        <td>{valor(d.pctFora, "%")}</td>
                        <td>{d.refugios}</td>
                      </>
                    ) : (
                      <td colSpan={5}>Sem leituras no dia</td>
                    )}
                  </tr>
                ))}
              </Tabela>
            </Secao>
          ) : null}
        </>
      )}

      <Secao titulo="Refúgio por refúgio" i={4}>
        <p className="painel-texto-tabela apoio">Ordenado pela parte das horas fora do conforto. Entre parênteses, o período anterior.</p>
        <Tabela colunas={["Refúgio", "Temperatura média", "Máxima", "Umidade média", "Fora do conforto", "Mais fresco que a rua", "Falhas", "Período com leitura"]}>
          {ordenadas.map((l) => {
            const m = l.atual;
            return (
              <tr key={l.refugio.id}>
                <th scope="row">
                  <a className="link-linha" href={`#/refugios/${l.refugio.id}`}>{l.refugio.nome}</a>
                  <span className="relatorio-detalhe">
                    {nomeDoTipo(l)}
                    {l.simulado ? " · dados simulados" : ""}
                    {l.bancada ? " · teste de bancada, fora dos totais" : ""}
                  </span>
                </th>
                {m.leituras ? (
                  <>
                    <td>{valor(m.temperaturaMedia, " °C")} <span className="relatorio-antes">({valor(l.anterior.temperaturaMedia, " °C")})</span></td>
                    <td>{valor(m.temperaturaMaxima, " °C")}</td>
                    <td>{valor(m.umidadeMedia, "%", 0)}</td>
                    <td>{valor(m.pctFora, "%")} <span className="relatorio-antes">({valor(l.anterior.pctFora, "%")})</span></td>
                    <td>{valor(m.alivio, " °C")}{m.alivio !== null ? <span className="relatorio-antes"> ({m.alivioAmostras} leituras)</span> : null}</td>
                    <td>{m.falhas}</td>
                    <td>{valor(m.cobertura, "%", 0)}</td>
                  </>
                ) : (
                  <td colSpan={7}>Sem leituras no período</td>
                )}
              </tr>
            );
          })}
        </Tabela>
      </Secao>

      {atual.refugios ? (
        <>
          <Secao titulo="O que está funcionando" i={5}>
            <Simulados linhas={cidade} />
            {protegem.length ? (
              <>
                <ul className="relatorio-lista painel-texto-corpo">
                  {protegem.map((l) => (
                    <li key={l.refugio.id}>
                      <strong>{l.refugio.nome}</strong>: {formatarNumero(l.atual.alivio!)} °C mais fresco que a rua nas horas quentes ({l.atual.alivioAmostras} leituras).{" "}
                      {nomeDoTipo(l)}; cadastro: {l.refugio.comodidades?.join(", ") || "sem comodidades"}.
                    </li>
                  ))}
                </ul>
                <Tabela colunas={["Característica do cadastro", "Diferença média para a rua", "Refúgios comparados"]}>
                  {caracteristicas.map((c) => (
                    <tr key={c.caracteristica}>
                      <th scope="row">{c.caracteristica}</th>
                      <td>{formatarNumero(c.alivio)} °C</td>
                      <td>{c.refugios}</td>
                    </tr>
                  ))}
                </Tabela>
                <p className="painel-texto-tabela apoio">
                  Positivo é mais fresco que a rua. São poucos refúgios, que diferem em várias coisas ao mesmo tempo: a tabela mostra o que aparece junto, não a causa.
                </p>
              </>
            ) : (
              <p className="painel-texto-corpo">
                Nenhum refúgio ficou mais fresco que a rua com medição no período (a comparação precisa da rua a partir de {LIMITES.atencaoTemperaturaC} °C).
              </p>
            )}
          </Secao>

          <Secao titulo="Onde melhorar" i={6}>
            <Simulados linhas={cidade} />
            {melhorar.length ? (
              <ol className="relatorio-lista painel-texto-corpo">
                {melhorar.map(({ linha, motivos, poucoDado }) => (
                  <li key={linha.refugio.id}>
                    <strong>{linha.refugio.nome}</strong>: {motivos.join("; ")}.
                    {poucoDado ? <span className="marca"> Pouco dado: leituras em menos de {MINIMO_DE_COBERTURA_PCT}% do período.</span> : null}
                  </li>
                ))}
              </ol>
            ) : (
              <p className="painel-texto-corpo">Nenhum refúgio com leitura teve hora fora do conforto, falha de sensor ou ficou mais quente que a rua.</p>
            )}
            <p className="painel-texto-tabela apoio">Ordem: parte das horas fora do conforto, da maior para a menor. Não há nota única.</p>
            <h3 className="painel-texto-corpo-forte">Quanto uma intervenção reduziu o calor em estudos publicados</h3>
            <Tabela colunas={["Intervenção", "Redução da temperatura do ar relatada"]}>
              {ESTUDOS.map((e) => (
                <tr key={e.intervencao}>
                  <th scope="row">{e.intervencao}</th>
                  <td>{e.faixa}</td>
                </tr>
              ))}
            </Tabela>
            <p className="painel-texto-tabela apoio">
              Faixa de estudos, não previsão para um local: nenhum número é de São Paulo. Li et al., Arboriculture &amp; Urban Forestry, 2026,{" "}
              <a href={FONTE_DOS_ESTUDOS} target="_blank" rel="noreferrer">DOI 10.48044/jauf.2026.003</a>.
            </p>
          </Secao>
        </>
      ) : null}

      <Secao titulo="Onde falta refúgio" i={7}>
        <p className="painel-texto-corpo">
          {semCobertura.length} dos {bairros.length} bairros não têm refúgio dentro do limite e têm o centro a mais de {formatarNumero(LONGE_KM)} km, em linha reta, do mais próximo.
          Ordem: moradores com 60 anos ou mais.
        </p>
        {cidade.some((l) => l.simulado) ? <p className="marca painel-texto-tabela">Usa o cadastro de refúgios do protótipo, com dados simulados; não é a lista oficial da cidade.</p> : null}
        <Tabela colunas={["Bairro", "60 anos ou mais", "Moradores", "Casas sem árvore na rua", "Refúgio mais próximo", "Distância do centro do bairro"]}>
          {semCobertura.slice(0, todosOsBairros ? undefined : 10).map(({ bairro, maisProximo }) => (
            <tr key={bairro.codigo}>
              <th scope="row">{bairro.nome}</th>
              <td>{formatarNumero(bairro.idosos, 0)}</td>
              <td>{formatarNumero(bairro.populacao, 0)}</td>
              <td>{valor(pctSemArvore(bairro), "%", 0)}</td>
              <td>{maisProximo?.nome ?? "Nenhum"}</td>
              <td>{maisProximo ? `${formatarNumero(maisProximo.km)} km` : "—"}</td>
            </tr>
          ))}
        </Tabela>
        {semCobertura.length > 10 ? (
          <button className="botao botao-secundario painel-texto-tabela-forte sem-impressao relatorio-mais" type="button" aria-expanded={todosOsBairros} onClick={() => setTodosOsBairros(!todosOsBairros)}>
            {todosOsBairros ? "Mostrar só os 10 primeiros" : `Mostrar os ${semCobertura.length} bairros`}
          </button>
        ) : null}
        <p className="painel-texto-tabela apoio">
          Fonte: IBGE, Censo 2022, agregados, entorno dos domicílios e limites por bairro. "Casas sem árvore na rua" é a parte dos domicílios observados sem
          nenhuma árvore no trecho da rua em frente. Não muda com o período escolhido.
        </p>
      </Secao>

      <Secao titulo="Investimentos já anunciados em Santo André" i={8}>
        <ul className="relatorio-lista painel-texto-corpo">
          {INVESTIMENTOS.map((x) => (
            <li key={x.link}>
              {x.texto} <a className="link-fonte" href={x.link} target="_blank" rel="noreferrer">{x.fonte}, {x.data}</a>.
            </li>
          ))}
        </ul>
        <p className="painel-texto-tabela apoio">Notícias consultadas em 01/12/2026, ainda sem confirmação em fonte oficial. Lista fixa, atualizada à mão.</p>
      </Secao>

      <Secao titulo="O que este relatório não mede" i={9}>
        <ul className="relatorio-lista painel-texto-corpo">
          <li>Ventilação, árvores e o entorno de cada refúgio (a arborização do IBGE é do bairro, não do refúgio).</li>
          <li>Custo das intervenções.</li>
          <li>Quanto um refúgio novo ou uma obra vai reduzir o calor: não há previsão, por falta de medições reais em volume.</li>
          <li>Quantas pessoas usam cada refúgio.</li>
        </ul>
      </Secao>
      <AvisoOficial />
    </>
  );
}
