/**
 * Tela inicial do app: mapa e lista dos refúgios próximos (Figma A1 91:78, card #70, US-10).
 *
 * O app é um site pensado primeiro para o celular: no celular ocupa a largura toda e, em tela grande, fica
 * numa coluna centralizada. A lista vai do refúgio mais perto para o mais longe (CR01), com o nível em cor,
 * palavra e ícone (CR02) e os filtros "Funcionando agora" e de tipo, que mudam a lista e o mapa (CR03).
 *
 * Antes da lista, o app pergunta se pode usar a localização (card #72, Figma 159:1190). Só depois de "Permitir"
 * o navegador pede a permissão e lê a posição uma vez (`lerLocalizacao`). Com "Agora não" ou se a leitura
 * falhar, a pessoa escolhe o bairro, sem mensagem técnica. A posição (do aparelho ou do bairro) fica só no
 * estado desta tela: não é enviada, gravada, registrada em log nem posta no endereço (RN18, CR02 do #72).
 * Tocar num refúgio da lista abre o detalhe (card #74). Sem internet, aparece a faixa "Sem internet" e os
 * níveis ficam não confirmados (RN20).
 * Trocar o bairro recentraliza o mapa e recalcula a lista e as distâncias, sempre no próprio aparelho.
 *
 * As abas da barra inferior navegam (card #77): Refúgios, Sobre e Instalar (no app instalado, Compartilhar).
 * A aba aberta é só um estado desta tela, sem mexer no endereço da página (RN18).
 */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AGORA,
  POSICAO_PADRAO,
  quandoDe,
  lerLocalizacao,
  refugios,
  type Bairro,
  type FiltrosRefugio,
  type Posicao,
} from "@solaris/compartilhado";
import iconeInstalar from "./assets/icone-instalar-faixa.svg";
import { foto, quaisMudaram } from "./atualizacao.ts";
import { Atualizacao, type EstadoAtualizacao } from "./componentes/Atualizacao.tsx";
import { Abertura } from "./componentes/Abertura.tsx";
import { DetalheRefugio } from "./componentes/DetalheRefugio.tsx";
import { EscolherBairro } from "./componentes/EscolherBairro.tsx";
import { Carregando, ListaVazia } from "./componentes/Estados.tsx";
import { Filtros } from "./componentes/Filtros.tsx";
import { LocalizacaoNegada, PedirLocalizacao } from "./componentes/Localizacao.tsx";
import { ListaRefugios } from "./componentes/ListaRefugios.tsx";
import { Mapa } from "./componentes/Mapa.tsx";
import { Compartilhar, Instalar, Sobre } from "./componentes/Instalacao.tsx";
import { AvisoOficial, BarraInferior, Cabecalho, ProvedorNavegacao, useNavegacao, type Aba } from "./componentes/Moldura.tsx";
import { MODO_BANCO, carregarDoBanco, statusDoBanco } from "./dados/banco.ts";
import { estaInstalado } from "./instalacao.ts";
import { montarItens } from "./itens.ts";
import { useSemConexao } from "./useConexao.ts";

/** Filtros ao abrir o app: "Funcionando agora" ligado, de qualquer tipo. */
const FILTROS_INICIAIS: FiltrosRefugio = { abertos: true, tipo: null };

/** Faixa que convida a instalar o app e leva à página de instalação (card #77); some no app instalado. */
function FaixaInstalar() {
  const { irPara } = useNavegacao();
  return (
    <button type="button" className="faixa-instalar" onClick={() => irPara("instalar")}>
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

/** Quanto tempo a linha que mudou fica destacada. */
const DESTAQUE_MS = 4000;

/**
 * Etapas da posição (card #72): a pergunta do primeiro acesso, a leitura em andamento, a escolha do bairro
 * (recusou ou falhou) e a lista.
 */
type Etapa = "pedir" | "buscando" | "negada" | "lista";

export function App() {
  const [aba, setAba] = useState<Aba>("refugios");
  const instalado = useMemo(estaInstalado, []);
  const navegacao = useMemo(() => ({ aba, instalado, irPara: setAba }), [aba, instalado]);
  return (
    <ProvedorNavegacao value={navegacao}>
      <Abertura />
      <Principal />
    </ProvedorNavegacao>
  );
}

function Principal() {
  const { aba, instalado } = useNavegacao();
  const [etapa, setEtapa] = useState<Etapa>("pedir");
  /** Se a última leitura da posição falhou (a tela de bairro avisa o leitor de tela). */
  const [leituraFalhou, setLeituraFalhou] = useState(false);
  const [carregando, setCarregando] = useState(true);
  const [filtros, setFiltros] = useState<FiltrosRefugio>(FILTROS_INICIAIS);
  /** Posição lida no aparelho, arredondada; só na memória desta tela (RN18). */
  const [posicaoAparelho, setPosicaoAparelho] = useState<Posicao | null>(null);
  /** Bairro escolhido; quando existe, vale mais que a posição do aparelho (RN18). */
  const [bairro, setBairro] = useState<Bairro | null>(null);
  const [escolhendoBairro, setEscolhendoBairro] = useState(false);
  /** Mapa de calor ligado na tela inicial (o mesmo do dashboard, card #74). */
  const [calor, setCalor] = useState(false);
  /** Refúgio aberto no detalhe (card #74); nulo mostra a lista. */
  const [aberto, setAberto] = useState<string | null>(null);
  // Com o banco ligado, a lista só aparece depois da leitura; se o banco não respondeu, vale o último dado, não confirmado (RN20).
  const [dadosProntos, setDadosProntos] = useState(!MODO_BANCO);
  const [dadoGuardado, setDadoGuardado] = useState(false);
  // Releitura a cada 10 s (o dispositivo envia a cada 30 s): a tela acompanha o banco sem fechar nem recarregar o app.
  const [, setRelida] = useState(0);
  /** Refúgios que mudaram na última releitura: ficam destacados por um instante. */
  const [mudaram, setMudaram] = useState<ReadonlySet<string>>(new Set());
  const [atualizando, setAtualizando] = useState(false);
  const [falhou, setFalhou] = useState(false);
  const jaLeu = useRef(false);
  // A releitura automática e o botão usam o mesmo pedido: nunca há dois ao mesmo tempo.
  const emCurso = useRef<Promise<boolean> | null>(null);
  const fimDoDestaque = useRef<number>();
  const ler = useCallback((): Promise<boolean> => {
    emCurso.current ??= (async () => {
      const antes = foto(refugios, statusDoBanco);
      const origem = await carregarDoBanco();
      const novas = jaLeu.current ? quaisMudaram(antes, foto(refugios, statusDoBanco)) : new Set<string>();
      jaLeu.current = true;
      if (novas.size) {
        setMudaram(novas);
        window.clearTimeout(fimDoDestaque.current);
        fimDoDestaque.current = window.setTimeout(() => setMudaram(new Set()), DESTAQUE_MS);
      }
      setDadoGuardado(origem !== "banco");
      if (origem === "banco") setFalhou(false);
      setDadosProntos(true);
      setRelida((n) => n + 1);
      return origem === "banco";
    })().finally(() => {
      emCurso.current = null;
    });
    return emCurso.current;
  }, []);
  useEffect(() => {
    if (!MODO_BANCO) return;
    void ler();
    const id = window.setInterval(() => {
      if (!document.hidden) void ler();
    }, 10_000);
    return () => window.clearInterval(id);
  }, [ler]);
  async function atualizarAgora() {
    setAtualizando(true);
    setFalhou(false);
    const deuCerto = await ler();
    setAtualizando(false);
    setFalhou(!deuCerto);
  }
  const semConexao = useSemConexao() || dadoGuardado;
  // Com o banco, o AGORA pode ser o da última resposta guardada, de outro dia: a data aparece comparando com o relógio do aparelho.
  const hoje = MODO_BANCO ? new Date().toISOString() : AGORA;
  const atualizacao: EstadoAtualizacao = {
    hora: quandoDe(AGORA, hoje), confirmado: !semConexao, atualizando, falhou, aoAtualizar: MODO_BANCO ? atualizarAgora : undefined,
  };
  /** Refúgio selecionado no mapa ou na lista. */
  const [selecionado, setSelecionado] = useState<string | null>(null);
  const posicao = bairro ?? posicaoAparelho ?? POSICAO_PADRAO;
  const itens = montarItens(refugios, filtros, posicao, AGORA);
  // Um refúgio que saiu da lista (por um filtro) deixa de estar selecionado.
  const selecionadoVisivel = itens.some((i) => i.refugio.id === selecionado) ? selecionado : null;

  /** Usa o centro do bairro como posição, fecha a lista de bairros e mostra a lista de refúgios. */
  function escolherBairro(escolhido: Bairro) {
    setBairro(escolhido);
    setSelecionado(null);
    setEscolhendoBairro(false);
    setEtapa("lista");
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

  /**
   * Lê a posição no aparelho (só depois de "Permitir" ou "Tentar de novo"). Com a posição, mostra a lista;
   * sem ela, a escolha do bairro. O motivo da falha não é guardado nem mostrado (RN18).
   */
  async function usarLocalizacao() {
    setEtapa("buscando");
    const lida = await lerLocalizacao(navigator.geolocation);
    setPosicaoAparelho(lida);
    setLeituraFalhou(lida === null);
    // A busca da posição já fez a pessoa esperar: não repete o "Buscando…" simulado da lista.
    if (lida) setCarregando(false);
    setEtapa(lida ? "lista" : "negada");
  }

  /** "Agora não": vai direto para a escolha do bairro, sem pedir nada ao navegador. */
  function recusarLocalizacao() {
    setLeituraFalhou(false);
    setEtapa("negada");
  }

  // O carregamento simulado da lista começa quando a posição está definida.
  useEffect(() => {
    if (etapa !== "lista") return;
    const espera = setTimeout(() => setCarregando(false), ESPERA_CARREGAMENTO_MS);
    return () => clearTimeout(espera);
  }, [etapa]);

  if (etapa === "pedir") {
    return <PedirLocalizacao aoPermitir={usarLocalizacao} aoRecusar={recusarLocalizacao} />;
  }

  if (etapa === "negada") {
    return (
      <>
        <LocalizacaoNegada
          falhou={leituraFalhou}
          aoEscolherBairro={() => setEscolhendoBairro(true)}
          aoTentarDeNovo={usarLocalizacao}
        />
        <EscolherBairro
          aberto={escolhendoBairro}
          atual={bairro}
          aoEscolher={escolherBairro}
          aoFechar={() => setEscolhendoBairro(false)}
        />
      </>
    );
  }

  // Sobre, Instalar e Compartilhar (card #77): trocam a tela inteira, e a posição continua guardada só no estado.
  if (aba === "sobre") return <Sobre />;
  if (aba === "instalar") return <Instalar />;
  if (aba === "compartilhar") return <Compartilhar />;

  if (etapa === "buscando" || carregando || !dadosProntos) {
    return (
      <div className="tela">
        <Cabecalho />
        <main className="conteudo">
          <div className="titulo">
            <h1 className="app-texto-titulo">Refúgios perto de você</h1>
            <p className="apoio app-texto-apoio">{etapa === "buscando" ? "Buscando sua localização…" : "Buscando…"}</p>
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
    return <DetalheRefugio item={itemAberto} todos={montarItens(refugios, SEM_FILTROS, posicao, AGORA)} agora={AGORA} hoje={hoje} semConexao={semConexao} atualizacao={atualizacao} mudou={mudaram.has(itemAberto.refugio.id)} aoVoltar={() => setAberto(null)} />;
  }

  // Lista vazia (Figma 93:524): sem o contexto do cabeçalho, a faixa de instalação e o "Escolher bairro".
  const vazia = itens.length === 0;

  return (
    <div className="tela">
      <Cabecalho contexto={vazia ? undefined : bairro ? `Perto de ${bairro.nome}` : "Perto de você"} aoTrocarBairro={() => setEscolhendoBairro(true)} />
      <main className="conteudo">
        {semConexao && (
          <p className="faixa-sem-internet app-texto-apoio-forte" role="status">
            Sem internet. Dados podem estar antigos.
          </p>
        )}
        {!vazia && !instalado && <FaixaInstalar />}
        <div className="titulo">
          <h1 className="app-texto-titulo">Refúgios perto de você</h1>
          <Atualizacao {...atualizacao} />
        </div>
        <Mapa itens={itens} posicao={posicao} selecionado={selecionadoVisivel} aoSelecionar={setSelecionado} calor={calor && !semConexao} />
        <Filtros filtros={filtros} aoMudar={setFiltros} calor={calor && !semConexao} aoMudarCalor={semConexao ? undefined : setCalor} />
        {!vazia ? (
          <>
            <div className="lista-titulo app-texto-rotulo">
              <span>Mais perto primeiro</span>
              <span>{itens.length === 1 ? "1 refúgio" : `${itens.length} refúgios`}</span>
            </div>
            <ListaRefugios
              // Trocar o bairro recomeça a lista do topo (do mais perto).
              key={posicao.nome}
              itens={itens}
              agora={AGORA}
              hoje={hoje}
              selecionado={selecionadoVisivel}
              aoSelecionar={setSelecionado}
              aoAbrir={abrir}
              semConexao={semConexao}
              mudaram={mudaram}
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
