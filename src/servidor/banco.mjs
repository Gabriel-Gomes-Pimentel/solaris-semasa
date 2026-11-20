/**
 * Ligação do servidor com o Supabase, com a chave SECRETA (service_role): ela ignora a RLS e só existe aqui, nunca no navegador.
 * O que o servidor pode fazer é limitado pelo código desta pasta e pelas funções do banco que ele chama (`operacoes.sql`).
 */
import { createClient } from "@supabase/supabase-js";

export function criarBanco({ url, chaveSecreta }) {
  const sb = createClient(url, chaveSecreta, { auth: { persistSession: false, autoRefreshToken: false } });
  return {
    // ---- ingestão ----------------------------------------------------------------------------------------------
    async verificar(id, chave) {
      const { data, error } = await sb.rpc("chave_do_dispositivo_vale", { p_dispositivo_id: id, p_chave: chave });
      if (error) throw new Error("banco indisponível");
      return data === true;
    },
    async registrar(id, chave, l) {
      const { data, error } = await sb.rpc("registrar_leitura", {
        p_dispositivo_id: id, p_chave: chave, p_coletada_em: l.coletadaEm, p_estado: l.estado, p_temperatura: l.temperatura, p_umidade: l.umidade,
      });
      if (error) {
        // 28000 = a chave deixou de valer; 22008 e 23xxx = a leitura é inaceitável (não adianta reenviar)
        throw Object.assign(new Error("recusada"), { credencial: error.code === "28000", inaceitavel: ["22008", "23514", "23505"].includes(error.code) });
      }
      return data;
    },
    // ---- usuários ----------------------------------------------------------------------------------------------
    /** Quem é o dono deste token de login? (a chave secreta confere o token no Supabase Auth) */
    async donoDoToken(jwt) {
      const { data, error } = await sb.auth.getUser(jwt);
      return error || !data.user ? null : data.user.id;
    },
    /** Linha ATIVA de `usuario` do login, ou nulo. */
    async usuarioAtivo(authId) {
      const { data } = await sb.from("usuario").select("id, perfil").eq("auth_id", authId).eq("ativo", true).maybeSingle();
      return data ?? null;
    },
    async criarLogin(email, senha) {
      const { data, error } = await sb.auth.admin.createUser({ email, password: senha, email_confirm: true });
      if (error) return { erro: /already|registered|exists/i.test(error.message) ? "repetido" : "falha" };
      return { id: data.user.id };
    },
    async apagarLogin(authId) {
      await sb.auth.admin.deleteUser(authId);
    },
    async inserirUsuario({ authId, nome, email, perfil, cadastradoPor }) {
      const { error } = await sb.from("usuario").insert({ auth_id: authId, nome, email, perfil, cadastrado_por: cadastradoPor });
      return error ? { erro: error.code === "23505" ? "repetido" : "falha" } : {};
    },
  };
}
