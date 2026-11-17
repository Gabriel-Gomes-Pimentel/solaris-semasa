import assert from "node:assert/strict";
import { test } from "node:test";
import { lerMensagem } from "./leitura.mjs";

const boa = { id: "RC-01", temperatura_c: 28.6, umidade_pct: 52, coletada_em: "2026-10-29T14:34:00-03:00", estado_operacional: "em_operacao" };
const ler = (o, id = "RC-01") => lerMensagem(Buffer.from(typeof o === "string" ? o : JSON.stringify(o)), id);
const motivo = (o, id) => {
  const r = ler(o, id);
  assert.equal(r.ok, false);
  return r.motivo;
};

test("aceita a mensagem do RF013 e devolve a leitura pronta para o banco", () => {
  const r = ler(boa);
  assert.deepEqual(r, { ok: true, leitura: { coletadaEm: boa.coletada_em, estado: "em_operacao", temperatura: 28.6, umidade: 52 } });
});

test("falha de sensor com temperatura e umidade nulas é aceita (RN08 e RN09)", () => {
  assert.equal(ler({ ...boa, estado_operacional: "falha_sensor", temperatura_c: null, umidade_pct: null }).ok, true);
});

test("falha de sensor com valor, ou em operação sem valor, é recusada", () => {
  assert.equal(motivo({ ...boa, estado_operacional: "falha_sensor" }), "falha_com_valor");
  assert.equal(motivo({ ...boa, temperatura_c: null }), "valores");
});

test("recusa valor fora da faixa, texto no lugar de número e NaN (RN01 e RN16)", () => {
  assert.equal(motivo({ ...boa, temperatura_c: 81 }), "valores");
  assert.equal(motivo({ ...boa, temperatura_c: -41 }), "valores");
  assert.equal(motivo({ ...boa, umidade_pct: 101 }), "valores");
  assert.equal(motivo({ ...boa, umidade_pct: "50" }), "valores");
  assert.equal(motivo('{"id":"RC-01","temperatura_c":1e999,"umidade_pct":50,"coletada_em":"2026-10-29T14:34:00-03:00","estado_operacional":"em_operacao"}'), "valores");
});

test("o id do conteúdo precisa ser o da conexão: um dispositivo não grava como outro (RF012)", () => {
  assert.equal(motivo({ ...boa, id: "RC-02" }), "id_diferente_da_conexao");
  assert.equal(motivo(boa, "RC-02"), "id_diferente_da_conexao");
});

test("exige exatamente os cinco campos, sem sobra nem falta", () => {
  assert.equal(motivo({ ...boa, extra: 1 }), "campos");
  const { umidade_pct, ...sem } = boa;
  assert.equal(motivo(sem), "campos");
});

test("a data tem de ser ISO 8601 com fuso", () => {
  assert.equal(motivo({ ...boa, coletada_em: "2026-10-29T14:34:00" }), "coletada_em"); // sem fuso
  assert.equal(motivo({ ...boa, coletada_em: "29/10/2026 14:34" }), "coletada_em");
  assert.equal(motivo({ ...boa, coletada_em: "2026-13-45T99:99:99Z" }), "coletada_em");
  assert.equal(motivo({ ...boa, coletada_em: 1761759240 }), "coletada_em");
  assert.equal(ler({ ...boa, coletada_em: "2026-10-29T17:34:00Z" }).ok, true);
});

test("estado desconhecido, não-objeto, JSON quebrado, vazio e grande demais são recusados", () => {
  assert.equal(motivo({ ...boa, estado_operacional: "ligado" }), "estado");
  assert.equal(motivo("[]"), "formato");
  assert.equal(motivo("null"), "formato");
  assert.equal(motivo("{oops"), "json");
  assert.equal(motivo(""), "tamanho");
  assert.equal(motivo(JSON.stringify({ ...boa, id: "RC-01", x: "a".repeat(600) })), "tamanho");
  assert.equal(lerMensagem("texto", "RC-01").ok, false); // não é Buffer
});
