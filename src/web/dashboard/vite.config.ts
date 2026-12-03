import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

/** Com o banco configurado, o histórico simulado (o maior arquivo de dados) fica fora do pacote: o painel usa o do banco. */
function semHistoricoSimulado(): Plugin {
  let comBanco = false;
  return {
    name: "solaris-sem-historico-simulado",
    apply: "build", // no desenvolvimento e nos testes os dados simulados continuam
    enforce: "pre",
    configResolved(c) {
      comBanco = Boolean(c.env.VITE_SUPABASE_URL && c.env.VITE_SUPABASE_PUBLISHABLE_KEY);
    },
    load(id) {
      return comBanco && id.endsWith("/compartilhado/src/dados/historico.json") ? "{}" : null;
    },
  };
}

/** Configuração do protótipo: porta fixa (5173), para o endereço ser sempre o mesmo. */
export default defineConfig({
  plugins: [react(), semHistoricoSimulado()],
  // /api vai para o servidor do Solaris (src/servidor), que cria usuários; o resto é o painel
  server: { port: 5173, strictPort: true, open: true, proxy: { "/api": "http://localhost:3000" } },
});
