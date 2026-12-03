/**
 * Gráfico de série temporal do histórico: o refúgio (linha cheia) e, na temperatura, a rua (tracejada), com as faixas de
 * Atenção e Grave. Leitura com falha de sensor não tem valor: o traço é interrompido (lacuna) e a faixa "sem leitura"
 * marca o trecho; o gráfico nunca liga os pontos por cima nem repete a medição anterior (RN08, RN09 e RN16).
 * Passar o mouse, ou usar as setas do teclado com o gráfico focado, mostra a leitura de cada instante.
 */
import { useState, type KeyboardEvent, type PointerEvent } from "react";
import { LIMITES, formatarNumero, type Leitura } from "@solaris/compartilhado";
import { rotuloDeData, valorDe, type Janela, type Medida } from "./logica.ts";

const [L, A, ME, MB, MT] = [900, 320, 46, 30, 10];
const HORA = 3_600_000;
const FUSO = 3 * HORA;

const ESCALA = {
  temperatura: { min: 18, max: 36, passo: 3, unidade: "°C" },
  umidade: { min: 20, max: 100, passo: 20, unidade: "%" },
} as const;

/** Distância entre as marcas do eixo do tempo, escolhida para caber poucas (até uns 8). */
function passoDoTempo(janela: Janela): number {
  const candidatos = [HORA, 2 * HORA, 4 * HORA, 6 * HORA, 12 * HORA, 24 * HORA, 48 * HORA, 5 * 24 * HORA];
  return candidatos.find((c) => (janela.ate - janela.de) / c <= 8) ?? candidatos[candidatos.length - 1]!;
}

const dois = (n: number) => String(n).padStart(2, "0");

function rotuloDoEixo(ms: number, passo: number): string {
  const d = new Date(ms - FUSO);
  return passo >= 24 * HORA ? `${dois(d.getUTCDate())}/${dois(d.getUTCMonth() + 1)}` : d.getUTCHours() === 0 ? `${dois(d.getUTCDate())}/${dois(d.getUTCMonth() + 1)}` : `${dois(d.getUTCHours())}h`;
}

interface Props {
  leituras: Leitura[];
  medida: Medida;
  janela: Janela;
  nome: string;
}

export function GraficoHistorico({ leituras, medida, janela, nome }: Props) {
  const [indice, setIndice] = useState<number | null>(null);
  const e = ESCALA[medida];
  const largura = janela.ate - janela.de || 1;
  const x = (ms: number) => ME + ((ms - janela.de) / largura) * (L - ME - 10);
  const y = (v: number) => MT + ((e.max - Math.min(Math.max(v, e.min), e.max)) / (e.max - e.min)) * (A - MT - MB);
  const tempo = (l: Leitura) => Date.parse(l.coletada_em);

  /** Traçado em trechos: cada leitura sem valor encerra o trecho e a seguinte abre outro, e mais de 3 h sem leitura (placa desligada) também. */
  function tracado(valor: (l: Leitura) => number | null | undefined): string {
    let d = "";
    let ligado = false;
    let anterior = 0;
    for (const l of leituras) {
      const v = valor(l);
      if (v == null) {
        ligado = false;
        continue;
      }
      if (tempo(l) - anterior > 3 * HORA) ligado = false;
      d += `${ligado ? "L" : "M"}${x(tempo(l)).toFixed(1)} ${y(v).toFixed(1)}`;
      ligado = true;
      anterior = tempo(l);
    }
    return d;
  }

  // Trechos de falha de sensor: da primeira à última leitura sem valor de uma sequência.
  const falhas: { de: number; ate: number }[] = [];
  leituras.forEach((l, i) => {
    if (valorDe(l, medida) !== null) return;
    const anterior = leituras[i - 1];
    if (anterior && valorDe(anterior, medida) === null && falhas.length) falhas[falhas.length - 1]!.ate = tempo(l);
    else falhas.push({ de: tempo(l), ate: tempo(l) });
  });

  const passo = passoDoTempo(janela);
  const marcas: number[] = [];
  for (let t = Math.ceil((janela.de - FUSO) / passo) * passo + FUSO; t <= janela.ate; t += passo) marcas.push(t);
  const grade: number[] = [];
  for (let v = e.min; v <= e.max; v += e.passo) grade.push(v);

  function aoMover(ev: PointerEvent<SVGSVGElement>) {
    if (!leituras.length) return;
    const caixa = ev.currentTarget.getBoundingClientRect();
    const ms = janela.de + (((ev.clientX - caixa.left) / caixa.width) * L - ME) / (L - ME - 10) * largura;
    let melhor = 0;
    leituras.forEach((l, i) => {
      if (Math.abs(tempo(l) - ms) < Math.abs(tempo(leituras[melhor]!) - ms)) melhor = i;
    });
    setIndice(melhor);
  }

  function aoTeclar(ev: KeyboardEvent) {
    if (!leituras.length || (ev.key !== "ArrowLeft" && ev.key !== "ArrowRight" && ev.key !== "Escape")) return;
    ev.preventDefault();
    if (ev.key === "Escape") return setIndice(null);
    setIndice((atual) => Math.min(Math.max((atual ?? (ev.key === "ArrowLeft" ? leituras.length : -1)) + (ev.key === "ArrowRight" ? 1 : -1), 0), leituras.length - 1));
  }

  const lida = indice !== null ? leituras[indice] : undefined;
  const faixaAtencao = medida === "temperatura" ? [LIMITES.atencaoTemperaturaC, LIMITES.graveTemperaturaC, e.max] : [LIMITES.atencaoUmidadePct, LIMITES.graveUmidadePct, e.min];
  const linhaGrave = medida === "temperatura" ? LIMITES.graveTemperaturaC : LIMITES.graveUmidadePct;
  const linhaAtencao = medida === "temperatura" ? LIMITES.atencaoTemperaturaC : LIMITES.atencaoUmidadePct;

  return (
    <figure className="grafico grafico-historico">
      <p className="grafico-leitura painel-texto-tabela" aria-live="polite">
        {lida
          ? valorDe(lida, medida) === null
            ? `${rotuloDeData(lida.coletada_em)} · sem leitura (falha de sensor)`
            : `${rotuloDeData(lida.coletada_em)} · No refúgio ${formatarNumero(valorDe(lida, medida)!, medida === "umidade" ? 0 : 1)} ${e.unidade}${medida === "temperatura" && lida.temperatura_rua_c != null ? ` · Na rua ${formatarNumero(lida.temperatura_rua_c)} °C` : ""}`
          : "Passe o mouse sobre o gráfico, ou use as setas do teclado, para ver cada leitura."}
      </p>
      <div className="grafico-foco" tabIndex={0} onKeyDown={aoTeclar} aria-label={`Gráfico de ${medida} do refúgio ${nome}; use as setas para percorrer as leituras`}>
        <svg viewBox={`0 0 ${L} ${A}`} role="img" aria-label={`Série de ${medida} em ${e.unidade} do refúgio ${nome}, com ${leituras.length} leituras`} onPointerMove={aoMover} onPointerLeave={() => setIndice(null)}>
          {/* Faixas de Atenção (amarelo) e Grave (vermelho). */}
          <rect x={ME} width={L - ME - 10} y={Math.min(y(faixaAtencao[0]!), y(faixaAtencao[1]!))} height={Math.abs(y(faixaAtencao[0]!) - y(faixaAtencao[1]!))} className="grafico-faixa-atencao" />
          <rect x={ME} width={L - ME - 10} y={Math.min(y(faixaAtencao[1]!), y(faixaAtencao[2]!))} height={Math.abs(y(faixaAtencao[1]!) - y(faixaAtencao[2]!))} className="grafico-faixa-grave" />
          {grade.map((v) => (
            <g key={v}>
              <line x1={ME} x2={L - 10} y1={y(v)} y2={y(v)} className="grafico-grade" />
              <text x={ME - 8} y={y(v) + 4} textAnchor="end" className="grafico-texto">{v}{medida === "umidade" ? "%" : "°"}</text>
            </g>
          ))}
          {marcas.map((t) => (
            <text key={t} x={x(t)} y={A - 8} textAnchor="middle" className="grafico-texto">{rotuloDoEixo(t, passo)}</text>
          ))}
          <line x1={ME} x2={L - 10} y1={y(linhaAtencao)} y2={y(linhaAtencao)} className="grafico-limite grafico-limite-atencao" />
          <line x1={ME} x2={L - 10} y1={y(linhaGrave)} y2={y(linhaGrave)} className="grafico-limite grafico-limite-grave" />
          <text x={L - 14} y={y(linhaGrave) - 5} textAnchor="end" className="grafico-texto grafico-texto-grave">Grave · {linhaGrave}{medida === "umidade" ? "%" : " °C"}</text>
          <text x={L - 14} y={y(linhaAtencao) - 5} textAnchor="end" className="grafico-texto grafico-texto-atencao">Atenção · {linhaAtencao}{medida === "umidade" ? "%" : " °C"}</text>

          {falhas.map((f) => {
            const x0 = x(f.de) - 3;
            const largura = Math.max(x(f.ate) - x(f.de) + 6, 6);
            return (
              <g key={f.de}>
                <rect x={x0} y={MT} width={largura} height={A - MT - MB} className="grafico-lacuna" />
                {largura > 44 ? <text x={x0 + largura / 2} y={MT + 14} textAnchor="middle" className="grafico-texto">SEM LEITURA</text> : null}
              </g>
            );
          })}

          {medida === "temperatura" ? <path d={tracado((l) => l.temperatura_rua_c)} className="grafico-rua" /> : null}
          <path d={tracado((l) => valorDe(l, medida))} className="grafico-refugio" />

          {lida ? (
            <g>
              <line x1={x(tempo(lida))} x2={x(tempo(lida))} y1={MT} y2={A - MB} className="grafico-agora" />
              {valorDe(lida, medida) !== null ? <circle cx={x(tempo(lida))} cy={y(valorDe(lida, medida)!)} r="4.5" className="grafico-ponto" /> : null}
            </g>
          ) : null}
        </svg>
      </div>
      <figcaption className="grafico-legenda painel-texto-tabela">
        <span><i className="traco traco-refugio" />Dentro do refúgio ({e.unidade})</span>
        {medida === "temperatura" ? <span><i className="traco traco-rua" />Na rua (estação da cidade)</span> : null}
        <span><i className="traco traco-atencao" />Limite de Atenção</span>
        <span><i className="traco traco-grave" />Limite de Grave</span>
        <span><i className="traco traco-lacuna" />Sem leitura (falha de sensor)</span>
      </figcaption>
    </figure>
  );
}
