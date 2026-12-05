import { describe, expect, it } from "vitest";
import { temaEfetivo } from "./tema.ts";

describe("tema", () => {
  it("sistema segue o computador; a escolha à mão vale sobre ele", () => {
    expect([temaEfetivo("sistema", true), temaEfetivo("sistema", false)]).toEqual(["escuro", "claro"]);
    expect([temaEfetivo("claro", true), temaEfetivo("escuro", false)]).toEqual(["claro", "escuro"]);
  });
});
