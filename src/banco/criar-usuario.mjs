/**
 * Cria o LOGIN de um usuário que já está na tabela `usuario` sem login (os de demonstração da carga, ou o primeiro administrador).
 *   npm run criar-usuario -- alice.nunes@exemplo.invalid
 * A senha é digitada aqui, sem aparecer na tela, e não é guardada nem impressa: quem escolhe é você. Depois de entrar, a pessoa troca
 * a senha em Configurações. O login é criado pela API administrativa do Supabase (a chave secreta do .env), o caminho suportado.
 * Os demais usuários a administração cadastra pelo próprio dashboard (tela Usuários), que pede ao servidor em src/servidor.
 */
import { abrir, mascarar } from "./conexao.mjs";

const email = (process.argv[2] ?? "").trim().toLowerCase();
if (!email) {
  console.error("Use: npm run criar-usuario -- <e-mail do usuário que já está na tabela usuario>");
  process.exit(1);
}

/** Lê uma linha do teclado sem mostrar o que se digita. */
function lerSenha(pergunta) {
  return new Promise((resolve) => {
    const { stdin, stdout } = process;
    if (!stdin.isTTY) return resolve(""); // sem teclado interativo não há como esconder a senha: recusa
    stdout.write(pergunta);
    stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding("utf8");
    let s = "";
    const aoDigitar = (c) => {
      if (c === "\r" || c === "\n") {
        stdin.setRawMode(false);
        stdin.pause();
        stdin.off("data", aoDigitar);
        stdout.write("\n");
        resolve(s);
      } else if (c === "") process.exit(1); // Ctrl+C
      else if (c === "" || c === "\b") s = s.slice(0, -1);
      else s += c;
    };
    stdin.on("data", aoDigitar);
  });
}

const senha = await lerSenha("Senha (mínimo 8 caracteres): ");
if (senha.length < 8 || senha !== (await lerSenha("Repita a senha: "))) {
  console.error("Senha curta demais, diferente da repetição, ou terminal sem teclado interativo. Nada foi feito.");
  process.exit(1);
}

const url = process.env.VITE_SUPABASE_URL;
const secreta = process.env.SUPABASE_SECRET_KEY;
if (!url || !secreta) {
  console.error("Faltam VITE_SUPABASE_URL e SUPABASE_SECRET_KEY no src/banco/.env.");
  process.exit(1);
}
const admin = (caminho, opcoes = {}) =>
  fetch(`${url}/auth/v1/admin/${caminho}`, { ...opcoes, headers: { apikey: secreta, Authorization: `Bearer ${secreta}`, "Content-Type": "application/json" } });

const client = await abrir();
let loginId = null;
try {
  await client.query("begin");
  const u = await client.query("select id, auth_id from usuario where lower(email) = $1 for update", [email]);
  if (!u.rows.length) throw new Error("Não há usuário com esse e-mail na tabela usuario.");
  if (u.rows[0].auth_id) throw new Error("Esse usuário já tem login.");
  const r = await admin("users", { method: "POST", body: JSON.stringify({ email, password: senha, email_confirm: true }) });
  if (!r.ok) throw new Error(`O Supabase Auth recusou criar o login (HTTP ${r.status}).`);
  loginId = (await r.json()).id;
  await client.query("update usuario set auth_id = $1 where id = $2", [loginId, u.rows[0].id]);
  await client.query("commit");
  console.log(`Login criado para ${email}.`);
} catch (e) {
  await client.query("rollback").catch(() => {});
  if (loginId) await admin(`users/${loginId}`, { method: "DELETE" }).catch(() => {}); // não deixa login sem cadastro
  console.error(`FALHOU: ${e.code ? e.code + " " : ""}${mascarar(e.message)}`);
  process.exitCode = 1;
} finally {
  await client.end().catch(() => {});
}
