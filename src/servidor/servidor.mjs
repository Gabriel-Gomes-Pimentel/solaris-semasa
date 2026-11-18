/**
 * Ponto de entrada do servidor do Solaris (README.md desta pasta): a API do painel (HTTP_PORTA), que cria usuários.
 * Precisa de SUPABASE_URL e SUPABASE_SECRET_KEY no .env. Nenhum valor do .env é impresso.
 */
import { createServer as http } from "node:http";
import { criarBanco } from "./banco.mjs";
import { criarRotas } from "./usuarios.mjs";

const env = process.env;
if (!env.SUPABASE_URL || !env.SUPABASE_SECRET_KEY) {
  console.error("Faltam SUPABASE_URL e SUPABASE_SECRET_KEY no .env (copie o .env.example).");
  process.exit(1);
}
const banco = criarBanco({ url: env.SUPABASE_URL, chaveSecreta: env.SUPABASE_SECRET_KEY });
const origens = (env.ORIGENS_PERMITIDAS || "http://localhost:5173").split(",").map((o) => o.trim()).filter(Boolean);
const rotear = criarRotas({ banco, origens });
const api = http((req, res) => {
  rotear(req, res).catch(() => {
    if (!res.headersSent) res.writeHead(500, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ erro: "erro interno" }));
  });
});
const porta = Number(env.HTTP_PORTA || 3000);
// shortcut: o HTTP escuta sem TLS, que deve vir do host (proxy reverso) na frente; sem isso a senha inicial do usuário passa sem proteção.
api.listen(porta, () => console.log(`${new Date().toISOString()} API na porta ${porta} (origens: ${origens.join(", ")})`));
