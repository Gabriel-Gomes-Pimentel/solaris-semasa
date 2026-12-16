/**
 * Instalação e compartilhamento do app (card #77, Figma A5 e A6).
 *
 * O mesmo código roda de dois jeitos: como site no navegador e como app instalado pelo .apk (Capacitor, que
 * embrulha o site num projeto Android). `estaInstalado` diz qual dos dois; só muda o que a barra inferior
 * e a tela Sobre oferecem ("Instalar" no site, "Compartilhar" no app instalado).
 *
 * Nada aqui envia, grava ou lê a posição de quem usa (RN18): o link compartilhado é só o do site.
 */
import { Capacitor } from "@capacitor/core";

/** Versão mostrada nas telas; segue o `versionName` do projeto Android (`android/app/build.gradle`). */
export const VERSAO_DO_APP = "1.2";

/**
 * Endereço do site oficial do app, usado no link, na mensagem e no QR code do "Compartilhar".
 * AINDA NÃO HÁ SITE PUBLICADO: o endereço real só deve existir na Sprint 5. Até lá, o padrão é o domínio
 * reservado `.invalid`, que nunca abre, para o protótipo não apontar para um site que não é nosso. Enquanto isso,
 * o link, o QR code e a mensagem do "Compartilhar" são só um exemplo (não levam a lugar nenhum) e o download pela
 * página "Instalar" só funciona se o `solaris.apk` estiver no mesmo site; o instalador de teste está no Drive
 * (seção 2.1 do `src/README.md`). Quando o site existir, defina `VITE_URL_DO_SITE` no build.
 */
export const URL_DO_SITE: string = import.meta.env.VITE_URL_DO_SITE ?? "https://solaris.exemplo.invalid/";

/** Nome do arquivo do instalador Android, servido na mesma pasta do site (caminho relativo, sem outro domínio). */
export const ARQUIVO_DO_APK = "solaris.apk";

/** Texto da mensagem enviada pelo "Compartilhar" (sem posição nem dado pessoal). */
export const MENSAGEM_DE_COMPARTILHAR = "Veja os refúgios contra o calor perto de você no Solaris.";

/**
 * Verdadeiro quando o app roda instalado no Android (dentro do Capacitor). Para ver as telas do app instalado
 * no navegador, gere o build com `VITE_APP_INSTALADO=1` (só para conferir o visual).
 */
export function estaInstalado(): boolean {
  return import.meta.env.VITE_APP_INSTALADO === "1" || Capacitor.isNativePlatform();
}
