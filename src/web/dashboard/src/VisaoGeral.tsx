/**
 * Tela inicial: a maquete do calor em 3D ou a versão leve, em 2D. A maquete só é baixada quando vai aparecer; a leve
 * entra sozinha onde o 3D não serve (ver `maquete/preferencia.ts`) ou quando a maquete falha, e pode ser escolhida.
 */
import { lazy, useState } from "react";
import { MapaSobDemanda } from "./MapaSobDemanda.tsx";
import { guardarEscolha, lerAparelho, lerEscolha, modoInicial, motivoDaLeve, type Modo } from "./maquete/preferencia.ts";
import { VisaoLeve } from "./VisaoLeve.tsx";

const Maquete = lazy(() => import("./maquete/Maquete.tsx").then((m) => ({ default: m.Maquete })));

const MODOS: { modo: Modo; rotulo: string }[] = [
  { modo: "3d", rotulo: "Maquete 3D" },
  { modo: "leve", rotulo: "Versão leve" },
];

export function VisaoGeral() {
  const [aparelho] = useState(lerAparelho);
  const [modo, setModo] = useState<Modo>(() => modoInicial(aparelho, lerEscolha()));
  const [aviso, setAviso] = useState<string | null>(() => {
    const motivo = motivoDaLeve(aparelho);
    return modo === "leve" && motivo && lerEscolha() === null ? `Versão leve: ${motivo}.` : null;
  });

  function escolher(novo: Modo) {
    guardarEscolha(novo);
    setAviso(null);
    setModo(novo);
  }

  return (
    <>
      <header className="visao-topo">
        <h1 className="painel-texto-titulo">{modo === "3d" ? "O calor na cidade" : "O calor agora"}</h1>
        <div className="segmento" role="group" aria-label="Como ver">
          {MODOS.map((m) => (
            <button
              key={m.modo} type="button" className="segmento-botao painel-texto-tabela-forte" aria-pressed={modo === m.modo}
              disabled={m.modo === "3d" && !aparelho.webgl2} onClick={() => escolher(m.modo)}
            >
              {m.rotulo}
            </button>
          ))}
        </div>
      </header>
      {aviso ? <p className="aviso aviso-atencao painel-texto-tabela" role="status">{aviso}</p> : null}
      {modo === "3d" ? (
        <MapaSobDemanda className="cartao" oque="a maquete">
          <Maquete aoFalhar={(motivo) => { setAviso(`Abrimos a versão leve porque ${motivo}.`); setModo("leve"); }} />
        </MapaSobDemanda>
      ) : (
        <VisaoLeve />
      )}
    </>
  );
}
