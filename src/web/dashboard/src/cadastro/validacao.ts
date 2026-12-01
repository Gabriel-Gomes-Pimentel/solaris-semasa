/**
 * Cadastro de refúgio e dispositivo (RF011, RF012 e RN07), sem nada de tela: validação e criação dos registros.
 * Cada dispositivo tem um identificador único e se vincula a um único refúgio (RN07). No protótipo, o cadastro grava só
 * nos dados simulados da sessão (ver `../dados/armazem.ts`). A chave do dispositivo nunca existe inteira: só o final mascarado (RN21).
 */
import { BAIRROS } from "@solaris/compartilhado";
import type { Dispositivo, Funcionamento, Refugio, SituacaoDispositivo, TipoRefugio } from "@solaris/compartilhado";

/** Limites do mapa do protótipo: Santo André. Fora disso a coordenada é recusada (erro de digitação ou de sinal). */
export const LIMITES_SANTO_ANDRE = { latMin: -23.8, latMax: -23.6, lonMin: -46.62, lonMax: -46.43 } as const;

export interface FormCadastro {
  nome: string;
  tipo: TipoRefugio | "";
  bairro: string;
  /** A rua ou praça; o número, o complemento e o CEP entram no endereço gravado (ver `enderecoCompleto`). */
  endereco: string;
  numero: string;
  complemento: string;
  cep: string;
  latitude: string;
  longitude: string;
  funcionamento: "24h" | "horario";
  abre: string;
  fecha: string;
  codigo: string;
  descricaoLocal: string;
  intervalo: string;
  situacao: SituacaoDispositivo;
}

export const FORM_VAZIO: FormCadastro = {
  nome: "",
  tipo: "",
  bairro: "",
  endereco: "",
  numero: "",
  complemento: "",
  cep: "",
  latitude: "",
  longitude: "",
  funcionamento: "24h",
  abre: "08:00",
  fecha: "18:00",
  codigo: "",
  descricaoLocal: "",
  intervalo: "60",
  situacao: "ativo",
};

export type Erros = Partial<Record<keyof FormCadastro, string>>;

/** Aceita "-23,6600" e "-23.66"; devolve `null` se não for um número. */
export function lerNumero(texto: string): number | null {
  const limpo = texto.trim().replace(",", ".");
  if (limpo === "") return null;
  const n = Number(limpo);
  return Number.isFinite(n) ? n : null;
}

const simples = (t: string) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").trim().toLowerCase();

/** Como o IBGE e os Correios escrevem um bairro que está na lista com outra grafia. */
const OUTRA_GRAFIA: Record<string, string> = { "santa terezinha": "santa teresinha" };

/** O nome do bairro como está no banco, achado sem diferenciar acentos; "" se não estiver na lista. */
export const bairroDaLista = (nome: string): string => {
  const procurado = OUTRA_GRAFIA[simples(nome)] ?? simples(nome);
  return BAIRROS.find((b) => simples(b.nome) === procurado)?.nome ?? "";
};

/** CEP com 8 dígitos, com ou sem hífen. */
export const ehCep = (texto: string): boolean => /^\s*\d{5}-?\d{3}\s*$/.test(texto);

export const formatarCep = (texto: string): string => texto.replace(/\D/g, "").replace(/^(\d{5})(\d{3})$/, "$1-$2");

/** O endereço como é gravado: "Rua, número, complemento, bairro, CEP 00000-000". */
export function enderecoCompleto(f: FormCadastro): string {
  const partes = [f.endereco, f.numero, f.complemento, f.bairro, f.cep.trim() && `CEP ${formatarCep(f.cep)}`];
  return partes.map((p) => p.trim()).filter(Boolean).join(", ");
}

/** Valida o formulário. Devolve um objeto vazio quando está tudo certo. */
export function validarCadastro(f: FormCadastro, refugiosExistentes: Refugio[], dispositivosExistentes: Dispositivo[]): Erros {
  const erros: Erros = {};
  const nome = f.nome.trim();
  if (nome.length < 2) erros.nome = "Informe o nome do refúgio.";
  else if (nome.length > 80) erros.nome = "O nome pode ter até 80 caracteres.";
  else if (refugiosExistentes.some((r) => simples(r.nome) === simples(nome))) erros.nome = "Já existe um refúgio com esse nome.";

  if (f.tipo === "") erros.tipo = "Escolha o tipo do refúgio.";
  if (!bairroDaLista(f.bairro)) erros.bairro = "Escolha o bairro na lista.";
  if (f.endereco.trim() === "") erros.endereco = "Informe a rua ou praça.";
  if (f.numero.trim() === "") erros.numero = "Informe o número, ou s/n.";
  if (f.cep.trim() !== "" && !ehCep(f.cep)) erros.cep = "O CEP tem 8 dígitos.";

  const lat = lerNumero(f.latitude);
  const lon = lerNumero(f.longitude);
  if (lat === null) erros.latitude = "Informe a latitude, como -23,6600.";
  else if (lat < LIMITES_SANTO_ANDRE.latMin || lat > LIMITES_SANTO_ANDRE.latMax) erros.latitude = "A latitude está fora de Santo André (entre -23,80 e -23,60).";
  if (lon === null) erros.longitude = "Informe a longitude, como -46,5300.";
  else if (lon < LIMITES_SANTO_ANDRE.lonMin || lon > LIMITES_SANTO_ANDRE.lonMax) erros.longitude = "A longitude está fora de Santo André (entre -46,62 e -46,43).";

  if (f.funcionamento === "horario" && f.abre >= f.fecha) erros.fecha = "O horário de fechamento precisa ser depois do de abertura.";

  const codigo = f.codigo.trim().toUpperCase();
  if (!/^RC-\d{2}$/.test(codigo)) erros.codigo = "Use o formato RC-00, com dois dígitos (ex.: RC-15).";
  else {
    const existente = dispositivosExistentes.find((d) => d.id === codigo);
    if (existente) {
      const dono = refugiosExistentes.find((r) => r.id === existente.refugio_id);
      erros.codigo = `${codigo} já está vinculado a ${dono?.nome ?? "outro refúgio"}. Um dispositivo só pode ter um refúgio.`;
    }
  }
  if (f.descricaoLocal.trim() === "") erros.descricaoLocal = "Descreva onde o dispositivo será instalado.";
  const intervalo = lerNumero(f.intervalo);
  if (intervalo === null || !Number.isInteger(intervalo) || intervalo < 10 || intervalo > 3600) erros.intervalo = "Use um número inteiro de segundos entre 10 e 3600.";
  return erros;
}

/** Próximo identificador de refúgio (`refugio-015`, depois do maior que já existe). */
export function proximoIdDeRefugio(existentes: Refugio[]): string {
  const maior = Math.max(0, ...existentes.map((r) => Number(r.id.replace("refugio-", "")) || 0));
  return `refugio-${String(maior + 1).padStart(3, "0")}`;
}

/** Cria o refúgio e o dispositivo vinculado a ele. O refúgio novo ainda não tem leitura (`leitura: null`). */
export function criarRegistros(f: FormCadastro, refugiosExistentes: Refugio[], sorteio: () => number = Math.random): { refugio: Refugio; dispositivo: Dispositivo } {
  const id = proximoIdDeRefugio(refugiosExistentes);
  const funcionamento: Funcionamento = f.funcionamento === "24h" ? "24h" : { dias: ["seg", "ter", "qua", "qui", "sex", "sab", "dom"], abre: f.abre, fecha: f.fecha };
  const refugio: Refugio = {
    id,
    nome: f.nome.trim(),
    tipo: f.tipo as TipoRefugio,
    bairro: f.bairro.trim(),
    latitude: lerNumero(f.latitude)!,
    longitude: lerNumero(f.longitude)!,
    funcionamento,
    endereco: enderecoCompleto(f),
    responsavel: "Equipe de gestão ambiental",
    comodidades: [],
    leitura: null,
  };
  const dispositivo: Dispositivo = {
    id: f.codigo.trim().toUpperCase(),
    refugio_id: id,
    nome: `Dispositivo ${f.codigo.trim().toUpperCase()}`,
    localizacao_descritiva: f.descricaoLocal.trim(),
    situacao: f.situacao,
    intervalo_envio_s: lerNumero(f.intervalo)!,
    bateria_pct: null,
    sinal_wifi_dbm: null,
    firmware: "1.0.2",
    proxima_manutencao: "2027-01-31",
    chave_final: novaChaveMascarada(sorteio),
  };
  return { refugio, dispositivo };
}

/** Final mascarado de uma chave nova, como `•••• 4F2A`: a chave inteira não existe nos dados (RN21). */
export function novaChaveMascarada(sorteio: () => number = Math.random): string {
  const final = Array.from({ length: 4 }, () => "0123456789ABCDEF"[Math.floor(sorteio() * 16)]).join("");
  return `•••• ${final}`;
}
