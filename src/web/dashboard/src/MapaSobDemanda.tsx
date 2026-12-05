/**
 * Segura o lugar de um mapa (ou de outra parte pesada, como o relatório) enquanto o código é baixado, só quando é preciso.
 * Se o arquivo não vier (sem rede, ou versão nova publicada), avisa no lugar dele sem derrubar o painel.
 */
import { Component, Suspense, type ReactNode } from "react";

interface Props {
  /** Classes da caixa do mapa, para o aviso ocupar o mesmo espaço. */
  className: string;
  /** O que está sendo carregado, para os avisos. */
  oque?: string;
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
    const oque = this.props.oque ?? "o mapa";
    if (this.state.falhou) {
      return caixa(
        "alert",
        <>
          <p>Não foi possível carregar {oque}.</p>
          <button type="button" className="botao botao-secundario painel-texto-corpo-forte" onClick={() => window.location.reload()}>
            Recarregar a página
          </button>
        </>,
      );
    }
    return <Suspense fallback={caixa("status", `Carregando ${oque}…`)}>{this.props.children}</Suspense>;
  }
}
