/**
 * "Tela inicial e desempenho", em Configurações: como a tela inicial abre (automático, maquete 3D ou versão leve) e o
 * que foi conferido neste computador. Tudo fica só neste navegador; nada é enviado.
 */
import { useState } from "react";
import { QUADRO_LENTO_MS, guardarEscolha, lerAparelho, lerEscolha, motivoDaLeve, type Modo } from "../maquete/preferencia.ts";

const OPCOES: { valor: Modo | null; rotulo: string; ajuda: string }[] = [
  { valor: null, rotulo: "Automática", ajuda: "O painel escolhe pelo que este computador aguenta. Recomendado." },
  { valor: "3d", rotulo: "Maquete 3D", ajuda: "A cidade em três dimensões. Pede mais do computador." },
  { valor: "leve", rotulo: "Versão leve", ajuda: "Em duas dimensões, rápida em qualquer computador." },
];

const numero = (v: number) => v.toLocaleString("pt-BR", { maximumFractionDigits: 1 });

export function AjustesDaTela() {
  const [aparelho, setAparelho] = useState(() => lerAparelho());
  const [escolha, setEscolha] = useState(lerEscolha);
  const [testando, setTestando] = useState(false);
  const motivo = motivoDaLeve(aparelho);

  const conferido: { item: string; resultado: string; bom: boolean }[] = [
    { item: "Desenho em 3D (WebGL 2)", resultado: aparelho.webgl2 ? "Disponível" : "Indisponível", bom: aparelho.webgl2 },
    { item: "Placa de vídeo", resultado: !aparelho.webgl2 ? "Não conferida" : aparelho.software ? "Não está sendo usada" : "Em uso", bom: aparelho.webgl2 && !aparelho.software },
    {
      item: "Teste de desenho",
      resultado: aparelho.quadroMs === undefined ? "Não medido" : `${numero(aparelho.quadroMs)} ms por quadro (bom até ${QUADRO_LENTO_MS} ms)`,
      bom: aparelho.quadroMs === undefined || aparelho.quadroMs <= QUADRO_LENTO_MS,
    },
    { item: "Memória", resultado: aparelho.memoriaGb === undefined ? "O navegador não informa" : `${aparelho.memoriaGb} GB ou mais`, bom: (aparelho.memoriaGb ?? 4) >= 4 },
    { item: "Processador", resultado: aparelho.nucleos === undefined ? "O navegador não informa" : `${aparelho.nucleos} núcleos`, bom: (aparelho.nucleos ?? 4) >= 4 },
    { item: "Movimento", resultado: aparelho.menosMovimento ? "O sistema pede menos movimento" : "Liberado", bom: !aparelho.menosMovimento },
  ];

  function testar() {
    setTestando(true);
    // Um instante para o aviso aparecer antes de o teste ocupar o navegador.
    window.setTimeout(() => {
      setAparelho(lerAparelho(true));
      setTestando(false);
    }, 50);
  }

  return (
    <section className="cartao ajustes" aria-labelledby="titulo-tela">
      <div>
        <h2 id="titulo-tela" className="painel-texto-secao">Tela inicial e desempenho</h2>
        <fieldset className="ajustes-opcoes">
          <legend className="painel-texto-tabela apoio">Como abrir a visão geral</legend>
          {OPCOES.map((o) => (
            <label key={o.rotulo} className="ajustes-opcao">
              <input
                type="radio" name="visao" checked={escolha === o.valor} disabled={o.valor === "3d" && !aparelho.webgl2}
                onChange={() => { guardarEscolha(o.valor); setEscolha(o.valor); }}
              />
              <span className="painel-texto-corpo-forte">{o.rotulo}</span>
              <span className="painel-texto-tabela apoio">{o.ajuda}</span>
            </label>
          ))}
        </fieldset>
      </div>
      <div>
        <p className={`ajustes-veredito painel-texto-corpo-forte ${motivo ? "ajustes-veredito-leve" : ""}`} role="status">
          {testando ? "Testando este computador…" : motivo ? `Recomendamos a versão leve: ${motivo}.` : "Este computador roda a maquete 3D."}
        </p>
        <dl className="ajustes-lista painel-texto-tabela">
          {conferido.map((c) => (
            <div key={c.item} className={c.bom ? "ajustes-bom" : "ajustes-ruim"}>
              <dt>{c.item}</dt>
              <dd>{c.resultado}</dd>
            </div>
          ))}
        </dl>
        <button className="botao botao-secundario painel-texto-corpo-forte" type="button" onClick={testar} disabled={testando}>Testar de novo</button>
      </div>
    </section>
  );
}
