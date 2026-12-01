/**
 * Relatório de um dia, uma semana ou um mês (card #281), sem nada de tela. Tudo são contas explícitas sobre as leituras
 * e o cadastro: não há previsão nem texto gerado. O que não foi medido fica `null`, nunca zero.
 */
import { LIMITES, calcularNivel, type Dispositivo, type Leitura, type Refugio } from "@solaris/compartilhado";
import { montarCsv } from "../dados/csv.ts";

export type Tipo = "dia" | "semana" | "mes";

export interface Periodo {
  tipo: Tipo;
  /** Início (incluído) e fim (excluído), em milissegundos, nos limites do calendário de Brasília. */
  de: number;
  ate: number;
}

const HORA = 3_600_000;
const DIA = 24 * HORA;
const FUSO_MS = 3 * HORA; // Brasília, UTC−3, sem horário de verão

/** "AAAA-MM-DD" de Brasília para um instante. */
export const diaDe = (ms: number): string => new Date(ms - FUSO_MS).toISOString().slice(0, 10);
const inicioDoDia = (dia: string): number => Date.parse(`${dia}T00:00:00-03:00`);

/** O dia, a semana (segunda a domingo) ou o mês do calendário que contém a data. */
export function periodoDe(tipo: Tipo, dia: string): Periodo {
  const base = inicioDoDia(dia);
  if (tipo === "dia") return { tipo, de: base, ate: base + DIA };
  if (tipo === "semana") {
    const desdeSegunda = (new Date(base - FUSO_MS).getUTCDay() + 6) % 7;
    return { tipo, de: base - desdeSegunda * DIA, ate: base + (7 - desdeSegunda) * DIA };
  }
  const [ano, mes] = dia.split("-").map(Number) as [number, number];
  const proximo = mes === 12 ? `${ano + 1}-01-01` : `${ano}-${String(mes + 1).padStart(2, "0")}-01`;
  return { tipo, de: inicioDoDia(`${dia.slice(0, 7)}-01`), ate: inicioDoDia(proximo) };
}

export const periodoAnterior = (p: Periodo): Periodo => periodoDe(p.tipo, diaDe(p.de - 1));

const media = (v: number[]): number | null => (v.length ? v.reduce((a, b) => a + b, 0) / v.length : null);
const numeros = (v: (number | null | undefined)[]): number[] => v.filter((x): x is number => x != null);
const foraDoConforto = (l: Leitura) => ["atencao", "grave"].includes(calcularNivel(l) ?? "");

export interface Medidas {
  leituras: number;
  falhas: number;
  temperaturaMedia: number | null;
  temperaturaMaxima: number | null;
  umidadeMedia: number | null;
  umidadeMinima: number | null;
  /** Rua menos dentro, só nas leituras com a rua a partir do limite de Atenção. Positivo = o refúgio protege. */
  alivio: number | null;
  alivioAmostras: number;
  /** Horas do relógio com alguma leitura válida, e quantas delas tiveram Atenção ou Grave. */
  horasComLeitura: number;
  horasFora: number;
  /** `horasFora / horasComLeitura`, em %. */
  pctFora: number | null;
  /** Horas com leitura sobre as horas já passadas do período, em %. */
  cobertura: number;
}

/** As medidas de um conjunto de leituras dentro do período (até o "agora", quando ele ainda está em curso). */
export function medir(todas: Leitura[], periodo: Periodo, agora: number): Medidas {
  const fim = Math.min(periodo.ate, agora + 1);
  const lista = todas.filter((l) => {
    const t = Date.parse(l.coletada_em);
    return t >= periodo.de && t < fim;
  });
  const validas = lista.filter((l) => l.temperatura_c != null);
  const horas = new Map<number, boolean>();
  for (const l of validas) {
    const h = Math.floor(Date.parse(l.coletada_em) / HORA);
    horas.set(h, (horas.get(h) ?? false) || foraDoConforto(l));
  }
  const horasFora = [...horas.values()].filter(Boolean).length;
  const quentes = validas.filter((l) => l.temperatura_rua_c != null && l.temperatura_rua_c >= LIMITES.atencaoTemperaturaC);
  const temperaturas = numeros(validas.map((l) => l.temperatura_c));
  const umidades = numeros(validas.map((l) => l.umidade_pct));
  const horasDoPeriodo = Math.max(1, Math.ceil((fim - periodo.de) / HORA));
  return {
    leituras: lista.length,
    falhas: lista.filter((l) => l.estado_operacional === "falha_sensor").length,
    temperaturaMedia: media(temperaturas),
    temperaturaMaxima: temperaturas.length ? Math.max(...temperaturas) : null,
    umidadeMedia: media(umidades),
    umidadeMinima: umidades.length ? Math.min(...umidades) : null,
    alivio: media(quentes.map((l) => l.temperatura_rua_c! - l.temperatura_c!)),
    alivioAmostras: quentes.length,
    horasComLeitura: horas.size,
    horasFora,
    pctFora: horas.size ? (100 * horasFora) / horas.size : null,
    cobertura: fim > periodo.de ? Math.min(100, (100 * horas.size) / horasDoPeriodo) : 0,
  };
}

/** O dispositivo de bancada: as leituras são reais, mas o ponto não é um refúgio da cidade e fica fora dos totais. */
export const DISPOSITIVOS_DE_BANCADA = ["RC-90"];
// shortcut: a origem sai do código do dispositivo (RC-01 a RC-14 são da simulação); com mais placas reais, marcar a origem no banco.
const CODIGOS_SIMULADOS = /^RC-(0[1-9]|1[0-4])$/;

export interface LinhaDoRelatorio {
  refugio: Refugio;
  dispositivo: Dispositivo | undefined;
  /** As leituras deste refúgio vêm da simulação do projeto. */
  simulado: boolean;
  bancada: boolean;
  atual: Medidas;
  /** O período anterior; com o período em andamento, só o mesmo trecho dele. */
  anterior: Medidas;
}

export function linhasDoPeriodo(
  refugios: Refugio[], dispositivos: Dispositivo[], historico: Record<string, Leitura[]>, periodo: Periodo, agora: number,
): LinhaDoRelatorio[] {
  const antes = periodoAnterior(periodo);
  const agoraDoAnterior = agora < periodo.ate ? antes.de + Math.max(0, agora - periodo.de) : agora;
  return refugios.map((refugio) => {
    const dispositivo = dispositivos.find((d) => d.refugio_id === refugio.id);
    const codigo = dispositivo?.id ?? "";
    const leituras = historico[refugio.id] ?? [];
    return {
      refugio, dispositivo, simulado: CODIGOS_SIMULADOS.test(codigo), bancada: DISPOSITIVOS_DE_BANCADA.includes(codigo),
      atual: medir(leituras, periodo, agora), anterior: medir(leituras, antes, agoraDoAnterior),
    };
  });
}

/** O conjunto dos refúgios: cada um pesa igual nas médias, tenha muitas ou poucas leituras. */
export function rede(medidas: Medidas[]) {
  const com = medidas.filter((m) => m.leituras > 0);
  const soma = (f: (m: Medidas) => number) => com.reduce((s, m) => s + f(m), 0);
  const de = (f: (m: Medidas) => number | null) => numeros(com.map(f));
  const maximas = de((m) => m.temperaturaMaxima);
  const minimas = de((m) => m.umidadeMinima);
  const horasComLeitura = soma((m) => m.horasComLeitura);
  const horasFora = soma((m) => m.horasFora);
  return {
    refugios: com.length,
    leituras: soma((m) => m.leituras),
    falhas: soma((m) => m.falhas),
    temperaturaMedia: media(de((m) => m.temperaturaMedia)),
    temperaturaMaxima: maximas.length ? Math.max(...maximas) : null,
    umidadeMedia: media(de((m) => m.umidadeMedia)),
    umidadeMinima: minimas.length ? Math.min(...minimas) : null,
    alivio: media(de((m) => m.alivio)),
    alivioRefugios: de((m) => m.alivio).length,
    alivioAmostras: soma((m) => m.alivioAmostras),
    horasComLeitura,
    horasFora,
    pctFora: horasComLeitura ? (100 * horasFora) / horasComLeitura : null,
    cobertura: media(medidas.map((m) => m.cobertura)),
  };
}

/** Um resumo por dia do período (para semana e mês). */
export function diaADia(linhas: LinhaDoRelatorio[], historico: Record<string, Leitura[]>, periodo: Periodo, agora: number) {
  const dias: (ReturnType<typeof rede> & { dia: string })[] = [];
  // shortcut: relê o histórico inteiro a cada dia; com meses de leituras reais, agrupar por dia no banco.
  for (let de = periodo.de; de < Math.min(periodo.ate, agora + 1); de += DIA) {
    const p: Periodo = { tipo: "dia", de, ate: de + DIA };
    dias.push({ dia: diaDe(de), ...rede(linhas.map((l) => medir(historico[l.refugio.id] ?? [], p, agora))) });
  }
  return dias;
}

/** Diferença média para a rua por tipo e por comodidade. É associação entre poucos pontos, não prova de causa. */
export function alivioPorCaracteristica(linhas: LinhaDoRelatorio[]) {
  const grupos = new Map<string, number[]>();
  for (const { refugio, atual } of linhas) {
    if (atual.alivio === null) continue;
    const tipo = refugio.tipo === "aberto" ? "Ao ar livre" : "Local fechado";
    for (const c of [tipo, ...(refugio.comodidades ?? []).filter((x) => !x.startsWith("Sem "))]) grupos.set(c, [...(grupos.get(c) ?? []), atual.alivio]);
  }
  return [...grupos].map(([caracteristica, v]) => ({ caracteristica, alivio: media(v)!, refugios: v.length })).sort((a, b) => b.alivio - a.alivio);
}

export const MINIMO_DE_COBERTURA_PCT = 25;

/** O que cada refúgio tem a melhorar, ordenado pela parte das horas fora do conforto. Cada motivo traz o número que o gerou. */
export function aMelhorar(linhas: LinhaDoRelatorio[]) {
  return linhas
    .filter((l) => l.atual.horasComLeitura > 0)
    .map((l) => {
      const { atual, refugio } = l;
      const motivos: string[] = [];
      const n = (v: number) => v.toLocaleString("pt-BR", { maximumFractionDigits: 1 });
      if (atual.horasFora) motivos.push(`temperatura ou umidade fora do conforto em ${atual.horasFora} de ${atual.horasComLeitura} horas com leitura (${n(atual.pctFora!)}%)`);
      if (atual.alivio !== null && atual.alivio < 0) motivos.push(`dentro ficou ${n(-atual.alivio)} °C acima da rua nas horas quentes (${atual.alivioAmostras} leituras)`);
      if (atual.falhas) motivos.push(`${atual.falhas} leituras com falha de sensor`);
      const semProtecao = refugio.tipo === "aberto" && !(refugio.comodidades ?? []).some((c) => c === "Sombra" || c === "Cobertura");
      if (motivos.length && semProtecao) motivos.push("ao ar livre sem sombra nem cobertura no cadastro");
      return { linha: l, motivos, poucoDado: atual.cobertura < MINIMO_DE_COBERTURA_PCT };
    })
    .filter((x) => x.motivos.length)
    .sort((a, b) => b.linha.atual.pctFora! - a.linha.atual.pctFora!);
}

export interface BairroIbge {
  codigo: string;
  nome: string;
  populacao: number;
  idosos: number;
  area_km2: number;
  latitude: number;
  longitude: number;
  /** Domicílios com a quadra em frente observada pelo Censo e quantos sem nenhuma árvore; `null` quando o IBGE omite. */
  domicilios_observados: number | null;
  domicilios_sem_arvore: number | null;
  /** Anéis externos do bairro, em [longitude, latitude]. */
  contornos: number[][][];
}

/** Parte dos domicílios sem nenhuma árvore na face da rua, em %; `null` sem o dado. */
export const pctSemArvore = (b: BairroIbge): number | null =>
  b.domicilios_observados && b.domicilios_sem_arvore !== null ? (100 * b.domicilios_sem_arvore) / b.domicilios_observados : null;

export function distanciaKm(aLat: number, aLon: number, bLat: number, bLon: number): number {
  const x = (bLon - aLon) * 111.32 * Math.cos((aLat * Math.PI) / 180);
  return Math.hypot(x, (bLat - aLat) * 110.57);
}

/** O ponto está dentro do anel? (conta quantas vezes uma linha para o lado cruza o contorno) */
export function dentroDoAnel(lon: number, lat: number, anel: number[][]): boolean {
  let dentro = false;
  for (let i = 0, j = anel.length - 1; i < anel.length; j = i++) {
    const [xi, yi] = anel[i] as [number, number];
    const [xj, yj] = anel[j] as [number, number];
    if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) dentro = !dentro;
  }
  return dentro;
}

/** Distância, escolhida pelo projeto, a partir da qual o centro do bairro está longe de um refúgio (uns 10 min a pé). */
export const LONGE_KM = 0.8;

/** Bairros sem refúgio dentro e com o centro a mais de `LONGE_KM` do mais próximo, por pessoas de 60 anos ou mais. */
export function bairrosSemCobertura(bairros: BairroIbge[], linhas: LinhaDoRelatorio[]) {
  const pontos = linhas.filter((l) => !l.bancada).map((l) => l.refugio);
  return bairros
    .flatMap((b) => {
      if (pontos.some((r) => b.contornos.some((a) => dentroDoAnel(r.longitude, r.latitude, a)))) return [];
      const perto = pontos.map((r) => ({ nome: r.nome, km: distanciaKm(b.latitude, b.longitude, r.latitude, r.longitude) })).sort((x, y) => x.km - y.km)[0];
      return !perto || perto.km > LONGE_KM ? [{ bairro: b, maisProximo: perto ?? null }] : [];
    })
    .sort((a, b) => b.bairro.idosos - a.bairro.idosos);
}

/** Uma linha por refúgio, com o período e o anterior. Sem chave de dispositivo e sem dado pessoal. */
export function csvDoRelatorio(linhas: LinhaDoRelatorio[], periodo: Periodo): string {
  const n = (v: number | null) => (v === null ? "Não medido" : String(Math.round(v * 10) / 10).replace(".", ","));
  const colunas: [string, (m: Medidas) => number | null][] = [
    ["Leituras", (m) => m.leituras],
    ["Temperatura média (°C)", (m) => m.temperaturaMedia],
    ["Temperatura máxima (°C)", (m) => m.temperaturaMaxima],
    ["Umidade média (%)", (m) => m.umidadeMedia],
    ["Umidade mínima (%)", (m) => m.umidadeMinima],
    ["Mais fresco que a rua (°C)", (m) => m.alivio],
    ["Leituras na comparação com a rua", (m) => m.alivioAmostras],
    ["Horas com leitura", (m) => m.horasComLeitura],
    ["Horas fora do conforto", (m) => (m.horasComLeitura ? m.horasFora : null)],
    ["Horas fora do conforto (%)", (m) => m.pctFora],
    ["Leituras com falha", (m) => (m.leituras ? m.falhas : null)],
    ["Período com leitura (%)", (m) => m.cobertura],
  ];
  const cabecalho = ["Primeiro dia", "Último dia", "Refúgio", "Tipo", "Dispositivo", "Origem dos dados"];
  return montarCsv([
    [...cabecalho, ...colunas.map(([c]) => c), ...colunas.map(([c]) => `Anterior: ${c}`)],
    ...linhas.map((x) => [
      diaDe(periodo.de), diaDe(periodo.ate - 1), x.refugio.nome, x.refugio.tipo === "aberto" ? "Ao ar livre" : "Local fechado",
      x.dispositivo?.id ?? "Sem dispositivo", x.bancada ? "Teste de bancada" : x.simulado ? "Simulado" : "Dispositivo",
      ...colunas.map(([, f]) => n(f(x.atual))), ...colunas.map(([, f]) => n(f(x.anterior))),
    ]),
  ]);
}
