/** O que aparece enquanto o banco é lido e quando a leitura falha. */
import type { CSSProperties } from "react";

const LINHAS = [62, 100, 88, 96, 74];

export function Carregando() {
  return (
    <div className="estado painel-texto-corpo" role="status">
      <p>Carregando os dados do banco…</p>
      <div className="esqueleto" aria-hidden="true">
        {LINHAS.map((largura, i) => <i key={largura} style={{ width: `${largura}%`, "--i": i } as CSSProperties} />)}
      </div>
    </div>
  );
}

export function ErroDeLeitura({ aoTentar, aoSair }: { aoTentar: () => void; aoSair: () => void }) {
  return (
    <div className="estado painel-texto-corpo" role="alert">
      <h1 className="painel-texto-titulo">Não foi possível ler o banco</h1>
      <p>Confira a conexão com a internet. Nenhum valor antigo é mostrado como atual.</p>
      <div className="estado-acoes">
        <button className="botao botao-primario painel-texto-corpo-forte" type="button" onClick={aoTentar}>Tentar de novo</button>
        <a href="#/entrar" onClick={aoSair}>Entrar de novo</a>
      </div>
    </div>
  );
}
