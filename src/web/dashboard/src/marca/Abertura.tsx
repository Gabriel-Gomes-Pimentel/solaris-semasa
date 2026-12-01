/**
 * A abertura do painel: a logo se forma no meio da tela, o nome sobe letra por letra e a cortina se recolhe para o canto
 * onde a logo mora. Aparece uma vez por aba; um clique ou uma tecla pula.
 */
import { useEffect, useState, type CSSProperties } from "react";
import { menosMovimento } from "../movimento.ts";
import { Logo } from "./Logo.tsx";

const CHAVE = "solaris.abertura";

function jaAbriu(): boolean {
  try {
    return window.sessionStorage.getItem(CHAVE) !== null;
  } catch {
    return false;
  }
}

export function Abertura() {
  const [fase, setFase] = useState<"formando" | "saindo" | "fim">(() => (jaAbriu() ? "fim" : "formando"));

  useEffect(() => {
    if (fase === "fim") return;
    try {
      window.sessionStorage.setItem(CHAVE, "1");
    } catch {
      // sem armazenamento, a abertura volta a aparecer na próxima carga
    }
    const calmo = menosMovimento();
    const espera = fase === "formando" ? (calmo ? 1400 : 2700) : calmo ? 300 : 900;
    const id = window.setTimeout(() => setFase(fase === "formando" ? "saindo" : "fim"), espera);
    const pular = () => setFase("fim");
    window.addEventListener("keydown", pular);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("keydown", pular);
    };
  }, [fase]);

  if (fase === "fim") return null;
  return (
    <div className={`abertura abertura-${fase}`} onClick={() => setFase("fim")} aria-hidden="true">
      <Logo className="abertura-logo" formar />
      <p className="abertura-nome">
        {[..."Solaris"].map((letra, i) => <span key={i} style={{ "--i": i } as CSSProperties}>{letra}</span>)}
      </p>
      <p className="abertura-assinatura">SEMASA · Santo André</p>
    </div>
  );
}
