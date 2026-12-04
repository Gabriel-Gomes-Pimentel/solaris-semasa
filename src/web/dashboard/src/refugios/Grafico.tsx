/**
 * Gráfico "Temperatura hoje": refúgio (linha cheia) e rua (tracejada), com as linhas de Atenção e Grave.
 * Leitura sem valor (falha de sensor) abre uma lacuna: o gráfico não liga os pontos nem inventa dado (RN10 e RN17).
 */
import { AGORA, LIMITES, type Leitura } from "@solaris/compartilhado";

const [L, A, MARGEM_E, MARGEM_B] = [640, 220, 40, 24];
const [T_MIN, T_MAX] = [20, 36];

const minutos = (iso: string) => {
  const d = new Date(Date.parse(iso) - 3 * 60 * 60 * 1000);
  return d.getUTCHours() * 60 + d.getUTCMinutes();
};
const x = (min: number) => MARGEM_E + (min / 1440) * (L - MARGEM_E - 8);
const y = (t: number) => 8 + ((T_MAX - Math.min(Math.max(t, T_MIN), T_MAX)) / (T_MAX - T_MIN)) * (A - MARGEM_B - 8);

/** Mais de 3 h sem leitura (placa desligada) também abre lacuna: ligar os dois lados inventaria uma curva que não foi medida. */
const LACUNA_MIN = 180;

/** Monta o traçado, começando um trecho novo (`M`) depois de cada lacuna. */
function tracado(pontos: { min: number; t: number | null | undefined }[]): string {
  let d = "";
  let anterior = false;
  let minAnterior = 0;
  for (const p of pontos) {
    if (p.t == null) {
      anterior = false;
      continue;
    }
    if (p.min - minAnterior > LACUNA_MIN) anterior = false;
    d += `${anterior ? "L" : "M"}${x(p.min).toFixed(1)} ${y(p.t).toFixed(1)}`;
    anterior = true;
    minAnterior = p.min;
  }
  return d;
}

export function Grafico({ leituras, nome }: { leituras: Leitura[]; nome: string }) {
  const pontos = leituras.map((l) => ({ min: minutos(l.coletada_em), refugio: l.temperatura_c, rua: l.temperatura_rua_c }));
  const agora = x(minutos(AGORA));
  return (
    <figure className="grafico">
      <svg viewBox={`0 0 ${L} ${A}`} role="img" aria-label={`Temperatura de hoje no refúgio ${nome} e na rua, das 00h às 24h`}>
        {[20, 24, 28, 32, 36].map((t) => (
          <g key={t}>
            <line x1={MARGEM_E} x2={L - 8} y1={y(t)} y2={y(t)} className="grafico-grade" />
            <text x={MARGEM_E - 6} y={y(t) + 4} textAnchor="end" className="grafico-texto">{t}°</text>
          </g>
        ))}
        {[0, 4, 8, 12, 16, 20, 24].map((h) => (
          <text key={h} x={x(h * 60)} y={A - 6} textAnchor="middle" className="grafico-texto">{String(h).padStart(2, "0")}h</text>
        ))}
        <line x1={MARGEM_E} x2={L - 8} y1={y(LIMITES.atencaoTemperaturaC)} y2={y(LIMITES.atencaoTemperaturaC)} className="grafico-limite grafico-limite-atencao" />
        <line x1={MARGEM_E} x2={L - 8} y1={y(LIMITES.graveTemperaturaC)} y2={y(LIMITES.graveTemperaturaC)} className="grafico-limite grafico-limite-grave" />
        <line x1={agora} x2={agora} y1={8} y2={A - MARGEM_B} className="grafico-agora" />
        <path d={tracado(pontos.map((p) => ({ min: p.min, t: p.rua })))} className="grafico-rua" />
        <path d={tracado(pontos.map((p) => ({ min: p.min, t: p.refugio })))} className="grafico-refugio" />
      </svg>
      <figcaption className="grafico-legenda painel-texto-tabela">
        <span><i className="traco traco-refugio" />No refúgio</span>
        <span><i className="traco traco-rua" />Na rua (estação da cidade)</span>
        <span><i className="traco traco-atencao" />Atenção ({LIMITES.atencaoTemperaturaC} °C)</span>
        <span><i className="traco traco-grave" />Grave ({LIMITES.graveTemperaturaC} °C)</span>
      </figcaption>
    </figure>
  );
}
