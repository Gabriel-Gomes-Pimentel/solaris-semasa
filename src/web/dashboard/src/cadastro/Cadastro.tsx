/**
 * Tela "Cadastro" (P6 do Figma), só para a administração: cadastra um refúgio e o dispositivo vinculado a ele
 * (RF011, RF012 e RN07). O CEP ou o endereço preenchem rua, bairro e ponto no mapa; tudo continua editável à mão, e a latitude
 * e a longitude alimentam o mapa do app.
 * No protótipo o cadastro grava só nos dados simulados da sessão. A chave do dispositivo não aparece (RN21).
 */
import { lazy, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { BAIRROS, dispositivos, refugios } from "@solaris/compartilhado";
import { registrarCadastro } from "../dados/armazem.ts";
import { MODO_BANCO, cadastrarNoBanco } from "../dados/banco.ts";
import { MapaSobDemanda } from "../MapaSobDemanda.tsx";
import { BuscaDeEndereco, type Escolha } from "./BuscaDeEndereco.tsx";
import { pontoDoNumero, procurarNoMapa } from "./endereco.ts";
import { FORM_VAZIO, bairroDaLista, criarRegistros, lerNumero, validarCadastro, type Erros, type FormCadastro } from "./validacao.ts";

const MapaDeLocalizacao = lazy(() => import("./MapaDeLocalizacao.tsx").then((m) => ({ default: m.MapaDeLocalizacao })));
const indice = (n: number): CSSProperties => ({ "--i": n }) as CSSProperties;
const grau = (n: number) => n.toFixed(5).replace(".", ",");
const ORDEM: (keyof FormCadastro)[] = ["nome", "tipo", "endereco", "numero", "bairro", "cep", "latitude", "longitude", "fecha", "codigo", "descricaoLocal", "intervalo"];
const ROTULO_ERRO: Partial<Record<keyof FormCadastro, string>> = { codigo: "Código do dispositivo", nome: "Nome do refúgio" };

export function Cadastro() {
  const [f, setF] = useState<FormCadastro>(FORM_VAZIO);
  const [erros, setErros] = useState<Erros>({});
  const [feito, setFeito] = useState<{ id: string; nome: string; codigo: string } | null>(null);
  const [, atualizar] = useState(0);
  const [erroDoBanco, setErroDoBanco] = useState("");
  const [gravando, setGravando] = useState(false);
  const formulario = useRef<HTMLFormElement>(null);
  const muda = <K extends keyof FormCadastro>(campo: K, valor: FormCadastro[K]) => {
    setF((atual) => ({ ...atual, [campo]: valor }));
    if (erros[campo]) setErros((e) => ({ ...e, [campo]: undefined }));
    setFeito(null);
  };

  const [limpezas, setLimpezas] = useState(0); // recomeça o campo de busca
  const [bairroDoMapa, setBairroDoMapa] = useState("");
  const [foco, setFoco] = useState(0); // muda quando a busca acha um ponto: o mapa se aproxima dele
  const [avisoDoNumero, setAvisoDoNumero] = useState("");
  // Só o ponto achado pela busca é refinado pelo número: o que a pessoa marcou ou digitou fica como está.
  const pontoDaBusca = useRef(false);
  const versaoDoPonto = useRef(0); // descarta a resposta que chega depois de o ponto já ter mudado

  function usarEndereco(e: Escolha) {
    versaoDoPonto.current++;
    pontoDaBusca.current = e.ponto !== null;
    setBairroDoMapa(e.bairro);
    setAvisoDoNumero("");
    // Sem ponto, as coordenadas ficam vazias: nunca sobra o ponto do endereço anterior.
    setF((atual) => ({
      ...atual, endereco: e.logradouro, numero: e.numero, complemento: "", cep: e.cep, bairro: bairroDaLista(e.bairro),
      latitude: e.ponto ? grau(e.ponto.latitude) : "", longitude: e.ponto ? grau(e.ponto.longitude) : "",
    }));
    setErros((x) => ({ ...x, endereco: undefined, numero: undefined, bairro: undefined, cep: undefined, latitude: undefined, longitude: undefined }));
    setFeito(null);
    if (e.ponto) setFoco((n) => n + 1);
  }

  function pontoDaPessoa(mudanca: Partial<Pick<FormCadastro, "latitude" | "longitude">>) {
    versaoDoPonto.current++;
    pontoDaBusca.current = false;
    setAvisoDoNumero("");
    for (const [campo, valor] of Object.entries(mudanca)) muda(campo as "latitude" | "longitude", valor);
  }

  async function conferirNumero() {
    if (!pontoDaBusca.current || lerNumero(f.numero) === null || !f.endereco.trim()) return;
    const versao = ++versaoDoPonto.current;
    const achado = await procurarNoMapa(`${f.endereco} ${f.numero}`, new AbortController().signal)
      .then((lugares) => pontoDoNumero(lugares, f.endereco, f.numero, bairroDoMapa))
      .catch(() => null);
    if (versao !== versaoDoPonto.current) return;
    if (!achado) return setAvisoDoNumero("O mapa não tem esse número: confira o pino e arraste até o local.");
    setF((atual) => ({ ...atual, latitude: grau(achado.latitude), longitude: grau(achado.longitude) }));
    setFoco((n) => n + 1);
    setAvisoDoNumero("Número encontrado no mapa.");
  }

  function limpar() {
    versaoDoPonto.current++;
    pontoDaBusca.current = false;
    setF(FORM_VAZIO);
    setBairroDoMapa("");
    setAvisoDoNumero("");
    setLimpezas((n) => n + 1);
  }

  async function enviar(e: FormEvent) {
    e.preventDefault();
    const novos = validarCadastro(f, refugios, dispositivos);
    setErros(novos);
    const primeiro = ORDEM.find((c) => novos[c]);
    if (primeiro) {
      (formulario.current?.querySelector(`[name="${primeiro}"]`) as HTMLElement | null)?.focus();
      return;
    }
    setErroDoBanco("");
    if (MODO_BANCO) {
      setGravando(true);
      const r = await cadastrarNoBanco(f).catch(() => ({ erro: "Não foi possível gravar no banco. Tente de novo." }));
      setGravando(false);
      if ("erro" in r) return setErroDoBanco(r.erro); // o formulário fica como está, para corrigir
      setFeito({ id: r.id, nome: f.nome.trim(), codigo: f.codigo.trim().toUpperCase() });
    } else {
      const par = criarRegistros(f, refugios);
      registrarCadastro(par);
      setFeito({ id: par.refugio.id, nome: par.refugio.nome, codigo: par.dispositivo.id });
    }
    limpar();
    atualizar((n) => n + 1);
  }

  const campo = (nome: keyof FormCadastro) => ({
    name: nome,
    id: `cad-${nome}`,
    className: erros[nome] ? "campo campo-erro" : "campo",
    "aria-invalid": erros[nome] ? (true as const) : undefined,
    "aria-describedby": erros[nome] ? `erro-cad-${nome}` : undefined,
  });
  const erro = (nome: keyof FormCadastro) => (erros[nome] ? <p id={`erro-cad-${nome}`} className="erro-campo painel-texto-tabela">{erros[nome]}</p> : null);
  const lista = Object.entries(erros).filter(([, m]) => m);

  return (
    <>
      <header className="cabecalho revela">
        <p className="painel-texto-sobrelinha sobrelinha">Dispositivos</p>
        <h1 className="painel-texto-titulo">Cadastrar refúgio e dispositivo</h1>
        <p className="painel-texto-tabela apoio">Cada dispositivo se liga a um único refúgio. {MODO_BANCO ? "O cadastro é gravado no banco e o app passa a mostrar o refúgio." : "Protótipo: o cadastro vale só nesta sessão e não altera o app."}</p>
      </header>

      {feito ? (
        <p className="aviso aviso-sucesso painel-texto-tabela revela" role="status">
          Cadastrado: {feito.nome} com o dispositivo {feito.codigo}. <a className="link-linha" href={`#/refugios/${feito.id}`}>Ver o refúgio</a> · <a className="link-linha" href={`#/dispositivos/${feito.codigo}`}>Ver o dispositivo</a>. Ele ainda não enviou leitura, então aparece sem comunicação até a primeira.
        </p>
      ) : null}
      {erroDoBanco ? <p className="aviso aviso-grave painel-texto-tabela" role="alert">{erroDoBanco}</p> : null}
      {lista.length ? (
        <p className="aviso aviso-grave painel-texto-tabela" role="alert">
          Não foi possível cadastrar: {lista.length === 1 ? "corrija o campo marcado" : `corrija os ${lista.length} campos marcados`}. {erros.codigo ? `${ROTULO_ERRO.codigo}: ${erros.codigo}` : ""}
        </p>
      ) : null}

      <form className="cadastro-grade revela" style={indice(1)} ref={formulario} onSubmit={enviar} noValidate>
        <section className="cartao formulario" aria-labelledby="titulo-refugio">
          <h2 id="titulo-refugio" className="painel-texto-secao">Refúgio</h2>
          <p className="painel-texto-tabela apoio">Alimenta o mapa do app e o painel.</p>
          <label className="painel-texto-tabela-forte" htmlFor="cad-nome">Nome do refúgio</label>
          <input {...campo("nome")} value={f.nome} onChange={(e) => muda("nome", e.target.value)} placeholder="Ex.: Praça da Matriz" />
          {erro("nome")}

          <fieldset className="grupo">
            <legend className="painel-texto-tabela-forte">Tipo</legend>
            <label className="opcao painel-texto-tabela"><input type="radio" name="tipo" checked={f.tipo === "aberto"} onChange={() => muda("tipo", "aberto")} /> Ao ar livre</label>
            <label className="opcao painel-texto-tabela"><input type="radio" name="tipo" checked={f.tipo === "fechado"} onChange={() => muda("tipo", "fechado")} /> Local fechado</label>
          </fieldset>
          {erro("tipo")}

          <BuscaDeEndereco key={limpezas} aoEscolher={usarEndereco} />

          <label className="painel-texto-tabela-forte" htmlFor="cad-endereco">Rua ou praça</label>
          <input {...campo("endereco")} value={f.endereco} onChange={(e) => muda("endereco", e.target.value)} />
          {erro("endereco")}

          <div className="duas-colunas">
            <div>
              <label className="painel-texto-tabela-forte" htmlFor="cad-numero">Número</label>
              <input {...campo("numero")} value={f.numero} onChange={(e) => muda("numero", e.target.value)} onBlur={conferirNumero} placeholder="120 ou s/n" />
              {erro("numero")}
            </div>
            <div>
              <label className="painel-texto-tabela-forte" htmlFor="cad-complemento">Complemento (opcional)</label>
              <input {...campo("complemento")} value={f.complemento} onChange={(e) => muda("complemento", e.target.value)} placeholder="Portão 2" />
            </div>
          </div>
          {avisoDoNumero ? <p className="painel-texto-tabela apoio" role="status">{avisoDoNumero}</p> : null}

          <div className="duas-colunas">
            <div>
              <label className="painel-texto-tabela-forte" htmlFor="cad-bairro">Bairro</label>
              <select {...campo("bairro")} value={f.bairro} onChange={(e) => muda("bairro", e.target.value)}>
                <option value="">Escolha o bairro</option>
                {BAIRROS.map((b) => <option key={b.nome}>{b.nome}</option>)}
              </select>
              {erro("bairro")}
            </div>
            <div>
              <label className="painel-texto-tabela-forte" htmlFor="cad-cep">CEP (opcional)</label>
              <input {...campo("cep")} inputMode="numeric" value={f.cep} onChange={(e) => muda("cep", e.target.value)} placeholder="09000-000" />
              {erro("cep")}
            </div>
          </div>
          {bairroDoMapa && !bairroDaLista(bairroDoMapa) ? (
            <p className="confirmacao painel-texto-tabela" role="status">
              A busca diz que o bairro é “{bairroDoMapa}”, que ainda não está na lista do banco. Para gravar certo, peça para incluí-lo antes de cadastrar.
            </p>
          ) : null}

          <p className="painel-texto-tabela-forte">Localização</p>
          <MapaSobDemanda className="mapa mapa-pequeno">
            <MapaDeLocalizacao latitude={f.latitude} longitude={f.longitude} foco={foco} aoEscolher={(la, lo) => pontoDaPessoa({ latitude: grau(la), longitude: grau(lo) })} />
          </MapaSobDemanda>
          <p className="painel-texto-tabela apoio">A busca marca o ponto. Para ajustar, clique no mapa, arraste o pino ou digite abaixo.</p>
          <div className="duas-colunas">
            <div>
              <label className="painel-texto-tabela-forte" htmlFor="cad-latitude">Latitude</label>
              <input {...campo("latitude")} inputMode="decimal" value={f.latitude} onChange={(e) => pontoDaPessoa({ latitude: e.target.value })} placeholder="-23,6600" />
              {erro("latitude")}
            </div>
            <div>
              <label className="painel-texto-tabela-forte" htmlFor="cad-longitude">Longitude</label>
              <input {...campo("longitude")} inputMode="decimal" value={f.longitude} onChange={(e) => pontoDaPessoa({ longitude: e.target.value })} placeholder="-46,5300" />
              {erro("longitude")}
            </div>
          </div>

          <label className="painel-texto-tabela-forte" htmlFor="cad-funcionamento">Funcionamento</label>
          <select name="funcionamento" id="cad-funcionamento" className="campo" value={f.funcionamento} onChange={(e) => muda("funcionamento", e.target.value as FormCadastro["funcionamento"])}>
            <option value="24h">24 horas</option>
            <option value="horario">Horário definido</option>
          </select>
          {f.funcionamento === "horario" ? (
            <div className="duas-colunas">
              <div>
                <label className="painel-texto-tabela-forte" htmlFor="cad-abre">Abre</label>
                <input name="abre" id="cad-abre" className="campo" type="time" value={f.abre} onChange={(e) => muda("abre", e.target.value)} />
              </div>
              <div>
                <label className="painel-texto-tabela-forte" htmlFor="cad-fecha">Fecha</label>
                <input {...campo("fecha")} type="time" value={f.fecha} onChange={(e) => muda("fecha", e.target.value)} />
                {erro("fecha")}
              </div>
            </div>
          ) : null}
        </section>

        <div className="coluna">
          <section className="cartao formulario" aria-labelledby="titulo-dispositivo-cad">
            <h2 id="titulo-dispositivo-cad" className="painel-texto-secao">Dispositivo</h2>
            <p className="painel-texto-tabela apoio">Um dispositivo, um refúgio.</p>
            <label className="painel-texto-tabela-forte" htmlFor="cad-codigo">Código do dispositivo</label>
            <input {...campo("codigo")} value={f.codigo} onChange={(e) => muda("codigo", e.target.value)} placeholder="RC-15" />
            {erro("codigo")}
            <label className="painel-texto-tabela-forte" htmlFor="cad-descricaoLocal">Descrição do local de instalação</label>
            <input {...campo("descricaoLocal")} value={f.descricaoLocal} onChange={(e) => muda("descricaoLocal", e.target.value)} placeholder="Poste ao lado do banco, na praça" />
            {erro("descricaoLocal")}
            <label className="painel-texto-tabela-forte" htmlFor="cad-intervalo">Intervalo de envio (segundos)</label>
            <input {...campo("intervalo")} inputMode="numeric" value={f.intervalo} onChange={(e) => muda("intervalo", e.target.value)} />
            {erro("intervalo")}
            <fieldset className="grupo">
              <legend className="painel-texto-tabela-forte">Situação</legend>
              {([["ativo", "Ativo"], ["inativo", "Inativo"], ["em_manutencao", "Em manutenção"]] as const).map(([valor, rotulo]) => (
                <label key={valor} className="opcao painel-texto-tabela"><input type="radio" name="situacao" checked={f.situacao === valor} onChange={() => muda("situacao", valor)} /> {rotulo}</label>
              ))}
            </fieldset>
            <p className="painel-texto-tabela apoio">{MODO_BANCO ? "A chave não é gerada no cadastro: depois de cadastrar, gere na tela do dispositivo, onde ela aparece uma única vez." : "A chave do dispositivo é gerada ao cadastrar e nunca aparece inteira: só o final mascarado, na tela do dispositivo."}</p>
          </section>

          <section className="cartao" aria-labelledby="titulo-vinculos">
            <h2 id="titulo-vinculos" className="painel-texto-secao">Vínculos</h2>
            <p className="painel-texto-tabela apoio">Confira antes de cadastrar: {dispositivos.length} dispositivos, cada um em um refúgio.</p>
            <ul className="lista-vinculos painel-texto-tabela">
              {dispositivos.map((d) => (
                <li key={d.id}><code>{d.id}</code> <span aria-hidden="true">→</span> {refugios.find((r) => r.id === d.refugio_id)?.nome ?? "—"}</li>
              ))}
            </ul>
          </section>
        </div>

        <div className="acoes cadastro-acoes">
          <button className="botao botao-primario painel-texto-corpo-forte" type="submit" disabled={gravando}>{gravando ? "Gravando…" : "Cadastrar"}</button>
          <button className="botao botao-secundario painel-texto-corpo-forte" type="button" onClick={() => { limpar(); setErros({}); setFeito(null); }}>Limpar</button>
        </div>
      </form>
    </>
  );
}
