/**
 * Estados da tela inicial do app (card #70): carregando (Figma 93:573) e lista vazia (Figma 93:524).
 */
import { Logo } from "../../../dashboard/src/marca/Logo.tsx";
import iconeVazio from "../assets/icone-vazio.svg";

/** Quantas linhas de esqueleto aparecem enquanto a lista carrega. */
const LINHAS_ESQUELETO = 4;

/** Esqueleto da lista enquanto os refúgios são buscados; avisa o leitor de tela com "Buscando refúgios". */
export function Carregando() {
  return (
    <div className="carregando" aria-busy="true">
      <p className="visualmente-oculto" role="status">
        Buscando refúgios
      </p>
      <Logo className="carregando-logo" repetir />
      <ul className="esqueleto" aria-hidden="true">
        {Array.from({ length: LINHAS_ESQUELETO }, (_, i) => (
          <li key={i} className="esqueleto-linha">
            <span className="esqueleto-barra" />
            <span className="esqueleto-blocos">
              <span className="esqueleto-bloco esqueleto-nome" />
              <span className="esqueleto-bloco esqueleto-bairro" />
              <span className="esqueleto-bloco esqueleto-selo" />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

interface PropsListaVazia {
  /** Se o filtro "Funcionando agora" está ligado, o título fala de refúgio funcionando. */
  abertos: boolean;
  aoLimpar: () => void;
}

/** Nenhum refúgio atende aos filtros: explica e oferece limpar os filtros (CR03). */
export function ListaVazia({ abertos, aoLimpar }: PropsListaVazia) {
  return (
    <div className="vazio">
      <span className="vazio-icone">
        <img src={iconeVazio} alt="" width={48} height={48} />
      </span>
      <h2 className="vazio-titulo app-texto-subtitulo">
        {abertos ? "Nenhum refúgio funcionando agora" : "Nenhum refúgio encontrado"}
      </h2>
      <p className="apoio app-texto-corpo">Limpe os filtros.</p>
      <button type="button" className="botao-principal app-texto-corpo-forte" onClick={aoLimpar}>
        Limpar filtros
      </button>
    </div>
  );
}
