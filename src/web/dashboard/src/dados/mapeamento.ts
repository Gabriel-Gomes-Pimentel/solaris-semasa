/**
 * Das linhas do banco (as visões do dashboard, `src/banco/consultas.sql`) para os tipos do contrato de dados
 * (`@solaris/compartilhado`), que as telas já usam. Sem rede e sem tela: só conversão, para poder ser testada.
 * O banco guarda instantes em UTC; as telas leem a hora do texto, então saem em Brasília (UTC-3, sem horário de verão).
 */
import type { Chamado, Dispositivo, DiaSemana, Funcionamento, Historico, Leitura, Refugio } from "@solaris/compartilhado";

type Linha = Record<string, unknown>;

/** `2026-10-29T17:35:00+00:00` vira `2026-10-29T14:35:00-03:00`. */
export function paraBrasilia(iso: string): string {
  const t = Date.parse(iso);
  return new Date(t - 3 * 3600_000).toISOString().replace(/\.\d{3}Z$/, "-03:00");
}
const instante = (v: unknown) => (typeof v === "string" ? paraBrasilia(v) : null);
const numero = (v: unknown) => (v === null || v === undefined ? null : Number(v));
const hora = (v: unknown) => String(v).slice(0, 5); // "08:00:00" -> "08:00"

export function funcionamentoDe(r: Linha): Funcionamento {
  if (r.funcionamento_24h) return "24h";
  return { dias: (r.dias_funcionamento ?? []) as DiaSemana[], abre: hora(r.abre), fecha: hora(r.fecha) };
}

/** Uma linha de `refugio_painel`. A leitura é a mais recente do dispositivo; sem leitura, `null`. */
export function refugioDe(r: Linha): Refugio {
  const coleta = instante(r.ultima_coleta_em);
  return {
    id: String(r.id),
    nome: String(r.nome),
    tipo: r.tipo as Refugio["tipo"],
    bairro: String(r.bairro),
    latitude: Number(r.latitude),
    longitude: Number(r.longitude),
    funcionamento: funcionamentoDe(r),
    endereco: String(r.endereco),
    responsavel: r.responsavel === null ? undefined : String(r.responsavel),
    comodidades: (r.comodidades ?? []) as string[],
    leitura: coleta
      ? {
          temperatura_c: numero(r.temperatura_c),
          umidade_pct: numero(r.umidade_pct),
          coletada_em: coleta,
          estado_operacional: r.ultima_estado as Leitura["estado_operacional"],
          temperatura_rua_c: numero(r.temperatura_rua_c),
        }
      : null,
  };
}

/** Uma linha de `dispositivo_painel`. `finais` traz o final da chave de cada dispositivo (só a administração lê). */
export function dispositivoDe(r: Linha, finais: Record<string, string>): Dispositivo {
  const id = String(r.id);
  return {
    id,
    refugio_id: String(r.refugio_id),
    nome: String(r.nome),
    localizacao_descritiva: String(r.localizacao_descritiva),
    situacao: r.situacao as Dispositivo["situacao"],
    intervalo_envio_s: Number(r.intervalo_envio_s),
    bateria_pct: numero(r.bateria_pct),
    sinal_wifi_dbm: numero(r.sinal_wifi_dbm),
    firmware: String(r.firmware ?? ""),
    proxima_manutencao: String(r.proxima_manutencao ?? ""),
    chave_final: finais[id] ? `•••• ${finais[id]}` : "sem chave",
  };
}

/** Uma linha de `manutencao_painel`. */
export function chamadoDe(r: Linha): Chamado {
  return {
    id: `#${r.chamado_id}`,
    dispositivo_id: String(r.dispositivo_id),
    componente: String(r.componente),
    diagnostico: String(r.diagnostico),
    aberto_em: paraBrasilia(String(r.aberto_em)),
    prazo: r.prazo === null ? null : String(r.prazo),
    equipe: r.equipe === null ? null : String(r.equipe),
  };
}

/** Linhas de `historico_refugio`, em ordem cronológica, agrupadas por refúgio. */
export function historicoDe(linhas: Linha[]): Historico {
  const h: Historico = {};
  const ordenadas = [...linhas].sort((a, b) => Date.parse(String(a.coletada_em)) - Date.parse(String(b.coletada_em)));
  for (const r of ordenadas) {
    (h[String(r.refugio_id)] ??= []).push({
      temperatura_c: numero(r.temperatura_c),
      umidade_pct: numero(r.umidade_pct),
      coletada_em: paraBrasilia(String(r.coletada_em)),
      estado_operacional: r.estado_operacional as Leitura["estado_operacional"],
      temperatura_rua_c: numero(r.temperatura_rua_c),
    });
  }
  return h;
}
