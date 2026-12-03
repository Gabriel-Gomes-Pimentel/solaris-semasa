/**
 * As cores da maquete, tiradas da logo: o papel esverdeado, os verdes dos parques, as construções em creme e o âmbar do
 * sol na manhã. Uma paleta por tema (claro e escuro) e por hora do dia.
 */
export type PeriodoDoDia = "dia" | "manha" | "noite";

export interface Paleta {
  chao: string;
  parque: string;
  mato: string;
  agua: string;
  rua: string;
  nomeDaRua: string;
  predio: string;
  sombra: string;
  luz: string;
  ceu: string;
  horizonte: string;
  /** O que fica fora de Santo André. */
  fora: string;
  limite: string;
  /** As três peças verdes da logo no chão de cada refúgio. */
  logo: [copa: string, folha: string, colina: string];
}

const CLARO: Paleta = {
  chao: "#e4ebdd", parque: "#a6cda2", mato: "#bbd8b3", agua: "#9ccac2", rua: "#fcfbf4", nomeDaRua: "#33503e", predio: "#f7f2e4",
  sombra: "#17402b", luz: "#fff6e6", ceu: "#b9ddd2", horizonte: "#f7ecd2", fora: "#f1f6ed", limite: "#17402b", logo: ["#0b5f36", "#127a47", "#2c9c63"],
};

const ESCURO: Paleta = {
  chao: "#142319", parque: "#1f4a32", mato: "#1b3d2a", agua: "#113a41", rua: "#31493b", nomeDaRua: "#b4d2bd", predio: "#2a4637",
  sombra: "#000000", luz: "#e2f1e6", ceu: "#0f2b2b", horizonte: "#31503b", fora: "#0a120d", limite: "#f2b540", logo: ["#2f9a63", "#45b377", "#7ddba6"],
};

const HORAS: Record<"claro" | "escuro", Record<PeriodoDoDia, Partial<Paleta>>> = {
  claro: {
    dia: {},
    manha: { chao: "#e9e6d6", predio: "#f9ebd3", luz: "#ffd7a0", ceu: "#cfdccb", horizonte: "#ffd89c" },
    noite: { chao: "#b4c2bb", parque: "#86ab8c", mato: "#95b69a", agua: "#7ea9ab", rua: "#dbe2de", predio: "#ccd7d4", luz: "#c3d2ff", ceu: "#4f6479", horizonte: "#98a8b2", fora: "#d6dce6" },
  },
  escuro: {
    dia: {},
    manha: { predio: "#3a4a32", luz: "#ffd194", ceu: "#1f302a", horizonte: "#6b4e2a" },
    noite: { chao: "#0e1a17", parque: "#14342a", mato: "#122c24", agua: "#0c2a35", rua: "#22362f", predio: "#1c302f", luz: "#9fb6ff", ceu: "#050d15", horizonte: "#15303b", fora: "#060b0a" },
  },
};

export const paletaDe = (escuro: boolean, periodo: PeriodoDoDia): Paleta => ({
  ...(escuro ? ESCURO : CLARO),
  ...HORAS[escuro ? "escuro" : "claro"][periodo],
});
