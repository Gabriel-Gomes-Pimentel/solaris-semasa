/**
 * Tela "Usuários" (só administração, RN12): quem tem acesso ao painel e o cadastro de um novo servidor, com e-mail, perfil e senha
 * inicial. A pessoa troca a senha depois de entrar, em Configurações. Só funciona com o banco ligado (o login simulado não tem cadastro).
 */
import { useState, type FormEvent } from "react";
import { usuarios } from "@solaris/compartilhado";
import { MODO_BANCO, cadastrarUsuarioNoBanco } from "../dados/banco.ts";
import { TAMANHO_MINIMO_SENHA, validarNome } from "../perfil/logica.ts";

const ROTULO = { consulta: "Consulta", administracao: "Administração" } as const;
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export function Usuarios() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [perfil, setPerfil] = useState<"consulta" | "administracao">("consulta");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [feito, setFeito] = useState("");
  const [gravando, setGravando] = useState(false);

  async function enviar(e: FormEvent) {
    e.preventDefault();
    setFeito("");
    const problema =
      validarNome(nome) ??
      (EMAIL.test(email.trim()) ? null : "Informe um e-mail válido.") ??
      (senha.length < TAMANHO_MINIMO_SENHA ? `A senha inicial precisa ter pelo menos ${TAMANHO_MINIMO_SENHA} caracteres.` : null);
    setErro(problema ?? "");
    if (problema) return;
    setGravando(true);
    const msg = await cadastrarUsuarioNoBanco({ nome: nome.trim(), email: email.trim(), perfil, senha }).catch(() => "Não foi possível gravar no banco. Tente de novo.");
    setGravando(false);
    if (msg) return setErro(msg);
    setFeito(`${nome.trim()} foi cadastrado(a). Combine a senha inicial com a pessoa: ela pode trocá-la em Configurações do perfil.`);
    setNome("");
    setEmail("");
    setSenha("");
    setPerfil("consulta");
  }

  if (!MODO_BANCO) {
    return (
      <header className="cabecalho revela">
        <h1 className="painel-texto-titulo">Usuários</h1>
        <p className="painel-texto-tabela apoio">O cadastro de usuários só funciona com o dashboard ligado ao banco (veja o README do banco).</p>
      </header>
    );
  }
  return (
    <>
      <header className="cabecalho revela">
        <p className="painel-texto-sobrelinha sobrelinha">Administração</p>
        <h1 className="painel-texto-titulo">Usuários</h1>
        <p className="painel-texto-tabela apoio">Quem tem acesso ao painel. Só a administração cadastra.</p>
      </header>
      <div className="detalhe-grade detalhe-grade-iguais revela">
        <form className="cartao formulario" onSubmit={enviar} noValidate aria-labelledby="titulo-novo-usuario">
          <h2 id="titulo-novo-usuario" className="painel-texto-secao">Cadastrar usuário</h2>
          <label className="painel-texto-tabela-forte" htmlFor="usr-nome">Nome</label>
          <input id="usr-nome" className="campo" value={nome} onChange={(e) => setNome(e.target.value)} autoComplete="off" />
          <label className="painel-texto-tabela-forte" htmlFor="usr-email">E-mail institucional (é o do login)</label>
          <input id="usr-email" className="campo" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="off" />
          <label className="painel-texto-tabela-forte" htmlFor="usr-perfil">Perfil</label>
          <select id="usr-perfil" className="campo" value={perfil} onChange={(e) => setPerfil(e.target.value as typeof perfil)}>
            <option value="consulta">Consulta: só vê as informações</option>
            <option value="administracao">Administração: vê e altera cadastros, credenciais e usuários</option>
          </select>
          <label className="painel-texto-tabela-forte" htmlFor="usr-senha">Senha inicial</label>
          <input id="usr-senha" className="campo" type="password" value={senha} onChange={(e) => setSenha(e.target.value)} autoComplete="new-password" aria-describedby="usr-ajuda" />
          <p id="usr-ajuda" className="painel-texto-tabela apoio">Pelo menos {TAMANHO_MINIMO_SENHA} caracteres. A pessoa troca a senha depois de entrar.</p>
          <button className="botao botao-primario painel-texto-corpo-forte" type="submit" disabled={gravando}>{gravando ? "Gravando…" : "Cadastrar usuário"}</button>
          {erro ? <p className="erro-campo painel-texto-tabela" role="alert">{erro}</p> : null}
          {feito ? <p className="aviso aviso-sucesso painel-texto-tabela" role="status">{feito}</p> : null}
        </form>
        <section className="cartao" aria-labelledby="titulo-lista-usuarios">
          <h2 id="titulo-lista-usuarios" className="painel-texto-secao">Com acesso ({usuarios.length})</h2>
          <ul>
            {usuarios.map((u) => (
              <li key={u.id} className="painel-texto-tabela">
                <strong>{u.nome}</strong> · {ROTULO[u.perfil]} · {u.email}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
