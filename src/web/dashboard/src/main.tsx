/** Entrada do protótipo do dashboard: carrega os tokens compartilhados e monta a tela. */
import "@solaris/compartilhado/tokens.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App.tsx";
import { restaurar } from "./dados/armazem.ts";
import "./estilo.css";
import "./refugios/refugios.css";
import "./historico/historico.css";
import "./gestao.css";

restaurar(); // repõe, nesta aba, o que o cadastro gravou na sessão
createRoot(document.getElementById("raiz")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
