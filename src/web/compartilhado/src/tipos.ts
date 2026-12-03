/**
 * Tipos do contrato de dados dos protótipos (seção "Contrato de dados" de `src/README.md`).
 *
 * Os nomes dos campos são os mesmos do contrato, em português e em minúsculas com sublinhado,
 * para que os dados simulados (JSON) possam ser lidos sem conversão.
 * Nenhum campo é dado pessoal.
 */

/** Nível de conforto térmico (RN02). */
export type Nivel = "confortavel" | "atencao" | "grave";

/** Status do dispositivo (RN11). "Em manutenção" não é status: é a `situacao` do cadastro. */
export type StatusDispositivo = "online" | "sem_comunicacao" | "falha_sensor";

/** Estado operacional informado pelo dispositivo na leitura (RN08). */
export type EstadoOperacional = "em_operacao" | "falha_sensor";

/** Situação do cadastro do dispositivo (RF011). */
export type SituacaoDispositivo = "ativo" | "inativo" | "em_manutencao";

/** Tipo do refúgio: ao ar livre (`aberto`) ou local fechado (`fechado`). */
export type TipoRefugio = "aberto" | "fechado";

/** Dias da semana usados no horário de funcionamento. */
export type DiaSemana = "dom" | "seg" | "ter" | "qua" | "qui" | "sex" | "sab";

/** Horário de funcionamento: `"24h"` ou dias e horas de abertura. */
export type Funcionamento = "24h" | { dias: DiaSemana[]; abre: string; fecha: string };

/** Uma leitura do dispositivo. Com `falha_sensor`, temperatura e umidade são nulas (RN08 e RN09). */
export interface Leitura {
  temperatura_c: number | null;
  umidade_pct: number | null;
  /** Data e hora no formato ISO 8601 com fuso, como `2026-10-29T14:34:00-03:00`. */
  coletada_em: string;
  estado_operacional: EstadoOperacional;
  /** Só no dashboard: temperatura da estação de referência mais próxima (não vem do dispositivo). */
  temperatura_rua_c?: number | null;
}

/** Refúgio climático, como o app e o dashboard o enxergam. */
export interface Refugio {
  id: string;
  nome: string;
  tipo: TipoRefugio;
  bairro: string;
  latitude: number;
  longitude: number;
  funcionamento: Funcionamento;
  /** Só no dashboard. */
  endereco?: string;
  /** Só no dashboard: setor responsável, nunca o nome de uma pessoa. */
  responsavel?: string;
  /** Só no dashboard: o que o local oferece, como sombra, bancos e horário. */
  comodidades?: string[];
  /** Última leitura recebida; nula se o refúgio ainda não enviou nenhuma. */
  leitura: Leitura | null;
}

/** Dispositivo instalado em um refúgio (só no dashboard). A chave nunca é guardada em claro. */
export interface Dispositivo {
  /** Identificador único (RN07), como `RC-01`. */
  id: string;
  /** Um dispositivo se vincula a um único refúgio. */
  refugio_id: string;
  nome: string;
  localizacao_descritiva: string;
  situacao: SituacaoDispositivo;
  /** Intervalo de envio configurado, em segundos; base das regras de leitura desatualizada e de status. */
  intervalo_envio_s: number;
  /** Nula com o dispositivo desligado. */
  bateria_pct: number | null;
  /** Nulo sem sinal. */
  sinal_wifi_dbm: number | null;
  firmware: string;
  /** Data no formato AAAA-MM-DD. */
  proxima_manutencao: string;
  /** Final mascarado da chave, como `•••• 4F2A`; a chave inteira nunca existe nos dados (RN21). */
  chave_final: string;
}

/** Chamado de manutenção (só no dashboard). */
export interface Chamado {
  /** Número do chamado, como `#12`. */
  id: string;
  dispositivo_id: string;
  componente: string;
  diagnostico: string;
  /** Data e hora em que o chamado foi aberto, manual ou automaticamente. */
  aberto_em: string;
  /** Data no formato AAAA-MM-DD; nula quando o prazo ainda não foi definido. */
  prazo: string | null;
  /** Equipe de campo; nula enquanto não for atribuída. */
  equipe: string | null;
}

/** Perfil de acesso do painel (RN12). Só a administração acessa o cadastro e a credencial dos dispositivos. */
export type Perfil = "consulta" | "administracao";

/**
 * Usuário SIMULADO do dashboard. Não há senha, foto, telefone, cargo ou setor:
 * só o que a Tabela 3 da LGPD lista (nome e e-mail institucional). O acesso é uma simulação.
 */
export interface Usuario {
  id: string;
  nome: string;
  /** Endereço fictício em domínio de exemplo, como `consulta@exemplo.invalid`. */
  email: string;
  perfil: Perfil;
  /** A administração geral: edita e exclui as outras administrações. */
  geral?: boolean;
}

/** Histórico de leituras por refúgio, em ordem cronológica (RN10). */
export type Historico = Record<string, Leitura[]>;

/** Posição escolhida pela pessoa (localização no aparelho ou bairro), usada só para calcular distâncias. */
export interface Posicao {
  latitude: number;
  longitude: number;
  /** Nome para mostrar, como "Centro". */
  nome?: string;
}

/** Filtros da lista de refúgios do app (card #70, US-10): "abertos agora" e tipo do refúgio (`null` = todos). */
export interface FiltrosRefugio {
  abertos: boolean;
  tipo: TipoRefugio | null;
}
