import { expect, it } from "vitest";
import { ProtecaoDeTela } from "./ProtecaoDeTela.tsx";

it("depois de um erro, mostra o aviso e volta ao normal ao trocar de tela", () => {
  const tela = new ProtecaoDeTela({ rota: "historico/", children: "conteúdo" });
  tela.setState = (novo) => void Object.assign(tela.state, novo);
  expect(tela.render()).toBe("conteúdo");
  Object.assign(tela.state, ProtecaoDeTela.getDerivedStateFromError());
  expect(tela.render()).not.toBe("conteúdo");
  tela.componentDidUpdate({ rota: "historico/" }); // mesma tela: o aviso fica
  expect(tela.render()).not.toBe("conteúdo");
  tela.componentDidUpdate({ rota: "refugios/" });
  expect(tela.render()).toBe("conteúdo");
});
