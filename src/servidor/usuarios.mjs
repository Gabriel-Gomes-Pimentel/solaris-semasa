/**
 * POST /api/usuarios: a administração cadastra um servidor do SEMASA (RN12). Substitui a função que escrevia dentro do schema `auth`:
 * aqui o login é criado pela API administrativa do Supabase, que é o caminho suportado.
 *
 * Quem pode: só quem manda um token de login válido E tem uma linha ATIVA de `usuario` com perfil `administracao`. A consulta, o inativo e
 * a conta sem cadastro recebem 403. A senha inicial chega no corpo (por HTTPS), vai direto ao Supabase e não é guardada nem registrada.
 * Se a linha de `usuario` falhar depois de criar o login, o login é apagado: não sobra conta sem cadastro.
 */
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const LIMITE_CORPO = 2048;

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

/** `origens`: endereços do painel que podem chamar (CORS). Sem a origem na lista, o navegador não deixa a página ler a resposta. */
export function criarRotas({ banco, origens }) {
  return async function rotear(req, res) {
    const origem = req.headers.origin;
    const cors = origem && origens.includes(origem)
      ? { "Access-Control-Allow-Origin": origem, Vary: "Origin", "Access-Control-Allow-Headers": "Authorization, Content-Type", "Access-Control-Allow-Methods": "POST, OPTIONS" }
      : {};
    const url = new URL(req.url ?? "/", "http://x");
    if (url.pathname === "/saude") return responder(res, 200, { ok: true });
    if (url.pathname !== "/api/usuarios") return responder(res, 404, { erro: "não encontrado" });
    if (req.method === "OPTIONS") {
      res.writeHead(204, cors);
      return res.end();
    }
    if (req.method !== "POST") return responder(res, 405, { erro: "método não permitido" }, cors);

    const token = /^Bearer (.+)$/.exec(req.headers.authorization ?? "")?.[1];
    const authId = token ? await banco.donoDoToken(token).catch(() => null) : null;
    if (!authId) return responder(res, 401, { erro: "faça login" }, cors);
    const quem = await banco.usuarioAtivo(authId).catch(() => null);
    if (quem?.perfil !== "administracao") return responder(res, 403, { erro: "só a administração cadastra usuários" }, cors);

    const c = await lerCorpo(req);
    const nome = typeof c?.nome === "string" ? c.nome.trim() : "";
    const email = typeof c?.email === "string" ? c.email.trim().toLowerCase() : "";
    const perfil = c?.perfil;
    const senha = typeof c?.senha === "string" ? c.senha : "";
    if (nome.length < 2 || nome.length > 80) return responder(res, 400, { erro: "nome: de 2 a 80 caracteres" }, cors);
    if (!EMAIL.test(email) || email.length > 254) return responder(res, 400, { erro: "e-mail inválido" }, cors);
    if (perfil !== "consulta" && perfil !== "administracao") return responder(res, 400, { erro: "perfil inválido" }, cors);
    if (senha.length < 8 || senha.length > 72) return responder(res, 400, { erro: "a senha precisa ter de 8 a 72 caracteres" }, cors); // 72: limite do bcrypt

    const login = await banco.criarLogin(email, senha).catch(() => ({ erro: "falha" }));
    if (login.erro) return responder(res, login.erro === "repetido" ? 409 : 502, { erro: login.erro === "repetido" ? "esse e-mail já tem cadastro" : "não foi possível criar o login" }, cors);
    const linha = await banco.inserirUsuario({ authId: login.id, nome, email, perfil, cadastradoPor: quem.id }).catch(() => ({ erro: "falha" }));
    if (linha.erro) {
      await banco.apagarLogin(login.id).catch(() => {});
      return responder(res, linha.erro === "repetido" ? 409 : 502, { erro: linha.erro === "repetido" ? "esse e-mail já tem cadastro" : "não foi possível gravar o usuário" }, cors);
    }
    return responder(res, 201, { ok: true }, cors);
  };
}
