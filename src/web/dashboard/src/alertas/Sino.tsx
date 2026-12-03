/**
 * Sino no alto do painel: os últimos alertas automáticos e quantos a pessoa ainda não leu. Abrir um alerta o marca como lido.
 * Fecha no Esc, no clique fora e ao escolher um item, como o menu da conta.
 */
import { useEffect, useRef, useState } from "react";
import { alertas, marcarAlertasLidos } from "../dados/banco.ts";
import { dataHoraDe } from "../refugios/logica.ts";

export function Sino({ usuarioId }: { usuarioId: string }) {
  const [aberto, setAberto] = useState(false);
  const [, redesenhar] = useState(0);
  const caixa = useRef<HTMLDivElement>(null);
  const botao = useRef<HTMLButtonElement>(null);
  const naoLidos = alertas.filter((a) => !a.lido).map((a) => a.id);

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

  async function marcar(ids: number[]) {
    if (!ids.length) return;
    await marcarAlertasLidos(usuarioId, ids).catch(() => {}); // sem conexão, continua como não lido
    redesenhar((n) => n + 1);
  }

  return (
    <div className="perfil-menu sino-menu" ref={caixa}>
      <button ref={botao} type="button" className="perfil-botao sino-botao" aria-expanded={aberto} aria-controls="sino-opcoes" aria-label={naoLidos.length ? `Notificações: ${naoLidos.length} não lidas` : "Notificações"} onClick={() => setAberto(!aberto)}>
        <svg viewBox="0 0 24 24" width={20} height={20} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 16V10a6 6 0 0 1 12 0v6l2 2H4l2-2ZM10 21h4" />
        </svg>
        {naoLidos.length ? <span className="sino-conta" aria-hidden="true">{naoLidos.length > 9 ? "9+" : naoLidos.length}</span> : null}
      </button>
      <div id="sino-opcoes" className="perfil-opcoes sino-opcoes" hidden={!aberto}>
        <div className="sino-topo">
          <strong>Notificações</strong>
          {naoLidos.length ? <button type="button" className="botao-texto" onClick={() => marcar(naoLidos)}>Marcar todas como lidas</button> : null}
        </div>
        {alertas.length === 0 ? <p className="sino-vazio apoio">Nenhum alerta até agora.</p> : null}
        <ul>
          {alertas.map((a) => (
            <li key={a.id}>
              <a className={a.lido ? "sino-item" : "sino-item sino-novo"} href={a.refugioId ? `#/refugios/${a.refugioId}` : "#/manutencao"} onClick={() => { setAberto(false); void marcar(a.lido ? [] : [a.id]); }}>
                <strong>{a.refugio}{a.lido ? "" : " · nova"}</strong>
                <span>{a.texto}</span>
                <small>{a.dispositivo} · {dataHoraDe(a.abertoEm)} · {a.resolvido ? "resolvido" : "em aberto"}</small>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
