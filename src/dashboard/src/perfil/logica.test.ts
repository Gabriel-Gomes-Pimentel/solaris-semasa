import { describe, expect, it } from "vitest";
import { SENHA_DE_DEMONSTRACAO } from "../acesso/autenticacao.ts";
import { validarNome, validarSenha } from "./logica.ts";

describe("perfil", () => {
  it("valida o nome", () => {
    expect(validarNome("Alice Nunes")).toBeNull();
    expect(validarNome("  ")).toMatch(/nome/i);
    expect(validarNome("A")).not.toBeNull();
    expect(validarNome("a".repeat(81))).toMatch(/80/);
  });

  it("aceita a troca de senha certa", () => {
    expect(validarSenha(SENHA_DE_DEMONSTRACAO, "outra-senha-1", "outra-senha-1")).toEqual({});
  });

  it("recusa senha atual errada, nova curta ou igual à atual, e confirmação diferente", () => {
    expect(validarSenha("errada", "outra-senha-1", "outra-senha-1").atual).toMatch(/incorreta/);
    expect(validarSenha(SENHA_DE_DEMONSTRACAO, "curta", "curta").nova).toMatch(/8/);
    expect(validarSenha(SENHA_DE_DEMONSTRACAO, SENHA_DE_DEMONSTRACAO, SENHA_DE_DEMONSTRACAO).nova).toMatch(/diferente/);
    expect(validarSenha(SENHA_DE_DEMONSTRACAO, "outra-senha-1", "outra-senha-2").confirmar).toMatch(/igual/);
  });

  it("recusa campos vazios, um erro por campo", () => {
    expect(Object.keys(validarSenha("", "", "")).sort()).toEqual(["atual", "confirmar", "nova"]);
  });
});
