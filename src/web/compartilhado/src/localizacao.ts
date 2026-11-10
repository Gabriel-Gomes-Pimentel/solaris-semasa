/**
 * Leitura da localização no próprio aparelho, para ordenar os refúgios por distância (RN18, card #72).
 *
 * Regras de privacidade (RN18 e Seção 3.1.6):
 * - a posição só é pedida quando a pessoa toca em "Permitir" (nunca ao abrir o app);
 * - é lida uma única vez (`getCurrentPosition`), sem acompanhar a pessoa (`watchPosition` não é usado);
 * - fica só na memória da tela: não é enviada a servidor, não é gravada em armazenamento do navegador, não
 *   entra em log de erro nem no endereço da página;
 * - qualquer falha (permissão negada, sem sinal, tempo esgotado, navegador sem suporte) vira `null`, sem
 *   mensagem técnica, e a tela oferece escolher o bairro.
 *
 * O navegador entra como parâmetro (`Geolocalizacao`), para os testes trocarem por um simulado.
 */
import { posicaoDoAparelho } from "./regras.ts";
import type { Posicao } from "./tipos.ts";

/** Coordenadas lidas pelo navegador; só a latitude e a longitude são usadas. */
export interface CoordenadasLidas {
  coords: { latitude: number; longitude: number };
}

/** Opções da leitura, com os nomes da API do navegador. */
export interface OpcoesLeitura {
  enableHighAccuracy?: boolean;
  timeout?: number;
  maximumAge?: number;
}

/** A parte da API de geolocalização do navegador (`navigator.geolocation`) que o app usa. */
export interface Geolocalizacao {
  getCurrentPosition(
    sucesso: (lida: CoordenadasLidas) => void,
    erro?: ((falha: unknown) => void) | null,
    opcoes?: OpcoesLeitura,
  ): void;
}

/** Tempo máximo, em ms, para o navegador devolver a posição depois da permissão (card #72). */
export const TEMPO_LIMITE_LOCALIZACAO_MS = 10_000;

/**
 * Folga, em ms, além do tempo limite. O tempo limite do navegador só conta depois da permissão, então a folga
 * cobre o tempo que a pessoa leva para ler a pergunta (30 s). Alguns navegadores não respondem quando ela fecha
 * a pergunta sem escolher; depois da folga, a leitura desiste e a tela oferece o bairro.
 */
export const FOLGA_LOCALIZACAO_MS = 30_000;

/**
 * Opções da leitura: precisão baixa (basta para ordenar e gasta menos bateria), tempo limite e nenhuma posição
 * guardada pelo navegador de leituras anteriores.
 */
export const OPCOES_LOCALIZACAO: OpcoesLeitura = {
  enableHighAccuracy: false,
  timeout: TEMPO_LIMITE_LOCALIZACAO_MS,
  maximumAge: 0,
};

/**
 * Pede a posição ao navegador uma única vez e devolve a posição arredondada (`posicaoDoAparelho`) ou `null`
 * em qualquer falha (RN18, card #72). Nunca rejeita a promessa e nunca registra o erro: o motivo da falha não
 * importa para a pessoa, que recebe a mesma saída (escolher o bairro).
 */
export function lerLocalizacao(geolocalizacao: Geolocalizacao | undefined): Promise<Posicao | null> {
  return new Promise((resolver) => {
    if (!geolocalizacao) {
      resolver(null);
      return;
    }
    let terminou = false;
    const terminar = (posicao: Posicao | null) => {
      if (terminou) return;
      terminou = true;
      clearTimeout(desistir);
      resolver(posicao);
    };
    const desistir = setTimeout(() => terminar(null), TEMPO_LIMITE_LOCALIZACAO_MS + FOLGA_LOCALIZACAO_MS);
    try {
      geolocalizacao.getCurrentPosition(
        (lida) => terminar(posicaoDoAparelho(lida.coords.latitude, lida.coords.longitude)),
        () => terminar(null),
        OPCOES_LOCALIZACAO,
      );
    } catch {
      // Navegador que lança erro (por exemplo, página fora de HTTPS): mesma saída que a permissão negada.
      terminar(null);
    }
  });
}
