/**
 * Abertura do app (card #278): a logo se forma no meio da tela, o nome sobe letra por letra e os dois voam até o cabeçalho,
 * como no dashboard. Aparece uma vez a cada vez que o app é aberto; um toque ou uma tecla pula. Quem pede menos movimento
 * vai direto para o app.
 * shortcut: a logo e o voo são os do dashboard, importados da pasta dele; se um terceiro lugar precisar, mudar para o compartilhado.
 */
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Logo } from "../../../dashboard/src/marca/Logo.tsx";
import { voarAte } from "../../../dashboard/src/marca/voo.ts";

const menosMovimento = () => typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Abertura() {
  const [fase, setFase] = useState<"formando" | "saindo" | "fim">(() => (menosMovimento() ? "fim" : "formando"));
  const caixa = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (fase === "fim") return;
    // Enquanto a logo viaja, a do cabeçalho fica escondida, para não aparecerem duas.
    if (fase === "saindo" && caixa.current && voarAte(caixa.current)) document.documentElement.dataset.abertura = "voando";
    const id = window.setTimeout(() => setFase(fase === "formando" ? "saindo" : "fim"), fase === "formando" ? 2500 : 1000);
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
      <p className="abertura-assinatura">Refúgios climáticos · Santo André</p>
    </div>
  );
}
