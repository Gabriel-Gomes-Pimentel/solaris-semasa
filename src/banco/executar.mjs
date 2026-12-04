/**
 * Executa os scripts SQL do banco (card #157) contra o DATABASE_URL do .env, sem imprimir nenhum valor dele.
 *   npm run criar     esquema.sql, visoes.sql, consultas.sql e acesso.sql, nesta ordem
 *   npm run remover   remover.sql (apaga tudo, inclusive os dados)
 * Cada arquivo tem o seu próprio begin/commit: se um comando falha, aquele arquivo inteiro é desfeito.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { abrir, mascarar } from "./conexao.mjs";

const PLANOS = {
  criar: ["esquema.sql", "visoes.sql", "consultas.sql", "acesso.sql", "operacoes.sql", "ingestao.sql"],
  remover: ["remover.sql"],
  migrar: ["migracoes/001-operacoes-e-funcoes-seguras.sql", "migracoes/002-ingestao.sql", "migracoes/003-protege-administradores.sql", "migracoes/004-bairros-ibge.sql", "migracoes/005-excluir-refugio.sql", "migracoes/006-administrador-geral.sql", "migracoes/007-alertas-lidos.sql"], // banco que já existe: ver o cabeçalho do arquivo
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

const pasta = dirname(fileURLToPath(import.meta.url));
const client = await abrir();

try {
  for (const arquivo of PLANOS[acao]) {
    await client.query(readFileSync(join(pasta, arquivo), "utf8"));
    console.log(`ok  ${arquivo}`);
  }
  console.log({ criar: "Banco criado.", remover: "Banco apagado.", migrar: "Migração aplicada." }[acao]);
} catch (e) {
  console.error(`FALHOU: ${e.code ? e.code + " " : ""}${mascarar(e.message)}`);
  if (e.position) console.error(`(posição ${e.position} do arquivo em execução)`);
  process.exitCode = 1;
} finally {
  await client.end().catch(() => {});
}
