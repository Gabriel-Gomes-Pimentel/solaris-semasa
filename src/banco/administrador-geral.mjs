// Marca QUAL conta é a administração geral (só existe uma; a anterior deixa de ser). Não cria conta nem mexe em senha:
// a conta precisa já existir, ativa e de administração.  Uso:  node --env-file=.env administrador-geral.mjs <e-mail>
import { abrir, mascarar } from "./conexao.mjs";

const email = process.argv[2]?.trim().toLowerCase();
if (!email) {
  console.error("Uso: node --env-file=.env administrador-geral.mjs <e-mail de uma conta de administração>");
  process.exit(1);
}
const c = await abrir();
try {
  await c.query("begin");
  await c.query("update usuario set geral = false where geral");
  const { rowCount } = await c.query("update usuario set geral = true where lower(email) = $1 and perfil = 'administracao' and ativo", [email]);
  if (rowCount !== 1) throw new Error("não há conta de administração ativa com esse e-mail; nada mudou");
  await c.query("commit");
  console.log("Pronto: a conta agora é a administração geral. Entre de novo no painel.");
} catch (e) {
  await c.query("rollback");
  console.error(mascarar(e.message));
  process.exitCode = 1;
} finally {
  await c.end();
}
