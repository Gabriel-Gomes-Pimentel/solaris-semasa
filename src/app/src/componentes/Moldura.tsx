/**
 * Partes fixas da tela do app (Figma A1, card #70): cabeçalho com a marca, aviso de que não é alerta oficial
 * (RN06) e barra inferior de navegação.
 */
import iconeAbaInstalar from "../assets/icone-aba-instalar.svg";
import iconeAbaRefugios from "../assets/icone-aba-refugios.svg";
import iconeAbaSobre from "../assets/icone-aba-sobre.svg";
import iconeInfo from "../assets/icone-info.svg";
import logo from "../assets/logo.png";

/** Cabeçalho branco com a marca e, quando houver, o contexto da lista ("PERTO DE VOCÊ"). */
export function Cabecalho({ contexto }: { contexto?: string }) {
  return (
    <header className="cabecalho">
      <span className="marca">
        <img className="marca-logo" src={logo} alt="Solaris" width={36} height={36} />
        <span className="marca-nome app-texto-marca" aria-hidden="true">
          Solaris
        </span>
      </span>
      {contexto && <span className="contexto app-texto-rotulo">{contexto}</span>}
    </header>
  );
}

/** Aviso fixo acima da barra inferior: a medição não substitui o alerta oficial (RN06). */
export function AvisoOficial() {
  return (
    <p className="aviso app-texto-apoio-pequeno">
      <img src={iconeInfo} alt="" width={18} height={18} />
      Não é alerta oficial. Alertas: Defesa Civil.
    </p>
  );
}

const ABAS = [
  { rotulo: "Refúgios", icone: iconeAbaRefugios, ativa: true },
  { rotulo: "Sobre", icone: iconeAbaSobre, ativa: false },
  { rotulo: "Instalar", icone: iconeAbaInstalar, ativa: false },
];

/** Barra inferior com as três abas; "Sobre" e "Instalar" ainda não navegam (outros cards). */
export function BarraInferior() {
  return (
    <nav className="barra-inferior" aria-label="Navegação principal">
      {ABAS.map(({ rotulo, icone, ativa }) => (
        <button
          key={rotulo}
          type="button"
          className={`aba ${ativa ? "aba-ativa app-texto-apoio-pequeno-forte" : "app-texto-apoio-pequeno"}`}
          aria-current={ativa ? "page" : undefined}
        >
          <img src={icone} alt="" width={24} height={24} />
          {rotulo}
        </button>
      ))}
    </nav>
  );
}
