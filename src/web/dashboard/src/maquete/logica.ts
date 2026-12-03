/**
 * Contas da maquete (tela inicial, card #276), sem nada de tela: o que cada refúgio mostrava num instante, onde o sol
 * estava e o desenho das colunas e das sombras. No instante presente valem as mesmas regras do resto do painel (RN05 e
 * RN17); voltando no dia, é a releitura do histórico, com a tolerância abaixo.
 */
import { AGORA, calcularNivel, historico, refugios, type Nivel, type Refugio, type StatusDispositivo } from "@solaris/compartilhado";
import { montarLinha, umidadeQueExplica } from "../refugios/logica.ts";
import { PECAS } from "../marca/Logo.tsx";

const MINUTO = 60_000;
const FUSO_MS = 3 * 60 * MINUTO; // Brasília, UTC−3

/** Ao voltar no dia, uma leitura vale por este tempo (o histórico simulado tem uma leitura por hora). */
export const ATRASO_NA_RELEITURA_MIN = 70;

export interface Quadro {
  refugio: Refugio;
  status: StatusDispositivo;
  nivel: Nivel | null;
  /** `null` sem leitura que valha no instante: nunca se repete o valor antigo como se fosse atual. */
  temperatura: number | null;
  rua: number | null;
  /** A umidade, só quando é ela que explica o nível. */
  umidade: number | null;
  coletadaEm: string | null;
}

/** O que o refúgio mostrava no instante (milissegundos). Do `agora` em diante é o estado atual. */
export function quadroDe(refugio: Refugio, instante: number, agora = AGORA): Quadro {
  if (instante >= Date.parse(agora)) {
    const linha = montarLinha(refugio, agora);
    const online = linha.status === "online";
    return {
      refugio, status: linha.status, nivel: linha.nivel, umidade: umidadeQueExplica(linha),
      temperatura: online ? (refugio.leitura?.temperatura_c ?? null) : null,
      rua: online ? (refugio.leitura?.temperatura_rua_c ?? null) : null,
      coletadaEm: refugio.leitura?.coletada_em ?? null,
    };
  }
  const lista = historico[refugio.id] ?? [];
  let leitura = null;
  for (let i = lista.length - 1; i >= 0 && !leitura; i--) if (Date.parse(lista[i]!.coletada_em) <= instante) leitura = lista[i]!;
  const vazio = { refugio, nivel: null, temperatura: null, rua: null, umidade: null, coletadaEm: leitura?.coletada_em ?? null };
  if (!leitura || instante - Date.parse(leitura.coletada_em) > ATRASO_NA_RELEITURA_MIN * MINUTO) return { ...vazio, status: "sem_comunicacao" };
  if (leitura.estado_operacional === "falha_sensor") return { ...vazio, status: "falha_sensor" };
  const nivel = calcularNivel(leitura);
  return {
    ...vazio, status: "online", nivel, temperatura: leitura.temperatura_c, rua: leitura.temperatura_rua_c ?? null,
    umidade: umidadeQueExplica({ nivel, refugio: { ...refugio, leitura } } as Parameters<typeof umidadeQueExplica>[0]),
  };
}

/** Os refúgios no instante, do mais quente ao mais fresco; sem leitura por último. */
export const quadros = (instante: number, agora = AGORA): Quadro[] =>
  refugios.map((r) => quadroDe(r, instante, agora)).sort((a, b) => (b.temperatura ?? -99) - (a.temperatura ?? -99) || a.refugio.nome.localeCompare(b.refugio.nome, "pt-BR"));

/** Minutos desde a meia-noite de Brasília. */
export const minutoDe = (ms: number): number => Math.floor((((ms - FUSO_MS) % (1440 * MINUTO)) + 1440 * MINUTO) % (1440 * MINUTO) / MINUTO);
export const instanteDe = (minuto: number, agora = AGORA): number => Date.parse(`${agora.slice(0, 10)}T00:00:00-03:00`) + minuto * MINUTO;
export const horaDoMinuto = (minuto: number): string => `${String(Math.floor(minuto / 60)).padStart(2, "0")}:${String(minuto % 60).padStart(2, "0")}`;

/** O começo da régua: a hora cheia da primeira leitura de hoje, e no mínimo seis horas antes do agora. */
export function primeiroMinuto(agora = AGORA): number {
  const fim = minutoDe(Date.parse(agora));
  const zero = instanteDe(0, agora);
  const deHoje = Object.values(historico).flatMap((l) => l.find((x) => Date.parse(x.coletada_em) >= zero)?.coletada_em ?? []);
  const primeira = deHoje.length ? Math.min(...deHoje.map((x) => minutoDe(Date.parse(x)))) : fim;
  return Math.max(0, Math.floor(Math.min(primeira, fim - 360) / 60) * 60);
}

/** Altura e direção do sol (graus; azimute a partir do norte, no sentido horário). Aproximação sem a equação do tempo (erro de poucos graus). */
export function sol(ms: number, latitude = -23.66, longitude = -46.53): { altura: number; azimute: number } {
  const rad = Math.PI / 180;
  const data = new Date(ms);
  const dia = Math.floor((ms - Date.UTC(data.getUTCFullYear(), 0, 0)) / 86_400_000);
  const declinacao = -23.44 * rad * Math.cos((2 * Math.PI * (dia + 10)) / 365);
  const horaSolar = data.getUTCHours() + data.getUTCMinutes() / 60 + longitude / 15;
  const angulo = (horaSolar - 12) * 15 * rad;
  const lat = latitude * rad;
  const altura = Math.asin(Math.sin(lat) * Math.sin(declinacao) + Math.cos(lat) * Math.cos(declinacao) * Math.cos(angulo));
  const azimute = Math.atan2(Math.sin(angulo), Math.cos(angulo) * Math.sin(lat) - Math.tan(declinacao) * Math.cos(lat)) + Math.PI;
  return { altura: altura / rad, azimute: ((azimute / rad) % 360 + 360) % 360 };
}

export type Ponto = [number, number];
const GRAU_LON = 101_900; // metros por grau, na latitude de Santo André
const GRAU_LAT = 110_900;

/** Quadrado de `lado` metros ao redor do ponto: a base da coluna. */
export function base(lon: number, lat: number, lado: number): Ponto[] {
  const x = lado / 2 / GRAU_LON;
  const y = lado / 2 / GRAU_LAT;
  return [[lon - x, lat - y], [lon + x, lat - y], [lon + x, lat + y], [lon - x, lat + y], [lon - x, lat - y]];
}

/** A escala das colunas e das barras da lista: cobre também a noite, que a escala da versão leve não precisa mostrar. */
export const ESCALA_DA_COLUNA = { de: 16, ate: 36 };

/** Onde a temperatura cai na escala das colunas, de 0 a 1; fora dela fica na ponta (o número continua o real). */
export const parteDaEscala = (temperatura: number): number =>
  Math.min(1, Math.max(0, (temperatura - ESCALA_DA_COLUNA.de) / (ESCALA_DA_COLUNA.ate - ESCALA_DA_COLUNA.de)));

/** Altura da coluna em metros, pela temperatura. Sem leitura, só uma base rente ao chão. */
export const alturaDaColuna = (temperatura: number | null): number => (temperatura === null ? 6 : 40 + parteDaEscala(temperatura) * 200);

/** Contorno convexo dos pontos, fechado. */
export function envoltoria(pontos: Ponto[]): Ponto[] {
  const p = [...pontos].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const giro = (o: Ponto, a: Ponto, b: Ponto) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const meia = (lista: Ponto[]) => {
    const s: Ponto[] = [];
    for (const q of lista) {
      while (s.length > 1 && giro(s[s.length - 2]!, s[s.length - 1]!, q) <= 0) s.pop();
      s.push(q);
    }
    s.pop();
    return s;
  };
  const c = meia(p).concat(meia([...p].reverse()));
  return c.length ? [...c, c[0]!] : [];
}

/** A sombra estimada de uma construção: o contorno dela e o mesmo contorno deslocado para longe do sol. */
export function sombraDe(anel: Ponto[], alturaM: number, posicao: { altura: number; azimute: number }): Ponto[] {
  const comprimento = Math.min(alturaM / Math.tan((Math.max(posicao.altura, 6) * Math.PI) / 180), 140);
  const direcao = ((posicao.azimute + 180) * Math.PI) / 180;
  const dx = (comprimento * Math.sin(direcao)) / GRAU_LON;
  const dy = (comprimento * Math.cos(direcao)) / GRAU_LAT;
  return envoltoria([...anel, ...anel.map(([x, y]): Ponto => [x + dx, y + dy])]);
}

/** Os pontos de um traçado da logo (só M, C e Z), com cada curva repartida em trechos retos. */
function pontosDoTracado(d: string, partes = 8): Ponto[] {
  const itens = d.match(/[MCZ]|-?\d+(\.\d+)?/g) ?? [];
  const pontos: Ponto[] = [];
  let i = 0;
  let comando = "";
  const numero = () => Number(itens[i++]);
  while (i < itens.length) {
    if (/[MCZ]/.test(itens[i]!)) comando = itens[i++]!;
    if (comando === "M") pontos.push([numero(), numero()]);
    else if (comando === "C") {
      const [x0, y0] = pontos.at(-1)!;
      const [x1, y1, x2, y2, x3, y3] = [numero(), numero(), numero(), numero(), numero(), numero()];
      for (let k = 1; k <= partes; k++) {
        const t = k / partes;
        const u = 1 - t;
        pontos.push([u ** 3 * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t ** 3 * x3, u ** 3 * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t ** 3 * y3]);
      }
    }
  }
  return pontos;
}

const DESENHO = {
  copa: pontosDoTracado(PECAS.copa),
  folha: pontosDoTracado(PECAS.folha),
  colina: pontosDoTracado(PECAS.colina),
  sol: Array.from({ length: 25 }, (_, i): Ponto => [PECAS.sol.cx + PECAS.sol.r * Math.cos((i / 24) * 2 * Math.PI), PECAS.sol.cy + PECAS.sol.r * Math.sin((i / 24) * 2 * Math.PI)]),
};

export type PecaDaLogo = keyof typeof DESENHO;

/**
 * A logo deitada no chão, com `largura` em metros e o norte para cima. O centro do sol cai no ponto do refúgio: é dele que
 * sobe a coluna da temperatura.
 */
export function logoNoChao(lon: number, lat: number, largura: number): Record<PecaDaLogo, Ponto[]> {
  const metros = largura / 1130; // metros por unidade do desenho
  const noChao = ([x, y]: Ponto): Ponto => [lon + ((x - PECAS.sol.cx) * metros) / GRAU_LON, lat - ((y - PECAS.sol.cy) * metros) / GRAU_LAT];
  const fechar = (p: Ponto[]) => [...p, p[0]!].map(noChao);
  return { copa: fechar(DESENHO.copa), folha: fechar(DESENHO.folha), colina: fechar(DESENHO.colina), sol: DESENHO.sol.map(noChao) };
}
