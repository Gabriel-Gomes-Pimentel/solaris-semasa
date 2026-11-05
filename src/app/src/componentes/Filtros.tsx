/**
 * Filtros da lista (Figma A1, card #70, CR03): "Abertos" (abertos agora) e o tipo do refúgio.
 * "Ao ar livre" e "Local fechado" se excluem; tocar de novo no filtro ativo desfaz. Os filtros mudam
 * a lista e o mapa.
 */
import type { FiltrosRefugio, TipoRefugio } from "@solaris/compartilhado";

interface PropsFiltros {
  filtros: FiltrosRefugio;
  aoMudar: (filtros: FiltrosRefugio) => void;
}

const TIPOS: { tipo: TipoRefugio; rotulo: string }[] = [
  { tipo: "aberto", rotulo: "Ao ar livre" },
  { tipo: "fechado", rotulo: "Local fechado" },
];

export function Filtros({ filtros, aoMudar }: PropsFiltros) {
  return (
    <div className="filtros" role="group" aria-label="Filtros dos refúgios">
      <button
        type="button"
        className="filtro app-texto-apoio-forte"
        aria-pressed={filtros.abertos}
        onClick={() => aoMudar({ ...filtros, abertos: !filtros.abertos })}
      >
        Abertos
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
    </div>
  );
}
