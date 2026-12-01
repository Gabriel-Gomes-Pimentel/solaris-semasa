/**
 * Fluxo do dashboard contra o BANCO REAL (review do !119): login, leitura das telas, cadastro (com a falha), chave do dispositivo, criação de
 * usuário pelo servidor, troca de senha e o que a consulta NÃO consegue. Roda o código do dashboard (`src/dados/banco.ts`) de verdade.
 *
 * Cria duas contas de TESTE (administração e consulta) com senhas aleatórias, que nunca são impressas, e APAGA tudo no fim (contas, cadastro e
 * chaves de teste). Precisa do `.env` de `src/banco` (inclui a chave secreta, só para montar e desmontar o cenário).
 *   cd src/web/dashboard
 *   node --env-file=../../banco/.env ../node_modules/vitest/vitest.mjs run -c vitest.e2e.config.ts   (ou: npm run e2e)
 */
import { spawn, type ChildProcess } from "node:child_process";
import { randomBytes, randomUUID } from "node:crypto";
import { fileURLToPath } from "node:url";
import { createClient } from "@supabase/supabase-js";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { dispositivos, refugios, usuarios } from "@solaris/compartilhado";

const SB_URL = process.env.VITE_SUPABASE_URL!;
const SECRETA = process.env.SUPABASE_SECRET_KEY!;
const PORTA = 3999;
const store = new Map<string, string>();
Object.assign(globalThis, { sessionStorage: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v), removeItem: (k: string) => void store.delete(k) } });
process.env.VITE_API_URL = `http://127.0.0.1:${PORTA}`;

const servico = createClient(SB_URL, SECRETA, { auth: { persistSession: false } });
const senha = () => `T-${randomBytes(12).toString("hex")}`;
const SENHAS = { admin: senha(), consulta: senha(), novo: senha(), trocada: senha() };
const SUFIXO = randomUUID().slice(0, 8);
const EMAILS = { admin: `teste-admin-${SUFIXO}@exemplo.invalid`, consulta: `teste-consulta-${SUFIXO}@exemplo.invalid`, novo: `teste-novo-${SUFIXO}@exemplo.invalid` };
const criados = { auth: [] as string[], refugios: [] as string[], dispositivos: [] as string[] };
let servidor: ChildProcess;
let m: typeof import("../src/dados/banco.ts");

async function conta(email: string, pw: string, perfil: "administracao" | "consulta", nome: string) {
  const { data, error } = await servico.auth.admin.createUser({ email, password: pw, email_confirm: true });
  if (error) throw new Error("não criou a conta de teste");
  criados.auth.push(data.user.id);
  const { error: e2 } = await servico.from("usuario").insert({ auth_id: data.user.id, nome, email, perfil });
  if (e2) throw new Error("não criou a linha de teste");
}
const contar = async (tabela: string) => (await servico.from(tabela).select("*", { count: "exact", head: true })).count ?? -1;

const FORM = {
  nome: `Praça de Teste ${SUFIXO}`, tipo: "aberto" as const, bairro: "Centro", endereco: "Rua de Teste", numero: "1", complemento: "", cep: "", latitude: "-23,6600", longitude: "-46,5300",
  funcionamento: "24h" as const, abre: "08:00", fecha: "18:00", codigo: "RC-97", descricaoLocal: "Poste de teste", intervalo: "60", situacao: "ativo" as const,
};

beforeAll(async () => {
  expect(SB_URL && SECRETA, "falta o .env de src/banco").toBeTruthy();
  m = await import("../src/dados/banco.ts");
  expect(m.MODO_BANCO).toBe(true);
  await conta(EMAILS.admin, SENHAS.admin, "administracao", "Admin de Teste");
  await conta(EMAILS.consulta, SENHAS.consulta, "consulta", "Consulta de Teste");
  servidor = spawn(process.execPath, [fileURLToPath(new URL("../../../servidor/servidor.mjs", import.meta.url))], {
    env: { ...process.env, SUPABASE_URL: SB_URL, SUPABASE_SECRET_KEY: SECRETA, HTTP_PORTA: String(PORTA), ORIGENS_PERMITIDAS: "http://localhost:5173" },
    stdio: "ignore",
  });
  for (let i = 0; i < 50; i++) {
    if (await fetch(`http://127.0.0.1:${PORTA}/saude`).then((r) => r.ok, () => false)) return;
    await new Promise((r) => setTimeout(r, 100));
  }
  throw new Error("o servidor não subiu");
}, 30_000);

afterAll(async () => {
  servidor?.kill();
  await m?.sairDoBanco().catch(() => {});
  for (const id of criados.dispositivos) await servico.from("dispositivo").delete().eq("id", id); // a credencial vai junto
  for (const id of criados.refugios) await servico.from("refugio").delete().eq("id", id);
  await servico.from("usuario").delete().in("auth_id", criados.auth);
  for (const id of criados.auth) await servico.auth.admin.deleteUser(id);
}, 30_000);

describe("administração", () => {
  it("entra, e carrega as telas do banco (14 refúgios, dispositivos, chamados e leituras)", async () => {
    const u = await m.entrarNoBanco(EMAILS.admin, SENHAS.admin);
    expect(u?.perfil).toBe("administracao");
    await m.carregarDoBanco();
    expect(refugios.length).toBeGreaterThanOrEqual(14);
    expect(dispositivos.length).toBeGreaterThanOrEqual(14);
    expect(usuarios.length).toBeGreaterThanOrEqual(3); // a administração vê todos
  });

  it("senha errada e conta sem cadastro são recusadas, sem dizer qual", async () => {
    expect(await m.entrarNoBanco(EMAILS.admin, "senha-errada-123")).toBeNull();
    const { data } = await servico.auth.admin.createUser({ email: `sem-cadastro-${SUFIXO}@exemplo.invalid`, password: SENHAS.novo, email_confirm: true });
    criados.auth.push(data.user!.id);
    expect(await m.entrarNoBanco(`sem-cadastro-${SUFIXO}@exemplo.invalid`, SENHAS.novo)).toBeNull();
    await m.entrarNoBanco(EMAILS.admin, SENHAS.admin);
  });

  it("cadastra o refúgio com o dispositivo, e eles aparecem nas telas", async () => {
    const antes = { r: await contar("refugio"), d: await contar("dispositivo") };
    const r = await m.cadastrarNoBanco(FORM);
    expect("id" in r).toBe(true);
    if ("id" in r) criados.refugios.push(r.id);
    criados.dispositivos.push("RC-97");
    expect(await contar("refugio")).toBe(antes.r + 1);
    expect(dispositivos.some((d) => d.id === "RC-97" && d.chave_final === "sem chave")).toBe(true);
  });

  it("FALHA no cadastro (código repetido): erro na tela e nenhum refúgio órfão no banco", async () => {
    const antes = { r: await contar("refugio"), d: await contar("dispositivo") };
    const r = await m.cadastrarNoBanco({ ...FORM, nome: `Outro Refúgio ${SUFIXO}` }); // RC-97 já existe
    expect("erro" in r && r.erro).toMatch(/já existe/i);
    expect(await contar("refugio")).toBe(antes.r);
    expect(await contar("dispositivo")).toBe(antes.d);
    expect((await servico.from("refugio").select("id").eq("nome", `Outro Refúgio ${SUFIXO}`)).data).toHaveLength(0);
  });

  it("a chave aparece UMA vez ao gerar; depois só o final do hash; revogar marca a chave", async () => {
    const r = await m.trocarChaveNoBanco("RC-97", "rotacionar");
    expect("chave" in r && r.chave).toMatch(/^[0-9a-f]{64}$/);
    const chave = "chave" in r ? r.chave! : "";
    const todo = JSON.stringify([refugios, dispositivos, usuarios]);
    expect(todo.includes(chave)).toBe(false); // nada guardado nas listas das telas
    const d = dispositivos.find((x) => x.id === "RC-97")!;
    expect(d.chave_final).toMatch(/^•••• [0-9A-F]{4}$/);
    const lido = await servico.from("credencial_dispositivo").select("*").eq("dispositivo_id", "RC-97").single();
    expect(JSON.stringify(lido.data).includes(chave)).toBe(false); // o banco só tem o hash
    const rev = await m.trocarChaveNoBanco("RC-97", "revogar");
    expect("chave" in rev && rev.chave).toBeNull();
    expect(m.chaveRevogadaNoBanco("RC-97")).toBe(true);
  });

  it("cadastra um usuário pelo servidor, que entra com a senha inicial e a troca", async () => {
    expect(await m.cadastrarUsuarioNoBanco({ nome: "Novo de Teste", email: EMAILS.novo, perfil: "consulta", senha: SENHAS.novo })).toBeNull();
    const { data } = await servico.from("usuario").select("auth_id, perfil, cadastrado_por").eq("email", EMAILS.novo).single();
    criados.auth.push(data!.auth_id);
    expect(data!.perfil).toBe("consulta");
    expect(data!.cadastrado_por).toBeTruthy();
    expect(await m.cadastrarUsuarioNoBanco({ nome: "Repetido", email: EMAILS.novo, perfil: "consulta", senha: SENHAS.novo })).toMatch(/já tem cadastro/);
    expect(await m.cadastrarUsuarioNoBanco({ nome: "Fraca", email: `fraca-${SUFIXO}@exemplo.invalid`, perfil: "consulta", senha: "curta" })).toMatch(/senha/i);
    // o novo usuário entra, e troca a própria senha pedindo a atual
    expect((await m.entrarNoBanco(EMAILS.novo, SENHAS.novo))?.perfil).toBe("consulta");
    expect(await m.trocarSenhaNoBanco("senha-atual-errada", SENHAS.trocada)).toBe("atual_incorreta");
    expect(await m.trocarSenhaNoBanco(SENHAS.novo, SENHAS.trocada)).toBe("ok");
    expect(await m.entrarNoBanco(EMAILS.novo, SENHAS.novo)).toBeNull(); // a senha antiga não vale mais
    expect((await m.entrarNoBanco(EMAILS.novo, SENHAS.trocada))?.perfil).toBe("consulta");
  });

  it("edita e exclui usuários; conta de administração não é excluída nem rebaixada, e o e-mail e o login acompanham", async () => {
    await m.entrarNoBanco(EMAILS.admin, SENHAS.admin);
    await m.carregarDoBanco();
    const emailEditado = `editado-${SUFIXO}@exemplo.invalid`;
    const cria = async (nome: string, email: string, perfil: "consulta" | "administracao") => {
      expect(await m.cadastrarUsuarioNoBanco({ nome, email, perfil, senha: SENHAS.novo })).toBeNull();
      const { data } = await servico.from("usuario").select("id, auth_id").eq("email", email).single();
      criados.auth.push(data!.auth_id);
      return data!;
    };
    const alvo = await cria("Para Editar", `para-editar-${SUFIXO}@exemplo.invalid`, "consulta");
    expect(await m.alterarUsuarioNoBanco(alvo.id, { nome: "Nome Editado", email: emailEditado, perfil: "consulta" })).toBeNull();
    expect((await servico.from("usuario").select("nome, email").eq("id", alvo.id).single()).data).toEqual({ nome: "Nome Editado", email: emailEditado });
    expect((await servico.auth.admin.getUserById(alvo.auth_id)).data.user?.email).toBe(emailEditado); // o login mudou junto
    expect((await m.entrarNoBanco(emailEditado, SENHAS.novo))?.perfil).toBe("consulta");
    await m.entrarNoBanco(EMAILS.admin, SENHAS.admin);
    expect(await m.alterarUsuarioNoBanco(alvo.id, { nome: "Nome Editado", email: EMAILS.novo, perfil: "consulta" })).toMatch(/já tem cadastro/);

    const outroAdmin = await cria("Outro Admin", `outro-admin-${SUFIXO}@exemplo.invalid`, "administracao");
    expect(await m.excluirUsuarioNoBanco(outroAdmin.id)).toMatch(/administração/i);
    expect(await m.alterarUsuarioNoBanco(outroAdmin.id, { nome: "Outro Admin", email: `outro-admin-${SUFIXO}@exemplo.invalid`, perfil: "consulta" })).toMatch(/só o nome/i);
    expect(await m.alterarUsuarioNoBanco(outroAdmin.id, { nome: "Outro Admin Certo", email: `outro-admin-${SUFIXO}@exemplo.invalid`, perfil: "administracao" })).toBeNull();
    const proprio = (await servico.from("usuario").select("id").eq("email", EMAILS.admin).single()).data!;
    expect(await m.excluirUsuarioNoBanco(proprio.id)).toMatch(/própria|administração/i);
    expect((await servico.from("usuario").select("perfil").in("id", [outroAdmin.id, proprio.id])).data).toEqual([{ perfil: "administracao" }, { perfil: "administracao" }]);

    expect(await m.excluirUsuarioNoBanco(alvo.id)).toBeNull();
    expect((await servico.from("usuario").select("id").eq("id", alvo.id)).data).toHaveLength(0);
    expect((await servico.auth.admin.getUserById(alvo.auth_id)).data.user).toBeNull(); // o login também foi apagado
    expect(await m.entrarNoBanco(emailEditado, SENHAS.novo)).toBeNull();
    await m.entrarNoBanco(EMAILS.admin, SENHAS.admin);
    expect(await m.excluirUsuarioNoBanco("usuario-999999")).toMatch(/não encontrado/i);
  });

  it("cadastra refúgio em bairro do IBGE (que não existia antes) com o endereço montado", async () => {
    await m.entrarNoBanco(EMAILS.admin, SENHAS.admin);
    const r = await m.cadastrarNoBanco({ ...FORM, codigo: "RC-95", nome: `Praça Guiomar ${SUFIXO}`, bairro: "Vila Guiomar", endereco: "Rua Silveiras", numero: "73", complemento: "Portão 2", cep: "09071100" });
    expect("id" in r).toBe(true);
    if ("id" in r) criados.refugios.push(r.id);
    criados.dispositivos.push("RC-95");
    const { data } = await servico.from("refugio").select("endereco, bairro:bairro_id(nome)").eq("nome", `Praça Guiomar ${SUFIXO}`).single();
    expect(data).toMatchObject({ endereco: "Rua Silveiras, 73, Portão 2, Vila Guiomar, CEP 09071-100", bairro: { nome: "Vila Guiomar" } });
  });
});

describe("consulta", () => {
  it("entra e lê as telas, mas NÃO cadastra, NÃO gera chave e NÃO cria usuário", async () => {
    const u = await m.entrarNoBanco(EMAILS.consulta, SENHAS.consulta);
    expect(u?.perfil).toBe("consulta");
    await m.carregarDoBanco();
    expect(refugios.length).toBeGreaterThanOrEqual(14);
    expect(usuarios).toHaveLength(1); // só a própria linha
    expect(dispositivos.every((d) => d.chave_final === "sem chave")).toBe(true); // a credencial não é lida
    const antes = await contar("refugio");
    const r = await m.cadastrarNoBanco({ ...FORM, codigo: "RC-96", nome: `Consulta Não ${SUFIXO}` });
    expect("erro" in r && r.erro).toMatch(/perfil/i);
    expect(await contar("refugio")).toBe(antes);
    const k = await m.trocarChaveNoBanco("RC-01", "rotacionar");
    expect("erro" in k).toBe(true);
    expect(await m.cadastrarUsuarioNoBanco({ nome: "Intruso", email: `intruso-${SUFIXO}@exemplo.invalid`, perfil: "administracao", senha: "senha-forte-123" })).toMatch(/administração/i);
    expect((await servico.from("usuario").select("id").eq("email", `intruso-${SUFIXO}@exemplo.invalid`)).data).toHaveLength(0);
  });
});
