import type { CapacitorConfig } from "@capacitor/cli";

/**
 * Empacotamento do app como instalador Android (card #77). O Capacitor embrulha a pasta `dist` (o app já
 * compilado) num projeto Android em `android/`: o app abre sem servidor e sem a barra do navegador.
 * O `appId` identifica o app nas lojas e não muda depois de publicado: confirme-o antes da Google Play.
 */
const config: CapacitorConfig = {
  appId: "br.edu.inteli.solaris",
  appName: "Solaris",
  webDir: "dist",
  android: {
    // No Android 15 o app ocupa a tela toda; "auto" afasta o conteúdo da barra de status e da de gestos.
    adjustMarginsForEdgeToEdge: "auto",
  },
};

export default config;
