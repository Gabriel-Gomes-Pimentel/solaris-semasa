/**
 * Raiz do dashboard: decide qual tela mostrar a partir do endereço (`#/...`) e da sessão simulada.
 *
 * Regras (RF014 e RN12):
 * - Sem sessão válida, nenhuma tela interna abre: a pessoa vai para a entrada.
 * - Sessão que passou de 30 minutos sem uso: a entrada avisa que a sessão expirou.
 * - O perfil de consulta que tenta abrir o cadastro vai para "Você não tem acesso a esta área".
 */
import { MotionConfig } from "framer-motion";
import { lazy, useCallback, useEffect, useState, type ReactNode } from "react";
import { AcessoNegado } from "./acesso/AcessoNegado.tsx";
import { Login } from "./acesso/Login.tsx";
import { MODO_BANCO, carregarDoBanco, sairDoBanco } from "./dados/banco.ts";
import { guardarSessao, lerSessao, podeAcessar, renovarSessao, sessaoValida, type Sessao } from "./acesso/autenticacao.ts";
import { ir, lerRota, telaInterna, type RotaAtual } from "./acesso/rotas.ts";
import { Cadastro } from "./cadastro/Cadastro.tsx";
import { Carregando, ErroDeLeitura } from "./Estados.tsx";
import { Usuarios } from "./usuarios/Usuarios.tsx";
import { DetalheDispositivo } from "./dispositivos/DetalheDispositivo.tsx";
import { Dispositivos } from "./dispositivos/Dispositivos.tsx";
import { Manutencao } from "./manutencao/Manutencao.tsx";
import { MapaSobDemanda } from "./MapaSobDemanda.tsx";
import { Painel } from "./Painel.tsx";
import { Abertura } from "./marca/Abertura.tsx";
import { animacoesLigadas, aplicarAnimacoes } from "./movimento.ts";
import { Perfil } from "./perfil/Perfil.tsx";
import { ProtecaoDeTela } from "./ProtecaoDeTela.tsx";
import { Historico } from "./historico/Historico.tsx";
import { DetalheRefugio } from "./refugios/DetalheRefugio.tsx";
import { Refugios, type Vista } from "./refugios/Refugios.tsx";
import { SEM_FILTROS, type Filtros } from "./refugios/logica.ts";
import { VisaoGeral } from "./VisaoGeral.tsx";

// O relatório e os dados dos bairros só são baixados quando alguém abre a tela.
const Relatorio = lazy(() => import("./relatorio/Relatorio.tsx").then((m) => ({ default: m.Relatorio })));

/** De quanto em quanto tempo a tela confere se a sessão expirou (ms). */
const CONFERENCIA_MS = 15_000;

export function App() {
  const [rota, setRota] = useState<RotaAtual>(() => lerRota(window.location.hash));
  const [sessao, setSessao] = useState<Sessao | null>(() => lerSessao());
  // Vista e filtros da tela de refúgios ficam aqui para não se perderem ao abrir um detalhe e voltar.
  const [vista, setVista] = useState<Vista>("lista");
  const [filtros, setFiltros] = useState<Filtros>(SEM_FILTROS);
  // Com o banco ligado, as telas só abrem depois de ler os dados (sem ele, os dados simulados já estão na memória).
  const [dados, setDados] = useState<"pronto" | "carregando" | "erro">(MODO_BANCO ? "carregando" : "pronto");

  /** Apaga a sessão e volta à entrada, com o aviso de sessão expirada se for o caso. */
  const encerrar = useCallback((expirada: boolean) => {
    guardarSessao(null);
    setSessao(null);
    if (MODO_BANCO) {
      setDados("carregando");
      void sairDoBanco();
    }
    ir("entrar", expirada ? "sessao-expirada" : undefined);
  }, []);

  useEffect(() => {
    const aoMudar = () => {
      setRota(lerRota(window.location.hash));
      // Navegar conta como uso: renova a sessão ainda válida.
      setSessao((atual) => {
        if (!sessaoValida(atual, Date.now())) return atual;
        const renovada = renovarSessao(atual, Date.now());
        guardarSessao(renovada);
        return renovada;
      });
    };
    window.addEventListener("hashchange", aoMudar);
    return () => window.removeEventListener("hashchange", aoMudar);
  }, []);

  // Confere de tempos em tempos se a sessão expirou, mesmo sem a pessoa clicar em nada.
  useEffect(() => {
    const id = window.setInterval(() => {
      if (sessao && !sessaoValida(sessao, Date.now())) encerrar(true);
    }, CONFERENCIA_MS);
    return () => window.clearInterval(id);
  }, [sessao, encerrar]);

  const agora = Date.now();
  const valida = sessaoValida(sessao, agora);

  // Com sessão válida, lê o banco (no login e quando a aba é recarregada). Sem permissão no banco, volta para a entrada.
  const logado = valida && sessao.usuarioId;
  // Releitura silenciosa a cada 10 s (o dispositivo envia a cada 30 s): o painel acompanha o banco sem recarregar a aba.
  // O horário da última leitura que deu certo redesenha as telas e aparece no alto.
  const [lidoEm, setLidoEm] = useState<number | null>(null);
  const [tentativa, setTentativa] = useState(0); // "Tentar de novo" refaz a carga inicial
  const [animacoes, setAnimacoes] = useState(animacoesLigadas);
  useEffect(() => {
    if (!MODO_BANCO || !logado) return;
    let ativo = true;
    setDados("carregando");
    carregarDoBanco().then(
      () => {
        if (!ativo) return;
        setDados("pronto");
        setLidoEm(Date.now());
      },
      () => ativo && setDados("erro"),
    );
    const id = window.setInterval(() => {
      if (document.hidden) return;
      carregarDoBanco({ soLeiturasNovas: true }).then(
        () => {
          if (!ativo) return;
          setDados("pronto"); // se a carga inicial falhou, uma releitura que funciona tira o painel da tela de erro
          setLidoEm(Date.now());
        },
        () => undefined, // falha numa releitura: mantém o que já está na tela
      );
    }, 10_000);
    return () => {
      ativo = false;
      window.clearInterval(id);
    };
  }, [logado, tentativa]);

  // Guardas de acesso: rodam antes de desenhar qualquer tela interna.
  useEffect(() => {
    // Lê o endereço de novo, em vez de usar o estado `rota`: depois de `encerrar` o estado pode estar um passo atrás
    // e redirecionaria uma segunda vez, perdendo o aviso de sessão expirada.
    const atual = lerRota(window.location.hash);
    if (telaInterna(atual.tela) && !valida) encerrar(sessao !== null);
    else if (telaInterna(atual.tela) && valida && !podeAcessar(sessao.perfil, atual.tela)) ir("acesso-negado");
    else if (atual.tela === "entrar" && valida && atual.motivo === null) ir("visao-geral");
    else if (atual.tela === "acesso-negado" && !valida) encerrar(sessao !== null);
  }, [rota, valida, sessao, encerrar]);

  return (
    // "user": quem pede menos movimento no sistema fica só com os fades, sem deslocamentos.
    <MotionConfig reducedMotion={animacoes ? "never" : "user"}>
      <Abertura />
      {telaAtual()}
    </MotionConfig>
  );

  /** A tela da vez, dentro de um envoltório animado; trocar de tela (entrada, painel, acesso negado) cruza as duas. */
  function telaAtual(): ReactNode {
    if (rota.tela === "entrar") {
      return (
        <Pagina key="entrar">
          <Login
            motivo={rota.motivo}
            aoEntrar={(nova) => {
              guardarSessao(nova);
              setSessao(nova);
              ir("visao-geral");
            }}
          />
        </Pagina>
      );
    }
    if (!valida) return null; // a guarda acima já está redirecionando para a entrada
    if (dados === "carregando") return <Carregando />;
    if (dados === "erro") return <ErroDeLeitura aoTentar={() => setTentativa((n) => n + 1)} aoSair={() => encerrar(false)} />;
    if (rota.tela === "acesso-negado") return <Pagina key="acesso-negado"><AcessoNegado /></Pagina>;
    if (!podeAcessar(sessao.perfil, rota.tela)) return null; // a guarda acima redireciona

    // A mesma chave para todas as telas internas: o menu fica parado e só o conteúdo muda (ver `Painel`).
    return (
      <Pagina key="painel">
        <Painel sessao={sessao} rota={rota.tela} subtela={rota.itemId} aoSair={() => encerrar(false)} lidoEm={MODO_BANCO ? lidoEm : null}
          animacoes={animacoes}
          aoMudarAnimacoes={(ligadas) => {
            aplicarAnimacoes(ligadas);
            setAnimacoes(ligadas);
          }}
        >
          <ProtecaoDeTela rota={`${rota.tela}/${rota.itemId ?? ""}`}>{conteudoDe(rota)}</ProtecaoDeTela>
        </Painel>
      </Pagina>
    );
  }

  /** O conteúdo da tela interna escolhida. */
  function conteudoDe(r: RotaAtual): ReactNode {
    if (r.tela === "visao-geral") return <VisaoGeral />;
    if (r.tela === "refugios") {
      return r.itemId ? <DetalheRefugio id={r.itemId} perfil={sessao!.perfil} /> : <Refugios vista={vista} aoMudarVista={setVista} filtros={filtros} aoMudarFiltros={setFiltros} />;
    }
    if (r.tela === "historico") return <Historico refugioInicial={r.itemId} />;
    if (r.tela === "dispositivos") return r.itemId ? <DetalheDispositivo id={r.itemId} perfil={sessao!.perfil} /> : <Dispositivos />;
    if (r.tela === "manutencao") return <Manutencao />;
    if (r.tela === "relatorio") return <MapaSobDemanda className="cartao" oque="o relatório"><Relatorio /></MapaSobDemanda>;
    if (r.tela === "cadastro") return <Cadastro />;
    if (r.tela === "usuarios") return <Usuarios id={r.itemId} sessao={sessao!} aoMudarNome={mudarNome} />;
    return <Perfil sessao={sessao!} aoMudarNome={mudarNome} />;
  }

  /** Troca o nome mostrado no menu (vale só nesta sessão; o perfil é uma simulação). */
  function mudarNome(nome: string) {
    setSessao((atual) => {
      if (!atual) return atual;
      const nova = { ...atual, nome };
      guardarSessao(nova);
      return nova;
    });
  }
}

/** Envoltório de cada tela (a chave faz a tela nova remontar e repetir a entrada). */
function Pagina({ children }: { children: ReactNode }) {
  return (
    <div className="pagina-animada">{children}</div>
  );
}
