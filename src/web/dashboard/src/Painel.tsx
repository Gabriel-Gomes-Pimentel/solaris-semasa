/**
 * Moldura do painel depois do login: barra no alto (menu, nome de quem entrou e o botão Sair) e a tela escolhida.
 * O item "Cadastro" só aparece para o perfil de administração; as ações de administração ficam escondidas da consulta (RN12).
 */
import { motion } from "framer-motion";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { MOLA } from "./movimento.ts";
import { podeAcessar, type Rota, type Sessao } from "./acesso/autenticacao.ts";

const ITENS: { rota: Rota; rotulo: string }[] = [
  { rota: "visao-geral", rotulo: "Visão geral" },
  { rota: "refugios", rotulo: "Refúgios" },
  { rota: "historico", rotulo: "Histórico" },
  { rota: "dispositivos", rotulo: "Dispositivos" },
  { rota: "manutencao", rotulo: "Manutenção" },
  { rota: "relatorio", rotulo: "Relatório" },
  { rota: "cadastro", rotulo: "Cadastro" },
  { rota: "usuarios", rotulo: "Usuários" },
];

interface Props {
  sessao: Sessao;
  rota: Rota;
  /** Parte da tela dentro da rota (o refúgio aberto): trocar de subtela repete a entrada e volta ao topo. */
  subtela?: string | null;
  aoSair: () => void;
  /** Quando o banco foi lido pela última vez (`null` com os dados simulados). */
  lidoEm?: number | null;
  children: ReactNode;
}

/** De quanto em quanto o painel relê o banco é 10 s; passado este tempo sem conseguir, o aviso muda de tom. */
const ATRASADO_S = 35;

/** Há quanto tempo os dados foram lidos. */
function Atualizacao({ lidoEm }: { lidoEm: number }) {
  const [agora, setAgora] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setAgora(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const s = Math.max(0, Math.round((agora - lidoEm) / 1000));
  const tempo = s < 60 ? `${s} s` : `${Math.floor(s / 60)} min`;
  return s > ATRASADO_S ? (
    <p className="topo-atualizacao topo-atualizacao-atrasada" role="status">Sem atualizar há {tempo}</p>
  ) : (
    <p className="topo-atualizacao">Atualizado há {tempo}</p>
  );
}

export function Painel({ sessao, rota, subtela = null, aoSair, lidoEm = null, children }: Props) {
  const conteudo = useRef<HTMLElement>(null);

  // Cada tela abre no topo, na hora: sem isso a rolagem suave do CSS "voava" até o alto ao trocar de tela.
  useLayoutEffect(() => {
    conteudo.current?.scrollTo({ top: 0, behavior: "instant" });
  }, [rota, subtela]);

  return (
    <div className="painel">
      <a className="pular" href="#conteudo-principal" onClick={(e) => { e.preventDefault(); document.getElementById("conteudo-principal")?.focus(); }}>
        Pular para o conteúdo
      </a>
      <nav className="topo" aria-label="Menu principal">
        <p className="topo-marca">
          <span className="topo-nome-marca">Solaris<span>SEMASA Santo André</span></span>
        </p>
        <ul className="topo-itens">
          {ITENS.filter((entrada) => podeAcessar(sessao.perfil, entrada.rota)).map((entrada) => (
            <li key={entrada.rota}>
              <a className="topo-item" href={`#/${entrada.rota}`} aria-current={entrada.rota === rota ? "page" : undefined}>
                {entrada.rotulo}
                {entrada.rota === rota ? <motion.span className="topo-indicador" layoutId="menu-ativo" transition={MOLA} /> : null}
              </a>
            </li>
          ))}
        </ul>
        {lidoEm === null ? null : <Atualizacao lidoEm={lidoEm} />}
        <div className="topo-usuario">
          <span className="topo-nome">
            {sessao.nome} <small>{sessao.perfil === "administracao" ? "Administração" : "Consulta"}</small>
          </span>
          <a className="topo-item" href="#/configuracoes" aria-current={rota === "configuracoes" ? "page" : undefined}>
            Configurações
          </a>
          <button className="topo-item" type="button" onClick={aoSair}>
            Sair
          </button>
        </div>
      </nav>
      <main className="conteudo" id="conteudo-principal" tabIndex={-1} ref={conteudo}>
        <div className="conteudo-interno" key={`${rota}/${subtela ?? ""}`}>
          {children}
        </div>
      </main>
    </div>
  );
}
