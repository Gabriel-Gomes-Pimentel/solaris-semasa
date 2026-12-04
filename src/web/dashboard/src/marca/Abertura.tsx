/**
 * A abertura do painel: a logo se forma no meio da tela, o nome sobe letra por letra e os dois voam até o lugar deles na
 * tela de baixo (a entrada ou o menu), onde ficam. Aparece uma vez por aba; um clique ou uma tecla pula.
 */
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { menosMovimento } from "../movimento.ts";
import { Logo } from "./Logo.tsx";
import { voarAte } from "./voo.ts";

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

  const caixa = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (fase === "fim") return;
    try {
      window.sessionStorage.setItem(CHAVE, "1");
    } catch {
      // sem armazenamento, a abertura volta a aparecer na próxima carga
    }
    const calmo = menosMovimento();
    // Enquanto a logo viaja, a do destino fica escondida, para não aparecerem duas.
    if (fase === "saindo" && !calmo && caixa.current && voarAte(caixa.current)) document.documentElement.dataset.abertura = "voando";
    const espera = fase === "formando" ? (calmo ? 1400 : 2700) : calmo ? 300 : 1000;
    const id = window.setTimeout(() => setFase(fase === "formando" ? "saindo" : "fim"), espera);
    const pular = () => setFase("fim");
    window.addEventListener("keydown", pular);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("keydown", pular);
      delete document.documentElement.dataset.abertura;
    };
  }, [fase]);

  if (fase === "fim") return null;
  return (
    <div ref={caixa} className={`abertura abertura-${fase}`} onClick={() => setFase("fim")} aria-hidden="true">
      <Logo className="abertura-logo" formar />
      <p className="abertura-nome">
        {[..."Solaris"].map((letra, i) => <span key={i} style={{ "--i": i } as CSSProperties}>{letra}</span>)}
      </p>
      <p className="abertura-assinatura">SEMASA · Santo André</p>
    </div>
  );
}
