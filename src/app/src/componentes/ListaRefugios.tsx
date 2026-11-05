/**
 * Lista dos refúgios do mais perto para o mais longe (Figma A1, card #70, CR01 e CR02).
 *
 * Cada linha mostra o nome, a distância, o bairro e o tipo, e o selo do nível com cor, palavra e ícone
 * (nunca só a cor). Sem leitura confiável, o selo mostra o status (sem comunicação ou falha de sensor) e
 * nunca um nível antigo (RN05, RN11 e RN17).
 */
import { ROTULO_NIVEL, ROTULO_STATUS, abertoAgora, formatarNumero, horaDe } from "@solaris/compartilhado";
import iconeAtencao from "../assets/icone-atencao.svg";
import iconeConfortavel from "../assets/icone-confortavel.svg";
import iconeGrave from "../assets/icone-grave.svg";
import iconeSemNivel from "../assets/icone-sem-nivel.svg";
import type { ItemRefugio } from "../itens.ts";

const ICONE_NIVEL = { confortavel: iconeConfortavel, atencao: iconeAtencao, grave: iconeGrave } as const;

interface PropsLista {
  itens: ItemRefugio[];
  agora: string;
}

/** Texto ao lado do selo: funcionamento e hora da leitura, último sinal ou ausência de leitura válida. */
function textoSituacao({ refugio, status }: ItemRefugio, agora: string): string {
  if (status === "falha_sensor") return "Sem leitura válida";
  const hora = refugio.leitura ? horaDe(refugio.leitura.coletada_em) : "";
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

export function ListaRefugios({ itens, agora }: PropsLista) {
  return (
    <ul className="lista">
      {itens.map((item) => {
        const { refugio, nivel, distanciaKm } = item;
        return (
          <li key={refugio.id}>
            {/* O detalhe do refúgio é o card #74: por enquanto a linha não navega. */}
            <button type="button" className="linha">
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
                  <span className="apoio app-texto-apoio">{textoSituacao(item, agora)}</span>
                </span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
