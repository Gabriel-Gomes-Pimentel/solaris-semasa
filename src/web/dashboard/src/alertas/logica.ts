/**
 * Alertas do sino: os chamados que o servidor abre sozinho (card #256). A lista é a mesma para todos; "lido" é de cada pessoa.
 */
import { ehSimulado, paraBrasilia } from "../dados/mapeamento.ts";

type Linha = Record<string, unknown>;

/** Começo do diagnóstico dos chamados do servidor (`MARCA_AUTOMATICA`, em `src/servidor/alerta.mjs`). */
export const MARCA_AUTOMATICA = "Alerta automático";

export interface Alerta {
  id: number;
  dispositivo: string;
  refugioId: string | null;
  refugio: string;
  componente: string;
  texto: string;
  /** Horário de Brasília. */
  abertoEm: string;
  resolvido: boolean;
  lido: boolean;
}

export function montarAlertas(
  chamados: Linha[],
  lidos: Linha[],
  dispositivos: { id: string; refugio_id: string }[],
  refugios: { id: string; nome: string }[],
): Alerta[] {
  const jaLidos = new Set(lidos.map((l) => Number(l.chamado_id)));
  return chamados
    .filter((c) => !ehSimulado(String(c.dispositivo_id)))
    .map((c) => {
      const dispositivo = String(c.dispositivo_id);
      const refugio = refugios.find((r) => r.id === dispositivos.find((d) => d.id === dispositivo)?.refugio_id);
      const texto = String(c.diagnostico).replace(`${MARCA_AUTOMATICA}: `, "");
      return {
        id: Number(c.id),
        dispositivo,
        refugioId: refugio?.id ?? null,
        refugio: refugio?.nome ?? dispositivo,
        componente: String(c.componente),
        texto: texto.charAt(0).toUpperCase() + texto.slice(1),
        abertoEm: paraBrasilia(String(c.aberto_em)),
        resolvido: c.encerrado_em != null,
        lido: jaLidos.has(Number(c.id)),
      };
    });
}
