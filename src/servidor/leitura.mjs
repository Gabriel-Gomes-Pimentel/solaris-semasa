/**
 * Validação da mensagem que o dispositivo publica (RF013 e RNF06). Sem rede: só confere o que chegou.
 * A mensagem é um objeto JSON com EXATAMENTE cinco campos; qualquer campo a mais ou a menos é recusado.
 * O dispositivo se identifica pela conexão (usuário e senha do MQTT), e o `id` do conteúdo tem de ser o mesmo da conexão:
 * assim um dispositivo válido não consegue gravar como outro (RF012).
 */

export const TAMANHO_MAXIMO_BYTES = 512;
export const TOPICO = (id) => `solaris/dispositivos/${id}/leituras`;
/** Tópico que o dispositivo ASSINA: o servidor avisa aqui que a leitura foi gravada. */
export const TOPICO_CONFIRMACAO = (id) => `solaris/dispositivos/${id}/confirmacao`;
export const ID_DE_DISPOSITIVO = /^RC-\d{2}$/;

const CAMPOS = ["id", "temperatura_c", "umidade_pct", "coletada_em", "estado_operacional"];
// ISO 8601 com fuso, como 2026-10-29T14:34:00-03:00 ou ...Z (o RF013 pede o fuso)
const ISO_COM_FUSO = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{1,3})?(Z|[+-]\d{2}:\d{2})$/;

const numeroEntre = (v, min, max) => typeof v === "number" && Number.isFinite(v) && v >= min && v <= max;

/** Devolve `{ ok: true, leitura }` (pronta para o banco) ou `{ ok: false, motivo }` (texto só para o log; nunca vai ao dispositivo). */
export function lerMensagem(carga, idDaConexao) {
  if (!Buffer.isBuffer(carga) || carga.length === 0 || carga.length > TAMANHO_MAXIMO_BYTES) return { ok: false, motivo: "tamanho" };
  let m;
  try {
    m = JSON.parse(carga.toString("utf8"));
  } catch {
    return { ok: false, motivo: "json" };
  }
  if (m === null || typeof m !== "object" || Array.isArray(m)) return { ok: false, motivo: "formato" };
  const chaves = Object.keys(m);
  if (chaves.length !== CAMPOS.length || !CAMPOS.every((c) => chaves.includes(c))) return { ok: false, motivo: "campos" };
  if (m.id !== idDaConexao) return { ok: false, motivo: "id_diferente_da_conexao" };
  if (typeof m.coletada_em !== "string" || !ISO_COM_FUSO.test(m.coletada_em) || Number.isNaN(Date.parse(m.coletada_em))) return { ok: false, motivo: "coletada_em" };
  if (m.estado_operacional === "em_operacao") {
    if (!numeroEntre(m.temperatura_c, -40, 80) || !numeroEntre(m.umidade_pct, 0, 100)) return { ok: false, motivo: "valores" }; // RN01 e RN16
  } else if (m.estado_operacional === "falha_sensor") {
    if (m.temperatura_c !== null || m.umidade_pct !== null) return { ok: false, motivo: "falha_com_valor" }; // RN08 e RN09
  } else {
    return { ok: false, motivo: "estado" };
  }
  return {
    ok: true,
    leitura: { coletadaEm: m.coletada_em, estado: m.estado_operacional, temperatura: m.temperatura_c, umidade: m.umidade_pct },
  };
}
