/**
 * Quem entrou, no alto do painel: bolinha, nome e perfil. O clique abre "Configurações" e "Sair".
 * Não há foto: o banco não guarda nenhuma. Fecha no Esc, no clique fora e ao escolher um item.
 */
import { useEffect, useRef, useState } from "react";
import { usuarios } from "@solaris/compartilhado";
import type { Sessao } from "./acesso/autenticacao.ts";
import { ROTULO_PERFIL, ehGeral } from "./usuarios/logica.ts";

function Icone({ d, tamanho = 18 }: { d: string; tamanho?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={tamanho} height={tamanho} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

const PESSOA = "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.5 20c1-3.6 4-5.4 7.5-5.4s6.5 1.8 7.5 5.4";
const AJUSTES = "M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4";
const SAIDA = "M14 4H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h8M10 12h10M17 9l3 3-3 3";

export function MenuDoPerfil({ sessao, naTelaDeConfiguracoes, aoSair }: { sessao: Sessao; naTelaDeConfiguracoes: boolean; aoSair: () => void }) {
  const [aberto, setAberto] = useState(false);
  const caixa = useRef<HTMLDivElement>(null);
  const botao = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!aberto) return;
    const fora = (e: PointerEvent) => {
      if (!caixa.current?.contains(e.target as Node)) setAberto(false);
    };
    const tecla = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setAberto(false);
      botao.current?.focus();
    };
    document.addEventListener("pointerdown", fora);
    document.addEventListener("keydown", tecla);
    return () => {
      document.removeEventListener("pointerdown", fora);
      document.removeEventListener("keydown", tecla);
    };
  }, [aberto]);

  const perfil = ehGeral(usuarios, sessao.usuarioId) ? "Administração geral" : ROTULO_PERFIL[sessao.perfil];
  return (
    <div className="perfil-menu" ref={caixa}>
      <button ref={botao} type="button" className="perfil-botao" aria-expanded={aberto} aria-controls="perfil-opcoes" aria-label={`${sessao.nome}, ${perfil}. Opções da conta`} onClick={() => setAberto(!aberto)}>
        <span className="perfil-bolinha"><Icone d={PESSOA} tamanho={20} /></span>
        <span className="topo-nome">
          {sessao.nome} <small>{perfil}</small>
        </span>
        <Icone d="m6 9 6 6 6-6" tamanho={16} />
      </button>
      <ul id="perfil-opcoes" className="perfil-opcoes" hidden={!aberto}>
        <li>
          <a href="#/configuracoes" aria-current={naTelaDeConfiguracoes ? "page" : undefined} onClick={() => setAberto(false)}>
            <Icone d={AJUSTES} />
            Configurações
          </a>
        </li>
        <li>
          <button type="button" onClick={aoSair}>
            <Icone d={SAIDA} />
            Sair
          </button>
        </li>
      </ul>
    </div>
  );
}
