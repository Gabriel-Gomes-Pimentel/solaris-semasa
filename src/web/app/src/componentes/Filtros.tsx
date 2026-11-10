/**
 * Filtros da lista (Figma A1, card #70, CR03): "Funcionando agora" (abertos agora, ligado ao abrir) e o tipo do refúgio.
 * "Ao ar livre" e "Local fechado" se excluem; tocar de novo no filtro ativo desfaz. Os filtros mudam
 * a lista e o mapa.
 */
import { LEGENDA_CALOR, type FiltrosRefugio, type TipoRefugio } from "@solaris/compartilhado";

interface PropsFiltros {
  filtros: FiltrosRefugio;
  aoMudar: (filtros: FiltrosRefugio) => void;
  /** Mapa de calor ligado (o mesmo do dashboard): pinta a temperatura no mapa. */
  calor?: boolean;
  aoMudarCalor?: (ligado: boolean) => void;
}

const TIPOS: { tipo: TipoRefugio; rotulo: string }[] = [
  { tipo: "aberto", rotulo: "Ao ar livre" },
  { tipo: "fechado", rotulo: "Local fechado" },
];

export function Filtros({ filtros, aoMudar, calor = false, aoMudarCalor }: PropsFiltros) {
  return (
    <div className="filtros" role="group" aria-label="Filtros e mapa de calor">
      <button
        type="button"
        className="filtro app-texto-apoio-forte"
        aria-pressed={filtros.abertos}
        onClick={() => aoMudar({ ...filtros, abertos: !filtros.abertos })}
      >
        Funcionando agora
      </button>
      {TIPOS.map(({ tipo, rotulo }) => (
        <button
          key={tipo}
          type="button"
          className="filtro app-texto-apoio-forte"
          aria-pressed={filtros.tipo === tipo}
          onClick={() => aoMudar({ ...filtros, tipo: filtros.tipo === tipo ? null : tipo })}
        >
          {rotulo}
        </button>
      ))}
      {aoMudarCalor && (
        <button
          type="button"
          className="filtro app-texto-apoio-forte"
          aria-pressed={calor}
          onClick={() => aoMudarCalor(!calor)}
        >
          Mapa de calor
        </button>
      )}
      {calor && (
        <div className="calor-legenda app-texto-apoio-pequeno">
          <span className="calor-barra" aria-hidden="true" />
          <span>{LEGENDA_CALOR.fresco}</span>
          <span>{LEGENDA_CALOR.atencao}</span>
          <span>{LEGENDA_CALOR.grave}</span>
          <p className="apoio">{LEGENDA_CALOR.nota}</p>
        </div>
      )}
    </div>
  );
}
