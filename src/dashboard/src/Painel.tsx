/**
 * Moldura do painel depois do login: menu lateral (com o nome de quem entrou e o botão Sair) e a tela escolhida.
 * O item "Cadastro" só aparece para o perfil de administração; as ações de administração ficam escondidas da consulta (RN12).
 */
import { motion } from "framer-motion";
import { useLayoutEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { MOLA } from "./movimento.ts";
import { podeAcessar, type Rota, type Sessao } from "./acesso/autenticacao.ts";

const ITENS: { rota: Rota; rotulo: string }[] = [
  { rota: "visao-geral", rotulo: "Visão geral" },
  { rota: "refugios", rotulo: "Refúgios" },
  { rota: "historico", rotulo: "Histórico" },
  { rota: "dispositivos", rotulo: "Dispositivos" },
  { rota: "manutencao", rotulo: "Manutenção" },
  { rota: "cadastro", rotulo: "Cadastro" },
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
    <div className="painel">
      <a className="pular" href="#conteudo-principal" onClick={(e) => { e.preventDefault(); document.getElementById("conteudo-principal")?.focus(); }}>
        Pular para o conteúdo
      </a>
      <nav className="menu" aria-label="Menu principal">
        <div>
          <p className="painel-texto-marca menu-marca">Solaris</p>
          <p className="painel-texto-sobrelinha menu-sobrelinha">Semasa</p>
          <ul className="menu-itens">
            {ITENS.filter((entrada) => podeAcessar(sessao.perfil, entrada.rota)).map((entrada) => (
              <li key={entrada.rota}>
                <a
                  className={entrada.rota === rota ? "menu-item menu-item-ativo painel-texto-corpo-forte" : "menu-item painel-texto-corpo-forte"}
                  href={`#/${entrada.rota}`}
                  aria-current={entrada.rota === rota ? "page" : undefined}
                >
                  {entrada.rota === rota ? <motion.span className="menu-indicador" layoutId="menu-ativo" transition={MOLA} /> : null}
                  <span className="menu-rotulo">{entrada.rotulo}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="menu-usuario">
          <p className="painel-texto-corpo-forte">{sessao.nome}</p>
          <p className="painel-texto-tabela menu-perfil">{sessao.perfil === "administracao" ? "Administração" : "Consulta"}</p>
          <a className="menu-item painel-texto-corpo-forte" href="#/configuracoes">
            Configurações do perfil
          </a>
          <button className="menu-item menu-sair painel-texto-corpo-forte" type="button" onClick={aoSair}>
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

/** Tela ainda não implementada: o menu já leva a ela, e ela explica que vem em um card seguinte. */
export function EmBreve({ titulo }: { titulo: string }) {
  return (
    <>
      <h1 className="painel-texto-titulo revela">{titulo}</h1>
      <p className="painel-texto-corpo apoio revela" style={{ "--i": 1 } as CSSProperties}>Esta tela entra nos próximos cards do dashboard, sobre a mesma base.</p>
    </>
  );
}
