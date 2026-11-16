// Calcula, com a lógica DOS PROTÓTIPOS (dashboard e dados compartilhados), o que o banco precisa devolver depois da carga.
// Só imprime JSON. Roda por `npx tsx` a partir de src/web (ver carga.mjs).
import { todasAsLinhas } from "../../web/dashboard/src/refugios/logica.ts";
import { falhaDesde, todasAsLinhasDeDispositivos } from "../../web/dashboard/src/dispositivos/logica.ts";
import { linhasDeManutencao } from "../../web/dashboard/src/manutencao/logica.ts";
import { historico } from "../../web/compartilhado/src/index.ts";

const refugios = todasAsLinhas().map((l) => ({ id: l.refugio.id, status: l.status, desatualizada: l.desatualizada, nivel: l.nivel, diferenca: l.diferenca }));
const dispositivos = todasAsLinhasDeDispositivos().map((l) => ({
  id: l.dispositivo.id,
  status: l.status,
  comProblema: l.comProblema,
  emManutencao: l.emManutencao,
  bateriaBaixa: l.bateriaBaixa,
  sinal: l.sinal,
  falhaDesde: l.status === "falha_sensor" ? falhaDesde(l.refugio.id) : null,
  chamado: l.chamado?.id ?? null,
}));
const manutencao = linhasDeManutencao().map((l) => ({ chamado: l.chamado.id, dispositivo: l.dispositivo.dispositivo.id, prioridade: l.prioridade, situacao: l.situacao, atrasado: l.atrasado }));
const historicoPorRefugio = Object.fromEntries(Object.entries(historico).map(([k, v]) => [k, v.length]));
console.log(JSON.stringify({ refugios, dispositivos, manutencao, historicoPorRefugio }));
