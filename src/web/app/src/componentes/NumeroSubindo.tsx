/**
 * A temperatura do detalhe conta até o valor (card #278). Quem lê a tela com leitor ouve o valor certo pelo rótulo do
 * parágrafo; com menos movimento o número aparece pronto. A conta é pelo relógio, para terminar mesmo em celular lento.
 */
import { useEffect, useState } from "react";

const DURACAO_MS = 800;

/** O valor no meio da contagem, no formato "24,2". `t` vai de 0 a 1. */
export function parcial(texto: string, t: number): string {
  const alvo = Number(texto.replace(",", "."));
  if (!Number.isFinite(alvo) || t >= 1) return texto;
  const casas = texto.split(",")[1]?.length ?? 0;
  const suave = 1 - (1 - Math.max(0, t)) ** 3;
  return (alvo * (0.7 + 0.3 * suave)).toFixed(casas).replace(".", ",");
}

export function NumeroSubindo({ texto }: { texto: string }) {
  const [mostrado, setMostrado] = useState(texto);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setMostrado(texto);
    const inicio = performance.now();
    let quadro = 0;
    const passo = () => {
      const t = (performance.now() - inicio) / DURACAO_MS;
      setMostrado(parcial(texto, t));
      if (t < 1) quadro = requestAnimationFrame(passo);
    };
    passo();
    // Em aba parada não há quadros: o prazo garante o valor certo.
    const fim = window.setTimeout(() => setMostrado(texto), DURACAO_MS + 100);
    return () => {
      cancelAnimationFrame(quadro);
      window.clearTimeout(fim);
    };
  }, [texto]);
  return <>{mostrado}</>;
}
