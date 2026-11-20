import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

/** Configuração do protótipo: porta fixa (5173), para o endereço ser sempre o mesmo. */
export default defineConfig({
  plugins: [react()],
  // /api vai para o servidor do Solaris (src/servidor), que cria usuários; o resto é o painel
  server: { port: 5173, strictPort: true, open: true, proxy: { "/api": "http://localhost:3000" } },
});
