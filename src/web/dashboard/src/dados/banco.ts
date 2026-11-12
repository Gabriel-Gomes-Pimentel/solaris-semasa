/**
 * Acesso do dashboard ao banco (Supabase, card #160). Só liga quando o `.env` do dashboard tem `VITE_SUPABASE_URL` e
 * `VITE_SUPABASE_PUBLISHABLE_KEY` (a chave PÚBLICA; a secreta nunca vai para o navegador). Sem elas, o dashboard segue
 * com os dados simulados de `@solaris/compartilhado`, como antes.
 *
 * Em vez de mudar cada tela, `carregarDoBanco` troca o CONTEÚDO das mesmas listas que as telas já leem
 * (`refugios`, `dispositivos`, `chamados`, `historico`) e o "agora". O que cada tela pode ver é decidido pelo banco
 * (RLS e visões): quem não tem cadastro ativo lê zero linhas. A chave do dispositivo nunca passa por aqui: o banco
 * só devolve o final do hash, e as funções de gerar e revogar não têm o resultado mostrado em lugar nenhum.
 */
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { chamados, definirAgora, dispositivos, historico, refugios, usuarios, type Perfil, type Usuario } from "@solaris/compartilhado";
import type { FormCadastro } from "../cadastro/validacao.ts";
import { lerNumero } from "../cadastro/validacao.ts";
import { chamadoDe, dispositivoDe, historicoDe, paraBrasilia, refugioDe } from "./mapeamento.ts";

const URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const CHAVE_PUBLICA = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

/** O dashboard lê do banco? */
export const MODO_BANCO = Boolean(URL && CHAVE_PUBLICA);

let cliente: SupabaseClient | null = null;
function banco(): SupabaseClient {
  // A sessão do login fica no sessionStorage: some ao fechar a aba, como a sessão do painel.
  cliente ??= createClient(URL!, CHAVE_PUBLICA!, { auth: { storage: globalThis.sessionStorage, autoRefreshToken: true } });
  return cliente;
}

export interface UsuarioLogado {
  id: string;
  nome: string;
  perfil: Perfil;
}

/** Entra com e-mail e senha (Supabase Auth) e confere que a conta tem cadastro ativo em `usuario`. `null` = recusado. */
export async function entrarNoBanco(email: string, senha: string): Promise<UsuarioLogado | null> {
  const { data, error } = await banco().auth.signInWithPassword({ email: email.trim().toLowerCase(), password: senha });
  if (error || !data.user) return null;
  const u = await banco().from("usuario").select("id, nome, perfil").eq("auth_id", data.user.id).maybeSingle();
  if (!u.data) {
    await sairDoBanco(); // conta sem cadastro (ou inativa): estar logado não basta (README do banco)
    return null;
  }
  return u.data as UsuarioLogado;
}

export async function sairDoBanco(): Promise<void> {
  await banco().auth.signOut();
}

/** Lê tudo, em páginas (o PostgREST devolve no máximo 1.000 linhas por chamada). */
async function lerTudo(visao: string, ordem: string): Promise<Record<string, unknown>[]> {
  const tudo: Record<string, unknown>[] = [];
  for (let de = 0; ; de += 1000) {
    const { data, error } = await banco().from(visao).select("*").order(ordem).range(de, de + 999);
    if (error) throw new Error(`Não foi possível ler ${visao}.`);
    tudo.push(...data);
    if (data.length < 1000) return tudo;
  }
}

const finais: Record<string, string> = {};
const revogadas = new Set<string>();

/** A chave do dispositivo está revogada? (Só a administração enxerga a credencial; para a consulta é sempre falso.) */
export const chaveRevogadaNoBanco = (id: string) => revogadas.has(id);

/** Troca o conteúdo das listas das telas pelo que está no banco. Chamar depois do login e depois de cada escrita. */
export async function carregarDoBanco(): Promise<void> {
  const [agora, refs, disps, cham, hist, cred, usrs] = await Promise.all([
    banco().rpc("agora"),
    lerTudo("refugio_painel", "id"),
    lerTudo("dispositivo_painel", "id"),
    lerTudo("manutencao_painel", "chamado_id"),
    lerTudo("historico_refugio", "coletada_em"),
    banco().from("credencial_dispositivo").select("dispositivo_id, chave_final, revogada_em"), // só a administração lê
    banco().from("usuario").select("id, nome, email, perfil").order("id"), // a administração lê todos; a consulta, só a própria
  ]);
  if (agora.error || typeof agora.data !== "string") throw new Error("Não foi possível ler o horário do banco.");
  for (const k of Object.keys(finais)) delete finais[k];
  revogadas.clear();
  for (const c of cred.data ?? []) {
    finais[c.dispositivo_id] = String(c.chave_final);
    if (c.revogada_em) revogadas.add(c.dispositivo_id);
  }
  definirAgora(paraBrasilia(agora.data));
  usuarios.splice(0, usuarios.length, ...((usrs.data ?? []) as Usuario[]));
  refugios.splice(0, refugios.length, ...refs.map(refugioDe));
  dispositivos.splice(0, dispositivos.length, ...disps.map((d) => dispositivoDe(d, finais)));
  chamados.splice(0, chamados.length, ...cham.map(chamadoDe));
  for (const k of Object.keys(historico)) delete historico[k];
  Object.assign(historico, historicoDe(hist));
}

const MENSAGENS: Record<string, string> = {
  "23505": "Já existe um refúgio com esse nome ou um dispositivo com esse código.",
  "42501": "Seu perfil não pode fazer esta ação.",
  "23514": "Algum campo não passou na validação do banco. Confira nome, e-mail e perfil.",
};
const mensagemDe = (e: { code?: string } | null) => (e?.code && MENSAGENS[e.code]) || "Não foi possível gravar no banco. Tente de novo.";

/** Grava o refúgio e o dispositivo (RF011, RF012). As validações do banco valem: devolve a mensagem se ele recusar. */
export async function cadastrarNoBanco(f: FormCadastro): Promise<{ id: string } | { erro: string }> {
  const b = banco();
  const bairro = await b.from("bairro").select("id").eq("nome", f.bairro.trim()).maybeSingle();
  if (!bairro.data) return { erro: "Escolha um bairro da lista." };
  const r = await b
    .from("refugio")
    .insert({
      nome: f.nome.trim(),
      tipo: f.tipo,
      bairro_id: bairro.data.id,
      endereco: f.endereco.trim(),
      latitude: lerNumero(f.latitude),
      longitude: lerNumero(f.longitude),
      funcionamento_24h: f.funcionamento === "24h",
      dias_funcionamento: f.funcionamento === "24h" ? null : ["seg", "ter", "qua", "qui", "sex", "sab", "dom"],
      abre: f.funcionamento === "24h" ? null : f.abre,
      fecha: f.funcionamento === "24h" ? null : f.fecha,
      responsavel: "Equipe de gestão ambiental",
    })
    .select("id")
    .single();
  if (r.error) return { erro: mensagemDe(r.error) };
  const codigo = f.codigo.trim().toUpperCase();
  const d = await b.from("dispositivo").insert({
    id: codigo,
    refugio_id: r.data.id,
    nome: `Dispositivo ${codigo}`,
    localizacao_descritiva: f.descricaoLocal.trim(),
    situacao: f.situacao,
    intervalo_envio_s: lerNumero(f.intervalo),
    firmware: "1.0.2",
    proxima_manutencao: "2027-01-31",
  });
  if (d.error) {
    await b.from("refugio").delete().eq("id", r.data.id); // não deixa um refúgio sem dispositivo para trás
    return { erro: mensagemDe(d.error) };
  }
  await carregarDoBanco();
  return { id: r.data.id as string };
}

/** Gera uma chave nova (a antiga deixa de valer) ou revoga. A chave devolvida pelo banco é descartada: nunca é mostrada. */
export async function trocarChaveNoBanco(id: string, acao: "rotacionar" | "revogar"): Promise<string | null> {
  const { error } = await banco().rpc(acao === "rotacionar" ? "gerar_chave_dispositivo" : "revogar_chave_dispositivo", { p_dispositivo_id: id });
  if (error) return mensagemDe(error);
  await carregarDoBanco();
  return null;
}

/** Salva o nome de quem está logado (a consulta só altera o próprio nome; o banco confere). Devolve a mensagem de erro, se houver. */
export async function salvarNomeNoBanco(usuarioId: string, nome: string): Promise<string | null> {
  const { error } = await banco().from("usuario").update({ nome }).eq("id", usuarioId);
  return error ? mensagemDe(error) : null;
}

/** Troca a senha de quem está logado. A senha atual é conferida pelo Supabase Auth (entrando de novo com ela). */
export async function trocarSenhaNoBanco(atual: string, nova: string): Promise<"ok" | "atual_incorreta" | "erro"> {
  const b = banco();
  const email = (await b.auth.getUser()).data.user?.email;
  if (!email) return "erro";
  if ((await b.auth.signInWithPassword({ email, password: atual })).error) return "atual_incorreta";
  return (await b.auth.updateUser({ password: nova })).error ? "erro" : "ok";
}

export interface NovoUsuario {
  nome: string;
  email: string;
  perfil: Perfil;
  /** Senha INICIAL: a administração a combina com a pessoa, que a troca em Configurações. Não é guardada aqui. */
  senha: string;
}

/** A administração cadastra um servidor (login e perfil). Devolve a mensagem de erro, se o banco recusar. */
export async function cadastrarUsuarioNoBanco(u: NovoUsuario): Promise<string | null> {
  const { error } = await banco().rpc("criar_usuario", { p_email: u.email, p_senha: u.senha, p_nome: u.nome, p_perfil: u.perfil });
  if (error) return error.code === "22023" ? "A senha precisa ter ao menos 8 caracteres." : mensagemDe(error);
  await carregarDoBanco();
  return null;
}
