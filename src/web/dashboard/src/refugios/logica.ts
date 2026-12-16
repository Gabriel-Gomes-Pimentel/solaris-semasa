/**
 * Lógica da visão geral e do detalhe dos refúgios, sem nada de tela (por isso tem teste).
 * Tudo vem das regras compartilhadas e dos dados simulados: nível (RN02), leitura desatualizada (RN05),
 * status do dispositivo (RN11) e falha de sensor como estado atual, sem mostrar a última leitura como atual (RN17).
 */
import {
  AGORA,
  LIMITES,
  calcularNivel,
  calcularStatus,
  dispositivoDoRefugio,
  historico,
  leituraDesatualizada,
  refugios,
  type Dispositivo,
  type Leitura,
  type Nivel,
  type Refugio,
  type StatusDispositivo,
} from "@solaris/compartilhado";

/** Uma linha da lista e um marcador do mapa, com tudo já calculado. */
export interface LinhaRefugio {
  refugio: Refugio;
  dispositivo: Dispositivo;
  status: StatusDispositivo;
  /** Marca da leitura (RN05): passou de 2× o intervalo de envio. Não é um status. */
  desatualizada: boolean;
  /** Só existe com status online: sem comunicação ou com falha de sensor não há nível atual (RN17). */
  nivel: Nivel | null;
  /** Temperatura no refúgio menos a da rua; só com leitura atual. */
  diferenca: number | null;
}

export type FiltroNivel = "todos" | Nivel | "sem_nivel";
export type FiltroStatus = "todos" | StatusDispositivo | "em_manutencao";

export interface Filtros {
  busca: string;
  nivel: FiltroNivel;
  bairro: string;
  status: FiltroStatus;
}

export const SEM_FILTROS: Filtros = { busca: "", nivel: "todos", bairro: "todos", status: "todos" };

/** Há algum filtro ligado? (decide se mostra "Limpar filtros"). */
export function temFiltro(f: Filtros): boolean {
  return f.busca.trim() !== "" || f.nivel !== "todos" || f.bairro !== "todos" || f.status !== "todos";
}

export function montarLinha(refugio: Refugio, agora = AGORA): LinhaRefugio {
  const dispositivo = dispositivoDoRefugio(refugio.id)!;
  const status = calcularStatus(refugio.leitura, dispositivo, agora);
  const nivel = status === "online" ? calcularNivel(refugio.leitura) : null;
  const l = refugio.leitura;
  const diferenca = status === "online" && l?.temperatura_c != null && l.temperatura_rua_c != null ? l.temperatura_c - l.temperatura_rua_c : null;
  return { refugio, dispositivo, status, desatualizada: leituraDesatualizada(l, dispositivo.intervalo_envio_s, agora), nivel, diferenca };
}

const GRAVIDADE: Record<string, number> = { grave: 0, atencao: 1, confortavel: 2, sem_nivel: 3 };

/** Do mais grave para o mais confortável; sem nível por último; empate pelo nome. */
export function ordenar(linhas: LinhaRefugio[]): LinhaRefugio[] {
  return [...linhas].sort((a, b) => GRAVIDADE[a.nivel ?? "sem_nivel"]! - GRAVIDADE[b.nivel ?? "sem_nivel"]! || a.refugio.nome.localeCompare(b.refugio.nome, "pt-BR"));
}

export function todasAsLinhas(agora = AGORA): LinhaRefugio[] {
  return ordenar(refugios.map((r) => montarLinha(r, agora)));
}

export interface ResumoAgora {
  online: number;
  /** Online em Atenção ou Grave. */
  acimaDoConforto: number;
  semComunicacao: number;
  comFalha: number;
  /** Média da temperatura da rua dos refúgios online que a informam; cada um tem a sua. */
  ruaMedia: number | null;
  /** O refúgio online com a maior diferença abaixo da rua. */
  maisFresco: LinhaRefugio | null;
}

/** Os números do topo da visão geral. Quem não está online não entra em nenhuma conta de temperatura (RN17). */
export function resumirAgora(linhas: LinhaRefugio[]): ResumoAgora {
  const online = linhas.filter((l) => l.status === "online");
  const rua = online.flatMap((l) => l.refugio.leitura?.temperatura_rua_c ?? []);
  const frescos = online.filter((l) => l.diferenca !== null && l.diferenca < 0).sort((a, b) => a.diferenca! - b.diferenca!);
  return {
    online: online.length,
    acimaDoConforto: online.filter((l) => l.nivel === "grave" || l.nivel === "atencao").length,
    semComunicacao: linhas.filter((l) => l.status === "sem_comunicacao").length,
    comFalha: linhas.filter((l) => l.status === "falha_sensor").length,
    ruaMedia: rua.length ? rua.reduce((a, b) => a + b, 0) / rua.length : null,
    maisFresco: frescos[0] ?? null,
  };
}

/** A umidade que explica o nível, quando a temperatura sozinha não o alcança (RN02); senão `null`. */
export function umidadeQueExplica({ nivel, refugio }: LinhaRefugio): number | null {
  const { temperatura_c: t = null, umidade_pct: u = null } = refugio.leitura ?? {};
  if (t === null || u === null || (nivel !== "grave" && nivel !== "atencao")) return null;
  return t < (nivel === "grave" ? LIMITES.graveTemperaturaC : LIMITES.atencaoTemperaturaC) ? u : null;
}

/** A escala de temperatura da visão geral. */
export const ESCALA = { de: 24, ate: 36 };

/** Onde a temperatura cai na escala, de 0 a 100; fora da escala, fica na ponta (o número continua o real). */
export function posicaoNaEscala(temperatura: number): number {
  return Math.min(100, Math.max(0, ((temperatura - ESCALA.de) / (ESCALA.ate - ESCALA.de)) * 100));
}

/** Tira acento e caixa, para "praca" achar "Praça". */
function simples(texto: string): string {
  return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

/** Aplica a busca (nome, bairro ou endereço) e os filtros de nível, bairro e status. */
export function filtrar(linhas: LinhaRefugio[], f: Filtros): LinhaRefugio[] {
  const busca = simples(f.busca.trim());
  return linhas.filter(({ refugio, nivel, status, dispositivo }) => {
    if (busca && !simples(`${refugio.nome} ${refugio.bairro} ${refugio.endereco ?? ""}`).includes(busca)) return false;
    if (f.nivel !== "todos" && (nivel ?? "sem_nivel") !== f.nivel) return false;
    if (f.bairro !== "todos" && refugio.bairro !== f.bairro) return false;
    if (f.status === "em_manutencao") return dispositivo.situacao === "em_manutencao";
    return f.status === "todos" || status === f.status;
  });
}

/** Bairros que existem nos dados, em ordem alfabética. */
export function bairros(): string[] {
  return [...new Set(refugios.map((r) => r.bairro))].sort((a, b) => a.localeCompare(b, "pt-BR"));
}

/** Quem precisa de atenção agora: sem comunicação, falha de sensor ou nível grave/atenção. */
export function precisamDeAtencao(linhas: LinhaRefugio[]): LinhaRefugio[] {
  const peso = (l: LinhaRefugio) => (l.status !== "online" ? 0 : l.nivel === "grave" ? 1 : 2);
  return linhas.filter((l) => l.status !== "online" || l.nivel === "grave" || l.nivel === "atencao").sort((a, b) => peso(a) - peso(b));
}

/**
 * Última leitura com temperatura e umidade válidas do refúgio, do histórico (RN10), com a data original.
 * É ela que aparece, marcada como desatualizada, quando não há leitura atual (RN17).
 */
export function ultimaLeituraValida(refugioId: string): Leitura | null {
  const lista = historico[refugioId] ?? [];
  for (let i = lista.length - 1; i >= 0; i--) {
    const l = lista[i]!;
    if (l.estado_operacional === "em_operacao" && l.temperatura_c !== null && l.umidade_pct !== null) return l;
  }
  return null;
}

/** Leituras do dia do "agora" (29/10), para o gráfico; as de falha ficam com valor nulo e abrem uma lacuna. */
export function leiturasDeHoje(refugioId: string, agora = AGORA): Leitura[] {
  const dia = agora.slice(0, 10);
  return (historico[refugioId] ?? []).filter((l) => l.coletada_em.startsWith(dia));
}

/** "29/10 14:33" de um instante ISO (horário de Brasília). */
export function dataHoraDe(iso: string): string {
  const d = new Date(Date.parse(iso) - 3 * 60 * 60 * 1000);
  const dois = (n: number) => String(n).padStart(2, "0");
  return `${dois(d.getUTCDate())}/${dois(d.getUTCMonth() + 1)} ${dois(d.getUTCHours())}:${dois(d.getUTCMinutes())}`;
}

/** Hora de uma leitura; se não for do dia de `agora`, leva a data junto ("04/12 09:34"). */
export function horaDaLeitura(iso: string, agora = AGORA): string {
  const completa = dataHoraDe(iso);
  return completa.slice(0, 5) === dataHoraDe(agora).slice(0, 5) ? completa.slice(6) : completa;
}

/** "há 2 min", "há 1 h 33 min" ou "há 20 s". */
export function haQuanto(iso: string, agora = AGORA): string {
  const s = Math.max(0, Math.round((Date.parse(agora) - Date.parse(iso)) / 1000));
  if (s < 60) return `há ${s} s`;
  const min = Math.floor(s / 60);
  return min < 60 ? `há ${min} min` : `há ${Math.floor(min / 60)} h ${min % 60} min`;
}
