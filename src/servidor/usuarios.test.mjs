import assert from "node:assert/strict";
import { createServer } from "node:http";
import { after, before, test } from "node:test";
import { criarRotas } from "./usuarios.mjs";

const TOKENS = { "token-admin": "auth-admin", "token-consulta": "auth-consulta", "token-inativo": "auth-inativo", "token-sem-cadastro": "auth-sem" };
const PERFIS = { "auth-admin": { id: "usuario-001", perfil: "administracao" }, "auth-consulta": { id: "usuario-002", perfil: "consulta" } }; // inativo e sem cadastro: nulo
let logins;
let linhas;
let apagados;
let falhaNaLinha;
const banco = {
  donoDoToken: async (t) => TOKENS[t] ?? null,
  usuarioAtivo: async (id) => PERFIS[id] ?? null,
  criarLogin: async (email) => (logins.some((l) => l.email === email) ? { erro: "repetido" } : (logins.push({ email, id: `auth-${logins.length}` }), { id: `auth-${logins.length - 1}` })),
  apagarLogin: async (id) => void apagados.push(id),
  inserirUsuario: async (u) => (falhaNaLinha ? { erro: "falha" } : (linhas.push(u), {})),
};
let servidor;
let base;
before(async () => {
  const rotear = criarRotas({ banco, origens: ["http://localhost:5173"] });
  servidor = createServer((q, s) => void rotear(q, s));
  await new Promise((r) => servidor.listen(0, "127.0.0.1", r));
  base = `http://127.0.0.1:${servidor.address().port}`;
});
after(() => servidor.close());
test.beforeEach(() => {
  logins = [];
  linhas = [];
  apagados = [];
  falhaNaLinha = false;
});

const OK = { nome: "Maria Souza", email: "Maria@Exemplo.invalid", perfil: "consulta", senha: "senha-forte-1" };
const chamar = (corpo, token = "token-admin", extra = {}) =>
  fetch(`${base}/api/usuarios`, { method: "POST", headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}), ...extra }, body: JSON.stringify(corpo) });

test("a administração cadastra: cria o login e a linha, com o e-mail em minúsculas e quem cadastrou", async () => {
  const r = await chamar(OK);
  assert.equal(r.status, 201);
  assert.deepEqual(logins.map((l) => l.email), ["maria@exemplo.invalid"]);
  assert.deepEqual(linhas, [{ authId: "auth-0", nome: "Maria Souza", email: "maria@exemplo.invalid", perfil: "consulta", cadastradoPor: "usuario-001" }]);
});

test("sem token, token inválido, consulta, inativo e conta sem cadastro NÃO cadastram", async () => {
  assert.equal((await chamar(OK, null)).status, 401);
  assert.equal((await chamar(OK, "token-falso")).status, 401);
  for (const t of ["token-consulta", "token-inativo", "token-sem-cadastro"]) assert.equal((await chamar(OK, t)).status, 403, t);
  assert.equal(logins.length, 0);
});

test("valida nome, e-mail, perfil e senha (8 a 72 caracteres) antes de criar qualquer coisa", async () => {
  for (const mudanca of [{ nome: "A" }, { email: "sem-arroba" }, { perfil: "root" }, { senha: "curta" }, { senha: "x".repeat(73) }, { nome: 5 }]) {
    assert.equal((await chamar({ ...OK, ...mudanca })).status, 400, JSON.stringify(mudanca));
  }
  assert.equal(logins.length, 0);
});

test("e-mail repetido responde 409 e não deixa login nem linha", async () => {
  await chamar(OK);
  const r = await chamar(OK);
  assert.equal(r.status, 409);
  assert.equal(linhas.length, 1);
});

test("se a linha de usuario falhar, o login criado é apagado (não sobra conta sem cadastro)", async () => {
  falhaNaLinha = true;
  const r = await chamar(OK);
  assert.equal(r.status, 502);
  assert.deepEqual(apagados, ["auth-0"]);
});

test("corpo grande demais ou quebrado é recusado", async () => {
  assert.equal((await chamar({ ...OK, nome: "a".repeat(5000) })).status, 400);
  const r = await fetch(`${base}/api/usuarios`, { method: "POST", headers: { Authorization: "Bearer token-admin" }, body: "{quebrado" });
  assert.equal(r.status, 400);
});

test("só POST; outro caminho dá 404; /saude responde", async () => {
  assert.equal((await fetch(`${base}/api/usuarios`, { headers: { Authorization: "Bearer token-admin" } })).status, 405);
  assert.equal((await fetch(`${base}/api/outra`)).status, 404);
  assert.equal((await fetch(`${base}/saude`)).status, 200);
});

test("CORS: só a origem do painel é liberada; outra origem não recebe a permissão", async () => {
  const ok = await fetch(`${base}/api/usuarios`, { method: "OPTIONS", headers: { Origin: "http://localhost:5173" } });
  assert.equal(ok.status, 204);
  assert.equal(ok.headers.get("access-control-allow-origin"), "http://localhost:5173");
  const mau = await fetch(`${base}/api/usuarios`, { method: "OPTIONS", headers: { Origin: "https://site-malicioso.example" } });
  assert.equal(mau.headers.get("access-control-allow-origin"), null);
});

test("a resposta não devolve senha nem dado do usuário", async () => {
  const r = await chamar(OK);
  assert.deepEqual(await r.json(), { ok: true });
});
