/**
 * Ingestão de ponta a ponta contra o BANCO REAL: o servidor de verdade (`servidor.mjs`), um cliente MQTT de verdade e o Supabase.
 * Cria um refúgio e um dispositivo de TESTE (RC-96), gera a chave de verdade, publica leituras e confere no banco o que entrou e o que não entrou.
 * No fim APAGA só o que ESTA execução criou (guarda os próprios ids; nunca apaga por id fixo). A chave nunca é impressa. Sem TLS: só serve para a sua máquina.
 * Cria dados de verdade no banco, então só roda com SOLARIS_E2E_BANCO_DE_TESTE=sim (a pessoa declara que o banco do .env é de teste, não o compartilhado),
 * e aborta sem tocar em nada se RC-96 ou RC-95 já existirem.
 *   cd src/servidor && SOLARIS_E2E_BANCO_DE_TESTE=sim node --env-file=../banco/.env servidor.e2e.mjs        (o .env de src/banco tem a chave secreta)
 */
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { after, before, test } from "node:test";
import { createClient } from "@supabase/supabase-js";
import mqtt from "mqtt";

const URL_SB = process.env.VITE_SUPABASE_URL;
const SECRETA = process.env.SUPABASE_SECRET_KEY;
assert.ok(URL_SB && SECRETA, "falta o .env de src/banco");
assert.equal(process.env.SOLARIS_E2E_BANCO_DE_TESTE, "sim", "recusado: este teste cria e apaga dados no banco do .env. Rode só num banco de TESTE isolado e declare isso com SOLARIS_E2E_BANCO_DE_TESTE=sim");
const PORTA = 18883;
const sb = createClient(URL_SB, SECRETA, { auth: { persistSession: false } });
const ID = "RC-96";
const OUTRO = "RC-95"; // segundo dispositivo de teste, para provar que a chave de um não vale para o outro
let servidor;
let refugioId;
let refugioOutro;
const criados = { dispositivos: [], refugios: [] }; // só o que esta execução confirmou ter criado; é só isso que o `after` apaga
let chave;
const topico = (id = ID) => `solaris/dispositivos/${id}/leituras`;
const quando = (seg) => new Date(Date.now() + seg * 1000).toISOString();
const msg = (o = {}) => JSON.stringify({ id: ID, temperatura_c: 27.4, umidade_pct: 61, coletada_em: quando(-60), estado_operacional: "em_operacao", ...o });
const leituras = async () => (await sb.from("leitura").select("*").eq("dispositivo_id", ID)).data ?? [];

function conectar(senha, usuario = ID) {
  return new Promise((resolve) => {
    const c = mqtt.connect(`mqtt://127.0.0.1:${PORTA}`, { username: usuario, password: senha, clientId: usuario, reconnectPeriod: 0, connectTimeout: 4000 });
    c.fechado = new Promise((r) => c.once("close", r));
    c.once("connect", () => resolve({ c }));
    c.once("error", () => {
      c.end(true);
      resolve({ erro: true });
    });
  });
}
const publicar = (c, t, carga) => Promise.race([new Promise((r) => c.publish(t, carga, { qos: 1 }, (e) => r({ ok: !e }))), c.fechado.then(() => ({ derrubado: true }))]);

before(async () => {
  const existentes = await sb.from("dispositivo").select("id").in("id", [ID, OUTRO]);
  assert.ifError(existentes.error);
  assert.equal(existentes.data.length, 0, `${ID} ou ${OUTRO} já existe neste banco: nada foi criado nem será apagado`);
  const { data: bairro } = await sb.from("bairro").select("id").limit(1).single();
  const { data: r, error } = await sb.from("refugio").insert({ nome: `Teste de ingestão ${Date.now()}`, tipo: "aberto", bairro_id: bairro.id, endereco: "Rua de Teste", latitude: -23.66, longitude: -46.53 }).select("id").single();
  assert.ifError(error);
  refugioId = r.id;
  criados.refugios.push(r.id);
  const d = await sb.from("dispositivo").insert({ id: ID, refugio_id: refugioId, nome: "Dispositivo de teste", localizacao_descritiva: "teste", situacao: "ativo", intervalo_envio_s: 60 });
  assert.ifError(d.error);
  criados.dispositivos.push(ID);
  const r2 = await sb.from("refugio").insert({ nome: `Teste de ingestão B ${Date.now()}`, tipo: "aberto", bairro_id: bairro.id, endereco: "Rua de Teste", latitude: -23.67, longitude: -46.54 }).select("id").single();
  assert.ifError(r2.error);
  refugioOutro = r2.data.id;
  criados.refugios.push(r2.data.id);
  const d2 = await sb.from("dispositivo").insert({ id: OUTRO, refugio_id: refugioOutro, nome: "Dispositivo de teste B", localizacao_descritiva: "teste", situacao: "ativo", intervalo_envio_s: 60 });
  assert.ifError(d2.error);
  criados.dispositivos.push(OUTRO);
  const k = await sb.rpc("gerar_chave_dispositivo", { p_dispositivo_id: ID });
  assert.ifError(k.error);
  chave = k.data;
  servidor = spawn(process.execPath, [new URL("./servidor.mjs", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")], {
    env: { ...process.env, SUPABASE_URL: URL_SB, SUPABASE_SECRET_KEY: SECRETA, MQTT_PORTA: String(PORTA), HTTP_PORTA: "13000", ACEITA_SEM_TLS: "sim" },
    stdio: "ignore",
  });
  for (let i = 0; i < 60; i++) {
    const { c } = await conectar("x", "RC-00");
    if (c) c.end(true);
    if (await fetch("http://127.0.0.1:13000/saude").then((x) => x.ok, () => false)) return;
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error("o servidor não subiu");
});

after(async () => {
  servidor?.kill();
  if (criados.dispositivos.length) {
    await sb.from("leitura").delete().in("dispositivo_id", criados.dispositivos);
    await sb.from("dispositivo").delete().in("id", criados.dispositivos);
  }
  for (const id of criados.refugios) await sb.from("refugio").delete().eq("id", id);
});

test("chave de verdade: a leitura entra no banco e o reenvio não duplica", async () => {
  const { c, erro } = await conectar(chave);
  assert.ok(!erro, "devia conectar");
  const coleta = quando(-120);
  assert.equal((await publicar(c, topico(), msg({ coletada_em: coleta }))).ok, true);
  assert.equal((await publicar(c, topico(), msg({ coletada_em: coleta }))).ok, true); // reenvio
  const l = await leituras();
  assert.equal(l.length, 1);
  assert.equal(Number(l[0].temperatura_c), 27.4);
  assert.equal(l[0].estado_operacional, "em_operacao");
  c.end(true);
});

test("falha de sensor entra com valores nulos (nunca como medição)", async () => {
  const { c } = await conectar(chave);
  const r = await publicar(c, topico(), msg({ coletada_em: quando(-30), estado_operacional: "falha_sensor", temperatura_c: null, umidade_pct: null }));
  assert.equal(r.ok, true);
  const f = (await leituras()).find((x) => x.estado_operacional === "falha_sensor");
  assert.ok(f && f.temperatura_c === null && f.umidade_pct === null);
  c.end(true);
});

test("chave errada, e chave de OUTRO dispositivo, não conectam", async () => {
  assert.ok((await conectar("chave-errada")).erro);
  const outra = await sb.rpc("gerar_chave_dispositivo", { p_dispositivo_id: OUTRO });
  assert.ok((await conectar(outra.data)).erro, "a chave do RC-95 não vale para o RC-96 (nem como usuário RC-96)");
  assert.ok(!(await conectar(outra.data, OUTRO)).erro, "mas vale para o próprio RC-95");
});

test("o dispositivo não grava no tópico ou com o id de outro: a conexão cai e nada entra", async () => {
  const antes = (await leituras()).length;
  let { c } = await conectar(chave);
  let r = await publicar(c, topico(OUTRO), msg({ id: OUTRO }));
  assert.ok(r.derrubado);
  ({ c } = await conectar(chave));
  r = await publicar(c, topico(), msg({ id: OUTRO, coletada_em: quando(-10) }));
  assert.ok(r.derrubado);
  assert.equal((await leituras()).length, antes);
});

test("data no futuro é descartada pelo banco e nada entra", async () => {
  const antes = (await leituras()).length;
  const { c } = await conectar(chave);
  await publicar(c, topico(), msg({ coletada_em: quando(3600) })); // confirmada e descartada: reenviar não adiantaria
  assert.equal((await leituras()).length, antes);
  c.end(true);
});

test("chave REVOGADA: a conexão é recusada e uma conexão aberta é derrubada na próxima leitura", async () => {
  const { c } = await conectar(chave);
  await sb.rpc("revogar_chave_dispositivo", { p_dispositivo_id: ID });
  const antes = (await leituras()).length;
  const r = await publicar(c, topico(), msg({ coletada_em: quando(-5) }));
  assert.ok(r.derrubado);
  assert.equal((await leituras()).length, antes);
  assert.ok((await conectar(chave)).erro);
});

test("chave ROTACIONADA: a nova vale, a antiga não", async () => {
  const velha = chave;
  chave = (await sb.rpc("gerar_chave_dispositivo", { p_dispositivo_id: ID })).data;
  assert.ok((await conectar(velha)).erro);
  const { c, erro } = await conectar(chave);
  assert.ok(!erro);
  c.end(true);
});
