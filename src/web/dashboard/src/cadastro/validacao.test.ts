import { afterEach, describe, expect, it } from "vitest";
import { dispositivos, refugios } from "@solaris/compartilhado";
import { chaveRevogada, registrarCadastro, restaurar, revogarChave, rotacionarChave } from "../dados/armazem.ts";
import { FORM_VAZIO, criarRegistros, enderecoCompleto, lerNumero, novaChaveMascarada, proximoIdDeRefugio, validarCadastro, type FormCadastro } from "./validacao.ts";

const valido: FormCadastro = {
  ...FORM_VAZIO,
  nome: "Praça da Matriz",
  tipo: "aberto",
  bairro: "Centro",
  endereco: "R. Cel. Oliveira Lima",
  numero: "s/n",
  latitude: "-23,6600",
  longitude: "-46,5300",
  codigo: "RC-15",
  descricaoLocal: "Poste ao lado do banco, na praça",
};
const erros = (f: Partial<FormCadastro>) => validarCadastro({ ...valido, ...f }, refugios, dispositivos);

describe("validação do cadastro", () => {
  it("aceita um cadastro completo", () => {
    expect(erros({})).toEqual({});
  });

  it("recusa campos obrigatórios vazios", () => {
    const e = validarCadastro(FORM_VAZIO, refugios, dispositivos);
    for (const campo of ["nome", "tipo", "bairro", "endereco", "numero", "latitude", "longitude", "codigo", "descricaoLocal"]) expect(e).toHaveProperty(campo);
  });

  it("CR02: não deixa repetir o identificador, e diz a quem ele já está vinculado (RN07)", () => {
    expect(erros({ codigo: "RC-03" }).codigo).toBe("RC-03 já está vinculado a Sala Fresca Centro. Um dispositivo só pode ter um refúgio.");
    expect(erros({ codigo: "rc-03" }).codigo).toMatch(/já está vinculado/); // minúsculas contam como o mesmo
  });

  it("exige o formato RC-00", () => {
    for (const ruim of ["RC-1", "RC-100", "XX-15", "15", "RC15"]) expect(erros({ codigo: ruim }).codigo).toMatch(/formato/);
  });

  it("recusa nome repetido, sem depender de acento nem de caixa", () => {
    expect(erros({ nome: "praca do carmo" }).nome).toMatch(/Já existe/);
  });

  it("recusa coordenadas inválidas ou fora de Santo André, e aceita vírgula decimal", () => {
    expect(erros({ latitude: "abc" }).latitude).toBeDefined();
    expect(erros({ latitude: "23,66" }).latitude).toMatch(/fora de Santo André/); // sinal esquecido
    expect(erros({ longitude: "-40" }).longitude).toMatch(/fora de Santo André/);
    expect(erros({ latitude: "-23.66", longitude: "-46.53" })).toEqual({});
    expect(lerNumero("-23,6600")).toBe(-23.66);
    expect(lerNumero("")).toBeNull();
  });

  it("só aceita bairro da lista (o banco recusa os outros) e CEP de 8 dígitos", () => {
    expect(erros({ bairro: "vila bastos" })).toEqual({});
    expect(erros({ bairro: "Vila Guiomar" })).toEqual({}); // bairro do IBGE
    expect(erros({ bairro: "Santa Terezinha" })).toEqual({}); // a outra grafia de Santa Teresinha
    expect(erros({ bairro: "Paranapiacaba" }).bairro).toMatch(/lista/); // fora dos limites aceitos (RN29)
    expect(erros({ cep: "0904" }).cep).toBeDefined();
    expect(erros({ cep: "09040040" })).toEqual({});
  });

  it("monta o endereço gravado com o que foi preenchido", () => {
    expect(enderecoCompleto(valido)).toBe("R. Cel. Oliveira Lima, s/n, Centro");
    expect(enderecoCompleto({ ...valido, numero: " 120 ", complemento: "Sala 2", cep: "09010000" })).toBe("R. Cel. Oliveira Lima, 120, Sala 2, Centro, CEP 09010-000");
  });

  it("confere o horário e o intervalo de envio", () => {
    expect(erros({ funcionamento: "horario", abre: "18:00", fecha: "08:00" }).fecha).toBeDefined();
    expect(erros({ funcionamento: "horario", abre: "08:00", fecha: "18:00" })).toEqual({});
    for (const ruim of ["5", "4000", "60,5", "x"]) expect(erros({ intervalo: ruim }).intervalo).toBeDefined();
  });
});

describe("criação dos registros", () => {
  it("cria o refúgio novo e o dispositivo vinculado a ele, sem leitura ainda", () => {
    const { refugio, dispositivo } = criarRegistros(valido, refugios, () => 0.5);
    expect(refugio.id).toBe("refugio-015");
    expect(dispositivo.refugio_id).toBe(refugio.id);
    expect(dispositivo.id).toBe("RC-15");
    expect(refugio.leitura).toBeNull();
    expect(refugio.latitude).toBe(-23.66);
    expect(proximoIdDeRefugio([])).toBe("refugio-001");
  });

  it("CR03: a chave só existe como final mascarado de quatro caracteres", () => {
    const { dispositivo } = criarRegistros(valido, refugios);
    expect(dispositivo.chave_final).toMatch(/^•••• [0-9A-F]{4}$/);
    expect(novaChaveMascarada()).toMatch(/^•••• [0-9A-F]{4}$/);
  });
});

describe("dados da sessão", () => {
  const guardado: Record<string, string> = {};
  const falso = { getItem: (k: string) => guardado[k] ?? null, setItem: (k: string, v: string) => void (guardado[k] = v) };
  afterEach(() => {
    // desfaz o que o teste colocou nas listas compartilhadas
    const i = refugios.findIndex((r) => r.id === "refugio-015");
    if (i >= 0) refugios.splice(i, 1);
    const j = dispositivos.findIndex((d) => d.id === "RC-15");
    if (j >= 0) dispositivos.splice(j, 1);
  });

  it("CR04: o refúgio cadastrado entra nas listas e volta depois de recarregar a aba", () => {
    registrarCadastro(criarRegistros(valido, refugios), falso);
    expect(refugios.some((r) => r.id === "refugio-015")).toBe(true);
    expect(dispositivos.some((d) => d.id === "RC-15")).toBe(true);
    // "recarregar": as listas voltam ao que eram e a sessão repõe o cadastro, uma vez só
    refugios.pop();
    dispositivos.pop();
    restaurar(falso);
    restaurar(falso);
    expect(refugios.filter((r) => r.id === "refugio-015")).toHaveLength(1);
  });

  it("rotaciona e revoga a chave, sempre só com o final mascarado", () => {
    const antes = dispositivos.find((d) => d.id === "RC-01")!.chave_final;
    const nova = rotacionarChave("RC-01", falso, () => 0.9);
    expect(nova).toMatch(/^•••• [0-9A-F]{4}$/);
    revogarChave("RC-01", falso);
    expect(chaveRevogada("RC-01", falso)).toBe(true);
    expect(rotacionarChave("RC-01", falso, () => 0.1)).not.toBeNull();
    expect(chaveRevogada("RC-01", falso)).toBe(false); // a chave nova volta a valer
    dispositivos.find((d) => d.id === "RC-01")!.chave_final = antes;
  });
});
