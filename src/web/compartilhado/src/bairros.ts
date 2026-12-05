/**
 * Bairros de Santo André para a escolha manual da posição no app (RN18, card #70).
 *
 * Quem não quer (ou não pode) compartilhar a localização escolhe o bairro, e a lista passa a ser ordenada a
 * partir do centro aproximado dele. A lista é fixa e fica no aparelho: escolher um bairro não envia nada a
 * lugar nenhum (RN18).
 *
 * As coordenadas são o centro do bairro, em graus decimais, e não são limites oficiais. Vêm de duas fontes:
 * - Camilópolis, Campestre, Centro, Jardim, Paraíso, Parque Capuava, Parque das Nações, Parque Novo Oratório, Santa
 *   Teresinha, Utinga, Vila Assunção, Vila Bastos, Vila Curuçá, Vila Luzita, Vila Nova e Vila Pires são as APROXIMAÇÕES
 *   dos protótipos (algumas a quilômetros do centro oficial); "Vila Nova" é fictício e acompanha os refúgios simulados.
 * - Os demais são os bairros do IBGE (Censo 2022). Ficam de fora os que caem fora dos limites aceitos para um refúgio
 *   (RN29, como Paranapiacaba) e "Santa Terezinha", que é a Santa Teresinha da primeira lista.
 * A mesma lista vai para o banco (`migracoes/004-bairros-ibge.sql` e `carregar.mjs`). Todo bairro que aparece em
 * `refugios.json` precisa estar aqui (conferido em `dados.test.ts`).
 */
import type { Posicao } from "./tipos.ts";

/** Um bairro escolhível: nome para mostrar e centro aproximado (RN18). */
export interface Bairro extends Posicao {
  nome: string;
}

/** Bairros de Santo André, em ordem alfabética, com o centro de cada um (RN18). */
export const BAIRROS: readonly Bairro[] = [
  { nome: "Acampamento Anchieta", latitude: -23.7768, longitude: -46.4484 },
  { nome: "Bangú", latitude: -23.6456, longitude: -46.527 },
  { nome: "Camilópolis", latitude: -23.6385, longitude: -46.5205 },
  { nome: "Campestre", latitude: -23.647, longitude: -46.5395 },
  { nome: "Casa Branca", latitude: -23.662, longitude: -46.5184 },
  { nome: "Cata Preta", latitude: -23.7202, longitude: -46.5134 },
  { nome: "Centreville", latitude: -23.676, longitude: -46.4953 },
  { nome: "Centro", latitude: -23.6553, longitude: -46.5322 },
  { nome: "Cidade São Jorge", latitude: -23.679, longitude: -46.4854 },
  { nome: "Condomínio Maracanã", latitude: -23.6934, longitude: -46.4924 },
  { nome: "Jardim", latitude: -23.6625, longitude: -46.522 },
  { nome: "Jardim Alvorada", latitude: -23.6962, longitude: -46.5234 },
  { nome: "Jardim Alzira Franco", latitude: -23.6531, longitude: -46.5001 },
  { nome: "Jardim Ana Maria", latitude: -23.6267, longitude: -46.4901 },
  { nome: "Jardim Bela Vista", latitude: -23.6641, longitude: -46.5369 },
  { nome: "Jardim Bom Pastor", latitude: -23.6793, longitude: -46.5511 },
  { nome: "Jardim Cipreste", latitude: -23.7146, longitude: -46.517 },
  { nome: "Jardim Clube de Campo", latitude: -23.7629, longitude: -46.4703 },
  { nome: "Jardim Cristiane", latitude: -23.6877, longitude: -46.5299 },
  { nome: "Jardim das Maravilhas", latitude: -23.6222, longitude: -46.5166 },
  { nome: "Jardim do Estádio", latitude: -23.694, longitude: -46.5164 },
  { nome: "Jardim Guarará", latitude: -23.7046, longitude: -46.5119 },
  { nome: "Jardim Guaripocaba", latitude: -23.7706, longitude: -46.4338 },
  { nome: "Jardim Ipanema", latitude: -23.6866, longitude: -46.5023 },
  { nome: "Jardim Irene", latitude: -23.7082, longitude: -46.5082 },
  { nome: "Jardim Itapoan", latitude: -23.6323, longitude: -46.4896 },
  { nome: "Jardim Jamaica", latitude: -23.6823, longitude: -46.5324 },
  { nome: "Jardim Las Vegas", latitude: -23.6958, longitude: -46.5317 },
  { nome: "Jardim Marek", latitude: -23.6745, longitude: -46.4917 },
  { nome: "Jardim Rina", latitude: -23.6469, longitude: -46.4956 },
  { nome: "Jardim Santa Cristina", latitude: -23.7009, longitude: -46.5149 },
  { nome: "Jardim Santo Alberto", latitude: -23.6327, longitude: -46.4936 },
  { nome: "Jardim Santo André", latitude: -23.7064, longitude: -46.5004 },
  { nome: "Jardim Santo André CDHU", latitude: -23.7062, longitude: -46.4949 },
  { nome: "Jardim Santo Antônio", latitude: -23.6284, longitude: -46.5222 },
  { nome: "Jardim Stella", latitude: -23.6831, longitude: -46.5381 },
  { nome: "Jardim Telles de Menezes", latitude: -23.6966, longitude: -46.5097 },
  { nome: "Jardim Utinga", latitude: -23.619, longitude: -46.5201 },
  { nome: "Jardim Vila Rica", latitude: -23.7129, longitude: -46.5027 },
  { nome: "Miami / Riviera", latitude: -23.7418, longitude: -46.4943 },
  { nome: "Novo Homero Thon", latitude: -23.662, longitude: -46.5042 },
  { nome: "Paraíso", latitude: -23.6675, longitude: -46.515 },
  { nome: "Parque Capuava", latitude: -23.643, longitude: -46.493 },
  { nome: "Parque das Garças", latitude: -23.7927, longitude: -46.4392 },
  { nome: "Parque das Nações", latitude: -23.637, longitude: -46.5385 },
  { nome: "Parque do Pedroso", latitude: -23.7305, longitude: -46.5038 },
  { nome: "Parque Erasmo Assunção", latitude: -23.6407, longitude: -46.5028 },
  { nome: "Parque Gerassi", latitude: -23.68, longitude: -46.4939 },
  { nome: "Parque Jaçatuba", latitude: -23.6495, longitude: -46.517 },
  { nome: "Parque João Ramalho", latitude: -23.6477, longitude: -46.5052 },
  { nome: "Parque Marajoara", latitude: -23.6684, longitude: -46.4908 },
  { nome: "Parque Novo Oratório", latitude: -23.629, longitude: -46.5105 },
  { nome: "Parque Oratório", latitude: -23.631, longitude: -46.508 },
  { nome: "Parque Represa Billings II", latitude: -23.7568, longitude: -46.4637 },
  { nome: "Parque Represa Billings III", latitude: -23.7719, longitude: -46.466 },
  { nome: "Pinheirinho", latitude: -23.6767, longitude: -46.5402 },
  { nome: "Pólo Petroquímico de Capuava", latitude: -23.6386, longitude: -46.4856 },
  { nome: "Recreio da Borda do Campo", latitude: -23.7323, longitude: -46.4787 },
  { nome: "Santa Maria", latitude: -23.6485, longitude: -46.5512 },
  { nome: "Santa Teresinha", latitude: -23.6455, longitude: -46.5265 },
  { nome: "Silveira", latitude: -23.6675, longitude: -46.5143 },
  { nome: "Sítio dos Teco", latitude: -23.7542, longitude: -46.4601 },
  { nome: "Sítio dos Vianas", latitude: -23.7093, longitude: -46.5156 },
  { nome: "Sítio Taquaral", latitude: -23.7633, longitude: -46.4587 },
  { nome: "Três Divisas", latitude: -23.7258, longitude: -46.4736 },
  { nome: "Utinga", latitude: -23.6255, longitude: -46.53 },
  { nome: "Várzea do Tamanduateí", latitude: -23.6559, longitude: -46.5115 },
  { nome: "Vila Alice", latitude: -23.6627, longitude: -46.5433 },
  { nome: "Vila Alpina", latitude: -23.6521, longitude: -46.5427 },
  { nome: "Vila Alzira", latitude: -23.675, longitude: -46.5215 },
  { nome: "Vila América", latitude: -23.6684, longitude: -46.508 },
  { nome: "Vila Aquilino", latitude: -23.6549, longitude: -46.5521 },
  { nome: "Vila Assunção", latitude: -23.668, longitude: -46.534 },
  { nome: "Vila Bastos", latitude: -23.6535, longitude: -46.524 },
  { nome: "Vila Camilópolis", latitude: -23.6208, longitude: -46.5277 },
  { nome: "Vila Curuçá", latitude: -23.6655, longitude: -46.501 },
  { nome: "Vila Floresta", latitude: -23.6721, longitude: -46.5452 },
  { nome: "Vila Francisco Matarazzo", latitude: -23.6326, longitude: -46.5174 },
  { nome: "Vila Gilda", latitude: -23.6715, longitude: -46.5372 },
  { nome: "Vila Guaraciaba", latitude: -23.6865, longitude: -46.4927 },
  { nome: "Vila Guarani", latitude: -23.6727, longitude: -46.4984 },
  { nome: "Vila Guiomar", latitude: -23.6566, longitude: -46.5443 },
  { nome: "Vila Helena", latitude: -23.6811, longitude: -46.5168 },
  { nome: "Vila Homero Thon", latitude: -23.6671, longitude: -46.5022 },
  { nome: "Vila Humaitá", latitude: -23.6743, longitude: -46.5035 },
  { nome: "Vila João Ramalho", latitude: -23.7121, longitude: -46.5066 },
  { nome: "Vila Junqueira", latitude: -23.6909, longitude: -46.5104 },
  { nome: "Vila Linda", latitude: -23.6867, longitude: -46.5212 },
  { nome: "Vila Lucinda", latitude: -23.6271, longitude: -46.5139 },
  { nome: "Vila Lutécia", latitude: -23.6933, longitude: -46.5026 },
  { nome: "Vila Luzita", latitude: -23.6905, longitude: -46.518 },
  { nome: "Vila Metalúrgica", latitude: -23.6218, longitude: -46.5391 },
  { nome: "Vila Nova", latitude: -23.688, longitude: -46.5245 },
  { nome: "Vila Palmares", latitude: -23.6497, longitude: -46.5604 },
  { nome: "Vila Pires", latitude: -23.66, longitude: -46.552 },
  { nome: "Vila Príncipe de Gales", latitude: -23.6622, longitude: -46.5522 },
  { nome: "Vila Progresso", latitude: -23.6805, longitude: -46.5006 },
  { nome: "Vila Sacadura Cabral", latitude: -23.656, longitude: -46.5566 },
  { nome: "Vila Scarpelli", latitude: -23.6787, longitude: -46.545 },
  { nome: "Vila Suíça", latitude: -23.6967, longitude: -46.5001 },
  { nome: "Vila Tibiriçá", latitude: -23.6898, longitude: -46.5051 },
  { nome: "Vila Valparaíso", latitude: -23.6676, longitude: -46.5473 },
  { nome: "Vila Vitória", latitude: -23.6872, longitude: -46.5095 },
  { nome: "Waisberg I", latitude: -23.7334, longitude: -46.4856 },
  { nome: "Waisberg II", latitude: -23.7463, longitude: -46.4813 },
];
