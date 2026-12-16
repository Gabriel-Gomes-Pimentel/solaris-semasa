/**
 * Testes da instalação e do compartilhamento (card #77): no navegador o app não é "instalado", o link
 * compartilhado é só o do site e o instalador fica no mesmo site, sem posição em lugar nenhum (RN18).
 */
import { describe, expect, it } from "vitest";
import { ARQUIVO_DO_APK, MENSAGEM_DE_COMPARTILHAR, URL_DO_SITE, VERSAO_DO_APP, estaInstalado } from "./instalacao.ts";
import gradle from "../android/app/build.gradle?raw";

describe("instalação e compartilhamento (card #77)", () => {
  it("no navegador (sem o Capacitor) o app não é tratado como instalado", () => {
    expect(estaInstalado()).toBe(false);
  });

  it("o link compartilhado é um endereço https do site, sem posição nem parâmetro", () => {
    const url = new URL(URL_DO_SITE);
    expect(url.protocol).toBe("https:");
    expect(url.search).toBe("");
    expect(url.hash).toBe("");
  });

  it("o instalador é um arquivo .apk no mesmo site (caminho relativo), e a versão tem a forma x.y", () => {
    expect(ARQUIVO_DO_APK).toMatch(/^[\w-]+\.apk$/);
    expect(ARQUIVO_DO_APK).not.toContain("/");
    expect(VERSAO_DO_APP).toMatch(/^\d+\.\d+$/);
  });

  it("a mensagem de compartilhar não cita localização nem dado pessoal", () => {
    expect(MENSAGEM_DE_COMPARTILHAR).not.toMatch(/\d/);
    expect(MENSAGEM_DE_COMPARTILHAR.toLowerCase()).not.toContain("localiza");
  });

  it("a versão mostrada nas telas é a do APK (versionName do Android)", () => {
    expect(gradle).toContain(`versionName "${VERSAO_DO_APP}"`);
  });
});
