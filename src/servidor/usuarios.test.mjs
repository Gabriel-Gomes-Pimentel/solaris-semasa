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
let contas;
let loginsAlterados;
let falhaNoLogin;
let falhaAoApagar;
const banco = {
  donoDoToken: async (t) => TOKENS[t] ?? null,
  usuarioAtivo: async (id) => PERFIS[id] ?? null,
  criarLogin: async (email) => (logins.some((l) => l.email === email) ? { erro: "repetido" } : (logins.push({ email, id: `auth-${logins.length}` }), { id: `auth-${logins.length - 1}` })),
  apagarLogin: async (id) => {
    if (falhaAoApagar) throw new Error("fora do ar");
    apagados.push(id);
  },
  inserirUsuario: async (u) => (falhaNaLinha ? { erro: "falha" } : (linhas.push(u), {})),
  buscarUsuario: async (id) => (contas[id] ? { ...contas[id] } : null),
  atualizarUsuario: async (id, campos, perfilLido) => {
    if (contas[id].perfil !== perfilLido) return { erro: "falha" };
    if (Object.values(contas).some((c) => c.id !== id && c.email === campos.email)) return { erro: "repetido" };
    Object.assign(contas[id], campos);
    return {};
  },
  apagarUsuario: async (id) => (id === "usuario-004" ? { erro: "vinculado" } : (delete contas[id], {})), // a 004 cadastrou outras
  trocarEmailDoLogin: async (id, email) => (falhaNoLogin ? { erro: falhaNoLogin } : (loginsAlterados.push([id, email]), {})),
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
  loginsAlterados = [];
  falhaNoLogin = null;
  falhaAoApagar = false;
  const conta = (n, perfil, authId = `auth-${n}`) => ({ id: `usuario-00${n}`, authId, nome: `Pessoa ${n}`, email: `p${n}@exemplo.invalid`, perfil });
  contas = Object.fromEntries([conta(1, "administracao"), conta(2, "consulta"), conta(3, "administracao"), conta(4, "consulta"), conta(5, "consulta", null)].map((c) => [c.id, c]));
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

const mexer = (metodo, id, corpo, token = "token-admin") =>
  fetch(`${base}/api/usuarios/${id}`, { method: metodo, headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) }, body: corpo && JSON.stringify(corpo) });
const dados = (n, mudanca = {}) => ({ nome: `Pessoa ${n}`, email: `p${n}@exemplo.invalid`, perfil: contas[`usuario-00${n}`].perfil, ...mudanca });

test("só a administração edita e exclui", async () => {
  for (const metodo of ["PATCH", "DELETE"]) {
    assert.equal((await mexer(metodo, "usuario-002", undefined, null)).status, 401, metodo);
    for (const t of ["token-consulta", "token-inativo", "token-sem-cadastro"]) assert.equal((await mexer(metodo, "usuario-002", undefined, t)).status, 403, `${metodo} ${t}`);
  }
  assert.equal(Object.keys(contas).length, 5);
});

test("exclui conta de consulta, com o login quando há um", async () => {
  assert.equal((await mexer("DELETE", "usuario-002")).status, 200);
  assert.equal((await mexer("DELETE", "usuario-005")).status, 200);
  assert.deepEqual(apagados, ["auth-2"]);
  assert.deepEqual(Object.keys(contas), ["usuario-001", "usuario-003", "usuario-004"]);
});

test("não exclui conta de administração nem a própria", async () => {
  assert.equal((await mexer("DELETE", "usuario-003")).status, 403);
  assert.equal((await mexer("DELETE", "usuario-001")).status, 403);
  assert.equal(Object.keys(contas).length, 5);
  assert.deepEqual(apagados, []);
});

test("exclusão: quem cadastrou outras dá 409 e mantém o login; login que não apaga é avisado; id desconhecido dá 404", async () => {
  assert.equal((await mexer("DELETE", "usuario-004")).status, 409);
  assert.deepEqual(apagados, []);
  falhaAoApagar = true;
  const r = await mexer("DELETE", "usuario-002");
  assert.equal(r.status, 502);
  assert.match((await r.json()).erro, /login ficou/);
  assert.equal((await mexer("DELETE", "usuario-999")).status, 404);
  assert.equal((await mexer("DELETE", "qualquer")).status, 404);
});

test("a administração geral edita e exclui outras administrações, mas não a si mesma; ninguém mexe na conta geral", async () => {
  PERFIS["auth-admin"].geral = true;
  contas["usuario-001"].geral = true;
  try {
    assert.equal((await mexer("PATCH", "usuario-003", dados(3, { email: "outro@exemplo.invalid", perfil: "consulta" }))).status, 200);
    contas["usuario-003"].perfil = "administracao";
    assert.equal((await mexer("DELETE", "usuario-003")).status, 200);
    assert.equal((await mexer("DELETE", "usuario-001")).status, 403);
    assert.equal((await mexer("PATCH", "usuario-001", dados(1, { perfil: "consulta" }))).status, 403);
    delete PERFIS["auth-admin"].geral; // agora quem chama é uma administração comum, e o alvo é a geral
    contas["usuario-003"] = { id: "usuario-003", authId: "auth-3", nome: "Pessoa 3", email: "p3@exemplo.invalid", perfil: "administracao", geral: true };
    assert.equal((await mexer("DELETE", "usuario-003")).status, 403);
  } finally {
    delete PERFIS["auth-admin"].geral;
  }
});

test("edita conta de consulta: nome, e-mail (no login também) e promoção", async () => {
  const r = await mexer("PATCH", "usuario-002", dados(2, { nome: "Nome Novo", email: "Novo@Exemplo.invalid", perfil: "administracao" }));
  assert.equal(r.status, 200);
  assert.deepEqual([contas["usuario-002"].nome, contas["usuario-002"].email, contas["usuario-002"].perfil], ["Nome Novo", "novo@exemplo.invalid", "administracao"]);
  assert.deepEqual(loginsAlterados, [["auth-2", "novo@exemplo.invalid"]]);
});

test("em conta de administração só o nome muda: sem rebaixar e sem trocar o e-mail", async () => {
  assert.equal((await mexer("PATCH", "usuario-003", dados(3, { perfil: "consulta" }))).status, 403);
  assert.equal((await mexer("PATCH", "usuario-003", dados(3, { email: "outro@exemplo.invalid" }))).status, 403);
  assert.equal((await mexer("PATCH", "usuario-001", dados(1, { perfil: "consulta" }))).status, 403);
  assert.equal((await mexer("PATCH", "usuario-003", dados(3, { nome: "Nome Certo" }))).status, 200);
  assert.deepEqual([contas["usuario-003"].nome, contas["usuario-003"].perfil], ["Nome Certo", "administracao"]);
  assert.deepEqual(loginsAlterados, []);
});

test("edição: e-mail repetido dá 409; se o login recusar, a linha volta como estava", async () => {
  assert.equal((await mexer("PATCH", "usuario-002", dados(2, { email: "p4@exemplo.invalid" }))).status, 409);
  for (const [falha, status] of [["repetido", 409], ["falha", 502]]) {
    falhaNoLogin = falha;
    assert.equal((await mexer("PATCH", "usuario-002", dados(2, { nome: "Outro", email: "x@exemplo.invalid", perfil: "administracao" }))).status, status);
    assert.deepEqual(contas["usuario-002"], { id: "usuario-002", authId: "auth-2", nome: "Pessoa 2", email: "p2@exemplo.invalid", perfil: "consulta" });
  }
  assert.equal((await mexer("PATCH", "usuario-002", dados(2, { nome: "A" }))).status, 400);
});

test("CORS libera editar e excluir; método errado dá 405", async () => {
  const r = await fetch(`${base}/api/usuarios/usuario-002`, { method: "OPTIONS", headers: { Origin: "http://localhost:5173" } });
  assert.match(r.headers.get("access-control-allow-methods"), /PATCH, DELETE/);
  assert.equal((await mexer("PUT", "usuario-002")).status, 405);
  assert.equal((await fetch(`${base}/api/usuarios`, { method: "DELETE" })).status, 405);
});
