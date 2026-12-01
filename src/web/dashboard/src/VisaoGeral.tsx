/**
 * Tela inicial: a maquete do calor em 3D ou a versão leve, em 2D. Quem decide é o que o computador aguenta (ver
 * `maquete/preferencia.ts`) ou a escolha feita em Configurações. A maquete só é baixada quando vai aparecer, e se ela
 * falhar a leve toma o lugar com o motivo.
 */
import { lazy, useState } from "react";
import { MapaSobDemanda } from "./MapaSobDemanda.tsx";
import { lerAparelho, lerEscolha, modoInicial, motivoDaLeve } from "./maquete/preferencia.ts";
import { VisaoLeve } from "./VisaoLeve.tsx";

const Maquete = lazy(() => import("./maquete/Maquete.tsx").then((m) => ({ default: m.Maquete })));

export function VisaoGeral() {
  const [inicio] = useState(() => {
    const aparelho = lerAparelho();
    const escolha = lerEscolha();
    const modo = modoInicial(aparelho, escolha);
    const motivo = motivoDaLeve(aparelho);
    // Só explica quando foi o painel que decidiu; quem escolheu a leve não precisa de aviso.
    return { modo, aviso: modo === "leve" && motivo && escolha !== "leve" ? `Versão leve: ${motivo}.` : null };
  });
  const [falha, setFalha] = useState<string | null>(null);
  const modo = falha ? "leve" : inicio.modo;
  const aviso = falha ?? inicio.aviso;

  return (
    <>
      <h1 className={modo === "3d" ? "so-leitor" : "painel-texto-titulo visao-titulo"}>{modo === "3d" ? "O calor na cidade" : "O calor agora"}</h1>
      {aviso ? (
        <p className="aviso aviso-atencao painel-texto-tabela visao-aviso" role="status">
          {aviso} <a href="#/configuracoes">Mudar em Configurações</a>
        </p>
      ) : null}
      {modo === "3d" ? (
        <MapaSobDemanda className="cartao" oque="a maquete">
          <Maquete aoFalhar={(motivo) => setFalha(`Abrimos a versão leve porque ${motivo}.`)} />
        </MapaSobDemanda>
      ) : (
        <VisaoLeve />
      )}
    </>
  );
}
