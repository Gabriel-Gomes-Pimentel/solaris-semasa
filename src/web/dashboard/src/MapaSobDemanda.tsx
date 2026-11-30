/**
 * Segura o lugar de um mapa enquanto o código dele (Leaflet) é baixado, o que só acontece na tela que tem mapa.
 * Se o arquivo não vier (sem rede, ou versão nova publicada), avisa no lugar do mapa sem derrubar o painel.
 */
import { Component, Suspense, type ReactNode } from "react";

interface Props {
  /** Classes da caixa do mapa, para o aviso ocupar o mesmo espaço. */
  className: string;
  children: ReactNode;
}

export class MapaSobDemanda extends Component<Props, { falhou: boolean }> {
  state = { falhou: false };

  static getDerivedStateFromError() {
    return { falhou: true };
  }

  render() {
    const caixa = (papel: "status" | "alert", conteudo: ReactNode) => (
      <div className={`${this.props.className} painel-texto-corpo`} role={papel} style={{ padding: 16 }}>
        {conteudo}
      </div>
    );
    if (this.state.falhou) {
      return caixa(
        "alert",
        <>
          <p>Não foi possível carregar o mapa.</p>
          <button type="button" className="botao botao-secundario painel-texto-corpo-forte" onClick={() => window.location.reload()}>
            Recarregar a página
          </button>
        </>,
      );
    }
    return <Suspense fallback={caixa("status", "Carregando o mapa…")}>{this.props.children}</Suspense>;
  }
}
