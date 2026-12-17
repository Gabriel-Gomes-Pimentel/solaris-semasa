/**
 * Lista dos refúgios do mais perto para o mais longe (Figma A1, card #70, CR01 e CR02).
 *
 * Cada linha mostra o nome, a distância, o bairro e o tipo, e o selo do nível com cor, palavra e ícone
 * (nunca só a cor). Sem leitura confiável, o selo mostra o status (sem comunicação ou falha de sensor) e
 * nunca um nível antigo (RN05, RN11 e RN17).
 *
 * Tocar na linha abre o detalhe do refúgio (card #74). A linha do refúgio selecionado (no mapa ou na própria lista) fica destacada e a lista rola até ela.
 */
import { useEffect, useRef } from "react";
import { ROTULO_NIVEL, ROTULO_STATUS, abertoAgora, formatarNumero, quandoDe } from "@solaris/compartilhado";
import iconeAtencao from "../assets/icone-atencao.svg";
import iconeConfortavel from "../assets/icone-confortavel.svg";
import iconeGrave from "../assets/icone-grave.svg";
import iconeSemNivel from "../assets/icone-sem-nivel.svg";
import type { ItemRefugio } from "../itens.ts";

const ICONE_NIVEL = { confortavel: iconeConfortavel, atencao: iconeAtencao, grave: iconeGrave } as const;

interface PropsLista {
  itens: ItemRefugio[];
  agora: string;
  /** Instante real, para pôr a data na leitura que não é de hoje; sem ele, vale o `agora`. */
  hoje?: string;
  /** Refúgio selecionado: a linha fica destacada e visível. */
  selecionado?: string | null;
  aoSelecionar?: (refugioId: string) => void;
  /** Abre o detalhe do refúgio (card #74). */
  aoAbrir?: (refugioId: string) => void;
  /** Sem internet, o nível some e a linha diz "Dado das HH:MM", sem confirmar (RN20). */
  semConexao?: boolean;
  /** Refúgios que mudaram na última releitura. */
  mudaram?: ReadonlySet<string>;
}

/** Texto ao lado do selo: funcionamento e hora da leitura, último sinal ou ausência de leitura válida. */
function textoSituacao({ refugio, status }: ItemRefugio, agora: string, semConexao: boolean, hoje: string): string {
  if (status === "falha_sensor") return "Sem leitura válida";
  const hora = refugio.leitura ? quandoDe(refugio.leitura.coletada_em, hoje) : "";
  if (semConexao && status === "online") return `Dado ${hora.includes("/") ? "de" : "das"} ${hora}`;
  if (status === "sem_comunicacao") return hora ? `Sinal · ${hora}` : "Sem sinal";
  return `${abertoAgora(refugio.funcionamento, agora) ? "Aberto" : "Fechado"} · ${hora}`;
}

/** Selo do nível (ou do status, sem leitura confiável), com ícone e palavra. */
function Selo({ nivel, status }: Pick<ItemRefugio, "nivel" | "status">) {
  const classe = nivel ?? "sem-nivel";
  const icone = nivel ? ICONE_NIVEL[nivel] : iconeSemNivel;
  const texto = nivel ? ROTULO_NIVEL[nivel] : status === "online" ? "Sem nível" : ROTULO_STATUS[status];
  return (
    <span className={`selo selo-${classe} app-texto-corpo-forte`}>
      <img src={icone} alt="" width={20} height={20} />
      {texto}
    </span>
  );
}

export function ListaRefugios({ itens, agora, hoje = agora, selecionado = null, aoSelecionar, aoAbrir, semConexao = false, mudaram }: PropsLista) {
  const linhas = useRef(new Map<string, HTMLButtonElement>());

  // Rola só o necessário para a linha selecionada aparecer (sem pular se ela já está visível).
  useEffect(() => {
    if (!selecionado) return;
    linhas.current.get(selecionado)?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [selecionado]);

  return (
    <ul className="lista">
      {itens.map((item) => {
        const { refugio, distanciaKm } = item;
        // Sem internet o nível não é confirmado: a linha mostra "Sem nível" (RN20).
        const nivel = semConexao ? null : item.nivel;
        const ativo = refugio.id === selecionado;
        return (
          <li key={refugio.id}>
            <button
              type="button"
              className={`linha${ativo ? " linha-selecionada" : ""}${mudaram?.has(refugio.id) ? " linha-mudou" : ""}`}
              data-refugio={refugio.id}
              aria-current={ativo ? "true" : undefined}
              ref={(elemento) => {
                if (elemento) linhas.current.set(refugio.id, elemento);
                else linhas.current.delete(refugio.id);
              }}
              onClick={() => {
                aoSelecionar?.(refugio.id);
                aoAbrir?.(refugio.id);
              }}
            >
              <span className={`barra-nivel barra-${nivel ?? "sem-nivel"}`} aria-hidden="true" />
              <span className="linha-conteudo">
                <span className="linha-topo">
                  <span className="app-texto-corpo-forte">{refugio.nome}</span>
                  <span className="distancia app-texto-subtitulo">{formatarNumero(distanciaKm)} km</span>
                </span>
                <span className="apoio app-texto-apoio">
                  {refugio.bairro} · {refugio.tipo === "aberto" ? "Ao ar livre" : "Local fechado"}
                </span>
                <span className="linha-selo">
                  <Selo nivel={nivel} status={item.status} />
                  <span className="apoio app-texto-apoio">{textoSituacao(item, agora, semConexao, hoje)}</span>
                </span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
