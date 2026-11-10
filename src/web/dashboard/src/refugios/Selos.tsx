/** Selos de nível e de status do dispositivo: sempre cor + palavra + ícone (o nível nunca depende só da cor). */
import { ROTULO_NIVEL, ROTULO_STATUS, type Nivel, type StatusDispositivo } from "@solaris/compartilhado";

/** Ícone do nível: círculo com "!" (grave), triângulo (atenção), círculo com visto (confortável) ou traço (sem nível). */
export function IconeNivel({ nivel }: { nivel: Nivel | null }) {
  const traco = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  return (
    <svg className="icone-selo" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
      {nivel === "grave" ? (
        <>
          <circle cx="8" cy="8" r="6.2" {...traco} />
          <path d="M8 4.8v3.6M8 11v.1" {...traco} />
        </>
      ) : nivel === "atencao" ? (
        <>
          <path d="M8 2.2 14.2 13H1.8L8 2.2Z" {...traco} />
          <path d="M8 6.6v3M8 11.4v.1" {...traco} />
        </>
      ) : nivel === "confortavel" ? (
        <>
          <circle cx="8" cy="8" r="6.2" {...traco} />
          <path d="m5.2 8.2 2 2 3.6-4" {...traco} />
        </>
      ) : (
        <>
          <circle cx="8" cy="8" r="6.2" {...traco} />
          <path d="M5.4 8h5.2" {...traco} />
        </>
      )}
    </svg>
  );
}

/** Selo do nível; sem nível (sem leitura atual) mostra "Sem nível". */
export function SeloNivel({ nivel }: { nivel: Nivel | null }) {
  return (
    <span className={`selo selo-${nivel ?? "sem-nivel"}`}>
      <IconeNivel nivel={nivel} />
      {nivel ? ROTULO_NIVEL[nivel] : "Sem nível"}
    </span>
  );
}

/** Selo do status do dispositivo (RN11). */
export function SeloStatus({ status }: { status: StatusDispositivo }) {
  return <span className={`selo selo-status-${status}`}>{ROTULO_STATUS[status]}</span>;
}

/** Aviso das telas que mostram nível de calor: o dashboard não é alerta oficial (RN06). */
export function AvisoOficial() {
  return <p className="aviso-oficial painel-texto-tabela apoio">Não é alerta oficial. Alertas: Defesa Civil.</p>;
}
