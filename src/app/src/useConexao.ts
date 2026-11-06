/**
 * Diz se o aparelho está sem internet (RN20, card #74). Usa `navigator.onLine` e os eventos `online` e
 * `offline` do navegador; nada é enviado a lugar nenhum. Para testar, desligue a rede do aparelho
 * (ou use "Offline" nas ferramentas do navegador).
 */
import { useEffect, useState } from "react";

/** Verdadeiro enquanto o navegador informa que está sem conexão. */
export function useSemConexao(): boolean {
  const [semConexao, setSemConexao] = useState(() => typeof navigator !== "undefined" && !navigator.onLine);
  useEffect(() => {
    const ligou = () => setSemConexao(false);
    const caiu = () => setSemConexao(true);
    window.addEventListener("online", ligou);
    window.addEventListener("offline", caiu);
    return () => {
      window.removeEventListener("online", ligou);
      window.removeEventListener("offline", caiu);
    };
  }, []);
  return semConexao;
}
