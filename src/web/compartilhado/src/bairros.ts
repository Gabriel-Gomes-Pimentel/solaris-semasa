/**
 * Bairros de Santo André para a escolha manual da posição no app (RN18, card #70).
 *
 * Quem não quer (ou não pode) compartilhar a localização escolhe o bairro, e a lista passa a ser ordenada a
 * partir do centro aproximado dele. A lista é fixa e fica no aparelho: escolher um bairro não envia nada a
 * lugar nenhum (RN18).
 *
 * As coordenadas são APROXIMADAS (centro do bairro, em graus decimais, com três ou quatro casas) e servem só
 * para ordenar por distância nos protótipos; não são limites oficiais. "Vila Nova" acompanha a posição dos
 * refúgios fictícios desse bairro nos dados simulados. Todo bairro que aparece em `refugios.json` precisa estar
 * aqui (conferido em `dados.test.ts`).
 */
import type { Posicao } from "./tipos.ts";

/** Um bairro escolhível: nome para mostrar e centro aproximado (RN18). */
export interface Bairro extends Posicao {
  nome: string;
}

/** Bairros de Santo André, em ordem alfabética, com o centro aproximado de cada um (RN18). */
export const BAIRROS: readonly Bairro[] = [
  { nome: "Camilópolis", latitude: -23.6385, longitude: -46.5205 },
  { nome: "Campestre", latitude: -23.647, longitude: -46.5395 },
  { nome: "Centro", latitude: -23.6553, longitude: -46.5322 },
  { nome: "Jardim", latitude: -23.6625, longitude: -46.522 },
  { nome: "Paraíso", latitude: -23.6675, longitude: -46.515 },
  { nome: "Parque Capuava", latitude: -23.643, longitude: -46.493 },
  { nome: "Parque das Nações", latitude: -23.637, longitude: -46.5385 },
  { nome: "Parque Novo Oratório", latitude: -23.629, longitude: -46.5105 },
  { nome: "Santa Teresinha", latitude: -23.6455, longitude: -46.5265 },
  { nome: "Utinga", latitude: -23.6255, longitude: -46.53 },
  { nome: "Vila Assunção", latitude: -23.668, longitude: -46.534 },
  { nome: "Vila Bastos", latitude: -23.6535, longitude: -46.524 },
  { nome: "Vila Curuçá", latitude: -23.6655, longitude: -46.501 },
  { nome: "Vila Luzita", latitude: -23.6905, longitude: -46.518 },
  { nome: "Vila Nova", latitude: -23.688, longitude: -46.5245 },
  { nome: "Vila Pires", latitude: -23.66, longitude: -46.552 },
];
