/**
 * Acesso do dashboard ao banco (Supabase, card #160). Só liga quando o `.env` do dashboard tem `VITE_SUPABASE_URL` e
 * `VITE_SUPABASE_PUBLISHABLE_KEY` (a chave PÚBLICA; a secreta nunca vai para o navegador). Sem elas, o dashboard segue
 * com os dados simulados de `@solaris/compartilhado`, como antes.
 *
 * Em vez de mudar cada tela, `carregarDoBanco` troca o CONTEÚDO das mesmas listas que as telas já leem
 * (`refugios`, `dispositivos`, `chamados`, `historico`) e o "agora". O que cada tela pode ver é decidido pelo banco
 * (RLS e visões): quem não tem cadastro ativo lê zero linhas. A chave do dispositivo só aparece uma vez, quando é gerada (`trocarChaveNoBanco`);
 * depois disso o banco só devolve o final do hash.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { chamados, definirAgora, dispositivos, historico, refugios, usuarios, type Perfil, type Usuario } from "@solaris/compartilhado";
import { MARCA_AUTOMATICA, montarAlertas, type Alerta } from "../alertas/logica.ts";
import type { FormCadastro } from "../cadastro/validacao.ts";
import { bairroDaLista, enderecoCompleto, lerNumero } from "../cadastro/validacao.ts";
import { CODIGOS_SIMULADOS, chamadoDe, dispositivoDe, ehSimulado, historicoDe, inicioDaReleitura, juntarHistorico, paraBrasilia, refugioDe } from "./mapeamento.ts";

const URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const CHAVE_PUBLICA = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

/** O dashboard lê do banco? */
export const MODO_BANCO = Boolean(URL && CHAVE_PUBLICA);

/** O que as telas escrevem como origem dos números ("Dados simulados" só quando de fato são). */
export const ORIGEM_DOS_DADOS = MODO_BANCO ? "Dados do banco" : "Dados simulados";

let cliente: Promise<SupabaseClient> | null = null;
/** A biblioteca do Supabase só é baixada quando o painel vai falar com o banco, para a tela de entrada aparecer antes. */
function banco(): Promise<SupabaseClient> {
  // A sessão do login fica no sessionStorage: some ao fechar a aba, como a sessão do painel.
  cliente ??= import("@supabase/supabase-js").then(({ createClient }) =>
    createClient(URL!, CHAVE_PUBLICA!, { auth: { storage: globalThis.sessionStorage, autoRefreshToken: true } }),
  );
  return cliente;
}

export interface UsuarioLogado {
  id: string;
  nome: string;
  perfil: Perfil;
}

/** Entra com e-mail e senha (Supabase Auth) e confere que a conta tem cadastro ativo em `usuario`. `null` = recusado. */
export async function entrarNoBanco(email: string, senha: string): Promise<UsuarioLogado | null> {
  const { data, error } = await (await banco()).auth.signInWithPassword({ email: email.trim().toLowerCase(), password: senha });
  if (error || !data.user) return null;
  const u = await (await banco()).from("usuario").select("id, nome, perfil").eq("auth_id", data.user.id).maybeSingle();
  if (!u.data) {
    await sairDoBanco(); // conta sem cadastro (ou inativa): estar logado não basta (README do banco)
    return null;
  }
  return u.data as UsuarioLogado;
}

export async function sairDoBanco(): Promise<void> {
  historicoLidoEm = null; // a próxima entrada lê o histórico inteiro de novo
  await (await banco()).auth.signOut();
}

/**
 * Lê tudo, em páginas (o PostgREST devolve no máximo 1.000 linhas por chamada). A ordem precisa distinguir as linhas:
 * com empate, uma linha pode faltar ou se repetir entre duas páginas. `desde` limita às leituras a partir desse instante.
 */
async function lerTudo(visao: string, ordem: string[], desde: string | null = null, fora: readonly string[] = []): Promise<Record<string, unknown>[]> {
  const tudo: Record<string, unknown>[] = [];
  for (let de = 0; ; de += 1000) {
    let consulta = (await banco()).from(visao).select("*");
    for (const coluna of ordem) consulta = consulta.order(coluna);
    if (desde) consulta = consulta.gte("coletada_em", desde);
    if (fora.length) consulta = consulta.not("dispositivo_id", "in", `(${fora.join(",")})`); // só as visões com dispositivo_id
    const { data, error } = await consulta.range(de, de + 999);
    if (error) throw new Error(`Não foi possível ler ${visao}.`);
    tudo.push(...data);
    if (data.length < 1000) return tudo;
  }
}

const finais: Record<string, string> = {};
const revogadas = new Set<string>();

/** A chave do dispositivo está revogada? (Só a administração enxerga a credencial; para a consulta é sempre falso.) */
export const chaveRevogadaNoBanco = (id: string) => revogadas.has(id);

/** O "agora" do banco na última leitura que deu certo. `null` = o histórico ainda não veio do banco. */
let historicoLidoEm: string | null = null;

/**
 * Troca o conteúdo das listas das telas pelo que está no banco. Chamar depois do login e depois de cada escrita.
 * Com `soLeiturasNovas` (a releitura automática), o histórico já carregado fica e só as leituras recentes são buscadas.
 */
export async function carregarDoBanco({ soLeiturasNovas = false } = {}): Promise<void> {
  const desde =
    soLeiturasNovas && historicoLidoEm ? inicioDaReleitura(historico, historicoLidoEm, Math.max(0, ...dispositivos.map((d) => d.intervalo_envio_s))) : null;
  const b = await banco();
  const [agora, refs, disps, cham, hist, cred, usrs, avisos, lidos] = await Promise.all([
    b.rpc("agora"),
    lerTudo("refugio_painel", ["id"]),
    lerTudo("dispositivo_painel", ["id"]),
    lerTudo("manutencao_painel", ["chamado_id"], null, CODIGOS_SIMULADOS),
    lerTudo("historico_refugio", ["coletada_em", "dispositivo_id"], desde, CODIGOS_SIMULADOS),
    b.from("credencial_dispositivo").select("dispositivo_id, chave_final, revogada_em"), // só a administração lê
    b.from("usuario").select("id, nome, email, perfil, geral").order("id"), // a administração lê todos; a consulta, só a própria
    b.from("chamado").select("id, dispositivo_id, componente, diagnostico, aberto_em, encerrado_em").like("diagnostico", `${MARCA_AUTOMATICA}%`).order("aberto_em", { ascending: false }).limit(30),
    b.from("alerta_lido").select("chamado_id"), // a política devolve só as marcações de quem está logado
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
  // Os simulados ficam no banco (o app os usa), mas o painel mostra só o que é real: tira os dispositivos e os refúgios deles.
  const reais = disps.filter((d) => !ehSimulado(d.id));
  const refugiosSimulados = new Set(disps.filter((d) => ehSimulado(d.id)).map((d) => String(d.refugio_id)));
  refugios.splice(0, refugios.length, ...refs.filter((r) => !refugiosSimulados.has(String(r.id))).map(refugioDe));
  dispositivos.splice(0, dispositivos.length, ...reais.map((d) => dispositivoDe(d, finais)));
  chamados.splice(0, chamados.length, ...cham.map(chamadoDe));
  alertas.splice(0, alertas.length, ...montarAlertas(avisos.data ?? [], lidos.data ?? [], dispositivos, refugios));
  if (!desde) for (const k of Object.keys(historico)) delete historico[k];
  juntarHistorico(historico, historicoDe(hist));
  historicoLidoEm = paraBrasilia(agora.data);
}

/** Os alertas do sino, os mais novos primeiro. */
export const alertas: Alerta[] = [];

export async function marcarAlertasLidos(usuarioId: string, ids: number[]): Promise<void> {
  const { error } = await (await banco())
    .from("alerta_lido")
    .upsert(ids.map((chamado_id) => ({ usuario_id: usuarioId, chamado_id })), { onConflict: "usuario_id,chamado_id", ignoreDuplicates: true });
  if (error) throw new Error("não foi possível marcar");
  for (const a of alertas) if (ids.includes(a.id)) a.lido = true;
}

const MENSAGENS: Record<string, string> = {
  "23505": "Já existe um refúgio com esse nome ou um dispositivo com esse código.",
  "42501": "Seu perfil não pode fazer esta ação.",
  P0002: "Escolha um bairro da lista.",
  "23514": "Algum campo não passou na validação do banco. Confira nome, e-mail e perfil.",
};
const mensagemDe = (e: { code?: string } | null) => (e?.code && MENSAGENS[e.code]) || "Não foi possível gravar no banco. Tente de novo.";

/** Grava o refúgio e o dispositivo (RF011, RF012) em UMA operação do banco: se um dos dois for recusado, nenhum fica. Devolve a mensagem se ele recusar. */
export async function cadastrarNoBanco(f: FormCadastro): Promise<{ id: string } | { erro: string }> {
  const em24h = f.funcionamento === "24h";
  const { data, error } = await (await banco()).rpc("cadastrar_refugio", {
    p_nome: f.nome.trim(),
    p_tipo: f.tipo,
    p_bairro: bairroDaLista(f.bairro),
    p_endereco: enderecoCompleto(f),
    p_latitude: lerNumero(f.latitude),
    p_longitude: lerNumero(f.longitude),
    p_funcionamento_24h: em24h,
    p_dias: em24h ? null : ["seg", "ter", "qua", "qui", "sex", "sab", "dom"],
    p_abre: em24h ? null : f.abre,
    p_fecha: em24h ? null : f.fecha,
    p_responsavel: "Equipe de gestão ambiental",
    p_dispositivo_id: f.codigo.trim().toUpperCase(),
    p_localizacao: f.descricaoLocal.trim(),
    p_situacao: f.situacao,
    p_intervalo_s: lerNumero(f.intervalo),
    p_firmware: "1.0.2",
    p_proxima_manutencao: "2027-01-31",
  });
  if (error) return { erro: mensagemDe(error) };
  await carregarDoBanco();
  return { id: data as string };
}

/** Exclui um refúgio que nunca teve leitura nem chamado; o banco confere o perfil e o histórico. Devolve a mensagem se ele recusar. */
export async function excluirNoBanco(id: string): Promise<string | null> {
  const { error } = await (await banco()).rpc("excluir_refugio", { p_refugio: id });
  if (error) return error.code === "23503" ? "Este refúgio já tem leituras ou chamados e não pode ser excluído: marque o dispositivo como inativo." : error.code === "42501" ? MENSAGENS["42501"]! : "Não foi possível excluir. Tente de novo.";
  await carregarDoBanco();
  return null;
}

/**
 * Gera uma chave nova (a antiga deixa de valer) ou revoga. A chave gerada é devolvida UMA vez, para a tela mostrá-la com o botão de copiar:
 * o banco guarda só o hash e não há como ver a chave de novo. Quem chama não pode guardá-la (nem em estado depois de fechada, nem no
 * armazenamento do navegador) nem escrevê-la no console.
 */
export async function trocarChaveNoBanco(id: string, acao: "rotacionar" | "revogar"): Promise<{ erro: string } | { chave: string | null }> {
  const { data, error } = await (await banco()).rpc(acao === "rotacionar" ? "gerar_chave_dispositivo" : "revogar_chave_dispositivo", { p_dispositivo_id: id });
  if (error) return { erro: mensagemDe(error) };
  await carregarDoBanco();
  return { chave: acao === "rotacionar" ? (data as string) : null };
}

/** Salva o nome de quem está logado (a consulta só altera o próprio nome; o banco confere). Devolve a mensagem de erro, se houver. */
export async function salvarNomeNoBanco(usuarioId: string, nome: string): Promise<string | null> {
  const { error } = await (await banco()).from("usuario").update({ nome }).eq("id", usuarioId);
  return error ? mensagemDe(error) : null;
}

/** Troca a senha de quem está logado. A senha atual é conferida pelo Supabase Auth (entrando de novo com ela). */
export async function trocarSenhaNoBanco(atual: string, nova: string): Promise<"ok" | "atual_incorreta" | "erro"> {
  const b = await banco();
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

const API = (import.meta.env.VITE_API_URL as string | undefined) ?? ""; // vazio: o mesmo endereço do painel (em desenvolvimento, o proxy do Vite leva /api ao servidor)

/**
 * Os logins são criados, alterados e apagados pelo SERVIDOR (`src/servidor`), com a chave secreta do Supabase, que não pode ir para o
 * navegador; ele confere de novo que quem pede é administração ativa e aplica as regras. Devolve a mensagem de erro, se houver.
 */
async function pedirAoServidor(metodo: "POST" | "PATCH" | "DELETE", caminho: string, corpo?: object): Promise<string | null> {
  const token = (await (await banco()).auth.getSession()).data.session?.access_token;
  if (!token) return "Sua sessão expirou. Entre de novo.";
  const r = await fetch(`${API}/api/usuarios${caminho}`, {
    method: metodo,
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: corpo && JSON.stringify(corpo),
  });
  if (r.status === 401) return "Sua sessão expirou. Entre de novo.";
  const erro = r.ok ? undefined : ((await r.json().catch(() => null)) as { erro?: string } | null)?.erro;
  // Relê mesmo quando deu errado (a conta pode ter mudado pela metade); falhar aqui não desfaz o que o servidor já fez.
  await carregarDoBanco({ soLeiturasNovas: true }).catch(() => undefined);
  if (r.ok) return null;
  // O nosso servidor sempre responde com a frase do erro; sem ela, quem respondeu foi o proxy, com o servidor desligado.
  return erro ? `${erro[0]!.toUpperCase()}${erro.slice(1)}.` : "O servidor do Solaris não respondeu. Confira se ele está ligado e tente de novo.";
}

export const cadastrarUsuarioNoBanco = (u: NovoUsuario) => pedirAoServidor("POST", "", u);
export const alterarUsuarioNoBanco = (id: string, u: Omit<NovoUsuario, "senha">) => pedirAoServidor("PATCH", `/${id}`, u);
export const excluirUsuarioNoBanco = (id: string) => pedirAoServidor("DELETE", `/${id}`);
