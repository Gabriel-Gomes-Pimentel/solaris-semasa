/** O que aparece enquanto o banco é lido e quando a leitura falha. */
import { Logo } from "./marca/Logo.tsx";

export function Carregando() {
  return (
    <div className="estado estado-carregando painel-texto-corpo" role="status">
      <Logo className="estado-logo" repetir />
      <p>Carregando os dados do banco…</p>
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
