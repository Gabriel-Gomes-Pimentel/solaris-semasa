/**
 * Busca de endereço do cadastro: o CEP vem do ViaCEP; as sugestões e as coordenadas, do Photon (dados do OpenStreetMap, que permite
 * buscar enquanto se digita). Só o endereço do refúgio sai daqui, nunca dado de pessoa. Se um serviço falhar, a pessoa preenche à mão.
 * shortcut: são serviços públicos e gratuitos, sem garantia (o Photon limita uso intenso); com uso de produção, hospedar o Photon ou contratar um.
 */
import { ehCep, formatarCep, lerNumero, LIMITES_SANTO_ANDRE } from "./validacao.ts";

export interface Lugar {
  /** Nome do lugar (praça, escola…), quando é diferente da rua. */
  nome: string;
  logradouro: string;
  numero: string;
  /** Como o serviço escreve; pode não estar na lista do banco. */
  bairro: string;
  cep: string;
  latitude: number;
  longitude: number;
}

export type EnderecoDoCep = Pick<Lugar, "logradouro" | "bairro" | "cep">;

const simples = (t: string) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").trim().toLowerCase();
const texto = (v: unknown) => (typeof v === "string" ? v : "");

/** Os resultados do Photon que ficam em Santo André, sem repetições. */
export function lugaresDoPhoton(resposta: unknown): Lugar[] {
  const itens = (resposta as { features?: { properties?: Record<string, unknown>; geometry?: { coordinates?: number[] } }[] } | null)?.features ?? [];
  const achados = new Map<string, Lugar>();
  for (const item of itens) {
    const p = item.properties ?? {};
    const [longitude, latitude] = item.geometry?.coordinates ?? [];
    if (p.city !== "Santo André" || latitude === undefined || longitude === undefined) continue;
    const l = LIMITES_SANTO_ANDRE;
    if (latitude < l.latMin || latitude > l.latMax || longitude < l.lonMin || longitude > l.lonMax) continue;
    const logradouro = p.type === "street" ? texto(p.name) : texto(p.street) || texto(p.name);
    if (!logradouro) continue;
    const lugar = {
      nome: texto(p.name) === logradouro ? "" : texto(p.name),
      logradouro, numero: texto(p.housenumber), bairro: texto(p.district) || texto(p.locality), cep: texto(p.postcode), latitude, longitude,
    };
    const chave = [lugar.nome, logradouro, lugar.numero, lugar.bairro, lugar.cep].join("|");
    if (!achados.has(chave)) achados.set(chave, lugar);
  }
  return [...achados.values()];
}

/** A resposta do ViaCEP para um CEP, aceitando só Santo André. */
export function lerViaCep(resposta: unknown): EnderecoDoCep | { erro: string } {
  const r = (resposta ?? {}) as Record<string, unknown>;
  if (r.erro || !r.cep) return { erro: "CEP não encontrado." };
  if (r.localidade !== "Santo André" || r.uf !== "SP") return { erro: `Esse CEP é de ${texto(r.localidade)}/${texto(r.uf)}: os refúgios ficam em Santo André.` };
  return { logradouro: texto(r.logradouro), bairro: texto(r.bairro), cep: texto(r.cep) };
}

/**
 * O ponto no mapa para o endereço de um CEP. A mesma rua pode existir em vários bairros: vale o trecho com o mesmo CEP, senão o do
 * mesmo bairro. `certo` = falso quando sobrou a dúvida e a pessoa precisa conferir o pino.
 */
export function melhorPonto(lugares: Lugar[], alvo: EnderecoDoCep): { lugar: Lugar; certo: boolean } | null {
  const porCep = lugares.find((l) => l.cep && formatarCep(l.cep) === formatarCep(alvo.cep));
  if (porCep) return { lugar: porCep, certo: true };
  const daRua = lugares.filter((l) => simples(l.logradouro) === simples(alvo.logradouro));
  const doBairro = daRua.find((l) => simples(l.bairro) === simples(alvo.bairro));
  if (doBairro) return { lugar: doBairro, certo: true };
  return daRua[0] ? { lugar: daRua[0], certo: false } : null;
}

/** O número que a rua tem no mapa (a maioria não tem): `null` quando não há esse número. */
export function pontoDoNumero(lugares: Lugar[], logradouro: string, numero: string, bairro: string): Lugar | null {
  const n = lerNumero(numero);
  if (n === null) return null;
  return lugares.find((l) => lerNumero(l.numero) === n && simples(l.logradouro) === simples(logradouro) && (!bairro || !l.bairro || simples(l.bairro) === simples(bairro))) ?? null;
}

async function pedir(url: string, sinal: AbortSignal): Promise<unknown> {
  const r = await fetch(url, { signal: AbortSignal.any([sinal, AbortSignal.timeout(8000)]) });
  if (!r.ok) throw new Error("serviço de endereço indisponível");
  return r.json();
}

/** Sugestões do mapa para o texto digitado, só em Santo André. */
export async function procurarNoMapa(busca: string, sinal: AbortSignal): Promise<Lugar[]> {
  const l = LIMITES_SANTO_ANDRE;
  const parametros = new URLSearchParams({ q: busca, limit: "15", bbox: `${l.lonMin},${l.latMin},${l.lonMax},${l.latMax}`, lat: "-23.66", lon: "-46.53" });
  return lugaresDoPhoton(await pedir(`https://photon.komoot.io/api/?${parametros}`, sinal));
}

export async function consultarCep(cep: string, sinal: AbortSignal): Promise<EnderecoDoCep | { erro: string }> {
  if (!ehCep(cep)) return { erro: "O CEP tem 8 dígitos." };
  return lerViaCep(await pedir(`https://viacep.com.br/ws/${cep.replace(/\D/g, "")}/json/`, sinal));
}
