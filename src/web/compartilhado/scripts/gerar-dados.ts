/**
 * Gera os dados simulados em `src/dados/*.json`, no formato do contrato de `src/README.md`.
 *
 * Uso: `npm run dados` (na raiz). A geração é DETERMINÍSTICA (gerador de números pseudoaleatórios com
 * semente fixa e instante atual simulado fixo), então rodar de novo produz exatamente os mesmos arquivos.
 * Para mudar um caso, edite as definições abaixo e gere de novo; não edite os JSON à mão.
 *
 * Os dados são fictícios e não têm dado pessoal: os locais seguem os nomes do protótipo do Figma, mas as
 * coordenadas, os endereços e os usuários são inventados (e-mails no domínio reservado `exemplo.invalid`).
 *
 * Cobertura (verificada em `src/dados.test.ts`): 14 refúgios; os três níveis; os três status;
 * leituras desatualizadas; um refúgio com falha de sensor atual e uma falha antiga no histórico;
 * um dispositivo em manutenção; histórico de 5 dias por refúgio.
 */
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import type { Chamado, Dispositivo, Funcionamento, Historico, Leitura, Refugio, Usuario } from "../src/tipos.ts";

/** Ponto de referência ("Centro"): as coordenadas dos refúgios são calculadas a partir de distância e rumo. */
const REF = { latitude: -23.66, longitude: -46.53 };

/** Dia atual simulado (29/10/2026) e quantos dias anteriores entram no histórico. */
const DIA_ATUAL = { ano: 2026, mes: 10, dia: 29 };
const DIAS_DE_HISTORICO = 5;

/** Como o refúgio terminou: leitura normal recente, parou de enviar, ou falha de sensor atual. */
type Fim = "normal" | "parou" | "falha";

interface Definicao {
  id: string;
  nome: string;
  tipo: "aberto" | "fechado";
  bairro: string;
  distanciaKm: number; // do ponto de referência
  rumoGraus: number;
  funcionamento: Funcionamento;
  endereco: string;
  comodidades: string[];
  dispositivo: {
    id: string;
    local: string;
    situacao: Dispositivo["situacao"];
    bateria: number | null;
    wifi: number | null;
    proximaManutencao: string;
    chave: string;
  };
  /** Última leitura VÁLIDA: temperatura, umidade, temperatura na rua e hora "HH:MM" de hoje. */
  alvo: { t: number; u: number; rua: number; hora: string };
  fim: Fim;
  /** Só para `falha`: hora em que o sensor passou a falhar. */
  falhaDesde?: string;
}

const todosOsDias: Funcionamento = "24h";
const defs: Definicao[] = [
  { id: "refugio-001", nome: "Praça do Carmo", tipo: "aberto", bairro: "Centro", distanciaKm: 0.4, rumoGraus: 20, funcionamento: todosOsDias,
    endereco: "Praça do Carmo, s/n, Centro (fictício)", comodidades: ["Sombra", "Bancos", "Sem Wi-Fi", "Sem banheiro"],
    dispositivo: { id: "RC-01", local: "Poste ao lado do banco, na praça", situacao: "ativo", bateria: 86, wifi: -58, proximaManutencao: "2026-11-18", chave: "•••• 4F2A" },
    alvo: { t: 32.4, u: 38, rua: 32.0, hora: "14:33" }, fim: "normal" },
  { id: "refugio-002", nome: "Praça IV Centenário", tipo: "aberto", bairro: "Centro", distanciaKm: 0.9, rumoGraus: 100, funcionamento: todosOsDias,
    endereco: "Praça IV Centenário, s/n, Centro (fictício)", comodidades: ["Sombra", "Bancos"],
    dispositivo: { id: "RC-12", local: "Poste na entrada da praça", situacao: "ativo", bateria: 80, wifi: -61, proximaManutencao: "2026-11-22", chave: "•••• 71C3" },
    alvo: { t: 30.1, u: 42, rua: 32.0, hora: "14:34" }, fim: "normal" },
  { id: "refugio-003", nome: "Parque Campestre", tipo: "aberto", bairro: "Campestre", distanciaKm: 1.3, rumoGraus: 300, funcionamento: todosOsDias,
    endereco: "Parque Campestre, portão 2, Campestre (fictício)", comodidades: ["Sombra", "Bancos", "Sem banheiro"],
    dispositivo: { id: "RC-02", local: "Poste perto do lago, no parque", situacao: "ativo", bateria: 18, wifi: -82, proximaManutencao: "2026-10-30", chave: "•••• 4F2B" },
    alvo: { t: 29.8, u: 45, rua: 31.8, hora: "14:34" }, fim: "normal" },
  { id: "refugio-004", nome: "Parque Celso Daniel", tipo: "aberto", bairro: "Jardim", distanciaKm: 1.7, rumoGraus: 220, funcionamento: todosOsDias,
    endereco: "Parque Celso Daniel, entrada principal, Jardim (fictício)", comodidades: ["Sombra", "Bancos"],
    dispositivo: { id: "RC-06", local: "Poste na entrada principal", situacao: "ativo", bateria: 77, wifi: -60, proximaManutencao: "2026-11-20", chave: "•••• 9B10" },
    alvo: { t: 28.7, u: 37, rua: 31.6, hora: "14:34" }, fim: "normal" },
  { id: "refugio-005", nome: "Sala Fresca Centro", tipo: "fechado", bairro: "Centro", distanciaKm: 0.6, rumoGraus: 160,
    funcionamento: { dias: ["seg", "ter", "qua", "qui", "sex"], abre: "08:00", fecha: "18:00" },
    endereco: "Rua Exemplo, 100, Centro (fictício)", comodidades: ["Sala climatizada", "Bancos", "Banheiro"],
    dispositivo: { id: "RC-03", local: "Parede interna, perto da entrada", situacao: "ativo", bateria: 91, wifi: -58, proximaManutencao: "2026-11-18", chave: "•••• A2E7" },
    alvo: { t: 28.6, u: 52, rua: 32.1, hora: "14:34" }, fim: "normal" },
  { id: "refugio-006", nome: "Praça Vila Luzita", tipo: "aberto", bairro: "Vila Luzita", distanciaKm: 2.6, rumoGraus: 200, funcionamento: todosOsDias,
    endereco: "Praça Vila Luzita, s/n, Vila Luzita (fictício)", comodidades: ["Sombra", "Bancos"],
    dispositivo: { id: "RC-13", local: "Poste ao lado do coreto", situacao: "ativo", bateria: 66, wifi: -64, proximaManutencao: "2026-11-22", chave: "•••• 03D8" },
    alvo: { t: 28.1, u: 50, rua: 30.9, hora: "14:33" }, fim: "normal" },
  { id: "refugio-007", nome: "Biblioteca Utinga", tipo: "fechado", bairro: "Utinga", distanciaKm: 1.8, rumoGraus: 250,
    funcionamento: { dias: ["seg", "ter", "qua", "qui", "sex", "sab"], abre: "09:00", fecha: "17:00" },
    endereco: "Rua Exemplo, 250, Utinga (fictício)", comodidades: ["Sala climatizada", "Bancos"],
    dispositivo: { id: "RC-04", local: "Parede do salão de leitura", situacao: "ativo", bateria: 72, wifi: -72, proximaManutencao: "2026-11-12", chave: "•••• C45A" },
    alvo: { t: 27.9, u: 55, rua: 31.6, hora: "14:34" }, fim: "normal" },
  { id: "refugio-008", nome: "Paço Municipal", tipo: "fechado", bairro: "Centro", distanciaKm: 0.7, rumoGraus: 60,
    funcionamento: { dias: ["seg", "ter", "qua", "qui", "sex"], abre: "08:00", fecha: "17:00" },
    endereco: "Praça do Paço, s/n, Centro (fictício)", comodidades: ["Sala climatizada", "Banheiro"],
    dispositivo: { id: "RC-07", local: "Hall de entrada", situacao: "ativo", bateria: 95, wifi: -55, proximaManutencao: "2026-11-25", chave: "•••• 5E91" },
    alvo: { t: 26.8, u: 58, rua: 32.0, hora: "14:35" }, fim: "normal" },
  { id: "refugio-009", nome: "Terminal Vila Luzita", tipo: "aberto", bairro: "Vila Luzita", distanciaKm: 2.9, rumoGraus: 190, funcionamento: todosOsDias,
    endereco: "Terminal Vila Luzita, plataforma 1 (fictício)", comodidades: ["Sombra", "Bancos", "Banheiro"],
    dispositivo: { id: "RC-08", local: "Pilar da plataforma 1", situacao: "ativo", bateria: 58, wifi: -62, proximaManutencao: "2026-11-25", chave: "•••• 8D0C" },
    alvo: { t: 27.5, u: 56, rua: 30.9, hora: "14:34" }, fim: "normal" },
  { id: "refugio-010", nome: "Parque Central", tipo: "aberto", bairro: "Vila Nova", distanciaKm: 3.1, rumoGraus: 170, funcionamento: todosOsDias,
    endereco: "Parque Central, alameda principal, Vila Nova (fictício)", comodidades: ["Sombra", "Bancos"],
    dispositivo: { id: "RC-10", local: "Poste da alameda principal", situacao: "ativo", bateria: 69, wifi: -72, proximaManutencao: "2026-12-02", chave: "•••• E7B4" },
    alvo: { t: 32.1, u: 38, rua: 32.0, hora: "13:51" }, fim: "falha", falhaDesde: "13:52" },
  { id: "refugio-011", nome: "Centro Esportivo Jardim", tipo: "aberto", bairro: "Jardim", distanciaKm: 2.4, rumoGraus: 140, funcionamento: todosOsDias,
    endereco: "Centro Esportivo Jardim, quadra coberta (fictício)", comodidades: ["Sombra", "Bancos", "Banheiro"],
    dispositivo: { id: "RC-05", local: "Pilar da quadra coberta", situacao: "ativo", bateria: 64, wifi: null, proximaManutencao: "2026-11-05", chave: "•••• 12FF" },
    alvo: { t: 29.4, u: 41, rua: 31.9, hora: "13:02" }, fim: "parou" },
  { id: "refugio-012", nome: "Escola Vila Luzita", tipo: "fechado", bairro: "Vila Luzita", distanciaKm: 3.0, rumoGraus: 205,
    funcionamento: { dias: ["sab", "dom"], abre: "08:00", fecha: "17:00" },
    endereco: "Escola Vila Luzita, pátio coberto (fictício)", comodidades: ["Sombra", "Bancos"],
    dispositivo: { id: "RC-11", local: "Pátio coberto", situacao: "ativo", bateria: 40, wifi: null, proximaManutencao: "2026-11-10", chave: "•••• 6A29" },
    alvo: { t: 27.1, u: 52, rua: 30.9, hora: "09:47" }, fim: "parou" },
  { id: "refugio-013", nome: "Praça Quarto Centenário", tipo: "aberto", bairro: "Centro", distanciaKm: 0.8, rumoGraus: 280, funcionamento: todosOsDias,
    endereco: "Praça Quarto Centenário, s/n, Centro (fictício)", comodidades: ["Sombra", "Bancos"],
    dispositivo: { id: "RC-09", local: "Poste ao lado do chafariz", situacao: "em_manutencao", bateria: null, wifi: null, proximaManutencao: "2026-10-29", chave: "•••• B813" },
    alvo: { t: 26.9, u: 57, rua: 31.0, hora: "11:40" }, fim: "parou" },
  { id: "refugio-014", nome: "Quadra Coberta Vila Nova", tipo: "fechado", bairro: "Vila Nova", distanciaKm: 3.3, rumoGraus: 175,
    funcionamento: { dias: ["seg", "ter", "qua", "qui", "sex", "sab"], abre: "08:00", fecha: "20:00" },
    endereco: "Quadra Coberta Vila Nova, entrada lateral (fictício)", comodidades: ["Cobertura", "Bancos", "Banheiro"],
    dispositivo: { id: "RC-14", local: "Pilar da arquibancada", situacao: "ativo", bateria: 88, wifi: -57, proximaManutencao: "2026-11-28", chave: "•••• 4C70" },
    alvo: { t: 27.2, u: 54, rua: 31.0, hora: "14:34" }, fim: "normal" },
];

/** Gerador pseudoaleatório com semente (mulberry32): mesma semente, mesma sequência. */
function aleatorio(semente: number): () => number {
  let s = semente >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const arredonda = (n: number) => Math.round(n * 10) / 10;
const dois = (n: number) => String(n).padStart(2, "0");
/** Monta o ISO com fuso de Brasília. `diasAtras` conta a partir do dia atual simulado. */
function iso(diasAtras: number, hora: string): string {
  const d = new Date(Date.UTC(DIA_ATUAL.ano, DIA_ATUAL.mes - 1, DIA_ATUAL.dia - diasAtras));
  return `${d.getUTCFullYear()}-${dois(d.getUTCMonth() + 1)}-${dois(d.getUTCDate())}T${hora}:00-03:00`;
}
const horaDecimal = (hora: string) => Number(hora.slice(0, 2)) + Number(hora.slice(3)) / 60;
const sino = (h: number) => Math.exp(-(((h - 15) / 4.5) ** 2));

function valida(t: number, u: number, rua: number, quando: string): Leitura {
  return { temperatura_c: t, umidade_pct: u, coletada_em: quando, estado_operacional: "em_operacao", temperatura_rua_c: rua };
}
function falha(quando: string): Leitura {
  return { temperatura_c: null, umidade_pct: null, coletada_em: quando, estado_operacional: "falha_sensor", temperatura_rua_c: null };
}

/** Constrói o histórico (de hora em hora) de um refúgio e devolve também a última leitura. */
function historicoDe(def: Definicao, indice: number): Leitura[] {
  const sorteio = aleatorio(1000 + indice);
  const hFinal = horaDecimal(def.alvo.hora);
  const tMin = def.alvo.t - 9; // mínima do dia, de madrugada
  const tPico = tMin + (def.alvo.t - tMin) / sino(hFinal); // pico que faz a curva passar pelo valor alvo na hora final
  const diferencaRua = def.alvo.rua - def.alvo.t;
  const leituras: Leitura[] = [];
  for (let atras = DIAS_DE_HISTORICO; atras >= 0; atras--) {
    const variacao = atras === 0 ? 0 : (sorteio() - 0.65) * 3.5; // dias anteriores um pouco diferentes
    for (let h = 0; h < 24; h++) {
      if (atras === 0 && h + 0.001 >= hFinal) break;
      const t = arredonda(tMin + (tPico + variacao - tMin) * sino(h) + (sorteio() - 0.5) * 0.6);
      const u = Math.max(26, Math.min(82, Math.round(78 - 2.1 * (t - 20) + (sorteio() - 0.5) * 4)));
      leituras.push(valida(t, u, arredonda(t + diferencaRua), iso(atras, `${dois(h)}:00`)));
    }
  }
  // Falha antiga (25/10, 13:20 e 13:40), só em um refúgio, para o histórico mostrar a lacuna.
  if (def.id === "refugio-001") {
    leituras.push(falha(iso(4, "13:20")), falha(iso(4, "13:40")));
  }
  // Última leitura válida (hora do alvo) e, se for o caso, a falha atual.
  leituras.push(valida(def.alvo.t, def.alvo.u, def.alvo.rua, iso(0, def.alvo.hora)));
  if (def.fim === "falha") leituras.push(falha(iso(0, def.falhaDesde!)), falha(iso(0, "14:34")));
  return leituras.sort((a, b) => Date.parse(a.coletada_em) - Date.parse(b.coletada_em));
}

function coordenadas(def: Definicao) {
  const rumo = (def.rumoGraus * Math.PI) / 180;
  const latitude = REF.latitude + (def.distanciaKm * Math.cos(rumo)) / 111.32;
  const longitude = REF.longitude + (def.distanciaKm * Math.sin(rumo)) / (111.32 * Math.cos((REF.latitude * Math.PI) / 180));
  return { latitude: Number(latitude.toFixed(5)), longitude: Number(longitude.toFixed(5)) };
}

const historico: Historico = {};
const refugios: Refugio[] = [];
const dispositivos: Dispositivo[] = [];

defs.forEach((def, i) => {
  const serie = historicoDe(def, i);
  historico[def.id] = serie;
  refugios.push({
    id: def.id,
    nome: def.nome,
    tipo: def.tipo,
    bairro: def.bairro,
    ...coordenadas(def),
    funcionamento: def.funcionamento,
    endereco: def.endereco,
    responsavel: "Equipe de gestão ambiental",
    comodidades: def.comodidades,
    leitura: serie[serie.length - 1],
  });
  dispositivos.push({
    id: def.dispositivo.id,
    refugio_id: def.id,
    nome: `Dispositivo — ${def.nome}`,
    localizacao_descritiva: def.dispositivo.local,
    situacao: def.dispositivo.situacao,
    intervalo_envio_s: 60,
    bateria_pct: def.dispositivo.bateria,
    sinal_wifi_dbm: def.dispositivo.wifi,
    firmware: "1.0.2",
    proxima_manutencao: def.dispositivo.proximaManutencao,
    chave_final: def.dispositivo.chave,
  });
});

const chamados: Chamado[] = [
  { id: "#11", dispositivo_id: "RC-09", componente: "Manutenção programada", diagnostico: "Desligado às 11:40 para manutenção programada", aberto_em: iso(0, "11:35"), prazo: "2026-10-29", equipe: "Equipe de campo" },
  { id: "#12", dispositivo_id: "RC-02", componente: "Bateria", diagnostico: "Carga em 18%, abaixo do limite de 20%", aberto_em: iso(3, "08:15"), prazo: "2026-10-30", equipe: null },
  { id: "#13", dispositivo_id: "RC-05", componente: "Módulo Wi-Fi", diagnostico: "Sem comunicação desde 13:02", aberto_em: iso(0, "13:03"), prazo: "2026-10-30", equipe: null },
  { id: "#14", dispositivo_id: "RC-10", componente: "Sensor de temperatura e umidade", diagnostico: "Sem resposta (erro E02)", aberto_em: iso(0, "13:53"), prazo: "2026-10-30", equipe: null },
  { id: "#15", dispositivo_id: "RC-01", componente: "A definir", diagnostico: "Aberto pela gestão", aberto_em: iso(0, "14:35"), prazo: null, equipe: null },
];

/** Usuários SIMULADOS: sem senha, sem foto e sem dado pessoal verdadeiro (e-mails em `exemplo.invalid`). */
const usuarios: Usuario[] = [
  { id: "usuario-001", nome: "Alice Nunes", email: "alice.nunes@exemplo.invalid", perfil: "administracao" },
  { id: "usuario-002", nome: "Willy Moussa", email: "willy.moussa@exemplo.invalid", perfil: "consulta" },
];

/** JSON com um objeto por linha dentro das listas (diferenças pequenas e fáceis de ler no Git). */
function umPorLinha(lista: unknown[]): string {
  return "[\n" + lista.map((x) => "  " + JSON.stringify(x)).join(",\n") + "\n]\n";
}

const pasta = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "dados");
writeFileSync(join(pasta, "refugios.json"), JSON.stringify(refugios, null, 2) + "\n", "utf-8");
writeFileSync(join(pasta, "dispositivos.json"), JSON.stringify(dispositivos, null, 2) + "\n", "utf-8");
writeFileSync(join(pasta, "chamados.json"), JSON.stringify(chamados, null, 2) + "\n", "utf-8");
writeFileSync(join(pasta, "usuarios.json"), JSON.stringify(usuarios, null, 2) + "\n", "utf-8");
const historicoTexto =
  "{\n" +
  Object.entries(historico)
    .map(([id, lista]) => `  ${JSON.stringify(id)}: ${umPorLinha(lista).replace(/\n/g, "\n  ").trimEnd()}`)
    .join(",\n") +
  "\n}\n";
writeFileSync(join(pasta, "historico.json"), historicoTexto, "utf-8");
console.log(`Dados gerados em ${pasta}: ${refugios.length} refúgios, ${dispositivos.length} dispositivos, ${chamados.length} chamados.`);
