/**
 * Gestão de usuários (só administração, RN12): a lista de quem tem acesso (`#/usuarios`), o cadastro (`#/usuarios/novo`) e a edição
 * (`#/usuarios/<id>`). Em conta de administração só o nome muda e ela não é excluída, salvo pela administração geral. A pessoa troca a própria senha em
 * Configurações. Só funciona com o banco ligado (o login simulado não tem cadastro).
 */
import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { usuarios, type Usuario } from "@solaris/compartilhado";
import type { Sessao } from "../acesso/autenticacao.ts";
import { MODO_BANCO, alterarUsuarioNoBanco, cadastrarUsuarioNoBanco, excluirUsuarioNoBanco } from "../dados/banco.ts";
import { TAMANHO_MINIMO_SENHA } from "../perfil/logica.ts";
import { ROTULO_PERFIL, ehGeral, filtrarUsuarios, rotuloDe, motivoParaNaoExcluir, soONomeMuda, validarUsuario, type ErrosDeUsuario, type FormUsuario } from "./logica.ts";

interface Props {
  /** `null` = a lista; "novo" = cadastro; senão, o id da conta em edição. */
  id: string | null;
  sessao: Sessao;
  aoMudarNome: (nome: string) => void;
}

const indice = (n: number): CSSProperties => ({ "--i": n }) as CSSProperties;
const SEM_SERVIDOR = "Não foi possível falar com o servidor. Confira a conexão e tente de novo.";

/** O que o formulário gravou, para a lista dizer ao voltar (as telas remontam ao trocar de endereço). */
let avisoPendente = "";

export function Usuarios({ id, sessao, aoMudarNome }: Props) {
  if (!MODO_BANCO) {
    return (
      <header className="cabecalho revela">
        <h1 className="painel-texto-titulo">Usuários</h1>
        <p className="painel-texto-tabela apoio">A gestão de usuários só funciona com o dashboard ligado ao banco (veja o README do banco).</p>
      </header>
    );
  }
  if (id === null) return <Lista sessao={sessao} />;
  if (id === "novo") return <Formulario alvo={null} sessao={sessao} aoMudarNome={aoMudarNome} />;
  const alvo = usuarios.find((u) => u.id === id);
  if (!alvo) {
    return (
      <header className="cabecalho revela">
        <h1 className="painel-texto-titulo">Usuário não encontrado</h1>
        <p className="painel-texto-tabela apoio"><a className="link-linha" href="#/usuarios">Voltar para a lista</a></p>
      </header>
    );
  }
  return <Formulario key={alvo.id} alvo={alvo} sessao={sessao} aoMudarNome={aoMudarNome} />;
}

function Lista({ sessao }: { sessao: Sessao }) {
  const [busca, setBusca] = useState("");
  const [excluindo, setExcluindo] = useState<Usuario | null>(null);
  const [gravando, setGravando] = useState(false);
  const [erro, setErro] = useState("");
  const [feito, setFeito] = useState(() => avisoPendente);
  useEffect(() => {
    avisoPendente = "";
  }, []);
  const visiveis = filtrarUsuarios(usuarios, busca);
  const administradores = usuarios.filter((u) => u.perfil === "administracao").length;

  async function excluir(u: Usuario) {
    setGravando(true);
    setErro("");
    setFeito("");
    const msg = await excluirUsuarioNoBanco(u.id).catch(() => SEM_SERVIDOR);
    setGravando(false);
    setExcluindo(null);
    if (msg) return setErro(msg);
    setFeito(`${u.nome} foi excluído(a) e não consegue mais entrar.`);
  }

  return (
    <>
      <header className="cabecalho revela">
        <p className="painel-texto-sobrelinha sobrelinha">Administração</p>
        <h1 className="painel-texto-titulo">Usuários</h1>
        <p className="painel-texto-tabela apoio">
          {usuarios.length} com acesso ao painel: {administradores} de administração e {usuarios.length - administradores} de consulta.
        </p>
      </header>

      {feito ? <p className="aviso aviso-sucesso painel-texto-tabela" role="status">{feito}</p> : null}
      {erro ? <p className="aviso aviso-grave painel-texto-tabela" role="alert">{erro}</p> : null}

      <section className="cartao usuarios-cartao revela" style={indice(1)} aria-label="Contas">
        <div className="usuarios-barra">
          <input className="campo" type="search" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar por nome ou e-mail" aria-label="Buscar usuário por nome ou e-mail" />
          <a className="botao botao-primario painel-texto-corpo-forte" href="#/usuarios/novo">Novo usuário</a>
        </div>

        {excluindo ? (
          <div className="confirmacao" role="alertdialog" aria-label="Confirmar a exclusão" onKeyDown={(e) => e.key === "Escape" && setExcluindo(null)}>
            <p className="painel-texto-tabela">
              Excluir a conta de <strong>{excluindo.nome}</strong> ({excluindo.email})? Ela perde o acesso e isso não pode ser desfeito.
            </p>
            <div className="acoes">
              <button className="botao botao-primario painel-texto-corpo-forte" type="button" disabled={gravando} onClick={() => excluir(excluindo)}>{gravando ? "Excluindo…" : "Excluir conta"}</button>
              {/* O foco começa em Cancelar: um Enter distraído não apaga nada. */}
              <button className="botao botao-secundario painel-texto-corpo-forte" type="button" autoFocus disabled={gravando} onClick={() => setExcluindo(null)}>Cancelar</button>
            </div>
          </div>
        ) : null}

        <div className="tabela-rolavel">
          <table className="tabela painel-texto-tabela">
            <thead>
              <tr><th scope="col">Nome</th><th scope="col">E-mail</th><th scope="col">Perfil</th><th scope="col">Ações</th></tr>
            </thead>
            <tbody>
              {visiveis.map((u) => {
                const motivo = motivoParaNaoExcluir(u, sessao.usuarioId, ehGeral(usuarios, sessao.usuarioId));
                return (
                  <tr key={u.id}>
                    <td className="painel-texto-tabela-forte">{u.nome}</td>
                    <td>{u.email}</td>
                    <td><span className={`selo ${u.perfil === "administracao" ? "selo-confortavel" : "selo-sem-nivel"}`}>{rotuloDe(u)}</span></td>
                    <td>
                      <span className="usuarios-acoes">
                        <a className="link-linha" href={`#/usuarios/${u.id}`} aria-label={`Editar ${u.nome}`}>Editar</a>
                        {motivo ? (
                          <span className="apoio">{motivo}</span>
                        ) : (
                          <button className="botao-texto painel-texto-tabela-forte" type="button" aria-label={`Excluir ${u.nome}`} onClick={() => { setExcluindo(u); setErro(""); setFeito(""); }}>Excluir</button>
                        )}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {visiveis.length ? null : <p className="painel-texto-tabela apoio" role="status">Nenhuma conta com “{busca.trim()}”.</p>}
      </section>
    </>
  );
}

function Formulario({ alvo, sessao, aoMudarNome }: { alvo: Usuario | null; sessao: Sessao; aoMudarNome: (nome: string) => void }) {
  const [f, setF] = useState<FormUsuario>({ nome: alvo?.nome ?? "", email: alvo?.email ?? "", perfil: alvo?.perfil ?? "consulta", senha: "" });
  const [erros, setErros] = useState<ErrosDeUsuario>({});
  const [erro, setErro] = useState("");
  const [gravando, setGravando] = useState(false);
  const formulario = useRef<HTMLFormElement>(null);
  const souGeral = ehGeral(usuarios, sessao.usuarioId);
  const protegida = alvo !== null && soONomeMuda(alvo, souGeral);

  const muda = <K extends keyof FormUsuario>(campo: K, valor: FormUsuario[K]) => {
    setF((atual) => ({ ...atual, [campo]: valor }));
    setErros((e) => ({ ...e, [campo]: undefined }));
  };

  async function enviar(e: FormEvent) {
    e.preventDefault();
    const novos = validarUsuario(f, usuarios, alvo?.id ?? null);
    // Em conta protegida o e-mail não muda: um e-mail antigo fora do formato não pode impedir de corrigir o nome.
    if (protegida) delete novos.email;
    setErros(novos);
    const primeiro = (["nome", "email", "senha"] as const).find((c) => novos[c]);
    if (primeiro) return (formulario.current?.querySelector(`[name="${primeiro}"]`) as HTMLElement | null)?.focus();
    setErro("");
    setGravando(true);
    const dados = { nome: f.nome.trim(), email: f.email.trim().toLowerCase(), perfil: f.perfil };
    const msg = await (alvo ? alterarUsuarioNoBanco(alvo.id, dados) : cadastrarUsuarioNoBanco({ ...dados, senha: f.senha })).catch(() => SEM_SERVIDOR);
    setGravando(false);
    if (msg) return setErro(msg);
    if (alvo?.id === sessao.usuarioId) aoMudarNome(dados.nome);
    avisoPendente = alvo
      ? `As alterações de ${dados.nome} foram salvas.`
      : `${dados.nome} foi cadastrado(a). Combine a senha inicial com a pessoa: ela pode trocá-la em Configurações.`;
    window.location.hash = "#/usuarios";
  }

  const campo = (nome: keyof ErrosDeUsuario) => ({
    name: nome,
    id: `usr-${nome}`,
    className: erros[nome] ? "campo campo-erro" : "campo",
    "aria-invalid": erros[nome] ? (true as const) : undefined,
    "aria-describedby": erros[nome] ? `erro-usr-${nome}` : undefined,
  });
  const erroDe = (nome: keyof ErrosDeUsuario) => (erros[nome] ? <p id={`erro-usr-${nome}`} className="erro-campo painel-texto-tabela">{erros[nome]}</p> : null);

  return (
    <>
      <header className="cabecalho revela">
        <p className="painel-texto-sobrelinha sobrelinha"><a className="link-linha" href="#/usuarios">Usuários</a></p>
        <h1 className="painel-texto-titulo">{alvo ? "Editar usuário" : "Novo usuário"}</h1>
        <p className="painel-texto-tabela apoio">{alvo ? alvo.email : "A conta já nasce pronta para entrar com o e-mail e a senha inicial."}</p>
      </header>
      {erro ? <p className="aviso aviso-grave painel-texto-tabela" role="alert">{erro}</p> : null}
      <form className="cartao formulario formulario-estreito revela" style={indice(1)} ref={formulario} onSubmit={enviar} noValidate>
        <label className="painel-texto-tabela-forte" htmlFor="usr-nome">Nome</label>
        <input {...campo("nome")} value={f.nome} onChange={(e) => muda("nome", e.target.value)} autoComplete="off" />
        {erroDe("nome")}

        <label className="painel-texto-tabela-forte" htmlFor="usr-email">E-mail institucional (é o do login)</label>
        <input {...campo("email")} type="email" value={f.email} disabled={protegida} onChange={(e) => muda("email", e.target.value)} autoComplete="off" />
        {erroDe("email")}

        <fieldset className="perfis" disabled={protegida}>
          <legend className="painel-texto-tabela-forte">Perfil</legend>
          {([["consulta", "Só vê as informações."], ["administracao", "Vê e altera cadastros, credenciais e usuários."]] as const).map(([valor, explicacao]) => (
            <label key={valor} className="perfil-opcao painel-texto-tabela">
              <input type="radio" name="perfil" checked={f.perfil === valor} onChange={() => muda("perfil", valor)} />
              <span><strong>{ROTULO_PERFIL[valor]}</strong> {explicacao}</span>
            </label>
          ))}
        </fieldset>
        {protegida ? (
          <p className="painel-texto-tabela apoio">Conta protegida: só o nome pode ser alterado, e ela não pode ser excluída.</p>
        ) : f.perfil === "administracao" && !souGeral ? (
          <p className="confirmacao painel-texto-tabela" role="status">Atenção: depois de salvar como administração, só a administração geral poderá excluir a conta ou voltá-la para consulta.</p>
        ) : null}

        {alvo ? null : (
          <>
            <label className="painel-texto-tabela-forte" htmlFor="usr-senha">Senha inicial</label>
            <input {...campo("senha")} type="password" value={f.senha} onChange={(e) => muda("senha", e.target.value)} autoComplete="new-password" />
            {erroDe("senha")}
            <p className="painel-texto-tabela apoio">Pelo menos {TAMANHO_MINIMO_SENHA} caracteres. A pessoa troca a senha depois de entrar.</p>
          </>
        )}

        <div className="acoes">
          <button className="botao botao-primario painel-texto-corpo-forte" type="submit" disabled={gravando}>{gravando ? "Gravando…" : alvo ? "Salvar alterações" : "Cadastrar usuário"}</button>
          <a className="botao botao-secundario painel-texto-corpo-forte" href="#/usuarios">Cancelar</a>
        </div>
      </form>
    </>
  );
}
