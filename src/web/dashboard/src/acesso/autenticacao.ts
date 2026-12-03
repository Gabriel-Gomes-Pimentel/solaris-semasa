/**
 * Acesso SIMULADO ao dashboard: login, sessão e perfis (RF014 e RN12).
 *
 * ATENÇÃO: isto é uma simulação para o protótipo. Não há servidor, não há senha real e nenhum dado pessoal
 * verdadeiro. Os usuários vêm dos dados simulados (`@solaris/compartilhado`, e-mails em `exemplo.invalid`)
 * e todos usam a mesma SENHA DE DEMONSTRAÇÃO abaixo, que é pública de propósito e não protege nada.
 * No sistema real, o login será feito no servidor, com senha guardada com hash (Sprint 3).
 *
 * Todas as funções recebem o instante atual (`agora`, em milissegundos) como parâmetro, para poderem ser testadas.
 */
import { usuarios, type Perfil, type Usuario } from "@solaris/compartilhado";
import { MODO_BANCO, entrarNoBanco } from "../dados/banco.ts";

/** Senha de demonstração, igual para todos os usuários simulados. Não é uma senha real. */
export const SENHA_DE_DEMONSTRACAO = "solaris-demo";

/** A sessão expira depois de 30 minutos sem uso (como diz a tela de configurações do Figma). */
export const TEMPO_DE_SESSAO_MS = 30 * 60 * 1000;

/** Sessão guardada no navegador (só o necessário: quem é, o perfil e quando expira). */
export interface Sessao {
  usuarioId: string;
  nome: string;
  perfil: Perfil;
  /** Instante (ms) em que a sessão expira; cada uso a renova. */
  expiraEm: number;
}

/** Por que o login não deu certo (mensagens claras na tela, sem detalhe técnico). */
export type MotivoDeFalha = "credencial_invalida" | "campos_vazios" | "sem_conexao";

export type ResultadoDoLogin =
  | { ok: true; sessao: Sessao }
  | { ok: false; motivo: MotivoDeFalha; campoEmail: boolean; campoSenha: boolean };

/** Telas internas e quem pode abrir cada uma. O cadastro de dispositivos é só da administração (RN12). */
export type Rota = "visao-geral" | "refugios" | "historico" | "dispositivos" | "manutencao" | "relatorio" | "cadastro" | "usuarios" | "configuracoes";

const SO_ADMINISTRACAO: Rota[] = ["cadastro", "usuarios"];

/**
 * Tenta entrar com e-mail e senha. O e-mail não diferencia maiúsculas de minúsculas.
 * A mensagem de erro é a mesma para e-mail desconhecido e senha errada, para não revelar quais e-mails existem.
 */
export function entrar(email: string, senha: string, agora: number): ResultadoDoLogin {
  const emailLimpo = email.trim().toLowerCase();
  if (emailLimpo === "" || senha === "") {
    return { ok: false, motivo: "campos_vazios", campoEmail: emailLimpo === "", campoSenha: senha === "" };
  }
  const usuario: Usuario | undefined = usuarios.find((u) => u.email.toLowerCase() === emailLimpo);
  if (!usuario || senha !== SENHA_DE_DEMONSTRACAO) {
    return { ok: false, motivo: "credencial_invalida", campoEmail: true, campoSenha: true };
  }
  return { ok: true, sessao: criarSessao(usuario, agora) };
}

/**
 * O login da tela: com o banco ligado (`MODO_BANCO`), é o Supabase Auth, e o perfil vem da linha ativa em `usuario`;
 * sem ele, é a simulação de `entrar`. A mensagem é a mesma para qualquer recusa.
 */
export async function entrarNoPainel(email: string, senha: string, agora: number): Promise<ResultadoDoLogin> {
  if (!MODO_BANCO) return entrar(email, senha, agora);
  if (email.trim() === "" || senha === "") return entrar(email, senha, agora); // mesma resposta de campos vazios
  let u: Awaited<ReturnType<typeof entrarNoBanco>>;
  try {
    u = await entrarNoBanco(email, senha);
  } catch {
    return { ok: false, motivo: "sem_conexao", campoEmail: false, campoSenha: false }; // a biblioteca do banco não foi baixada
  }
  if (!u) return { ok: false, motivo: "credencial_invalida", campoEmail: true, campoSenha: true };
  return { ok: true, sessao: criarSessao({ id: u.id, nome: u.nome, email: email.trim(), perfil: u.perfil }, agora) };
}

/** Cria uma sessão nova para o usuário, válida por `TEMPO_DE_SESSAO_MS`. */
export function criarSessao(usuario: Usuario, agora: number): Sessao {
  return { usuarioId: usuario.id, nome: usuario.nome, perfil: usuario.perfil, expiraEm: agora + TEMPO_DE_SESSAO_MS };
}

/** A sessão existe e ainda não expirou? */
export function sessaoValida(sessao: Sessao | null, agora: number): sessao is Sessao {
  return sessao !== null && agora < sessao.expiraEm;
}

/** Renova a sessão (cada uso adia a expiração em mais 30 minutos). */
export function renovarSessao(sessao: Sessao, agora: number): Sessao {
  return { ...sessao, expiraEm: agora + TEMPO_DE_SESSAO_MS };
}

/** O perfil pode abrir a tela? A consulta vê tudo, menos o cadastro; a administração vê tudo. */
export function podeAcessar(perfil: Perfil, rota: Rota): boolean {
  return perfil === "administracao" || !SO_ADMINISTRACAO.includes(rota);
}

const CHAVE = "solaris-sessao-simulada";

/** Lê a sessão do navegador (`sessionStorage`: some ao fechar a aba). Dado inválido ou indisponível vira "sem sessão". */
export function lerSessao(): Sessao | null {
  try {
    const bruto = sessionStorage.getItem(CHAVE);
    if (!bruto) return null;
    const s = JSON.parse(bruto) as Partial<Sessao>;
    const perfilOk = s.perfil === "consulta" || s.perfil === "administracao";
    return typeof s.usuarioId === "string" && typeof s.nome === "string" && typeof s.expiraEm === "number" && perfilOk
      ? (s as Sessao)
      : null;
  } catch {
    return null;
  }
}

/** Guarda a sessão (ou apaga, com `null`). Sem `sessionStorage`, o acesso simplesmente não persiste. */
export function guardarSessao(sessao: Sessao | null): void {
  try {
    if (sessao) sessionStorage.setItem(CHAVE, JSON.stringify(sessao));
    else sessionStorage.removeItem(CHAVE);
  } catch {
    /* shortcut: sem sessionStorage (modo restrito), a sessão não persiste entre recargas; ok para o protótipo */
  }
}
