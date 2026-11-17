/**
 * Monta os itens da lista e do mapa do app a partir dos dados simulados e das regras compartilhadas.
 *
 * Aqui não há regra de negócio nova: só junta, para cada refúgio, a distância, o status e o nível já
 * calculados por `@solaris/compartilhado`, na ordem do mais perto para o mais longe (US-10, card #70).
 */
import {
  calcularNivel,
  calcularStatus,
  dispositivoDoRefugio,
  distanciaKm,
  filtrarRefugios,
  ordenarPorDistancia,
  type FiltrosRefugio,
  type Nivel,
  type Posicao,
  type Refugio,
  type StatusDispositivo,
} from "@solaris/compartilhado";
import { statusDoBanco } from "./dados/banco.ts";

/** Um refúgio pronto para a tela: posição na lista, distância, status e nível. */
export interface ItemRefugio {
  refugio: Refugio;
  /** Número do refúgio na lista filtrada (1, 2, 3…), o mesmo do pino no mapa. */
  numero: number;
  distanciaKm: number;
  status: StatusDispositivo;
  /** Nível atual; nulo quando não há leitura confiável (sem comunicação ou falha de sensor, RN05 e RN17). */
  nivel: Nivel | null;
}

/** Filtra, ordena por distância e numera os refúgios para a lista e o mapa (CR01 e CR03 do #70). */
export function montarItens(
  refugios: readonly Refugio[],
  filtros: FiltrosRefugio,
  posicao: Posicao,
  agora: string,
): ItemRefugio[] {
  return ordenarPorDistancia(filtrarRefugios(refugios, filtros, agora), posicao).map((refugio, indice) => {
    const dispositivo = dispositivoDoRefugio(refugio.id);
    const status: StatusDispositivo = statusDoBanco.get(refugio.id) ?? (dispositivo ? calcularStatus(refugio.leitura, dispositivo, agora) : "sem_comunicacao");
    return {
      refugio,
      numero: indice + 1,
      distanciaKm: distanciaKm(posicao, refugio),
      status,
      nivel: status === "online" ? calcularNivel(refugio.leitura) : null,
    };
  });
}
