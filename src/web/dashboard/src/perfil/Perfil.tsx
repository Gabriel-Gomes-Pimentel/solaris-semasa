/**
 * Tela "Configurações do perfil" (P8 do Figma): nome, e-mail institucional e troca de senha de quem usa o painel.
 * Só os dados da Tabela 3 da LGPD: sem foto, telefone, cargo ou setor. A escolha da tela inicial fica só no navegador, fora
 * do perfil. É uma SIMULAÇÃO: o nome novo vale
 * só nesta sessão e a senha nova não é guardada em lugar nenhum (a senha de demonstração continua valendo).
 */
import { ehGeral } from "../usuarios/logica.ts";
import { useRef, useState, type CSSProperties, type FormEvent } from "react";
import { usuarios } from "@solaris/compartilhado";
import { MODO_BANCO, salvarNomeNoBanco, trocarSenhaNoBanco } from "../dados/banco.ts";
import { TEMPO_DE_SESSAO_MS, type Sessao } from "../acesso/autenticacao.ts";
import { validarNome, validarSenha, type ErrosDeSenha } from "./logica.ts";
import { AjustesDaTela } from "./AjustesDaTela.tsx";
import { Aparencia } from "./Aparencia.tsx";

const indice = (n: number): CSSProperties => ({ "--i": n }) as CSSProperties;

interface Props {
  sessao: Sessao;
  aoMudarNome: (nome: string) => void;
}

export function Perfil({ sessao, aoMudarNome }: Props) {
  const usuario = usuarios.find((u) => u.id === sessao.usuarioId);
  const [nome, setNome] = useState(sessao.nome);
  const [erroNome, setErroNome] = useState<string | null>(null);
  const [nomeSalvo, setNomeSalvo] = useState(false);
  const [atual, setAtual] = useState("");
  const [nova, setNova] = useState("");
  const [confirmar, setConfirmar] = useState("");
  const [erros, setErros] = useState<ErrosDeSenha>({});
  const [senhaTrocada, setSenhaTrocada] = useState(false);
  const campoNome = useRef<HTMLInputElement>(null);
  const campos = { atual: useRef<HTMLInputElement>(null), nova: useRef<HTMLInputElement>(null), confirmar: useRef<HTMLInputElement>(null) };

  const [erroServidor, setErroServidor] = useState("");

  async function salvarNome(e: FormEvent) {
    e.preventDefault();
    const erro = validarNome(nome);
    setErroNome(erro);
    setNomeSalvo(false);
    if (erro) return campoNome.current?.focus();
    if (MODO_BANCO) {
      const msg = await salvarNomeNoBanco(sessao.usuarioId, nome.trim());
      if (msg) return setErroNome(msg);
    }
    aoMudarNome(nome.trim());
    setNomeSalvo(true);
  }

  async function trocarSenha(e: FormEvent) {
    e.preventDefault();
    const e2 = validarSenha(atual, nova, confirmar, !MODO_BANCO); // com o banco, quem confere a senha atual é o Supabase Auth
    setErros(e2);
    setSenhaTrocada(false);
    setErroServidor("");
    const primeiro = (["atual", "nova", "confirmar"] as const).find((c) => e2[c]);
    if (primeiro) return campos[primeiro].current?.focus();
    if (MODO_BANCO) {
      const r = await trocarSenhaNoBanco(atual, nova).catch(() => "erro" as const);
      if (r === "atual_incorreta") {
        setErros({ atual: "A senha atual está incorreta." });
        return campos.atual.current?.focus();
      }
      if (r === "erro") return setErroServidor("Não foi possível trocar a senha. Tente de novo.");
    }
    setAtual("");
    setNova("");
    setConfirmar("");
    setSenhaTrocada(true);
  }

  return (
    <>
      <header className="cabecalho revela">
        <p className="painel-texto-sobrelinha sobrelinha">Perfil e configurações</p>
        <h1 className="painel-texto-titulo">Configurações</h1>
        <p className="painel-texto-tabela apoio">Seus dados de acesso ao painel. {MODO_BANCO ? "Suas alterações são gravadas no banco." : "Protótipo com dados simulados: nada é enviado a um servidor."}</p>
      </header>

      <div className="revela" style={indice(1)}>
        <Aparencia />
        <AjustesDaTela />
      </div>

      <div className="detalhe-grade detalhe-grade-iguais revela" style={indice(1)}>
        <form className="cartao formulario" onSubmit={salvarNome} noValidate aria-labelledby="titulo-dados">
          <h2 id="titulo-dados" className="painel-texto-secao">Seus dados</h2>
          <label className="painel-texto-tabela-forte" htmlFor="perfil-nome">Nome</label>
          <input id="perfil-nome" ref={campoNome} className={erroNome ? "campo campo-erro" : "campo"} value={nome} onChange={(e) => { setNome(e.target.value); setNomeSalvo(false); }} autoComplete="name" aria-invalid={erroNome ? true : undefined} aria-describedby={erroNome ? "erro-perfil-nome" : undefined} />
          {erroNome ? <p id="erro-perfil-nome" className="erro-campo painel-texto-tabela">{erroNome}</p> : null}

          <label className="painel-texto-tabela-forte" htmlFor="perfil-email">E-mail institucional</label>
          <input id="perfil-email" className="campo" value={usuario?.email ?? ""} readOnly aria-describedby="ajuda-email" />
          <p id="ajuda-email" className="painel-texto-tabela apoio">O e-mail é o do acesso e não pode ser trocado aqui.</p>

          <p className="painel-texto-tabela-forte">Perfil de acesso</p>
          <p className="painel-texto-tabela apoio">{ehGeral(usuarios, sessao.usuarioId) ? "Administração geral: além do que a administração faz, edita e exclui as outras administrações." : sessao.perfil === "administracao" ? "Administração: vê e altera cadastros e credenciais." : "Consulta: só vê as informações."}</p>

          <button className="botao botao-primario painel-texto-corpo-forte" type="submit">Salvar nome</button>
          <p className="painel-texto-tabela apoio" role="status">{nomeSalvo ? (MODO_BANCO ? "Nome salvo." : "Nome salvo (vale só nesta sessão, no menu lateral).") : ""}</p>
        </form>

        <form className="cartao formulario" onSubmit={trocarSenha} noValidate aria-labelledby="titulo-senha">
          <h2 id="titulo-senha" className="painel-texto-secao">Alterar senha</h2>
          <label className="painel-texto-tabela-forte" htmlFor="senha-atual">Senha atual</label>
          <input id="senha-atual" ref={campos.atual} className={erros.atual ? "campo campo-erro" : "campo"} type="password" autoComplete="current-password" value={atual} onChange={(e) => setAtual(e.target.value)} aria-invalid={erros.atual ? true : undefined} aria-describedby={erros.atual ? "erro-senha-atual" : undefined} />
          {erros.atual ? <p id="erro-senha-atual" className="erro-campo painel-texto-tabela">{erros.atual}</p> : null}

          <label className="painel-texto-tabela-forte" htmlFor="senha-nova">Nova senha</label>
          <input id="senha-nova" ref={campos.nova} className={erros.nova ? "campo campo-erro" : "campo"} type="password" autoComplete="new-password" value={nova} onChange={(e) => setNova(e.target.value)} aria-invalid={erros.nova ? true : undefined} aria-describedby={erros.nova ? "erro-senha-nova" : "ajuda-senha"} />
          {erros.nova ? <p id="erro-senha-nova" className="erro-campo painel-texto-tabela">{erros.nova}</p> : <p id="ajuda-senha" className="painel-texto-tabela apoio">Pelo menos 8 caracteres e diferente da atual.</p>}

          <label className="painel-texto-tabela-forte" htmlFor="senha-confirmar">Repita a nova senha</label>
          <input id="senha-confirmar" ref={campos.confirmar} className={erros.confirmar ? "campo campo-erro" : "campo"} type="password" autoComplete="new-password" value={confirmar} onChange={(e) => setConfirmar(e.target.value)} aria-invalid={erros.confirmar ? true : undefined} aria-describedby={erros.confirmar ? "erro-senha-confirmar" : undefined} />
          {erros.confirmar ? <p id="erro-senha-confirmar" className="erro-campo painel-texto-tabela">{erros.confirmar}</p> : null}

          <button className="botao botao-primario painel-texto-corpo-forte" type="submit">Alterar senha</button>
          <p className="painel-texto-tabela apoio" role="status">{erroServidor || (senhaTrocada ? (MODO_BANCO ? "Senha alterada." : "Senha alterada (simulação): nenhuma senha é guardada, e a senha de demonstração continua valendo.") : "")}</p>
        </form>
      </div>

      <p className="painel-texto-tabela apoio revela" style={indice(2)}>
        A sessão expira depois de {TEMPO_DE_SESSAO_MS / 60000} minutos sem uso. O perfil guarda só nome, e-mail institucional e senha, os dados da Tabela 3 da LGPD.
      </p>
    </>
  );
}
