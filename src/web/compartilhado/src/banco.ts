/**
 * Conversões das linhas do banco (Supabase) para o contrato de dados, usadas pelo dashboard e pelo app.
 * Só conversão: sem rede e sem tela, para poder ser testada.
 */
import type { DiaSemana, Funcionamento } from "./tipos.ts";

/** O banco guarda instantes em UTC; as telas leem a hora do texto, então saem em Brasília (UTC-3, sem horário de verão). */
export function paraBrasilia(iso: string): string {
  const t = Date.parse(iso);
  return new Date(t - 3 * 3600_000).toISOString().replace(/\.\d{3}Z$/, "-03:00");
}

/** `funcionamento_24h`, `dias_funcionamento`, `abre` e `fecha` do banco viram o `Funcionamento` do contrato. */
export function funcionamentoDe(r: Record<string, unknown>): Funcionamento {
  if (r.funcionamento_24h) return "24h";
  const hora = (v: unknown) => String(v).slice(0, 5); // "08:00:00" -> "08:00"
  return { dias: (r.dias_funcionamento ?? []) as DiaSemana[], abre: hora(r.abre), fecha: hora(r.fecha) };
}
