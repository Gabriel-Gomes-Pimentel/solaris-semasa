/**
 * Conexão com o banco do .env, usada pelo executar.mjs e pelo carregar.mjs. Nunca imprime valor do .env.
 * A conexão só é feita com o certificado do servidor VERIFICADO: o Supabase usa uma autoridade própria, que não vem no
 * sistema. Baixe o certificado em Project Settings > Database > SSL Configuration e aponte o DATABASE_CA para ele.
 */
import { readFileSync } from "node:fs";
import pg from "pg";

const url = process.env.DATABASE_URL;

/** Tira do texto de um erro o que é segredo (senha, usuário e endereço do servidor). */
export function mascarar(texto) {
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

/** Abre a conexão ou encerra o programa com uma mensagem clara (sem valores do .env). */
export async function abrir() {
  if (!url) {
    console.error("Falta o DATABASE_URL no src/banco/.env (copie o .env.example).");
    process.exit(1);
  }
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
  try {
    await client.connect();
  } catch (e) {
    console.error(`Não conectou: ${e.code ? e.code + " " : ""}${mascarar(e.message)}`);
    process.exit(1);
  }
  return client;
}
