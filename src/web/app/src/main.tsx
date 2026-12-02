/** Entrada do protótipo do app: carrega os tokens compartilhados, o CSS do Leaflet (mapa) e monta a tela. */
import "@solaris/compartilhado/tokens.css";
import "leaflet/dist/leaflet.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App.tsx";
import "./estilo.css";
import "./tema.css";

createRoot(document.getElementById("raiz")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
