/**
 * Das linhas do banco (as visões do dashboard, `src/banco/consultas.sql`) para os tipos do contrato de dados
 * (`@solaris/compartilhado`), que as telas já usam. Sem rede e sem tela: só conversão, para poder ser testada.
 * O banco guarda instantes em UTC; as telas leem a hora do texto, então saem em Brasília (UTC-3, sem horário de verão).
 */
import { funcionamentoDe, paraBrasilia } from "@solaris/compartilhado";
import type { Chamado, Dispositivo, Historico, Leitura, Refugio } from "@solaris/compartilhado";

export { funcionamentoDe, paraBrasilia }; // as conversões comuns ao app ficam em compartilhado

type Linha = Record<string, unknown>;

const instante = (v: unknown) => (typeof v === "string" ? paraBrasilia(v) : null);
const numero = (v: unknown) => (v === null || v === undefined ? null : Number(v));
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

/**
 * Os 14 dispositivos da carga inicial (RC-01 a RC-14) são simulados: com o banco ligado o painel não os mostra, só o que é real.
 * shortcut: a origem sai do código do dispositivo; com mais placas reais, marcar a origem no banco.
 */
export const CODIGOS_SIMULADOS: readonly string[] = Array.from({ length: 14 }, (_, i) => `RC-${String(i + 1).padStart(2, "0")}`);
export const ehSimulado = (codigo: unknown): boolean => CODIGOS_SIMULADOS.includes(String(codigo));

const MARGEM_MINIMA_MS = 5 * 60_000;

/**
 * A partir de quando reler o histórico: um pouco antes da leitura mais nova já carregada, para pegar a que chegou atrasada.
 * O "agora" do banco limita o ponto de partida, para um relógio adiantado não esconder as outras leituras. `null` = ler tudo.
 * shortcut: leitura gravada com data anterior à margem, ou apagada, só muda ao recarregar a aba; se isso passar a acontecer, filtrar pela chegada (`recebida_em`) na visão.
 */
export function inicioDaReleitura(h: Historico, agora: string, maiorIntervaloS: number): string | null {
  let maisNova = -Infinity;
  for (const lista of Object.values(h)) {
    const ultima = lista.at(-1);
    if (ultima) maisNova = Math.max(maisNova, Date.parse(ultima.coletada_em));
  }
  if (maisNova === -Infinity) return null;
  const margem = Math.max(MARGEM_MINIMA_MS, 2 * maiorIntervaloS * 1000);
  return new Date(Math.min(maisNova, Date.parse(agora)) - margem).toISOString();
}

/**
 * Junta ao histórico as leituras relidas, sem repetir (um refúgio tem um dispositivo só, então o instante identifica a leitura).
 * Só o refúgio com novidade ganha uma lista nova, em ordem cronológica.
 */
export function juntarHistorico(h: Historico, relidas: Historico): void {
  for (const [refugio, lista] of Object.entries(relidas)) {
    const atual = h[refugio] ?? [];
    const vistas = new Set(atual.map((l) => l.coletada_em));
    const novas = lista.filter((l) => !vistas.has(l.coletada_em) && vistas.add(l.coletada_em));
    if (novas.length) h[refugio] = [...atual, ...novas].sort((a, b) => Date.parse(a.coletada_em) - Date.parse(b.coletada_em));
  }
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
