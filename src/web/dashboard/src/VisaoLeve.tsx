/**
 * Versão leve da tela inicial, em 2D: o calor agora. No alto, a temperatura média da rua e o resumo; embaixo, cada refúgio numa escala de
 * temperatura, com a barra no valor de dentro e o círculo no da rua. Quem não está online aparece pelo status, sem
 * valor e marcado como desatualizado (RN05 e RN17). A cor só reforça o que a palavra já diz.
 */
import { AGORA, LIMITES, ROTULO_NIVEL, ROTULO_STATUS, formatarNumero, horaDe } from "@solaris/compartilhado";
import type { CSSProperties } from "react";
import { ORIGEM_DOS_DADOS } from "./dados/banco.ts";
import { dataBr } from "./dispositivos/Dispositivos.tsx";
import { AvisoOficial } from "./refugios/Selos.tsx";
import { ESCALA, dataHoraDe, posicaoNaEscala, resumirAgora, todasAsLinhas, umidadeQueExplica, type LinhaRefugio } from "./refugios/logica.ts";

const indice = (n: number): CSSProperties => ({ "--i": n }) as CSSProperties;
const em = (temperatura: number): CSSProperties => ({ left: `${posicaoNaEscala(temperatura)}%` });
const GUIAS = [
  { valor: LIMITES.atencaoTemperaturaC, classe: "guia-atencao" },
  { valor: LIMITES.graveTemperaturaC, classe: "guia-grave" },
];

/** A linha de baixo do nome: o nível (e a umidade, quando é ela que o causa) ou o problema do dispositivo. */
function Situacao({ linha }: { linha: LinhaRefugio }) {
  const { nivel, status, desatualizada, refugio } = linha;
  const umidade = umidadeQueExplica(linha);
  if (status === "online") {
    return (
      <span className={`vg-situacao nivel-${nivel ?? "sem"}`}>
        {nivel ? ROTULO_NIVEL[nivel] : "Sem nível"}
        {umidade !== null ? `, umidade ${formatarNumero(umidade, 0)}%` : ""}
      </span>
    );
  }
  return (
    <span className="vg-situacao nivel-problema">
      {ROTULO_STATUS[status]}
      {refugio.leitura ? ` desde ${dataHoraDe(refugio.leitura.coletada_em)}` : ", nunca enviou leitura"}
      {desatualizada && refugio.leitura ? ", desatualizado" : ""}
    </span>
  );
}

export function VisaoLeve() {
  const linhas = todasAsLinhas();
  const r = resumirAgora(linhas);
  return (
    <>
      <header className="vg-topo revela">
        <div>
          <h2 className="vg-titulo">Na rua, agora</h2>
          <p className="vg-ancora">
            {r.ruaMedia === null ? "—" : formatarNumero(r.ruaMedia)}
            {r.ruaMedia === null ? null : <span>°C</span>}
          </p>
          <p className="vg-apoio">{r.ruaMedia === null ? "Nenhum refúgio com leitura da rua neste momento" : "Média dos refúgios com leitura agora"}</p>
        </div>
        <div className="vg-resumo">
          <p>{r.online ? `${r.acimaDoConforto} de ${r.online} refúgios online acima do conforto` : "Nenhum refúgio online"}</p>
          {r.maisFresco ? (
            <p>
              O mais fresco está {formatarNumero(-r.maisFresco.diferenca!)}° abaixo da rua: {r.maisFresco.refugio.nome}
            </p>
          ) : null}
          <p>
            {r.semComunicacao} sem comunicação, {r.comFalha} com falha de sensor
          </p>
          <p className="vg-apoio">
            {dataBr(AGORA.slice(0, 10))}, atualizado às {horaDe(AGORA)}. {ORIGEM_DOS_DADOS}.
          </p>
        </div>
      </header>

      <table className="vg-tabela revela" style={indice(1)}>
        <caption className="so-leitor">Refúgios, do nível mais grave para o mais confortável; sem leitura atual por último</caption>
        <thead>
          <tr>
            <th scope="col">Refúgio</th>
            <th scope="col" className="vg-escala" aria-hidden="true">
              <span className="vg-regua">
                <span style={em(ESCALA.de)}>{ESCALA.de}°</span>
                {GUIAS.map((g) => (
                  <span key={g.valor} className={g.classe} style={em(g.valor)}>{g.valor}°</span>
                ))}
                <span style={em(ESCALA.ate)}>{ESCALA.ate}°</span>
              </span>
            </th>
            <th scope="col" className="vg-numero">Dentro</th>
            <th scope="col" className="vg-numero">Na rua</th>
          </tr>
        </thead>
        <tbody>
          {linhas.map((linha, i) => {
            const { refugio, dispositivo, status, nivel } = linha;
            const dentro = status === "online" ? (refugio.leitura?.temperatura_c ?? null) : null;
            const rua = status === "online" ? (refugio.leitura?.temperatura_rua_c ?? null) : null;
            return (
              <tr key={refugio.id} className="revela-linha" style={indice(i)}>
                <th scope="row">
                  <a className="vg-nome" href={`#/refugios/${refugio.id}`}>{refugio.nome}</a>
                  <Situacao linha={linha} />
                  <span className="vg-apoio">{refugio.bairro}, {dispositivo.id}</span>
                </th>
                <td className="vg-escala" aria-hidden="true">
                  <span className="vg-regua">
                    {GUIAS.map((g) => (
                      <i key={g.valor} className={`vg-guia ${g.classe}`} style={em(g.valor)} />
                    ))}
                    {dentro !== null && rua !== null ? (
                      <i className="vg-ligacao" style={{ left: `${posicaoNaEscala(Math.min(dentro, rua))}%`, width: `${Math.abs(posicaoNaEscala(dentro) - posicaoNaEscala(rua))}%` }} />
                    ) : null}
                    {rua !== null ? <i className="vg-rua" style={em(rua)} /> : null}
                    {dentro !== null ? <i className={`vg-dentro nivel-${nivel ?? "sem"}`} style={em(dentro)} /> : null}
                  </span>
                </td>
                <td className={`vg-numero vg-valor nivel-${nivel ?? "sem"}`}><span key={refugio.leitura?.coletada_em} className="leitura-nova">{dentro === null ? "—" : `${formatarNumero(dentro)}°`}</span></td>
                <td className="vg-numero">{rua === null ? "—" : `${formatarNumero(rua)}°`}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="vg-legenda">Barra: dentro do refúgio. Círculo: na rua. Linhas: Atenção ({LIMITES.atencaoTemperaturaC} °C) e Grave ({LIMITES.graveTemperaturaC} °C).</p>
      <AvisoOficial />
    </>
  );
}
