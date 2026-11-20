/**
 * Teste do broker MQTT de verdade (aedes real e cliente MQTT real, em uma porta local), com o banco trocado por um falso:
 * o que se prova aqui é o comportamento do broker, não o do Supabase (as funções do banco têm os casos de `src/banco/testes`).
 */
import assert from "node:assert/strict";
import { createServer } from "node:net";
import { after, before, test } from "node:test";
import mqtt from "mqtt";
import { criarBroker } from "./mqtt.mjs";

const CHAVES = { "RC-01": "chave-certa-01", "RC-02": "chave-certa-02" };
let revogadas = new Set();
let gravadas = [];
let log = [];
let falhaBanco = false;
let porta;
let servidor;
let broker;
let agora = 1_000_000;

before(async () => {
  broker = await criarBroker({
    verificar: async (id, chave) => CHAVES[id] === chave && !revogadas.has(id),
    registrar: async (id, chave, l) => {
      if (falhaBanco) throw new Error("banco fora");
      if (CHAVES[id] !== chave || revogadas.has(id)) throw Object.assign(new Error("x"), { credencial: true });
      if (gravadas.some((g) => g.id === id && g.l.coletadaEm === l.coletadaEm)) return "duplicada";
      gravadas.push({ id, l });
      return "registrada";
    },
    log: (t) => log.push(t),
    agora: () => agora,
    falhasPorIp: 3,
    mensagensPorMinuto: 5,
  });
  servidor = createServer(broker.handle);
  await new Promise((r) => servidor.listen(0, "127.0.0.1", r));
  porta = servidor.address().port;
});
after(async () => {
  servidor.close();
  await new Promise((r) => broker.close(r));
});

const msg = (o = {}) => JSON.stringify({ id: "RC-01", temperatura_c: 28.6, umidade_pct: 52, coletada_em: "2026-10-29T14:34:00-03:00", estado_operacional: "em_operacao", ...o });
const TOPICO = (id = "RC-01") => `solaris/dispositivos/${id}/leituras`;

/** Conecta e espera o resultado: { c } conectado, ou { erro } recusado. */
function conectar({ usuario = "RC-01", senha = CHAVES["RC-01"], clientId = usuario } = {}) {
  return new Promise((resolve) => {
    const c = mqtt.connect(`mqtt://127.0.0.1:${porta}`, { username: usuario, password: senha, clientId, reconnectPeriod: 0, protocolVersion: 4, connectTimeout: 3000 });
    c.fechado = new Promise((r) => c.once("close", r));
    c.once("connect", () => resolve({ c }));
    c.once("error", (erro) => {
      c.end(true);
      resolve({ erro });
    });
  });
}
const fechou = (c) => c.fechado;
// resolve quando o broker confirma (PUBACK) ou quando derruba a conexão, o que vier primeiro
const publicar = (c, topico, carga, opts = { qos: 1 }) => Promise.race([new Promise((r) => c.publish(topico, carga, opts, (erro) => r({ erro }))), c.fechado.then(() => ({ derrubado: true }))]);
const t = (nome, fn) => test(nome, { timeout: 8000 }, fn);

test.beforeEach(() => {
  revogadas = new Set();
  gravadas = [];
  log = [];
  falhaBanco = false;
  agora += 10 * 60_000; // janelas de limite novas a cada teste
});

t("chave certa conecta e a leitura é gravada; a confirmação só vem depois de gravar", async () => {
  const { c, erro } = await conectar();
  assert.equal(erro, undefined);
  const r = await publicar(c, TOPICO(), msg());
  assert.ok(!r.erro && !r.derrubado, "devia confirmar");
  assert.equal(gravadas.length, 1);
  assert.deepEqual(gravadas[0], { id: "RC-01", l: { coletadaEm: "2026-10-29T14:34:00-03:00", estado: "em_operacao", temperatura: 28.6, umidade: 52 } });
  c.end(true);
});

t("reenvio da mesma leitura não duplica (RN10 e RN20)", async () => {
  const { c } = await conectar();
  await publicar(c, TOPICO(), msg());
  await publicar(c, TOPICO(), msg());
  assert.equal(gravadas.length, 1);
  c.end(true);
});

t("chave errada, dispositivo desconhecido e senha vazia são recusados na conexão", async () => {
  for (const o of [{ senha: "errada" }, { usuario: "RC-77", senha: "x" }, { senha: "" }, { usuario: "admin", senha: "x" }]) {
    const { erro, c } = await conectar(o);
    assert.ok(erro && !c, `devia recusar ${JSON.stringify({ ...o, senha: "…" })}`);
  }
});

t("o client id precisa ser igual ao id do dispositivo", async () => {
  const { erro } = await conectar({ clientId: "outro-cliente" });
  assert.ok(erro);
});

t("chave revogada: a conexão é recusada, e uma conexão aberta é derrubada na próxima mensagem", async () => {
  const { c } = await conectar();
  revogadas.add("RC-01");
  const fim = fechou(c);
  await publicar(c, TOPICO(), msg());
  await fim;
  assert.equal(gravadas.length, 0);
  assert.ok((await conectar()).erro);
});

t("o dispositivo só publica no PRÓPRIO tópico: tópico de outro dispositivo derruba a conexão e nada é gravado", async () => {
  const { c } = await conectar();
  const fim = fechou(c);
  await publicar(c, TOPICO("RC-02"), msg({ id: "RC-02" }));
  await fim;
  assert.equal(gravadas.length, 0);
});

t("conteúdo com o id de outro dispositivo não é gravado (um dispositivo válido não grava como outro)", async () => {
  const { c } = await conectar();
  const fim = fechou(c);
  await publicar(c, TOPICO(), msg({ id: "RC-02" }));
  await fim;
  assert.equal(gravadas.length, 0);
});

t("mensagem inválida (campo extra, valor fora da faixa, JSON quebrado) derruba a conexão sem gravar", async () => {
  for (const carga of [msg({ extra: 1 }), msg({ temperatura_c: 200 }), "{quebrado", "x".repeat(600)]) {
    const { c } = await conectar();
    const fim = fechou(c);
    await publicar(c, TOPICO(), carga);
    await fim;
  }
  assert.equal(gravadas.length, 0);
});

t("retain e QoS 2 são negados", async () => {
  for (const opts of [{ qos: 1, retain: true }, { qos: 2 }]) {
    const { c } = await conectar();
    const fim = fechou(c);
    c.publish(TOPICO(), msg(), opts);
    await fim;
  }
  assert.equal(gravadas.length, 0);
});

t("o dispositivo só pode assinar o próprio tópico de confirmação: curinga e tópico de outro derrubam a conexão", async () => {
  for (const topico of ["#", "solaris/dispositivos/+/confirmacao", "solaris/dispositivos/RC-02/confirmacao", TOPICO()]) {
    const { c } = await conectar();
    const fim = fechou(c);
    c.subscribe(topico);
    await fim;
  }
});

t("assinando o próprio tópico, o dispositivo recebe a confirmação depois que a leitura é gravada (e a duplicada também)", async () => {
  const { c } = await conectar();
  const confirm = "solaris/dispositivos/RC-01/confirmacao";
  const recebidas = [];
  c.on("message", (tp, carga) => recebidas.push({ tp, ...JSON.parse(carga.toString()) }));
  await new Promise((r, j) => c.subscribe(confirm, { qos: 1 }, (e, g) => (e || g?.[0]?.qos === 128 ? j(e ?? new Error("negada")) : r())));
  await publicar(c, TOPICO(), msg());
  await publicar(c, TOPICO(), msg()); // reenvio da mesma leitura
  await new Promise((r) => setTimeout(r, 300));
  assert.deepEqual(recebidas.map((x) => x.situacao), ["registrada", "duplicada"]);
  assert.equal(recebidas[0].tp, confirm);
  assert.equal(recebidas[0].coletada_em, "2026-10-29T14:34:00-03:00");
  c.end(true);
});

t("a confirmação de um dispositivo não chega a outro", async () => {
  const a = (await conectar()).c;
  const b = (await conectar({ usuario: "RC-02", senha: CHAVES["RC-02"] })).c;
  let vazou = 0;
  b.on("message", () => vazou++);
  await new Promise((r) => b.subscribe("solaris/dispositivos/RC-02/confirmacao", r));
  await publicar(a, TOPICO(), msg());
  await new Promise((r) => setTimeout(r, 300));
  assert.equal(vazou, 0);
  a.end(true);
  b.end(true);
});

t("falha do banco: não confirma, derruba a conexão, e o reenvio depois grava uma vez só", async () => {
  falhaBanco = true;
  let { c } = await conectar();
  let fim = fechou(c);
  await publicar(c, TOPICO(), msg());
  await fim;
  assert.equal(gravadas.length, 0);
  falhaBanco = false;
  ({ c } = await conectar());
  await publicar(c, TOPICO(), msg());
  assert.equal(gravadas.length, 1);
  c.end(true);
});

t("tentativas de conexão erradas demais bloqueiam o endereço, mesmo com a chave certa", async () => {
  for (let i = 0; i < 3; i++) assert.ok((await conectar({ senha: "errada" })).erro);
  assert.ok((await conectar()).erro, "a chave certa também é recusada enquanto o limite vale");
});

t("mais mensagens por minuto que o limite derruba a conexão", async () => {
  const { c } = await conectar();
  const fim = fechou(c);
  for (let i = 0; i < 7; i++) c.publish(TOPICO(), msg({ coletada_em: `2026-10-29T14:3${i}:00-03:00` }), { qos: 1 });
  await fim;
  assert.ok(gravadas.length <= 5);
});

t("a chave não aparece no log", async () => {
  const { c } = await conectar();
  await publicar(c, TOPICO(), msg());
  await conectar({ senha: "segredo-que-nao-deve-aparecer" });
  c.end(true);
  assert.ok(log.length > 0);
  assert.ok(!log.join("\n").includes(CHAVES["RC-01"]) && !log.join("\n").includes("segredo-que-nao-deve-aparecer"));
});
