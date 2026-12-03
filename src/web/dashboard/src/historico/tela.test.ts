import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { historico, refugios } from "@solaris/compartilhado";
import { Historico } from "./Historico.tsx";

it("abre sem os refúgios simulados, sem leituras e sem nenhum refúgio, sem derrubar o painel", () => {
  const real = { ...refugios[0]!, id: "refugio-021", nome: "Refúgio real" };
  refugios.splice(0, refugios.length, real);
  for (const k of Object.keys(historico)) delete historico[k];
  const abrir = () => renderToStaticMarkup(createElement(Historico, { refugioInicial: null }));
  expect(abrir()).toContain("Nenhuma leitura de Refúgio real");
  refugios.length = 0;
  expect(abrir()).toContain("Nenhum refúgio cadastrado");
});
