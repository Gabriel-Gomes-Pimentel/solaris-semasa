/**
 * Configurações do perfil, sem nada de tela: validação do nome e da troca de senha.
 * O perfil tem só nome, e-mail institucional e senha, os dados da Tabela 3 da LGPD (sem foto, telefone, cargo ou setor).
 * É uma SIMULAÇÃO: a senha nova não é guardada em lugar nenhum e a senha de demonstração continua valendo.
 */
import { SENHA_DE_DEMONSTRACAO } from "../acesso/autenticacao.ts";

export const TAMANHO_MINIMO_SENHA = 8;
export const TAMANHO_MAXIMO_NOME = 80;

/** Mensagem de erro do nome, ou `null` se estiver bom. */
export function validarNome(nome: string): string | null {
  const limpo = nome.trim();
  if (limpo.length < 2) return "Informe o nome (pelo menos 2 letras).";
  if (limpo.length > TAMANHO_MAXIMO_NOME) return `O nome pode ter até ${TAMANHO_MAXIMO_NOME} caracteres.`;
  return null;
}

export interface ErrosDeSenha {
  atual?: string;
  nova?: string;
  confirmar?: string;
}

/** Confere a troca de senha: a atual certa, a nova com 8 caracteres ou mais e diferente da atual, e a confirmação igual. */
export function validarSenha(atual: string, nova: string, confirmar: string, conferirAtual = true): ErrosDeSenha {
  const erros: ErrosDeSenha = {};
  if (atual === "") erros.atual = "Informe a senha atual.";
  else if (conferirAtual && atual !== SENHA_DE_DEMONSTRACAO) erros.atual = "A senha atual está incorreta.";
  if (nova === "") erros.nova = "Informe a nova senha.";
  else if (nova.length < TAMANHO_MINIMO_SENHA) erros.nova = `A nova senha precisa ter pelo menos ${TAMANHO_MINIMO_SENHA} caracteres.`;
  else if (nova === atual) erros.nova = "A nova senha precisa ser diferente da atual.";
  if (confirmar === "") erros.confirmar = "Repita a nova senha.";
  else if (nova !== "" && confirmar !== nova) erros.confirmar = "A confirmação não é igual à nova senha.";
  return erros;
}
