/**
 * Lógica da tela de manutenção (RF019 e RN17), sem nada de tela: chamados com a prioridade, o resumo e a exportação em CSV.
 * A prioridade não vem nos dados: é calculada aqui, e a regra está escrita na tela. A chave do dispositivo nunca entra (RN21).
 */
import { AGORA, chamados, type Chamado } from "@solaris/compartilhado";
import { montarLinhaDispositivo, type LinhaDispositivo } from "../dispositivos/logica.ts";
import { dispositivos } from "@solaris/compartilhado";

export type Prioridade = "alta" | "media" | "baixa";
export const ROTULO_PRIORIDADE: Record<Prioridade, string> = { alta: "Alta", media: "Média", baixa: "Baixa" };

export interface LinhaManutencao {
  chamado: Chamado;
  dispositivo: LinhaDispositivo;
  prioridade: Prioridade;
  /** Texto curto da situação do chamado. */
  situacao: "Em manutenção" | "Aberto, sem responsável" | "Em andamento";
  /** Prazo antes do dia do "agora" simulado. */
  atrasado: boolean;
}

/**
 * Alta: o dispositivo está sem comunicação ou com falha de sensor (e não em manutenção de propósito).
 * Média: bateria abaixo de 20%. Baixa: os demais (manutenção programada, chamado aberto pela gestão).
 */
export function prioridadeDe(l: LinhaDispositivo): Prioridade {
  return l.comProblema ? "alta" : l.bateriaBaixa ? "media" : "baixa";
}

const PESO: Record<Prioridade, number> = { alta: 0, media: 1, baixa: 2 };

export function linhasDeManutencao(agora = AGORA): LinhaManutencao[] {
  const hoje = agora.slice(0, 10);
  const lista: LinhaManutencao[] = [];
  for (const c of chamados) {
    const d = dispositivos.find((x) => x.id === c.dispositivo_id);
    const linha = d ? montarLinhaDispositivo(d, agora) : null;
    if (!linha) continue;
    lista.push({
      chamado: c,
      dispositivo: linha,
      prioridade: prioridadeDe(linha),
      situacao: linha.emManutencao ? "Em manutenção" : c.equipe ? "Em andamento" : "Aberto, sem responsável",
      atrasado: c.prazo !== null && c.prazo < hoje,
    });
  }
  return lista.sort((a, b) => PESO[a.prioridade] - PESO[b.prioridade] || Date.parse(b.chamado.aberto_em) - Date.parse(a.chamado.aberto_em));
}

export interface ResumoManutencao {
  abertos: number;
  semResponsavel: number;
  semPrazo: number;
  atrasados: number;
  altaPrioridade: number;
}

export function resumirManutencao(linhas: LinhaManutencao[]): ResumoManutencao {
  return {
    abertos: linhas.length,
    semResponsavel: linhas.filter((l) => l.chamado.equipe === null).length,
    semPrazo: linhas.filter((l) => l.chamado.prazo === null).length,
    atrasados: linhas.filter((l) => l.atrasado).length,
    altaPrioridade: linhas.filter((l) => l.prioridade === "alta").length,
  };
}

/** Uma célula do CSV: entre aspas, com aspas dobradas; texto que começa com = + - @ ganha um apóstrofo (evita fórmula em planilha). */
function celula(valor: string): string {
  const seguro = /^[=+\-@]/.test(valor) ? `'${valor}` : valor;
  return `"${seguro.replace(/"/g, '""')}"`;
}

/** Relatório de manutenção em CSV (sem a chave do dispositivo e sem dado pessoal). */
export function exportarCsv(linhas: LinhaManutencao[]): string {
  const cabecalho = ["Chamado", "Prioridade", "Refúgio", "Dispositivo", "Componente", "Diagnóstico", "Aberto em", "Prazo", "Equipe", "Situação"];
  const corpo = linhas.map((l) =>
    [
      l.chamado.id,
      ROTULO_PRIORIDADE[l.prioridade],
      l.dispositivo.refugio.nome,
      l.dispositivo.dispositivo.id,
      l.chamado.componente,
      l.chamado.diagnostico,
      l.chamado.aberto_em,
      l.chamado.prazo ?? "Sem prazo",
      l.chamado.equipe ?? "Sem responsável",
      l.situacao,
    ]
      .map(celula)
      .join(";"),
  );
  return [cabecalho.map(celula).join(";"), ...corpo].join("\r\n");
}
