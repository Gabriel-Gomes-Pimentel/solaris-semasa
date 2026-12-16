/**
 * Regras de negócio compartilhadas pelo dashboard e pelo app (sem dependência de tela).
 *
 * São as funções "calculadas" do contrato de dados: nível de conforto (RN02), leitura desatualizada (RN05),
 * status do dispositivo (RN11), distância (calculada no aparelho, RN18) e filtro "abertos agora".
 * Todas recebem o instante atual como parâmetro (use `AGORA`), para o resultado não mudar com o relógio.
 */
import type {
  Dispositivo,
  FiltrosRefugio,
  Funcionamento,
  Leitura,
  Nivel,
  Posicao,
  Refugio,
  StatusDispositivo,
  DiaSemana,
} from "./tipos.ts";
import { BAIRROS, type Bairro } from "./bairros.ts";

/** Limites provisórios dos níveis (RN02), até a validação do SEMASA. */
export const LIMITES = {
  graveTemperaturaC: 32,
  graveUmidadePct: 30,
  atencaoTemperaturaC: 29,
  atencaoUmidadePct: 40,
} as const;

/**
 * Calcula o nível de conforto de uma leitura (RN02).
 *
 * - `grave`: temperatura ≥ 32 °C ou umidade < 30%.
 * - `atencao`: sem condição grave, temperatura ≥ 29 °C ou umidade < 40%.
 * - `confortavel`: nos demais casos.
 * - `null`: sem leitura, com falha de sensor ou com valores nulos (o nível nunca é inventado, RN17).
 */
export function calcularNivel(leitura: Leitura | null): Nivel | null {
  if (!leitura || leitura.estado_operacional === "falha_sensor") return null;
  const { temperatura_c: t, umidade_pct: u } = leitura;
  if (t === null || u === null) return null;
  if (t >= LIMITES.graveTemperaturaC || u < LIMITES.graveUmidadePct) return "grave";
  if (t >= LIMITES.atencaoTemperaturaC || u < LIMITES.atencaoUmidadePct) return "atencao";
  return "confortavel";
}

/** Segundos entre a coleta da leitura e o instante atual (positivo quando a coleta é anterior). */
export function segundosDesde(coletadaEm: string, agora: string): number {
  return (Date.parse(agora) - Date.parse(coletadaEm)) / 1000;
}

/**
 * Diz se a leitura está desatualizada (RN05): passou mais de duas vezes o intervalo de envio
 * sem nova mensagem. Exatamente duas vezes ainda é atual. Sem leitura, conta como desatualizada.
 * Uma leitura desatualizada continua no histórico, mas não é mostrada como condição atual.
 */
export function leituraDesatualizada(leitura: Leitura | null, intervaloEnvioS: number, agora: string): boolean {
  if (!leitura) return true;
  return segundosDesde(leitura.coletada_em, agora) > 2 * intervaloEnvioS;
}

/**
 * Calcula o status do dispositivo (RN11), a partir da leitura mais recente:
 *
 * - `sem_comunicacao`: passou mais de duas vezes o intervalo sem mensagem (ou nunca enviou).
 * - `falha_sensor`: a mensagem é recente e informa falha do sensor.
 * - `online`: a mensagem é recente e informa operação normal.
 *
 * "Desatualizada" NÃO é um status: é a marca da leitura (ver `leituraDesatualizada`).
 * "Em manutenção" também não: é a `situacao` do cadastro do dispositivo.
 */
export function calcularStatus(leitura: Leitura | null, dispositivo: Dispositivo, agora: string): StatusDispositivo {
  if (leituraDesatualizada(leitura, dispositivo.intervalo_envio_s, agora)) return "sem_comunicacao";
  return leitura!.estado_operacional === "falha_sensor" ? "falha_sensor" : "online";
}

/** Distância em km entre duas posições (fórmula de Haversine), arredondada para uma casa decimal. */
export function distanciaKm(a: Posicao, b: Posicao): number {
  const RAIO_TERRA_KM = 6371;
  const rad = (graus: number) => (graus * Math.PI) / 180;
  const dLat = rad(b.latitude - a.latitude);
  const dLon = rad(b.longitude - a.longitude);
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.latitude)) * Math.cos(rad(b.latitude)) * Math.sin(dLon / 2) ** 2;
  const km = 2 * RAIO_TERRA_KM * Math.asin(Math.sqrt(h));
  return Math.round(km * 10) / 10;
}

/**
 * Ordena os refúgios do mais perto para o mais longe da posição (US-10, CR01 do card #70).
 * A ordenação é estável: refúgios à mesma distância (arredondada, como aparece na tela) mantêm a ordem original.
 * Não altera a lista recebida.
 */
export function ordenarPorDistancia<T extends Posicao>(refugios: readonly T[], posicao: Posicao): T[] {
  return refugios
    .map((refugio, indice) => ({ refugio, indice, distancia: distanciaKm(posicao, refugio) }))
    .sort((a, b) => a.distancia - b.distancia || a.indice - b.indice)
    .map(({ refugio }) => refugio);
}

/**
 * Aplica os filtros da lista do app (US-10, CR03 do card #70): só os abertos no instante dado (`abertoAgora`)
 * e só o tipo escolhido. Com os filtros desligados (`abertos: false`, `tipo: null`), devolve todos.
 * Mantém a ordem recebida e não altera a lista.
 */
export function filtrarRefugios(refugios: readonly Refugio[], filtros: FiltrosRefugio, agora: string): Refugio[] {
  return refugios.filter(
    (refugio) =>
      (!filtros.abertos || abertoAgora(refugio.funcionamento, agora)) &&
      (filtros.tipo === null || refugio.tipo === filtros.tipo),
  );
}

/** Nome sem acento, sem diferença de maiúscula e sem espaços sobrando, para comparar nomes de bairro. */
export function normalizarNome(nome: string): string {
  return nome.normalize("NFD").replace(/\p{M}/gu, "").trim().replace(/\s+/g, " ").toLowerCase();
}

/**
 * Acha um bairro pelo nome, sem ligar para acento, maiúscula ou espaço sobrando (RN18, card #70):
 * `posicaoDoBairro("vila assuncao")` devolve "Vila Assunção". Devolve `null` se o nome não está na lista.
 * O centro aproximado do bairro escolhido passa a ser a posição usada para ordenar e medir a distância,
 * sempre no próprio aparelho.
 */
export function posicaoDoBairro(nome: string, bairros: readonly Bairro[] = BAIRROS): Bairro | null {
  const procurado = normalizarNome(nome);
  if (!procurado) return null;
  return bairros.find((bairro) => normalizarNome(bairro.nome) === procurado) ?? null;
}

/** Nome mostrado para a posição que vem do aparelho (card #72). */
export const NOME_POSICAO_APARELHO = "Sua localização";

/**
 * Casas decimais mantidas na posição do aparelho (RN18, card #72). Três casas dão cerca de 100 m: basta para
 * ordenar os refúgios por distância e evita guardar, mesmo na memória, a posição exata da pessoa.
 */
export const CASAS_POSICAO_APARELHO = 3;

/**
 * Transforma a latitude e a longitude lidas pelo navegador na posição usada para ordenar a lista (RN18,
 * card #72). Arredonda para `CASAS_POSICAO_APARELHO` casas e devolve `null` se o valor não for uma coordenada
 * válida (não numérico, infinito ou fora da faixa), caso em que a tela oferece escolher o bairro.
 */
export function posicaoDoAparelho(latitude: number, longitude: number): Posicao | null {
  const valida =
    Number.isFinite(latitude) &&
    Number.isFinite(longitude) &&
    Math.abs(latitude) <= 90 &&
    Math.abs(longitude) <= 180;
  if (!valida) return null;
  const fator = 10 ** CASAS_POSICAO_APARELHO;
  // `+ 0` troca um eventual -0 por 0.
  const arredondar = (graus: number) => Math.round(graus * fator) / fator + 0;
  return { latitude: arredondar(latitude), longitude: arredondar(longitude), nome: NOME_POSICAO_APARELHO };
}

const DIAS: DiaSemana[] = ["dom", "seg", "ter", "qua", "qui", "sex", "sab"];

/**
 * Diz se o refúgio está aberto no instante dado (filtro "abertos agora").
 * Usa o horário de Brasília (UTC−3), onde ficam os refúgios. `"24h"` está sempre aberto.
 */
export function abertoAgora(funcionamento: Funcionamento, agora: string): boolean {
  if (funcionamento === "24h") return true;
  const emBrasilia = new Date(Date.parse(agora) - 3 * 60 * 60 * 1000); // desloca para UTC−3 e lê em UTC
  const dia = DIAS[emBrasilia.getUTCDay()];
  if (!funcionamento.dias.includes(dia)) return false;
  const minutos = emBrasilia.getUTCHours() * 60 + emBrasilia.getUTCMinutes();
  return minutos >= paraMinutos(funcionamento.abre) && minutos < paraMinutos(funcionamento.fecha);
}

/** Converte "08:30" em minutos desde a meia-noite. */
function paraMinutos(hora: string): number {
  const [h, m] = hora.split(":").map(Number);
  return h * 60 + m;
}

/** Texto curto do funcionamento para a tela, como "Aberto · 24h" ou "Aberto · seg–sex, 08:00–18:00". */
export function textoFuncionamento(funcionamento: Funcionamento): string {
  if (funcionamento === "24h") return "24h";
  const { dias, abre, fecha } = funcionamento;
  const faixa = dias.length > 1 ? `${dias[0]}–${dias[dias.length - 1]}` : dias[0];
  return `${faixa}, ${abre}–${fecha}`;
}

/** Número no formato brasileiro, com vírgula e número fixo de casas: `formatarNumero(32)` dá "32,0". */
export function formatarNumero(valor: number, casas = 1): string {
  return valor.toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
}

/** Hora e minuto ("14:34") de um instante ISO, no horário de Brasília. */
export function horaDe(iso: string): string {
  const d = new Date(Date.parse(iso) - 3 * 60 * 60 * 1000);
  return `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}`;
}

/** Hora de um instante; se não for do mesmo dia (Brasília) de `hoje`, leva a data junto ("04/12, 09:34"). */
export function quandoDe(iso: string, hoje: string): string {
  const dia = (x: string) => new Date(Date.parse(x) - 3 * 60 * 60 * 1000).toISOString().slice(0, 10);
  const [, mes, d] = dia(iso).split("-");
  return dia(iso) === dia(hoje) ? horaDe(iso) : `${d}/${mes}, ${horaDe(iso)}`;
}

/** Rótulos em português dos níveis e dos status (os mesmos nomes nas duas interfaces). */
export const ROTULO_NIVEL: Record<Nivel, string> = {
  confortavel: "Confortável",
  atencao: "Atenção",
  grave: "Grave",
};

export const ROTULO_STATUS: Record<StatusDispositivo, string> = {
  online: "Online",
  sem_comunicacao: "Sem comunicação",
  falha_sensor: "Falha de sensor",
};

/**
 * Orientação curta de cada nível, para quem está no refúgio (RN04). Nos níveis atenção e grave a frase manda
 * buscar sombra, se hidratar ou reduzir a exposição ao calor; no confortável diz só que pode ficar. A frase do
 * nível grave cita o 192 (SAMU) para quem passar mal; ela não é alerta oficial (RN06). Textos do Figma A3,
 * ainda a validar com o SEMASA e a Secretaria de Saúde.
 */
export const ORIENTACAO_NIVEL: Record<Nivel, string> = {
  confortavel: "Pode ficar aqui.",
  atencao: "Beba água. Fique na sombra.",
  grave: "Fique em local fresco. Passou mal? Ligue 192.",
};

/** Tempo, em segundos, a partir do qual uma leitura antiga deixa de ser "último sinal" e vira "sem dado recente" (3 h). */
export const LIMITE_DADO_RECENTE_S = 3 * 60 * 60;

/**
 * Diz se a leitura é recente o bastante para ser mostrada como "último sinal" do refúgio sem comunicação
 * (RN05 e RN11, A4 do Figma). Passou de 3 h, o app diz "Sem dado recente". Sem leitura, nunca é recente.
 * Isto só muda o texto da tela: o status continua sendo o de `calcularStatus`, e nenhuma das duas situações
 * mostra nível (RN17).
 */
export function ultimoSinalRecente(leitura: Leitura | null, agora: string): boolean {
  return leitura !== null && segundosDesde(leitura.coletada_em, agora) <= LIMITE_DADO_RECENTE_S;
}
