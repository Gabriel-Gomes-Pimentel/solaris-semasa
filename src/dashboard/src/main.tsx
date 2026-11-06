/** Entrada do protótipo do dashboard: carrega os tokens compartilhados e monta a tela. */
import "@solaris/compartilhado/tokens.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App.tsx";
import "./estilo.css";
import "./refugios/refugios.css";
import "./historico/historico.css";

createRoot(document.getElementById("raiz")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
