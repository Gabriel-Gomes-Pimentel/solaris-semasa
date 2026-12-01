import { describe, expect, it } from "vitest";
import type { Usuario } from "@solaris/compartilhado";
import { filtrarUsuarios, motivoParaNaoExcluir, soONomeMuda, validarUsuario } from "./logica.ts";

const admin: Usuario = { id: "usuario-001", nome: "Alice", email: "alice@exemplo.invalid", perfil: "administracao" };
const outroAdmin: Usuario = { id: "usuario-002", nome: "Bruno", email: "bruno@exemplo.invalid", perfil: "administracao" };
const consulta: Usuario = { id: "usuario-003", nome: "Álvaro", email: "alvaro@exemplo.invalid", perfil: "consulta" };
const lista = [outroAdmin, consulta, admin];

describe("gestão de usuários (RN12)", () => {
  it("só conta de consulta que não é a própria pode ser excluída", () => {
    expect(motivoParaNaoExcluir(consulta, admin.id)).toBeNull();
    expect(motivoParaNaoExcluir(outroAdmin, admin.id)).not.toBeNull();
    expect(motivoParaNaoExcluir(admin, admin.id)).toBe("Sua conta");
    expect([soONomeMuda(outroAdmin), soONomeMuda(consulta)]).toEqual([true, false]);
  });

  it("valida nome, e-mail repetido e a senha só no cadastro", () => {
    const f = { nome: "A", email: "ALICE@exemplo.invalid", perfil: "consulta" as const, senha: "" };
    expect(Object.keys(validarUsuario(f, lista, null))).toEqual(["nome", "email", "senha"]);
    expect(validarUsuario({ ...f, nome: "Alice N." }, lista, admin.id)).toEqual({}); // o próprio e-mail não conta como repetido
  });

  it("busca sem acento por nome ou e-mail, em ordem alfabética", () => {
    expect(filtrarUsuarios(lista, "alva").map((u) => u.id)).toEqual([consulta.id]);
    expect(filtrarUsuarios(lista, "").map((u) => u.nome)).toEqual(["Alice", "Álvaro", "Bruno"]);
  });
});
