/**
 * Escolha do bairro (card #70, RN18): lista dos bairros de Santo André numa janela sobre a tela.
 *
 * Usa o `<dialog>` nativo aberto com `showModal()`: o foco fica preso na janela, Esc fecha e, ao fechar, o
 * foco volta ao botão que a abriu. Cada bairro é um botão nativo com alvo de 48 px. Fechar sem escolher não
 * muda nada. A escolha fica só no aparelho: nada é enviado (RN18).
 */
import { useEffect, useRef } from "react";
import { BAIRROS, type Bairro } from "@solaris/compartilhado";

interface PropsEscolherBairro {
  aberto: boolean;
  /** Bairro em uso, marcado na lista (nulo enquanto vale a posição padrão). */
  atual: Bairro | null;
  aoEscolher: (bairro: Bairro) => void;
  aoFechar: () => void;
}

export function EscolherBairro({ aberto, atual, aoEscolher, aoFechar }: PropsEscolherBairro) {
  const janela = useRef<HTMLDialogElement>(null);

  // Abre e fecha o <dialog> nativo conforme o estado da tela.
  useEffect(() => {
    const dialogo = janela.current;
    if (!dialogo) return;
    if (aberto && !dialogo.open) dialogo.showModal();
    if (!aberto && dialogo.open) dialogo.close();
  }, [aberto]);

  return (
    <dialog
      ref={janela}
      className="janela-bairro"
      aria-labelledby="janela-bairro-titulo"
      // Esc ou "Fechar": avisa a tela, que não muda a posição.
      onClose={aoFechar}
      // Toque fora da janela (no fundo escurecido) também fecha.
      onClick={(evento) => {
        if (evento.target === evento.currentTarget) aoFechar();
      }}
    >
      <div className="janela-bairro-conteudo">
        <div className="janela-bairro-topo">
          <h2 id="janela-bairro-titulo" className="app-texto-subtitulo">
            Escolher bairro
          </h2>
          <button type="button" className="link app-texto-apoio-forte" onClick={aoFechar}>
            Fechar
          </button>
        </div>
        <p className="apoio app-texto-apoio">A lista fica em ordem de distância do bairro. Nada é enviado.</p>
        <ul className="bairros">
          {BAIRROS.map((bairro) => {
            const escolhido = atual?.nome === bairro.nome;
            return (
              <li key={bairro.nome}>
                <button
                  type="button"
                  className="bairro app-texto-corpo"
                  aria-current={escolhido ? "true" : undefined}
                  onClick={() => aoEscolher(bairro)}
                >
                  {bairro.nome}
                  {escolhido && <span className="bairro-marca app-texto-apoio-forte">Em uso</span>}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </dialog>
  );
}
