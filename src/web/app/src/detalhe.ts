/**
 * Texto e situação da tela de detalhe do refúgio (Figma A3 e A4, card #74, US-10).
 *
 * Aqui não há regra de negócio nova: junta o status e o nível já calculados por `@solaris/compartilhado`
 * e decide o que a tela pode dizer. A regra de ouro (CR02): dado desatualizado, sem comunicação, com falha
 * de sensor ou sem conexão nunca aparece como condição atual. Nesses casos não há nível nem orientação de
 * calor, só a explicação e a hora do último dado (RN05, RN11, RN17 e RN20). Nenhum dado técnico do
 * dispositivo entra aqui (RN21).
 */
import {
  ORIENTACAO_NIVEL,
  ROTULO_NIVEL,
  formatarNumero,
  quandoDe,
  ultimoSinalRecente,
  type Nivel,
} from "@solaris/compartilhado";
import type { ItemRefugio } from "./itens.ts";

/** Qual das telas de detalhe aparece. */
export type SituacaoDetalhe = "nivel" | "nao_confirmado" | "sem_dado_recente" | "sem_comunicacao" | "falha_sensor";

/** Tudo o que a tela de detalhe mostra, já em texto. */
export interface Detalhe {
  situacao: SituacaoDetalhe;
  /** Nível atual; só existe na situação "nivel" (nunca em dado não confirmado ou antigo). */
  nivel: Nivel | null;
  /** Palavra grande da tela: o nível ("Confortável") ou a explicação ("Sem comunicação"). */
  titulo: string;
  /** Temperatura em °C com vírgula ("28,6"); nula quando não há leitura atual. */
  temperatura: string | null;
  /** Linha abaixo do título: umidade e hora do nível atual, ou o último dado/sinal. */
  apoio: string;
  /** Frase de orientação (RN04) ou a explicação de por que não há nível. */
  orientacao: string;
}

/** Monta o detalhe de um refúgio. `semConexao` vem do navegador (RN20) e `agora` é o instante simulado. */
export function montarDetalhe(item: ItemRefugio, semConexao: boolean, agora: string, hoje: string = agora): Detalhe {
  const { refugio, status, nivel } = item;
  const leitura = refugio.leitura;
  const hora = leitura ? quandoDe(leitura.coletada_em, hoje) : null;

  if (status === "falha_sensor") {
    return {
      situacao: "falha_sensor",
      nivel: null,
      titulo: "Sem leitura válida",
      temperatura: null,
      apoio: hora ? `Falha de sensor · ${hora}` : "Falha de sensor",
      orientacao: "Não mostramos nível agora.",
    };
  }
  if (status === "sem_comunicacao") {
    const recente = ultimoSinalRecente(leitura, agora);
    return {
      situacao: recente ? "sem_comunicacao" : "sem_dado_recente",
      nivel: null,
      titulo: recente ? "Sem comunicação" : "Sem dado recente",
      temperatura: null,
      apoio: !hora ? "Sem sinal" : recente ? `Último sinal · ${hora}` : `Última leitura · ${hora}`,
      orientacao: "Não mostramos nível agora.",
    };
  }
  // Online: o dado é recente. Sem conexão no aparelho, a leitura pode não ser mais a de agora (RN20).
  if (semConexao || nivel === null || !leitura) {
    return {
      situacao: "nao_confirmado",
      nivel: null,
      titulo: "Nível não confirmado",
      temperatura: null,
      apoio: hora ? `Sem internet. Último dado · ${hora}` : "Sem internet",
      orientacao: "Não mostramos nível agora. Conecte-se para atualizar.",
    };
  }
  return {
    situacao: "nivel",
    nivel,
    titulo: ROTULO_NIVEL[nivel],
    temperatura: leitura.temperatura_c === null ? "—" : formatarNumero(leitura.temperatura_c),
    apoio: `Umidade ${leitura.umidade_pct === null ? "—" : `${Math.round(leitura.umidade_pct)}%`} · ${hora?.includes("/") ? "em" : "às"} ${hora}`,
    orientacao: ORIENTACAO_NIVEL[nivel],
  };
}
