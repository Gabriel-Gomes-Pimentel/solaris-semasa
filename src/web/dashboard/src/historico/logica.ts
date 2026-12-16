/**
 * Lógica do histórico de um refúgio, sem nada de tela (por isso tem teste): recorte por período, médias,
 * horas fora do conforto e ocorrências. Usa o histórico simulado, que já vem em ordem cronológica e separado por
 * refúgio (RN10 e RF017). Leitura com falha de sensor tem temperatura e umidade nulas e nunca entra nas contas nem
 * é preenchida com a medição anterior (RN08, RN09 e RN16): no gráfico ela vira lacuna.
 */
import { AGORA, LIMITES, calcularNivel, historico, type Leitura, type Nivel } from "@solaris/compartilhado";
import { montarCsv } from "../dados/csv.ts";

export type Periodo = "24h" | "7d" | "30d" | "datas";
export type Medida = "temperatura" | "umidade";

export interface Janela {
  /** Início e fim do recorte, em milissegundos. */
  de: number;
  ate: number;
}

const HORA = 3_600_000;
const DIA = 24 * HORA;
const FUSO_MS = 3 * HORA; // Brasília, UTC−3

/** Primeiro dia com dados simulados (AAAA-MM-DD), usado como limite do "Escolher datas". */
export function primeiroDia(): string {
  const todas = Object.values(historico).flat();
  if (!todas.length) return ultimoDia(); // sem nenhuma leitura, Math.min() daria uma data inválida
  return new Date(Math.min(...todas.map((l) => Date.parse(l.coletada_em))) - FUSO_MS).toISOString().slice(0, 10);
}

/** Dia da leitura mais recente de qualquer refúgio (AAAA-MM-DD); sem nenhuma leitura, o dia do "agora". */
export function ultimoDiaComDados(): string {
  const todas = Object.values(historico).flat();
  if (!todas.length) return ultimoDia();
  return new Date(Math.max(...todas.map((l) => Date.parse(l.coletada_em))) - FUSO_MS).toISOString().slice(0, 10);
}

/** Último dia com dados: o dia do "agora" simulado. */
export function ultimoDia(agora = AGORA): string {
  return new Date(Date.parse(agora) - FUSO_MS).toISOString().slice(0, 10);
}

/** Janela do período escolhido. Em "datas", vai do começo do primeiro dia ao fim do último, sem passar do "agora". */
export function janelaDe(periodo: Periodo, inicio: string, fim: string, agora = AGORA): Janela | null {
  const fimAgora = Date.parse(agora);
  if (periodo === "24h") return { de: fimAgora - DIA, ate: fimAgora };
  if (periodo === "7d") return { de: fimAgora - 7 * DIA, ate: fimAgora };
  if (periodo === "30d") return { de: fimAgora - 30 * DIA, ate: fimAgora };
  if (!inicio || !fim || inicio > fim) return null; // datas faltando ou invertidas
  const de = Date.parse(`${inicio}T00:00:00-03:00`);
  const ate = Math.min(Date.parse(`${fim}T23:59:59-03:00`), fimAgora);
  return de <= ate ? { de, ate } : null;
}

/** Leituras do refúgio dentro da janela, em ordem cronológica. Refúgio sem histórico devolve lista vazia. */
export function leiturasNoPeriodo(refugioId: string, janela: Janela): Leitura[] {
  return (historico[refugioId] ?? [])
    .filter((l) => {
      const t = Date.parse(l.coletada_em);
      return t >= janela.de && t <= janela.ate;
    })
    .sort((a, b) => Date.parse(a.coletada_em) - Date.parse(b.coletada_em));
}

/** Valor da medida escolhida; falha de sensor dá `null` (lacuna). */
export function valorDe(l: Leitura, medida: Medida): number | null {
  return medida === "temperatura" ? l.temperatura_c : l.umidade_pct;
}

const media = (valores: number[]): number | null => (valores.length ? valores.reduce((a, b) => a + b, 0) / valores.length : null);
const validos = (lista: (number | null | undefined)[]): number[] => lista.filter((v): v is number => v != null);

export interface Resumo {
  /** Quantas leituras e quantas delas têm valor (as demais são falha de sensor). */
  leituras: number;
  comValor: number;
  mediaRefugio: number | null;
  mediaRua: number | null;
  /** Média de (refúgio − rua), só nas leituras com os dois valores. */
  diferencaMedia: number | null;
  minimo: number | null;
  maximo: number | null;
  /** Horas com temperatura ≥ 32 °C (limite de Grave). */
  horasTemperaturaGrave: number;
  /** Horas com umidade abaixo de 40% (limite de Atenção) e abaixo de 30% (limite de Grave). */
  horasUmidadeAbaixo40: number;
  horasUmidadeAbaixo30: number;
  /** Horas fora do conforto por qualquer motivo (Atenção ou Grave). */
  horasForaDoConforto: number;
}

/** Quanto tempo (h) cada leitura "vale": até a próxima, no máximo 2 h (uma lacuna não é contada como leitura). */
function horasDaLeitura(leituras: Leitura[], i: number, ate: number): number {
  const proximo = i + 1 < leituras.length ? Date.parse(leituras[i + 1]!.coletada_em) : ate;
  return Math.min(proximo - Date.parse(leituras[i]!.coletada_em), 2 * HORA) / HORA;
}

export function resumir(leituras: Leitura[], medida: Medida, janela: Janela): Resumo {
  const valores = validos(leituras.map((l) => valorDe(l, medida)));
  const pares = leituras.filter((l) => l.temperatura_c != null && l.temperatura_rua_c != null).map((l) => l.temperatura_c! - l.temperatura_rua_c!);
  let horasTemperaturaGrave = 0;
  let horasUmidadeAbaixo40 = 0;
  let horasUmidadeAbaixo30 = 0;
  let horasForaDoConforto = 0;
  leituras.forEach((l, i) => {
    const h = horasDaLeitura(leituras, i, janela.ate);
    const nivel = calcularNivel(l);
    if (nivel === "grave" || nivel === "atencao") horasForaDoConforto += h;
    if (l.temperatura_c != null && l.temperatura_c >= LIMITES.graveTemperaturaC) horasTemperaturaGrave += h;
    if (l.umidade_pct != null && l.umidade_pct < LIMITES.atencaoUmidadePct) horasUmidadeAbaixo40 += h;
    if (l.umidade_pct != null && l.umidade_pct < LIMITES.graveUmidadePct) horasUmidadeAbaixo30 += h;
  });
  return {
    leituras: leituras.length,
    comValor: valores.length,
    mediaRefugio: media(valores),
    mediaRua: medida === "temperatura" ? media(validos(leituras.map((l) => l.temperatura_rua_c))) : null,
    diferencaMedia: medida === "temperatura" ? media(pares) : null,
    minimo: valores.length ? Math.min(...valores) : null,
    maximo: valores.length ? Math.max(...valores) : null,
    horasTemperaturaGrave,
    horasUmidadeAbaixo40,
    horasUmidadeAbaixo30,
    horasForaDoConforto,
  };
}

export interface Ocorrencia {
  inicio: string;
  nivel: Nivel | null;
  motivo: "Temperatura" | "Umidade baixa" | "Falha de sensor";
  /** Pior valor da ocorrência (temperatura máxima ou umidade mínima); nulo na falha de sensor. */
  piorValor: number | null;
  unidade: "°C" | "%" | null;
  duracaoMin: number;
}

const GRAVIDADE: Record<string, number> = { grave: 0, atencao: 1, sem: 2 };

/** Trechos seguidos de leituras fora do conforto (Atenção ou Grave) ou com falha de sensor, do pior para o mais leve. */
export function ocorrencias(leituras: Leitura[], janela: Janela): Ocorrencia[] {
  const lista: Ocorrencia[] = [];
  let atual: { tipo: string; leituras: Leitura[] } | null = null;
  const fechar = () => {
    if (!atual) return;
    const ls = atual.leituras;
    const ultimo = Date.parse(ls[ls.length - 1]!.coletada_em);
    const inicio = Date.parse(ls[0]!.coletada_em);
    const duracaoMin = Math.round((Math.min(ultimo + HORA, janela.ate) - inicio) / 60_000);
    if (atual.tipo === "falha") {
      lista.push({ inicio: ls[0]!.coletada_em, nivel: null, motivo: "Falha de sensor", piorValor: null, unidade: null, duracaoMin });
    } else {
      const temp = Math.max(...validos(ls.map((l) => l.temperatura_c)));
      const umid = Math.min(...validos(ls.map((l) => l.umidade_pct)));
      const nivel = ls.some((l) => calcularNivel(l) === "grave") ? "grave" : "atencao";
      const porTemperatura = nivel === "grave" ? temp >= LIMITES.graveTemperaturaC : temp >= LIMITES.atencaoTemperaturaC;
      lista.push({
        inicio: ls[0]!.coletada_em,
        nivel,
        motivo: porTemperatura ? "Temperatura" : "Umidade baixa",
        piorValor: porTemperatura ? temp : umid,
        unidade: porTemperatura ? "°C" : "%",
        duracaoMin,
      });
    }
    atual = null;
  };
  for (const l of leituras) {
    const nivel = calcularNivel(l);
    const tipo = l.estado_operacional === "falha_sensor" ? "falha" : nivel === "grave" || nivel === "atencao" ? "fora" : null;
    if (tipo === null) fechar();
    else if (atual && atual.tipo === tipo) atual.leituras.push(l);
    else {
      fechar();
      atual = { tipo, leituras: [l] };
    }
  }
  fechar();
  return lista.sort((a, b) => GRAVIDADE[a.nivel ?? "sem"]! - GRAVIDADE[b.nivel ?? "sem"]! || Date.parse(b.inicio) - Date.parse(a.inicio));
}

/** Há leitura com falha de sensor no recorte? (decide o aviso acima do gráfico). */
export function falhasNoPeriodo(leituras: Leitura[]): { inicio: string; fim: string } | null {
  const falhas = leituras.filter((l) => l.estado_operacional === "falha_sensor");
  return falhas.length ? { inicio: falhas[0]!.coletada_em, fim: falhas[falhas.length - 1]!.coletada_em } : null;
}

/** "1 h 20 min", "50 min" ou "0 h". */
export function duracao(min: number): string {
  if (min <= 0) return "0 h";
  const h = Math.floor(min / 60);
  const m = min % 60;
  return h === 0 ? `${m} min` : m === 0 ? `${h} h` : `${h} h ${m} min`;
}

/** Horas decimais como duração: 1,33 vira "1 h 20 min". */
export function duracaoDeHoras(horas: number): string {
  return duracao(Math.round(horas * 60));
}

/** "sáb 24/10, 14:10" (horário de Brasília). */
export function rotuloDeData(iso: string): string {
  const d = new Date(Date.parse(iso) - FUSO_MS);
  const dia = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"][d.getUTCDay()]!;
  const dois = (n: number) => String(n).padStart(2, "0");
  return `${dia} ${dois(d.getUTCDate())}/${dois(d.getUTCMonth() + 1)}, ${dois(d.getUTCHours())}:${dois(d.getUTCMinutes())}`;
}

/** "24/10/2026" de um instante em ms. */
export function dataCompleta(ms: number): string {
  const d = new Date(ms - FUSO_MS);
  const dois = (n: number) => String(n).padStart(2, "0");
  return `${dois(d.getUTCDate())}/${dois(d.getUTCMonth() + 1)}/${d.getUTCFullYear()}`;
}

/** As leituras do período, uma por linha, no horário de Brasília. O que não foi medido sai vazio, nunca como zero. */
export function csvDoHistorico(refugio: string, leituras: Leitura[]): string {
  const n = (v: number | null | undefined) => (v === null || v === undefined ? "" : String(v).replace(".", ","));
  return montarCsv([
    ["Data", "Hora", "Refúgio", "Temperatura no refúgio (°C)", "Umidade (%)", "Temperatura na rua (°C)", "Estado do sensor"],
    ...leituras.map((x) => {
      const ms = Date.parse(x.coletada_em);
      return [
        dataCompleta(ms), new Date(ms - FUSO_MS).toISOString().slice(11, 16), refugio,
        n(x.temperatura_c), n(x.umidade_pct), n(x.temperatura_rua_c), x.estado_operacional === "falha_sensor" ? "Falha de sensor" : "Em operação",
      ];
    }),
  ]);
}
