/**
 * Partes fixas da tela do app (Figma A1, card #70): cabeçalho com a marca, aviso de que não é alerta oficial
 * (RN06) e navegação principal.
 *
 * A navegação aparece em dois lugares, conforme a largura da tela: na barra inferior (celular e tablet, como
 * no Figma) e no próprio cabeçalho (computador). O CSS mostra só uma delas por vez (`display: none` na
 * outra), então o leitor de tela e o teclado sempre encontram uma única navegação.
 */
import iconeAbaInstalar from "../assets/icone-aba-instalar.svg";
import iconeAbaRefugios from "../assets/icone-aba-refugios.svg";
import iconeAbaSobre from "../assets/icone-aba-sobre.svg";
import iconeInfo from "../assets/icone-info.svg";
/* Logo em 72x72 px: o dobro dos 36 px da tela, nítido em tela de alta densidade. */
import logo from "../assets/logo-72.png";

/** Cabeçalho branco com a marca, o contexto da lista ("PERTO DE VOCÊ") e, no computador, a navegação. */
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
      <Navegacao lugar="cabecalho" />
    </header>
  );
}

/** Aviso fixo: a medição não substitui o alerta oficial (RN06). */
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

/** As três abas do app; "Sobre" e "Instalar" ainda não navegam (outros cards). */
function Navegacao({ lugar }: { lugar: "inferior" | "cabecalho" }) {
  return (
    <nav className={`navegacao navegacao-${lugar}`} aria-label="Navegação principal">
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

/** Barra inferior com as abas (celular e tablet). */
export function BarraInferior() {
  return <Navegacao lugar="inferior" />;
}
