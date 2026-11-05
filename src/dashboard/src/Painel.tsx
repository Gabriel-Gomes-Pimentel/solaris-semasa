/**
 * Moldura do painel depois do login: menu lateral (com o nome de quem entrou e o botão Sair) e a tela escolhida.
 * O item "Cadastro" só aparece para o perfil de administração; as ações de administração ficam escondidas da consulta (RN12).
 */
import type { ReactNode } from "react";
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
  aoSair: () => void;
  children: ReactNode;
}

export function Painel({ sessao, rota, aoSair, children }: Props) {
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
            {ITENS.filter((item) => podeAcessar(sessao.perfil, item.rota)).map((item) => (
              <li key={item.rota}>
                <a
                  className={item.rota === rota ? "menu-item menu-item-ativo painel-texto-corpo-forte" : "menu-item painel-texto-corpo-forte"}
                  href={`#/${item.rota}`}
                  aria-current={item.rota === rota ? "page" : undefined}
                >
                  {item.rotulo}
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
      <main className="conteudo" id="conteudo-principal" tabIndex={-1}>
        <div className="conteudo-interno" key={rota}>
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
      <h1 className="painel-texto-titulo">{titulo}</h1>
      <p className="painel-texto-corpo apoio">Esta tela entra nos próximos cards do dashboard, sobre a mesma base.</p>
    </>
  );
}
