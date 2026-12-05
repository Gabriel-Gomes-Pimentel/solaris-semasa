/**
 * Lógica da lista de dispositivos (RF018, RF019 e RN11), sem nada de tela (por isso tem teste).
 * O status vem da leitura mais recente: online, sem comunicação ou falha de sensor. "Em manutenção" NÃO é status:
 * é a situação do cadastro do dispositivo (ver `especificacoes.md`), e um dispositivo em manutenção não entra
 * nas contagens de problema de comunicação, porque está desligado de propósito.
 */
import {
  AGORA,
  calcularStatus,
  chamadosDoDispositivo,
  dispositivos,
  historico,
  leituraDesatualizada,
  refugios,
  type Chamado,
  type Dispositivo,
  type Leitura,
  type Refugio,
  type StatusDispositivo,
} from "@solaris/compartilhado";

/** Bateria abaixo deste valor (%) é "bateria baixa" (o chamado #12 do RC-02 usa o mesmo limite de 20%). */
export const LIMITE_BATERIA_BAIXA = 20;

export type FiltroDispositivos = "todos" | "problema" | "manutencao";
export type Sinal = "Bom" | "Regular" | "Fraco" | "Sem sinal";

export interface LinhaDispositivo {
  dispositivo: Dispositivo;
  refugio: Refugio;
  leitura: Leitura | null;
  status: StatusDispositivo;
  /** Marca da leitura (RN05), não um status. */
  desatualizada: boolean;
  emManutencao: boolean;
  /** Falha de sensor ou sem comunicação, fora os que estão em manutenção de propósito. */
  comProblema: boolean;
  bateriaBaixa: boolean;
  sinal: Sinal;
  chamado: Chamado | null;
}

/** Quando começou a falha de sensor atual: a primeira leitura sem valor da sequência que vai até a mais recente (RN08). */
export function falhaDesde(refugioId: string): string | null {
  const lista = historico[refugioId] ?? [];
  let desde: string | null = null;
  for (let i = lista.length - 1; i >= 0 && lista[i]!.estado_operacional === "falha_sensor"; i--) desde = lista[i]!.coletada_em;
  return desde;
}

/** Qualidade do sinal Wi-Fi a partir dos dBm: -67 ou mais é bom, até -75 regular, abaixo disso fraco. */
export function sinalDe(dbm: number | null): Sinal {
  if (dbm === null) return "Sem sinal";
  return dbm >= -67 ? "Bom" : dbm >= -75 ? "Regular" : "Fraco";
}

export function montarLinhaDispositivo(d: Dispositivo, agora = AGORA): LinhaDispositivo | null {
  const refugio = refugios.find((r) => r.id === d.refugio_id);
  if (!refugio) return null;
  const status = calcularStatus(refugio.leitura, d, agora);
  const emManutencao = d.situacao === "em_manutencao";
  return {
    dispositivo: d,
    refugio,
    leitura: refugio.leitura,
    status,
    desatualizada: leituraDesatualizada(refugio.leitura, d.intervalo_envio_s, agora),
    emManutencao,
    comProblema: status !== "online" && !emManutencao,
    bateriaBaixa: d.bateria_pct !== null && d.bateria_pct < LIMITE_BATERIA_BAIXA,
    sinal: sinalDe(d.sinal_wifi_dbm),
    chamado: chamadosDoDispositivo(d.id)[0] ?? null,
  };
}

/** Problemas primeiro (sem comunicação e falha), depois em manutenção, depois bateria baixa, depois os demais; empate pelo refúgio. */
export function ordenarDispositivos(linhas: LinhaDispositivo[]): LinhaDispositivo[] {
  const peso = (l: LinhaDispositivo) => (l.comProblema ? 0 : l.emManutencao ? 1 : l.bateriaBaixa ? 2 : 3);
  return [...linhas].sort((a, b) => peso(a) - peso(b) || a.refugio.nome.localeCompare(b.refugio.nome, "pt-BR"));
}

export function todasAsLinhasDeDispositivos(agora = AGORA): LinhaDispositivo[] {
  return ordenarDispositivos(dispositivos.map((d) => montarLinhaDispositivo(d, agora)).filter((l): l is LinhaDispositivo => l !== null));
}

/** Filtro (todos, com problema, em manutenção) e busca por refúgio ou código, sem depender de acento. */
export function filtrarDispositivos(linhas: LinhaDispositivo[], filtro: FiltroDispositivos, busca: string): LinhaDispositivo[] {
  const simples = (t: string) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const termo = simples(busca.trim());
  return linhas.filter((l) => {
    if (filtro === "problema" && !l.comProblema) return false;
    if (filtro === "manutencao" && !l.emManutencao) return false;
    return !termo || simples(`${l.refugio.nome} ${l.dispositivo.id}`).includes(termo);
  });
}

export interface Contagens {
  total: number;
  online: number;
  falhaSensor: number;
  semComunicacao: number;
  emManutencao: number;
  bateriaBaixa: number;
  /** Enviando dados: online mais falha de sensor, que continua enviando mensagens. */
  enviando: number;
  comProblema: number;
}

export function contar(linhas: LinhaDispositivo[]): Contagens {
  const sem = (l: LinhaDispositivo) => !l.emManutencao;
  return {
    total: linhas.length,
    online: linhas.filter((l) => l.status === "online" && sem(l)).length,
    falhaSensor: linhas.filter((l) => l.status === "falha_sensor" && sem(l)).length,
    semComunicacao: linhas.filter((l) => l.status === "sem_comunicacao" && sem(l)).length,
    emManutencao: linhas.filter((l) => l.emManutencao).length,
    bateriaBaixa: linhas.filter((l) => l.bateriaBaixa).length,
    enviando: linhas.filter((l) => l.status !== "sem_comunicacao" && sem(l)).length,
    comProblema: linhas.filter((l) => l.comProblema).length,
  };
}

type Diagnostico = {
  nome: string;
  estado: string;
  tom: LinhaDispositivo["status"];
  detalhe: string;
};

/** A leitura informa o estado do AHT10; a ausência de mensagens não identifica a causa. */
export function diagnosticosDe(l: LinhaDispositivo): Diagnostico[] {
  const semComunicacao = l.status === "sem_comunicacao";
  const falhaSensor = l.status === "falha_sensor";
  const sinalDbm = l.dispositivo.sinal_wifi_dbm;
  const intensidade = sinalDbm === null ? "Intensidade Wi-Fi não informada" : `${sinalDbm} dBm · ${l.sinal.toLowerCase()}`;

  return [
    {
      nome: "Sensor de temperatura e umidade (AHT10)",
      estado: semComunicacao ? "Indisponível" : falhaSensor ? "Falha informada" : "Em operação",
      tom: l.status,
      detalhe: semComunicacao ? "Sem leitura recente" : falhaSensor ? "Temperatura e umidade indisponíveis" : "Temperatura e umidade informadas",
    },
    {
      nome: "Comunicação com o painel",
      estado: semComunicacao ? "Sem comunicação" : "Recebendo mensagens",
      tom: semComunicacao ? "sem_comunicacao" : "online",
      detalhe: semComunicacao ? "Sem mensagens recentes" : intensidade,
    },
  ];
}
