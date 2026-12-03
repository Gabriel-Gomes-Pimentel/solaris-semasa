/**
 * Quando o dado foi atualizado e o botão "Atualizar agora" (card #278), na lista e no detalhe. Sem o banco ligado não há o que
 * reler, e só o horário aparece. A falha fica escrita (e é anunciada pelo leitor de tela), com o último dado marcado como não confirmado.
 */
import { textoAtualizacao } from "../atualizacao.ts";

export interface EstadoAtualizacao {
  /** Hora da última leitura boa ("14:05"). */
  hora: string;
  confirmado: boolean;
  atualizando: boolean;
  /** O último pedido feito pela pessoa não conseguiu ler o banco. */
  falhou: boolean;
  /** Ausente com os dados simulados. */
  aoAtualizar?: () => void;
}

export function Atualizacao({ hora, confirmado, atualizando, falhou, aoAtualizar }: EstadoAtualizacao) {
  return (
    <div className="atualizacao">
      <span className={`atualizacao-hora app-texto-apoio${confirmado ? "" : " atualizacao-antiga"}`}>{textoAtualizacao(hora, confirmado)}</span>
      {aoAtualizar && (
        // `aria-disabled` em vez de `disabled`: o foco continua no botão enquanto relê.
        <button type="button" className="atualizar app-texto-apoio-forte" aria-disabled={atualizando} onClick={atualizando ? undefined : aoAtualizar}>
          <svg className={atualizando ? "girando" : undefined} viewBox="0 0 24 24" width={20} height={20} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5" />
          </svg>
          {atualizando ? "Atualizando…" : "Atualizar agora"}
        </button>
      )}
      <p className="atualizacao-falha app-texto-apoio" role="status">
        {falhou && !atualizando ? "Não foi possível atualizar. Confira a internet e tente de novo." : ""}
      </p>
    </div>
  );
}
