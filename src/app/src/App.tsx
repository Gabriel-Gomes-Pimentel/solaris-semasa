/**
 * Tela inicial do app: mapa e lista dos refúgios próximos (Figma A1 91:78, card #70, US-10).
 *
 * O app é um site pensado primeiro para o celular: no celular ocupa a largura toda e, em tela grande, fica
 * numa coluna centralizada. A lista vai do refúgio mais perto para o mais longe (CR01), com o nível em cor,
 * palavra e ícone (CR02) e os filtros "Funcionando agora" e de tipo, que mudam a lista e o mapa (CR03).
 *
 * A posição começa na fixa de teste (`POSICAO_PADRAO`) e muda quando a pessoa escolhe um bairro: o mapa
 * recentraliza e a lista e as distâncias são recalculadas. A localização pelo aparelho é o card #72.
 * Tocar num refúgio da lista abre o detalhe (card #74). Sem internet, aparece a faixa "Sem internet" e os
 * níveis ficam não confirmados (RN20). A distância é calculada no próprio aparelho e nada é enviado (RN18, CR04).
 */
import { useEffect, useRef, useState } from "react";
import {
  AGORA,
  POSICAO_PADRAO,
  horaDe,
  refugios,
  type Bairro,
  type FiltrosRefugio,
} from "@solaris/compartilhado";
import iconeInstalar from "./assets/icone-instalar-faixa.svg";
import { DetalheRefugio } from "./componentes/DetalheRefugio.tsx";
import { EscolherBairro } from "./componentes/EscolherBairro.tsx";
import { Carregando, ListaVazia } from "./componentes/Estados.tsx";
import { Filtros } from "./componentes/Filtros.tsx";
import { ListaRefugios } from "./componentes/ListaRefugios.tsx";
import { Mapa } from "./componentes/Mapa.tsx";
import { AvisoOficial, BarraInferior, Cabecalho } from "./componentes/Moldura.tsx";
import { montarItens } from "./itens.ts";
import { useSemConexao } from "./useConexao.ts";

/** Filtros ao abrir o app: "Funcionando agora" ligado, de qualquer tipo. */
const FILTROS_INICIAIS: FiltrosRefugio = { abertos: true, tipo: null };

/** Faixa que convida a instalar o app; a instalação é de outro card, então ainda não navega. */
function FaixaInstalar() {
  return (
    <button type="button" className="faixa-instalar">
      <img src={iconeInstalar} alt="" width={20} height={20} />
      <span className="faixa-texto app-texto-apoio-medio-forte">Instale o Solaris no celular</span>
      <span className="faixa-acao app-texto-apoio-medio-forte">Instalar</span>
    </button>
  );
}

/** Filtros desligados: todos os refúgios, de qualquer tipo. */
const SEM_FILTROS: FiltrosRefugio = { abertos: false, tipo: null };

/**
 * Tempo do estado "carregando" ao abrir o app. Os dados são simulados e chegam na hora; a espera curta
 * simula a busca para o estado do Figma (93:573) aparecer e poder ser conferido.
 */
const ESPERA_CARREGAMENTO_MS = 600;

export function App() {
  const [carregando, setCarregando] = useState(true);
  const [filtros, setFiltros] = useState<FiltrosRefugio>(FILTROS_INICIAIS);
  /** Bairro escolhido; nulo enquanto vale a posição padrão (RN18). */
  const [bairro, setBairro] = useState<Bairro | null>(null);
  const [escolhendoBairro, setEscolhendoBairro] = useState(false);
  /** Mapa de calor ligado na tela inicial (o mesmo do dashboard, card #74). */
  const [calor, setCalor] = useState(false);
  /** Refúgio aberto no detalhe (card #74); nulo mostra a lista. */
  const [aberto, setAberto] = useState<string | null>(null);
  const semConexao = useSemConexao();
  /** Refúgio selecionado no mapa ou na lista. */
  const [selecionado, setSelecionado] = useState<string | null>(null);
  const posicao = bairro ?? POSICAO_PADRAO;
  const itens = montarItens(refugios, filtros, posicao, AGORA);
  // Um refúgio que saiu da lista (por um filtro) deixa de estar selecionado.
  const selecionadoVisivel = itens.some((i) => i.refugio.id === selecionado) ? selecionado : null;

  /** Usa o centro do bairro como posição e fecha a lista de bairros. */
  function escolherBairro(escolhido: Bairro) {
    setBairro(escolhido);
    setSelecionado(null);
    setEscolhendoBairro(false);
  }

  // Ao voltar do detalhe, o foco volta para a linha do refúgio que estava aberto.
  const ultimoAberto = useRef<string | null>(null);
  useEffect(() => {
    if (aberto !== null || ultimoAberto.current === null) return;
    document.querySelector<HTMLElement>(`[data-refugio="${ultimoAberto.current}"]`)?.focus();
    ultimoAberto.current = null;
  }, [aberto]);

  /** Abre o detalhe do refúgio e guarda qual foi, para devolver o foco ao voltar. */
  function abrir(id: string) {
    ultimoAberto.current = id;
    setAberto(id);
  }

  useEffect(() => {
    const espera = setTimeout(() => setCarregando(false), ESPERA_CARREGAMENTO_MS);
    return () => clearTimeout(espera);
  }, []);

  if (carregando) {
    return (
      <div className="tela">
        <Cabecalho />
        <main className="conteudo">
          <div className="titulo">
            <h1 className="app-texto-titulo">Refúgios perto de você</h1>
            <p className="apoio app-texto-apoio">Buscando…</p>
          </div>
          <Carregando />
          <Mapa itens={[]} posicao={posicao} />
        </main>
        <AvisoOficial />
        <BarraInferior />
      </div>
    );
  }

  // Detalhe do refúgio (Figma A3 e A4, card #74): ocupa a tela toda; "Voltar" devolve à lista.
  const itemAberto = aberto ? itens.find((i) => i.refugio.id === aberto) : undefined;
  if (itemAberto) {
    return <DetalheRefugio item={itemAberto} todos={montarItens(refugios, SEM_FILTROS, posicao, AGORA)} agora={AGORA} semConexao={semConexao} aoVoltar={() => setAberto(null)} />;
  }

  // Lista vazia (Figma 93:524): sem o contexto do cabeçalho, a faixa de instalação e o "Escolher bairro".
  const vazia = itens.length === 0;

  return (
    <div className="tela">
      <Cabecalho contexto={vazia ? undefined : bairro ? `Perto de ${bairro.nome}` : "Perto de você"} />
      <main className="conteudo">
        {semConexao && (
          <p className="faixa-sem-internet app-texto-apoio-forte" role="status">
            Sem internet. Dados podem estar antigos.
          </p>
        )}
        {!vazia && <FaixaInstalar />}
        <div className="titulo">
          <h1 className="app-texto-titulo">Refúgios perto de você</h1>
          <div className="titulo-linha">
            <span className="apoio app-texto-apoio">Atualizado {horaDe(AGORA)}</span>
            {!vazia && (
              <button
                type="button"
                className="link app-texto-apoio-forte"
                aria-haspopup="dialog"
                onClick={() => setEscolhendoBairro(true)}
              >
                {bairro ? "Trocar bairro" : "Escolher bairro"}
              </button>
            )}
          </div>
        </div>
        <Mapa itens={itens} posicao={posicao} selecionado={selecionadoVisivel} aoSelecionar={setSelecionado} calor={calor && !semConexao} />
        <Filtros filtros={filtros} aoMudar={setFiltros} calor={calor && !semConexao} aoMudarCalor={semConexao ? undefined : setCalor} />
        {!vazia ? (
          <>
            <div className="lista-titulo app-texto-rotulo">
              <span>Mais perto primeiro</span>
              <span>{itens.length} refúgios</span>
            </div>
            <ListaRefugios
              // Trocar o bairro recomeça a lista do topo (do mais perto).
              key={posicao.nome}
              itens={itens}
              agora={AGORA}
              selecionado={selecionadoVisivel}
              aoSelecionar={setSelecionado}
              aoAbrir={abrir}
              semConexao={semConexao}
            />
          </>
        ) : (
          <ListaVazia abertos={filtros.abertos} aoLimpar={() => setFiltros(SEM_FILTROS)} />
        )}
      </main>
      <AvisoOficial />
      <BarraInferior />
      <EscolherBairro
        aberto={escolhendoBairro}
        atual={bairro}
        aoEscolher={escolherBairro}
        aoFechar={() => setEscolhendoBairro(false)}
      />
    </div>
  );
}
