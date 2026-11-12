/**
 * Executa os scripts SQL do banco (card #157) contra o DATABASE_URL do .env, sem imprimir nenhum valor dele.
 *   npm run criar     esquema.sql, visoes.sql e acesso.sql, nesta ordem
 *   npm run remover   remover.sql (apaga tudo, inclusive os dados)
 * Cada arquivo tem o seu próprio begin/commit: se um comando falha, aquele arquivo inteiro é desfeito.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const PLANOS = {
  criar: ["esquema.sql", "visoes.sql", "acesso.sql"],
  remover: ["remover.sql"],
};

const [acao, ...flags] = process.argv.slice(2);
if (!PLANOS[acao]) {
  console.error("Use: npm run criar | npm run remover");
  process.exit(1);
}
if (acao === "remover" && !flags.includes("--confirmo")) {
  console.error("remover APAGA o banco inteiro, dados inclusos. Use: npm run remover (que já passa --confirmo) só se for isso mesmo.");
  process.exit(1);
}

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("Falta o DATABASE_URL no src/banco/.env (copie o .env.example).");
  process.exit(1);
}

/** Tira do texto de um erro o que é segredo (senha, usuário e endereço do servidor). */
function mascarar(texto) {
  let t = String(texto);
  try {
    const u = new URL(url);
    for (const parte of [u.password, decodeURIComponent(u.password), u.username, u.hostname]) {
      if (parte && parte.length >= 4) t = t.split(parte).join("***");
    }
  } catch {
    // URL fora do padrão: devolve o texto como está
  }
  return t;
}

// A conexão só é feita com o certificado do servidor VERIFICADO. O Supabase usa uma autoridade própria, que não vem no sistema:
// baixe o certificado em Project Settings > Database > SSL Configuration e aponte o DATABASE_CA do .env para ele.
const local = /@(localhost|127\.0\.0\.1)[:/]/.test(url);
let ssl = false;
if (!local) {
  const caArquivo = process.env.DATABASE_CA;
  if (!caArquivo) {
    console.error("Falta o DATABASE_CA no src/banco/.env: o caminho do certificado do Supabase (veja o README). Sem ele a conexão não é verificada, e o script não conecta.");
    process.exit(1);
  }
  ssl = { ca: readFileSync(caArquivo, "utf8"), rejectUnauthorized: true };
}
const client = new pg.Client({ connectionString: url, ssl });
const pasta = dirname(fileURLToPath(import.meta.url));

try {
  await client.connect();
  for (const arquivo of PLANOS[acao]) {
    await client.query(readFileSync(join(pasta, arquivo), "utf8"));
    console.log(`ok  ${arquivo}`);
  }
  console.log(acao === "criar" ? "Banco criado." : "Banco apagado.");
} catch (e) {
  console.error(`FALHOU: ${e.code ? e.code + " " : ""}${mascarar(e.message)}`);
  if (e.position) console.error(`(posição ${e.position} do arquivo em execução)`);
  process.exitCode = 1;
} finally {
  await client.end().catch(() => {});
}
