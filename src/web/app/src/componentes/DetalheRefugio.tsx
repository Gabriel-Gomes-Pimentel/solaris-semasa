/**
 * Detalhe do refúgio (Figma A3 e A4, card #74, US-10): nome, tipo, bairro e distância; nível com
 * temperatura, umidade e hora da leitura; orientação curta (RN04); funcionamento e "Como chegar".
 *
 * O topo tem a cor do nível, e o nível sempre aparece também em palavra e ícone (card #68). Sem dado atual
 * (sem comunicação, sem dado recente, falha de sensor ou sem internet), o topo fica cinza, não há nível nem
 * temperatura e a tela explica por quê (CR02, RN05, RN11, RN17 e RN20). Nenhum dado técnico do dispositivo
 * aparece (RN21) e o aviso de que não é alerta oficial fica no rodapé (RN06).
 */
import { useEffect, useRef } from "react";
import { abertoAgora, formatarNumero, pontosDeCalor, textoFuncionamento } from "@solaris/compartilhado";
import { montarDetalhe, type SituacaoDetalhe } from "../detalhe.ts";
import type { ItemRefugio } from "../itens.ts";
import { Atualizacao, type EstadoAtualizacao } from "./Atualizacao.tsx";
import { CalorDoRefugio } from "./CalorDoRefugio.tsx";
import { NumeroSubindo } from "./NumeroSubindo.tsx";
import { AvisoOficial } from "./Moldura.tsx";

interface PropsDetalhe {
  item: ItemRefugio;
  /** Todos os refúgios, para o mapa de calor (só os com leitura atual entram). */
  todos: ItemRefugio[];
  agora: string;
  /** Instante real, para pôr a data na leitura que não é de hoje. */
  hoje?: string;
  semConexao: boolean;
  atualizacao: EstadoAtualizacao;
  /** O refúgio mudou na última releitura. */
  mudou: boolean;
  /** Volta para a lista. */
  aoVoltar: () => void;
}

/** Ícones do topo, desenhados com `currentColor` para acompanhar a cor do texto sobre o fundo do nível. */
function Icone({ situacao, nivel }: { situacao: SituacaoDetalhe; nivel: string | null }) {
  const traco = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  if (nivel === "confortavel")
    return (
      <svg viewBox="0 0 24 24" width={32} height={32} aria-hidden="true" {...traco}>
        <circle cx="12" cy="12" r="10" />
        <path d="m7.5 12.5 3 3 6-6.5" />
      </svg>
    );
  if (nivel === "atencao")
    return (
      <svg viewBox="0 0 24 24" width={32} height={32} aria-hidden="true" {...traco}>
        <path d="M12 3 2.5 20h19L12 3Z" />
        <path d="M12 10v4.5M12 17.5v.01" />
      </svg>
    );
  if (nivel === "grave")
    return (
      <svg viewBox="0 0 24 24" width={32} height={32} aria-hidden="true" {...traco}>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 7v6M12 16.5v.01" />
      </svg>
    );
  if (situacao === "sem_dado_recente")
    return (
      <svg viewBox="0 0 24 24" width={32} height={32} aria-hidden="true" {...traco}>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6.5V12l3.5 2" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" width={32} height={32} aria-hidden="true" {...traco}>
      <circle cx="12" cy="12" r="10" />
      <path d="m5 19 14-14" />
    </svg>
  );
}

export function DetalheRefugio({ item, todos, agora, hoje, semConexao, atualizacao, mudou, aoVoltar }: PropsDetalhe) {
  const { refugio, distanciaKm } = item;
  const detalhe = montarDetalhe(item, semConexao, agora, hoje);
  const tom = detalhe.nivel ?? "sem-nivel";
  const titulo = useRef<HTMLHeadingElement>(null);
  // Ao abrir, o foco vai para o nome do refúgio: o leitor de tela começa por ele e o teclado segue dali.
  useEffect(() => titulo.current?.focus(), [refugio.id]);
  const funcionamento = `${abertoAgora(refugio.funcionamento, agora) ? "Aberto" : "Fechado"} · ${textoFuncionamento(refugio.funcionamento)}`;
  // O destino vai para o aplicativo de mapas do aparelho; a posição de quem usa não é enviada por aqui (RN18).
  const comoChegar = `https://www.google.com/maps/dir/?api=1&destination=${refugio.latitude},${refugio.longitude}`;

  return (
    <div className="tela tela-detalhe">
      {semConexao && (
        <p className="faixa-sem-internet app-texto-apoio-forte" role="status">
          Sem internet. Dados podem estar antigos.
        </p>
      )}
      <main className="detalhe">
        <header className={`detalhe-topo detalhe-${tom}${mudou ? " detalhe-mudou" : ""}`}>
          <button type="button" className="detalhe-voltar app-texto-apoio-forte" onClick={aoVoltar}>
            <svg viewBox="0 0 24 24" width={24} height={24} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 5-7 7 7 7" />
            </svg>
            Voltar
          </button>
          <div className="detalhe-nome">
            <h1 ref={titulo} tabIndex={-1} className="app-texto-titulo">
              {refugio.nome}
            </h1>
            <p className="app-texto-apoio">
              {refugio.tipo === "aberto" ? "Ao ar livre" : "Local fechado"} · {refugio.bairro} · {formatarNumero(distanciaKm)} km
            </p>
          </div>
          {detalhe.nivel && detalhe.temperatura ? (
            <>
              <p className="detalhe-temperatura" aria-label={`Temperatura ${detalhe.temperatura} graus Celsius`}>
                <span className="app-texto-numero" aria-hidden="true">
                  <NumeroSubindo texto={detalhe.temperatura} />
                </span>
                <span className="detalhe-unidade app-texto-corpo-forte" aria-hidden="true">
                  °C
                </span>
              </p>
              <p className="detalhe-nivel app-texto-titulo">
                <Icone situacao={detalhe.situacao} nivel={detalhe.nivel} />
                <span>{detalhe.titulo}</span>
              </p>
            </>
          ) : (
            <>
              <span className="detalhe-icone-redondo">
                <Icone situacao={detalhe.situacao} nivel={null} />
              </span>
              <p className="detalhe-titulo-sem-dado app-texto-titulo">{detalhe.titulo}</p>
            </>
          )}
          <p className="app-texto-apoio">{detalhe.apoio}</p>
        </header>

        <Atualizacao {...atualizacao} />

        {detalhe.nivel && (
          <CalorDoRefugio
            nome={refugio.nome}
            latitude={refugio.latitude}
            longitude={refugio.longitude}
            nivel={detalhe.nivel}
            pontos={pontosDeCalor(todos)}
          />
        )}

        <section className="detalhe-corpo" aria-label="O que fazer">
          <p className="detalhe-orientacao app-texto-corpo-forte">{detalhe.orientacao}</p>
          <div className="detalhe-funcionamento">
            <span className="app-texto-rotulo">Funcionamento</span>
            <span className="app-texto-corpo-forte">{funcionamento}</span>
          </div>
          <a className="botao-principal app-texto-corpo-forte" href={comoChegar} target="_blank" rel="noopener noreferrer">
            Como chegar
          </a>
          <button type="button" className="botao-secundario app-texto-corpo-forte" onClick={aoVoltar}>
            Ver outros refúgios
          </button>
        </section>
      </main>
      <AvisoOficial />
    </div>
  );
}
