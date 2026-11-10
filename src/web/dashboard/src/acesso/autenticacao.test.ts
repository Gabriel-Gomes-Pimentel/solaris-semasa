/** Testes do acesso simulado: login, sessão e perfis. Rodam com `npm test` (na pasta `src/`). */
import { describe, expect, it } from "vitest";
import { usuarios } from "@solaris/compartilhado";
import {
  SENHA_DE_DEMONSTRACAO,
  TEMPO_DE_SESSAO_MS,
  criarSessao,
  entrar,
  podeAcessar,
  renovarSessao,
  sessaoValida,
} from "./autenticacao.ts";

const AGORA = 1_000_000;
const admin = usuarios.find((u) => u.perfil === "administracao")!;
const consulta = usuarios.find((u) => u.perfil === "consulta")!;

describe("entrar", () => {
  it("entra com e-mail e senha de demonstração, e o perfil vem do usuário", () => {
    const r = entrar(admin.email, SENHA_DE_DEMONSTRACAO, AGORA);
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.sessao).toMatchObject({ usuarioId: admin.id, perfil: "administracao" });
  });
  it("não diferencia maiúsculas no e-mail e ignora espaços nas pontas", () => {
    expect(entrar(`  ${consulta.email.toUpperCase()} `, SENHA_DE_DEMONSTRACAO, AGORA).ok).toBe(true);
  });
  it("recusa senha errada e e-mail desconhecido com o mesmo motivo (não revela quais e-mails existem)", () => {
    const senhaErrada = entrar(admin.email, "errada", AGORA);
    const emailDesconhecido = entrar("ninguem@exemplo.invalid", SENHA_DE_DEMONSTRACAO, AGORA);
    for (const r of [senhaErrada, emailDesconhecido]) {
      expect(r).toEqual({ ok: false, motivo: "credencial_invalida", campoEmail: true, campoSenha: true });
    }
  });
  it("recusa campos vazios e aponta qual campo falta", () => {
    expect(entrar("", SENHA_DE_DEMONSTRACAO, AGORA)).toEqual({ ok: false, motivo: "campos_vazios", campoEmail: true, campoSenha: false });
    expect(entrar(admin.email, "", AGORA)).toEqual({ ok: false, motivo: "campos_vazios", campoEmail: false, campoSenha: true });
  });
});

describe("sessão (30 minutos sem uso)", () => {
  const sessao = criarSessao(admin, AGORA);
  it("vale até o instante de expiração e não depois", () => {
    expect(sessaoValida(sessao, AGORA + TEMPO_DE_SESSAO_MS - 1)).toBe(true);
    expect(sessaoValida(sessao, AGORA + TEMPO_DE_SESSAO_MS)).toBe(false);
  });
  it("sem sessão não vale", () => {
    expect(sessaoValida(null, AGORA)).toBe(false);
  });
  it("cada uso renova o prazo", () => {
    const renovada = renovarSessao(sessao, AGORA + 10 * 60 * 1000);
    expect(renovada.expiraEm).toBe(AGORA + 10 * 60 * 1000 + TEMPO_DE_SESSAO_MS);
  });
  it("a sessão guarda só id, nome, perfil e prazo (nada de senha ou e-mail)", () => {
    expect(Object.keys(sessao).sort()).toEqual(["expiraEm", "nome", "perfil", "usuarioId"]);
  });
});

describe("podeAcessar (RN12)", () => {
  it("a consulta abre as telas de leitura, mas não o cadastro", () => {
    for (const rota of ["visao-geral", "refugios", "historico", "dispositivos", "manutencao", "configuracoes"] as const) {
      expect(podeAcessar("consulta", rota)).toBe(true);
    }
    expect(podeAcessar("consulta", "cadastro")).toBe(false);
  });
  it("a administração abre tudo, inclusive o cadastro", () => {
    expect(podeAcessar("administracao", "cadastro")).toBe(true);
    expect(podeAcessar("administracao", "visao-geral")).toBe(true);
  });
});
