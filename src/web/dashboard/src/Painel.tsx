/**
 * Moldura do painel depois do login: barra no alto (menu, nome de quem entrou e o botão Sair) e a tela escolhida.
 * O item "Cadastro" só aparece para o perfil de administração; as ações de administração ficam escondidas da consulta (RN12).
 */
import { motion } from "framer-motion";
import { useLayoutEffect, useRef, type ReactNode } from "react";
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
  children: ReactNode;
}

export function Painel({ sessao, rota, subtela = null, aoSair, children }: Props) {
  const conteudo = useRef<HTMLElement>(null);

  // Cada tela abre no topo, na hora: sem isso a rolagem suave do CSS "voava" até o alto ao trocar de tela.
  useLayoutEffect(() => {
    conteudo.current?.scrollTo({ top: 0, behavior: "instant" });
  }, [rota, subtela]);

  return (
    <div className="painel pedra">
      <a className="pular" href="#conteudo-principal" onClick={(e) => { e.preventDefault(); document.getElementById("conteudo-principal")?.focus(); }}>
        Pular para o conteúdo
      </a>
      <nav className="topo" aria-label="Menu principal">
        <p className="topo-marca">
          Solaris <span>SEMASA Santo André</span>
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
        <div className="topo-usuario">
          <span>
            {sessao.nome} <span className="topo-perfil">{sessao.perfil === "administracao" ? "Administração" : "Consulta"}</span>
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
