/**
 * Erro ao desenhar uma tela não pode apagar o painel inteiro: o menu continua, só o conteúdo vira um aviso,
 * e ir para outra tela volta ao normal. O React só oferece isso com componente de classe.
 */
import { Component, type ReactNode } from "react";

export class ProtecaoDeTela extends Component<{ rota: string; children: ReactNode }, { falhou: boolean }> {
  state = { falhou: false };

  static getDerivedStateFromError() {
    return { falhou: true };
  }

  componentDidUpdate(antes: { rota: string }) {
    if (this.state.falhou && antes.rota !== this.props.rota) this.setState({ falhou: false });
  }

  render() {
    if (!this.state.falhou) return this.props.children;
    return (
      <div className="estado painel-texto-corpo" role="alert">
        <h1 className="painel-texto-titulo">Não foi possível abrir esta tela</h1>
        <p>Escolha outra tela no menu ou tente de novo.</p>
        <div className="estado-acoes">
          <button className="botao botao-primario painel-texto-corpo-forte" type="button" onClick={() => this.setState({ falhou: false })}>Tentar de novo</button>
        </div>
      </div>
    );
  }
}
