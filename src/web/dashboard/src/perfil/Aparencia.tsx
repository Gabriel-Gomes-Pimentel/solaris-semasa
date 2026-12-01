/** "Aparência", em Configurações: tema claro, escuro ou o do sistema, guardado só neste navegador. */
import { useState } from "react";
import { guardarTema, lerTema, type EscolhaDeTema } from "../tema.ts";

const TEMAS: { valor: EscolhaDeTema; rotulo: string }[] = [
  { valor: "claro", rotulo: "Claro" },
  { valor: "escuro", rotulo: "Escuro" },
  { valor: "sistema", rotulo: "Padrão do sistema" },
];

export function Aparencia() {
  const [tema, setTema] = useState(lerTema);
  return (
    <section className="cartao aparencia" aria-labelledby="titulo-aparencia">
      <div>
        <h2 id="titulo-aparencia" className="painel-texto-secao">Aparência</h2>
        <p className="painel-texto-tabela apoio">O padrão do sistema acompanha o claro ou escuro do computador. Vale só neste navegador.</p>
      </div>
      <div className="segmento" role="group" aria-label="Tema do painel">
        {TEMAS.map((t) => (
          <button key={t.valor} type="button" className="segmento-botao painel-texto-tabela-forte" aria-pressed={tema === t.valor} onClick={() => { guardarTema(t.valor); setTema(t.valor); }}>
            {t.rotulo}
          </button>
        ))}
      </div>
    </section>
  );
}
