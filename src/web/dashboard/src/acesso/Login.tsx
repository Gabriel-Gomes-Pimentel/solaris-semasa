/**
 * Tela de entrada no painel (P1 do Figma): e-mail e senha, e os estados de erro de credencial,
 * campos vazios e sessão expirada. O acesso é uma SIMULAÇÃO (ver `autenticacao.ts`).
 */
import { AnimatePresence, motion, useAnimationControls } from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { usuarios } from "@solaris/compartilhado";
import { CURVA, botao } from "../movimento.ts";
import { MODO_BANCO } from "../dados/banco.ts";
import { SENHA_DE_DEMONSTRACAO, entrarNoPainel, type MotivoDeFalha, type Sessao } from "./autenticacao.ts";
import type { MotivoDeEntrada } from "./rotas.ts";
import { Logo } from "../marca/Logo.tsx";

interface Props {
  /** Por que a pessoa voltou à entrada (sessão expirada), se for o caso. */
  motivo: MotivoDeEntrada;
  /** Chamada quando o login dá certo. */
  aoEntrar: (sessao: Sessao) => void;
}

/** Aviso que desce de leve ao aparecer e sobe ao sair. */
const aviso = {
  initial: { opacity: 0, y: -8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.4, ease: CURVA },
};

interface Erro {
  motivo: MotivoDeFalha;
  campoEmail: boolean;
  campoSenha: boolean;
}

export function Login({ motivo, aoEntrar }: Props) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState<Erro | null>(null);
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const tremer = useAnimationControls();
  const campoEmail = useRef<HTMLInputElement>(null);
  const campoSenha = useRef<HTMLInputElement>(null);

  // Depois de um erro, o foco vai para o primeiro campo com problema: quem usa teclado ou leitor de tela não procura o erro.
  useEffect(() => {
    if (erro?.campoEmail) campoEmail.current?.focus();
    else if (erro?.campoSenha) campoSenha.current?.focus();
  }, [erro]);

  async function enviar(evento: FormEvent) {
    evento.preventDefault();
    const resultado = await entrarNoPainel(email, senha, Date.now());
    if (resultado.ok) aoEntrar(resultado.sessao);
    else {
      setErro(resultado);
      void tremer.start({ x: [0, -10, 10, -6, 6, 0], transition: { duration: 0.45 } }); // o cartão "nega" com a cabeça
    }
  }

  const erroDeCredencial = erro?.motivo === "credencial_invalida";
  return (
    <div className="entrada">
      <section className="entrada-lado">
        <div className="entrada-assinatura">
          <Logo className="entrada-logo" formar titulo="Logo do Solaris" />
          <div className="revela" style={{ "--i": 8 } as CSSProperties}>
            <p className="painel-texto-marca entrada-marca">Solaris</p>
            <p className="painel-texto-sobrelinha entrada-sobrelinha">SEMASA · Prefeitura de Santo André</p>
          </div>
        </div>
        <div className="entrada-texto revela" style={{ "--i": 1 } as CSSProperties}>
          <h1 className="painel-texto-titulo-grande">Painel de acompanhamento dos refúgios climáticos</h1>
          <p className="painel-texto-corpo-grande">
            Veja como estão os refúgios agora, compare a temperatura com a da rua e encontre os sensores que precisam de manutenção.
          </p>
          <ul className="painel-texto-corpo">
            <li>Situação de cada refúgio em tempo real</li>
            <li>Histórico de temperatura e umidade</li>
            <li>Sensores sem comunicação e manutenção</li>
          </ul>
        </div>
        <p className="painel-texto-tabela revela" style={{ "--i": 2 } as CSSProperties}>{MODO_BANCO ? "Protótipo do projeto Solaris. Não é um canal de alerta oficial." : "Protótipo com dados simulados. Nenhum dado real ou pessoal é usado."}</p>
      </section>

      <main className="entrada-formulario">
        <motion.form className="cartao-entrada revela" onSubmit={enviar} noValidate animate={tremer}>
          <h2 className="painel-texto-secao">Entrar no painel</h2>
          <p className="painel-texto-tabela apoio">Use o e-mail e a senha fornecidos pela prefeitura.</p>

          <AnimatePresence initial={false}>
            {motivo === "sessao-expirada" && !erro ? (
              <motion.p key="expirada" className="aviso aviso-atencao painel-texto-tabela" role="alert" {...aviso}>
                Sua sessão expirou. Entre novamente para continuar.
              </motion.p>
            ) : null}
            {erroDeCredencial ? (
              <motion.p key="credencial" className="aviso aviso-grave painel-texto-tabela" role="alert" {...aviso}>
                E-mail ou senha incorretos. Confira e tente de novo.
              </motion.p>
            ) : null}
            {erro?.motivo === "sem_conexao" ? (
              <motion.p key="conexao" className="aviso aviso-grave painel-texto-tabela" role="alert" {...aviso}>
                Não foi possível falar com o banco. Confira a rede e recarregue a página.
              </motion.p>
            ) : null}
          </AnimatePresence>

          <label className="painel-texto-tabela-forte" htmlFor="email">E-mail</label>
          <input
            id="email"
            ref={campoEmail}
            className={erro?.campoEmail ? "campo campo-erro" : "campo"}
            type="email"
            autoFocus
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={erro?.campoEmail ? true : undefined}
            aria-describedby={erro?.campoEmail ? "erro-email" : undefined}
          />
          {erro?.campoEmail ? (
            <p id="erro-email" className="erro-campo painel-texto-tabela">
              {erroDeCredencial ? "Confira o e-mail." : "Informe o e-mail."}
            </p>
          ) : null}

          <label className="painel-texto-tabela-forte" htmlFor="senha">Senha</label>
          <div className="campo-com-botao">
            <input
              id="senha"
              ref={campoSenha}
              className={erro?.campoSenha ? "campo campo-erro" : "campo"}
              type={mostrarSenha ? "text" : "password"}
              autoComplete="current-password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              aria-invalid={erro?.campoSenha ? true : undefined}
              aria-describedby={erro?.campoSenha ? "erro-senha" : undefined}
            />
            <button
              className="botao-texto painel-texto-tabela-forte"
              type="button"
              aria-pressed={mostrarSenha}
              onClick={() => setMostrarSenha((v) => !v)}
            >
              {mostrarSenha ? "Ocultar" : "Mostrar"}
            </button>
          </div>
          {erro?.campoSenha ? (
            <p id="erro-senha" className="erro-campo painel-texto-tabela">
              {erroDeCredencial ? "Confira a senha." : "Informe a senha."}
            </p>
          ) : null}

          <motion.button className="botao botao-primario painel-texto-corpo-forte" type="submit" {...botao}>Entrar</motion.button>

          <p className="painel-texto-tabela apoio">
            Perfis de acesso: Consulta e Administração. Esqueceu a senha? Fale com a equipe de TI da Semasa.
          </p>
        </motion.form>

        {MODO_BANCO ? null : (
          <details className="demonstracao painel-texto-tabela revela" style={{ "--i": 1 } as CSSProperties}>
            <summary className="painel-texto-tabela-forte">Protótipo: contas de demonstração</summary>
            <p>
              Senha de todas: <code>{SENHA_DE_DEMONSTRACAO}</code> (não é uma senha real; é só para testar).
            </p>
            <ul>
              {usuarios.map((u) => (
                <li key={u.id}>
                  <span>
                    <code>{u.email}</code> · {u.perfil === "administracao" ? "Administração" : "Consulta"}
                  </span>
                  <button
                    className="botao-texto painel-texto-tabela-forte"
                    type="button"
                    onClick={() => {
                      setEmail(u.email);
                      setSenha(SENHA_DE_DEMONSTRACAO);
                      setErro(null);
                    }}
                  >
                    Usar
                  </button>
                </li>
              ))}
            </ul>
          </details>
        )}
      </main>
    </div>
  );
}
