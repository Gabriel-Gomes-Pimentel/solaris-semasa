/**
 * Regras da gestão de usuários (RN12), sem nada de tela. A proteção das contas de administração vale de verdade no servidor
 * (`src/servidor`) e no banco (`acesso.sql`); aqui ela só decide o que a tela oferece.
 */
import type { Perfil, Usuario } from "@solaris/compartilhado";
import { TAMANHO_MINIMO_SENHA, validarNome } from "../perfil/logica.ts";

export const ROTULO_PERFIL: Record<Perfil, string> = { consulta: "Consulta", administracao: "Administração" };

/** Quem está logado é a administração geral? (no modo simulado não há) */
export const ehGeral = (lista: Usuario[], id: string): boolean => lista.some((u) => u.id === id && u.geral === true);

export const rotuloDe = (u: Usuario): string => (u.geral ? "Administração geral" : ROTULO_PERFIL[u.perfil]);

/** Em conta de administração só o nome muda; a administração geral mexe nas outras, e a conta dela ninguém muda. */
export const soONomeMuda = (alvo: Usuario, souGeral: boolean): boolean => alvo.perfil === "administracao" && (alvo.geral === true || !souGeral);

/** Por que a conta não pode ser excluída; `null` = pode. */
export function motivoParaNaoExcluir(alvo: Usuario, meuId: string, souGeral: boolean): string | null {
  if (alvo.id === meuId) return "Sua conta";
  return soONomeMuda(alvo, souGeral) ? "Não pode ser excluída" : null;
}

export interface FormUsuario {
  nome: string;
  email: string;
  perfil: Perfil;
  senha: string;
}

export type ErrosDeUsuario = Partial<Record<"nome" | "email" | "senha", string>>;

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

/** Valida o formulário. `id` é o da conta em edição; `null` é um cadastro novo, que pede a senha inicial. */
export function validarUsuario(f: FormUsuario, existentes: Usuario[], id: string | null): ErrosDeUsuario {
  const erros: ErrosDeUsuario = {};
  const nome = validarNome(f.nome);
  if (nome) erros.nome = nome;
  const email = f.email.trim().toLowerCase();
  if (!EMAIL.test(email)) erros.email = "Informe um e-mail válido.";
  else if (existentes.some((u) => u.id !== id && u.email.toLowerCase() === email)) erros.email = "Esse e-mail já tem cadastro.";
  if (id === null && f.senha.length < TAMANHO_MINIMO_SENHA) erros.senha = `A senha inicial precisa ter pelo menos ${TAMANHO_MINIMO_SENHA} caracteres.`;
  return erros;
}

const simples = (t: string) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** Busca por nome ou e-mail, sem diferenciar acentos, em ordem alfabética. */
export function filtrarUsuarios(lista: Usuario[], busca: string): Usuario[] {
  const b = simples(busca.trim());
  return lista.filter((u) => simples(`${u.nome} ${u.email}`).includes(b)).sort((x, y) => x.nome.localeCompare(y.nome, "pt-BR"));
}
