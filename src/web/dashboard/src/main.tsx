/** Entrada do protótipo do dashboard: carrega os tokens compartilhados e monta a tela. */
import "@solaris/compartilhado/tokens.css";
import "leaflet/dist/leaflet.css"; // antes do estilo do painel, que o sobrepõe
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App.tsx";
import { restaurar } from "./dados/armazem.ts";
import { MODO_BANCO } from "./dados/banco.ts";
import "./estilo.css";
import "./refugios/refugios.css";
import "./historico/historico.css";
import "./gestao.css";
import "./planta.css"; // visual "planta da cidade" (card #276): vem por último para valer sobre o estilo base

if (!MODO_BANCO) restaurar(); // repõe, nesta aba, o que o cadastro gravou na sessão (com o banco, o que vale é o do banco)
createRoot(document.getElementById("raiz")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
