/**
 * Os campos "CEP" e "Rua ou praça" do cadastro. Com 8 dígitos o CEP preenche a rua, o bairro e o ponto; na rua, sugere
 * endereços de Santo André enquanto se digita. Só o que a pessoa digita é pesquisado, não o que a própria busca preencheu.
 */
import { useEffect, useRef, useState } from "react";
import { consultarCep, melhorPonto, procurarNoMapa, type Lugar } from "./endereco.ts";
import { ehCep } from "./validacao.ts";

export interface Escolha {
  logradouro: string;
  numero: string;
  bairro: string;
  cep: string;
  /** `null` = o mapa não achou: a pessoa marca o ponto. */
  ponto: { latitude: number; longitude: number } | null;
}

const ESPERA_MS = 400;

interface Props {
  cep: string;
  rua: string;
  erroCep?: string;
  erroRua?: string;
  aoDigitar: (campo: "cep" | "endereco", valor: string) => void;
  aoEscolher: (e: Escolha) => void;
}

export function CamposDeEndereco({ cep: cepDigitado, rua, erroCep, erroRua, aoDigitar, aoEscolher }: Props) {
  const [busca, setBusca] = useState("");
  const [sugestoes, setSugestoes] = useState<Lugar[]>([]);
  const [recado, setRecado] = useState("");
  const escolher = useRef(aoEscolher);
  escolher.current = aoEscolher;

  function digitar(campo: "cep" | "endereco", valor: string) {
    aoDigitar(campo, valor);
    setBusca(valor);
  }

  useEffect(() => {
    setSugestoes([]);
    if (!busca) return; // preenchido pela busca: o recado fica
    setRecado("");
    const pedido = busca.trim();
    const cep = ehCep(pedido);
    // Só números sem formar um CEP: a pessoa ainda está digitando o CEP.
    if (!cep && (pedido.length < 3 || /^[\d-]+$/.test(pedido))) return;
    const controle = new AbortController();
    const id = window.setTimeout(async () => {
      setRecado("Procurando…");
      try {
        if (!cep) {
          const achados = (await procurarNoMapa(pedido, controle.signal)).slice(0, 6);
          if (controle.signal.aborted) return;
          setSugestoes(achados);
          setRecado(achados.length ? `${achados.length} ${achados.length === 1 ? "sugestão" : "sugestões"}. Escolha uma.` : "Nada encontrado em Santo André. Confira o texto, tente o CEP ou preencha os campos.");
          return;
        }
        const r = await consultarCep(pedido, controle.signal);
        if (controle.signal.aborted) return;
        if ("erro" in r) return setRecado(r.erro);
        // Sem o mapa, o endereço do CEP ainda serve: só o ponto fica por marcar.
        const achado = r.logradouro ? melhorPonto(await procurarNoMapa(r.logradouro, controle.signal).catch(() => []), r) : null;
        if (controle.signal.aborted) return;
        escolher.current({ logradouro: r.logradouro, numero: "", bairro: r.bairro, cep: r.cep, ponto: achado?.lugar ?? null });
        setRecado(
          !achado ? "CEP encontrado, mas o mapa não achou o ponto: clique no mapa para marcar."
          : achado.certo ? "Endereço preenchido pelo CEP. Agora o número e o complemento."
          : "Endereço preenchido, mas essa rua existe em mais de um lugar: confira o pino no mapa.",
        );
      } catch {
        if (!controle.signal.aborted) setRecado("A busca de endereço não respondeu. Preencha os campos e marque o ponto no mapa.");
      }
    }, cep ? 0 : ESPERA_MS);
    return () => {
      window.clearTimeout(id);
      controle.abort();
    };
  }, [busca]);

  function usar(l: Lugar) {
    escolher.current({ logradouro: l.logradouro, numero: l.numero, bairro: l.bairro, cep: l.cep, ponto: l });
    setBusca("");
    setSugestoes([]);
    setRecado("Endereço preenchido. Confira o número e o pino no mapa.");
  }

  const campo = (id: string, erro?: string) => ({
    id: `cad-${id}`,
    name: id,
    className: erro ? "campo campo-erro" : "campo",
    autoComplete: "off",
    "aria-invalid": erro ? (true as const) : undefined,
    onKeyDown: (e: React.KeyboardEvent) => e.key === "Enter" && e.preventDefault(), // Enter aqui não envia o cadastro
  });
  return (
    <div className="busca-endereco">
      <label className="painel-texto-tabela-forte" htmlFor="cad-cep">CEP (se souber)</label>
      <input {...campo("cep", erroCep)} inputMode="numeric" value={cepDigitado} placeholder="09040-040" onChange={(e) => digitar("cep", e.target.value)} />
      {erroCep ? <p className="erro-campo painel-texto-tabela">{erroCep}</p> : null}

      <label className="painel-texto-tabela-forte" htmlFor="cad-endereco">Rua ou praça</label>
      <input {...campo("endereco", erroRua)} value={rua} placeholder="Comece a digitar: Coronel Oliveira Lima" aria-describedby="cad-busca-ajuda" onChange={(e) => digitar("endereco", e.target.value)} />
      {erroRua ? <p className="erro-campo painel-texto-tabela">{erroRua}</p> : null}
      {sugestoes.length ? (
        <ul className="busca-sugestoes" aria-label="Endereços encontrados">
          {sugestoes.map((l) => (
            <li key={`${l.nome}|${l.logradouro}|${l.numero}|${l.bairro}|${l.cep}`}>
              <button type="button" onClick={() => usar(l)}>
                <strong>{l.nome || l.logradouro}{l.numero ? `, ${l.numero}` : ""}</strong>
                <span>{[l.nome ? l.logradouro : "", l.bairro, l.cep].filter(Boolean).join(" · ")}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      <p className="painel-texto-tabela apoio" role="status">{recado}</p>
      <p id="cad-busca-ajuda" className="painel-texto-tabela apoio">Busca do ViaCEP e do OpenStreetMap (Photon): só o endereço digitado é enviado a eles.</p>
    </div>
  );
}
