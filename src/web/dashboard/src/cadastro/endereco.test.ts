import { describe, expect, it } from "vitest";
import { lerViaCep, lugaresDoPhoton, melhorPonto, pontoDoNumero } from "./endereco.ts";

/** Recorte do formato do Photon: a mesma rua em dois bairros, uma casa numerada e um resultado de outra cidade. */
const ponto = (properties: Record<string, string>, coordinates = [-46.535, -23.657]) => ({ properties: { city: "Santo André", ...properties }, geometry: { coordinates } });
const resposta = {
  features: [
    ponto({ type: "street", name: "Rua das Figueiras", district: "Vila Bastos", postcode: "09041-160" }),
    ponto({ type: "street", name: "Rua das Figueiras", district: "Campestre", postcode: "09080-371" }, [-46.547, -23.636]),
    ponto({ type: "street", name: "Rua das Figueiras", district: "Campestre", postcode: "09080-371" }, [-46.546, -23.637]),
    ponto({ type: "house", name: "Escola Modelo", street: "Rua das Figueiras", housenumber: "500", district: "Campestre" }),
    ponto({ type: "street", name: "Rua das Figueiras", city: "Mauá" }),
    ponto({ type: "street", name: "Rua Longe" }, [-46.1, -23.66]),
  ],
};
const lugares = lugaresDoPhoton(resposta);

describe("busca de endereço no cadastro", () => {
  it("fica só com Santo André, sem repetir, e separa o nome do lugar da rua", () => {
    expect(lugares.map((l) => [l.nome, l.bairro, l.numero])).toEqual([["", "Vila Bastos", ""], ["", "Campestre", ""], ["Escola Modelo", "Campestre", "500"]]);
    expect(lugaresDoPhoton(null)).toEqual([]);
  });

  it("aceita só CEP de Santo André", () => {
    expect(lerViaCep({ cep: "09040-040", logradouro: "Rua A", bairro: "Vila Bastos", localidade: "Santo André", uf: "SP" })).toEqual({ cep: "09040-040", logradouro: "Rua A", bairro: "Vila Bastos" });
    expect(lerViaCep({ erro: "true" })).toHaveProperty("erro");
    expect(lerViaCep({ cep: "01001-000", localidade: "São Paulo", uf: "SP" })).toHaveProperty("erro");
  });

  it("escolhe o trecho pelo CEP, depois pelo bairro, e avisa quando não dá para ter certeza", () => {
    const alvo = { logradouro: "Rua das Figueiras", bairro: "Campestre", cep: "09080-371" };
    expect(melhorPonto(lugares, alvo)).toMatchObject({ certo: true, lugar: { bairro: "Campestre" } });
    expect(melhorPonto(lugares, { ...alvo, cep: "09000-000" })).toMatchObject({ certo: true, lugar: { bairro: "Campestre" } });
    expect(melhorPonto(lugares, { ...alvo, cep: "09000-000", bairro: "Centro" })).toMatchObject({ certo: false });
    expect(melhorPonto(lugares, { logradouro: "Rua Outra", bairro: "Centro", cep: "09000-000" })).toBeNull();
  });

  it("só muda o ponto pelo número quando o mapa tem aquele número naquela rua", () => {
    expect(pontoDoNumero(lugares, "rua das figueiras", "500", "Campestre")?.nome).toBe("Escola Modelo");
    expect(pontoDoNumero(lugares, "Rua das Figueiras", "501", "Campestre")).toBeNull();
    expect(pontoDoNumero(lugares, "Rua das Figueiras", "500", "Vila Bastos")).toBeNull();
    expect(pontoDoNumero(lugares, "Rua das Figueiras", "s/n", "")).toBeNull();
  });
});
