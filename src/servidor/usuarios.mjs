/**
 * /api/usuarios: a administração cadastra (POST), edita (PATCH /<id>) e exclui (DELETE /<id>) quem usa o painel (RN12). Substitui a
 * função que escrevia dentro do schema `auth`: aqui o login é criado, alterado e apagado pela API administrativa do Supabase.
 *
 * Quem pode: só quem manda um token de login válido E tem uma linha ATIVA de `usuario` com perfil `administracao`. A consulta, o inativo e
 * a conta sem cadastro recebem 403. A senha inicial chega no corpo (por HTTPS), vai direto ao Supabase e não é guardada nem registrada.
 * Se a linha de `usuario` falhar depois de criar o login, o login é apagado: não sobra conta sem cadastro.
 *
 * Contas de administração são protegidas: ninguém as exclui, e nelas só o nome muda (senão bastaria rebaixar para depois excluir).
 * A exceção é a administração geral, que edita e exclui as outras; a conta geral é protegida de todos.
 */
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const LIMITE_CORPO = 2048;
const COM_ID = /^\/api\/usuarios\/(usuario-\d{3,})$/;
const REPETIDO = "esse e-mail já tem cadastro";

const responder = (res, status, corpo, cabecalhos = {}) => {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...cabecalhos });
  res.end(JSON.stringify(corpo));
};

async function lerCorpo(req) {
  let tamanho = 0;
  const partes = [];
  for await (const p of req) {
    tamanho += p.length;
    if (tamanho > LIMITE_CORPO) return null;
    partes.push(p);
  }
  try {
    return JSON.parse(Buffer.concat(partes).toString("utf8"));
  } catch {
    return null;
  }
}

/** Nome, e-mail e perfil, iguais no cadastro e na edição. `erro` diz o que está errado. */
function lerDados(c) {
  const nome = typeof c?.nome === "string" ? c.nome.trim() : "";
  const email = typeof c?.email === "string" ? c.email.trim().toLowerCase() : "";
  const perfil = c?.perfil;
  if (nome.length < 2 || nome.length > 80) return { erro: "nome: de 2 a 80 caracteres" };
  if (!EMAIL.test(email) || email.length > 254) return { erro: "e-mail inválido" };
  if (perfil !== "consulta" && perfil !== "administracao") return { erro: "perfil inválido" };
  return { dados: { nome, email, perfil } };
}

async function cadastrar(banco, quem, corpo, res, cors) {
  const { dados, erro } = lerDados(corpo);
  if (erro) return responder(res, 400, { erro }, cors);
  const senha = typeof corpo.senha === "string" ? corpo.senha : "";
  if (senha.length < 8 || senha.length > 72) return responder(res, 400, { erro: "a senha precisa ter de 8 a 72 caracteres" }, cors); // 72: limite do bcrypt

  const login = await banco.criarLogin(dados.email, senha).catch(() => ({ erro: "falha" }));
  if (login.erro) return responder(res, login.erro === "repetido" ? 409 : 502, { erro: login.erro === "repetido" ? REPETIDO : "não foi possível criar o login" }, cors);
  const linha = await banco.inserirUsuario({ authId: login.id, ...dados, cadastradoPor: quem.id }).catch(() => ({ erro: "falha" }));
  if (linha.erro) {
    await banco.apagarLogin(login.id).catch(() => {});
    return responder(res, linha.erro === "repetido" ? 409 : 502, { erro: linha.erro === "repetido" ? REPETIDO : "não foi possível gravar o usuário" }, cors);
  }
  return responder(res, 201, { ok: true }, cors);
}

const protegida = (quem, alvo) => alvo.perfil === "administracao" && (alvo.geral || !quem.geral);

async function editar(banco, quem, alvo, corpo, res, cors) {
  const { dados, erro } = lerDados(corpo);
  if (erro) return responder(res, 400, { erro }, cors);
  const antes = { nome: alvo.nome, email: alvo.email, perfil: alvo.perfil };
  const mudouEmail = dados.email !== antes.email.toLowerCase();
  if (protegida(quem, alvo) && (mudouEmail || dados.perfil !== "administracao")) {
    return responder(res, 403, { erro: "em conta de administração só o nome pode ser alterado" }, cors);
  }
  // A linha primeiro: se o login recusar o e-mail novo, ela volta como estava.
  const linha = await banco.atualizarUsuario(alvo.id, dados, antes.perfil).catch(() => ({ erro: "falha" }));
  if (linha.erro) return responder(res, linha.erro === "repetido" ? 409 : 502, { erro: linha.erro === "repetido" ? REPETIDO : "não foi possível gravar o usuário" }, cors);
  if (mudouEmail && alvo.authId) {
    const login = await banco.trocarEmailDoLogin(alvo.authId, dados.email).catch(() => ({ erro: "falha" }));
    if (login.erro) {
      await banco.atualizarUsuario(alvo.id, antes, dados.perfil).catch(() => {});
      return responder(res, login.erro === "repetido" ? 409 : 502, { erro: login.erro === "repetido" ? REPETIDO : "não foi possível trocar o e-mail do login" }, cors);
    }
  }
  return responder(res, 200, { ok: true }, cors);
}

async function excluir(banco, quem, alvo, res, cors) {
  if (alvo.id === quem.id) return responder(res, 403, { erro: "você não pode excluir a própria conta" }, cors);
  if (protegida(quem, alvo)) return responder(res, 403, { erro: "conta de administração não pode ser excluída" }, cors);
  const linha = await banco.apagarUsuario(alvo.id, alvo.perfil).catch(() => ({ erro: "falha" }));
  if (linha.erro === "vinculado") return responder(res, 409, { erro: "essa conta cadastrou outras e precisa continuar no histórico" }, cors);
  if (linha.erro) return responder(res, 502, { erro: "não foi possível excluir o usuário" }, cors);
  if (alvo.authId) {
    // Sem a linha de `usuario` o login já não acessa nada; mas, se ele sobrar no Supabase, o mesmo e-mail não pode voltar.
    const sobrou = await banco.apagarLogin(alvo.authId).then(() => false, () => true);
    if (sobrou) return responder(res, 502, { erro: "a conta perdeu o acesso, mas o login ficou no Supabase: apague-o lá antes de cadastrar o mesmo e-mail" }, cors);
  }
  return responder(res, 200, { ok: true }, cors);
}

/** `origens`: endereços do painel que podem chamar (CORS). Sem a origem na lista, o navegador não deixa a página ler a resposta. */
export function criarRotas({ banco, origens }) {
  return async function rotear(req, res) {
    const origem = req.headers.origin;
    const cors = origem && origens.includes(origem)
      ? { "Access-Control-Allow-Origin": origem, Vary: "Origin", "Access-Control-Allow-Headers": "Authorization, Content-Type", "Access-Control-Allow-Methods": "POST, PATCH, DELETE, OPTIONS" }
      : {};
    const url = new URL(req.url ?? "/", "http://x");
    if (url.pathname === "/saude") return responder(res, 200, { ok: true });
    const id = COM_ID.exec(url.pathname)?.[1];
    if (url.pathname !== "/api/usuarios" && !id) return responder(res, 404, { erro: "não encontrado" });
    if (req.method === "OPTIONS") {
      res.writeHead(204, cors);
      return res.end();
    }
    if (!(id ? ["PATCH", "DELETE"] : ["POST"]).includes(req.method)) return responder(res, 405, { erro: "método não permitido" }, cors);

    const token = /^Bearer (.+)$/.exec(req.headers.authorization ?? "")?.[1];
    const authId = token ? await banco.donoDoToken(token).catch(() => null) : null;
    if (!authId) return responder(res, 401, { erro: "faça login" }, cors);
    const quem = await banco.usuarioAtivo(authId).catch(() => null);
    if (quem?.perfil !== "administracao") return responder(res, 403, { erro: "só a administração gerencia usuários" }, cors);

    if (!id) return cadastrar(banco, quem, await lerCorpo(req), res, cors);
    const alvo = await banco.buscarUsuario(id).catch(() => undefined);
    if (alvo === undefined) return responder(res, 502, { erro: "banco indisponível" }, cors);
    if (!alvo) return responder(res, 404, { erro: "usuário não encontrado" }, cors);
    if (req.method === "DELETE") return excluir(banco, quem, alvo, res, cors);
    return editar(banco, quem, alvo, await lerCorpo(req), res, cors);
  };
}
