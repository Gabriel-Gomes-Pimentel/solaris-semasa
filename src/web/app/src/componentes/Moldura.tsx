/**
 * Partes fixas da tela do app (Figma A1, card #70): cabeçalho com a marca, aviso de que não é alerta oficial
 * (RN06) e navegação principal.
 *
 * A navegação aparece em dois lugares, conforme a largura da tela: na barra inferior (celular e tablet, como
 * no Figma) e no próprio cabeçalho (computador). O CSS mostra só uma delas por vez (`display: none` na
 * outra), então o leitor de tela e o teclado sempre encontram uma única navegação.
 *
 * As abas navegam (card #77): "Refúgios", "Sobre" e "Instalar" no site; no app instalado, "Compartilhar" no
 * lugar de "Instalar" (Figma A6). Quem sabe qual aba está aberta é o `App`, que passa o estado pelo contexto
 * `ProvedorNavegacao`, para o cabeçalho e a barra inferior não precisarem receber nada por propriedade.
 */
import { createContext, useContext } from "react";
import iconeAbaCompartilhar from "../assets/icone-aba-compartilhar.svg";
import iconeAbaInstalar from "../assets/icone-aba-instalar.svg";
import iconeAbaRefugios from "../assets/icone-aba-refugios.svg";
import iconeAbaSobre from "../assets/icone-aba-sobre.svg";
import iconeInfo from "../assets/icone-info.svg";
/* Logo em 72x72 px: o dobro dos 36 px da tela, nítido em tela de alta densidade. */
import logo from "../assets/logo-72.png";

/** Cabeçalho com a marca, o contexto da lista ("PERTO DE VOCÊ", que abre a troca de bairro) e, no computador, a navegação. */
export function Cabecalho({ contexto, aoTrocarBairro }: { contexto?: string; aoTrocarBairro?: () => void }) {
  return (
    <header className="cabecalho">
      <span className="marca">
        <img className="marca-logo" src={logo} alt="Solaris" width={36} height={36} />
        <span className="marca-nome app-texto-marca" aria-hidden="true">
          Solaris
        </span>
      </span>
      {contexto && aoTrocarBairro ? (
        <button type="button" className="contexto contexto-botao app-texto-rotulo" aria-haspopup="dialog" aria-label={`${contexto}. Trocar bairro`} onClick={aoTrocarBairro}>
          {contexto}
          <svg viewBox="0 0 24 24" width={16} height={16} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      ) : (
        contexto && <span className="contexto app-texto-rotulo">{contexto}</span>
      )}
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

/** As abas do app. */
export type Aba = "refugios" | "sobre" | "instalar" | "compartilhar";

/** Aba aberta e como ir para outra; `instalado` troca "Instalar" por "Compartilhar" (Figma A6). */
export interface EstadoNavegacao {
  aba: Aba;
  instalado: boolean;
  irPara: (aba: Aba) => void;
}

const NavegacaoContexto = createContext<EstadoNavegacao>({ aba: "refugios", instalado: false, irPara: () => {} });

export const ProvedorNavegacao = NavegacaoContexto.Provider;

export function useNavegacao(): EstadoNavegacao {
  return useContext(NavegacaoContexto);
}

/** As três abas do app: Refúgios, Sobre e, no site, Instalar (no app instalado, Compartilhar). */
function Navegacao({ lugar }: { lugar: "inferior" | "cabecalho" }) {
  const { aba, instalado, irPara } = useNavegacao();
  const abas: { id: Aba; rotulo: string; icone: string }[] = [
    { id: "refugios", rotulo: "Refúgios", icone: iconeAbaRefugios },
    { id: "sobre", rotulo: "Sobre", icone: iconeAbaSobre },
    instalado
      ? { id: "compartilhar", rotulo: "Compartilhar", icone: iconeAbaCompartilhar }
      : { id: "instalar", rotulo: "Instalar", icone: iconeAbaInstalar },
  ];
  return (
    <nav className={`navegacao navegacao-${lugar}`} aria-label="Navegação principal">
      {abas.map(({ id, rotulo, icone }) => {
        const ativa = id === aba;
        return (
          <button
            key={id}
            type="button"
            className={`aba ${ativa ? "aba-ativa app-texto-apoio-pequeno-forte" : "app-texto-apoio-pequeno"}`}
            aria-current={ativa ? "page" : undefined}
            onClick={() => irPara(id)}
          >
            <img src={icone} alt="" width={24} height={24} />
            {rotulo}
          </button>
        );
      })}
    </nav>
  );
}

/** Barra inferior com as abas (celular e tablet). */
export function BarraInferior() {
  return <Navegacao lugar="inferior" />;
}
