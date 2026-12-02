import { describe, expect, it } from "vitest";
import type { Refugio, StatusDispositivo } from "@solaris/compartilhado";
import { foto, quaisMudaram, textoAtualizacao } from "./atualizacao.ts";

const refugio = (id: string, temperatura: number, hora = "14:00") =>
  ({ id, leitura: { temperatura_c: temperatura, umidade_pct: 50, coletada_em: hora } }) as Refugio;
const online = new Map<string, StatusDispositivo>([["a", "online"], ["b", "online"]]);

describe("atualização do app (card #278)", () => {
  it("destaca só o refúgio cuja situação ou medida mudou; só a hora nova não conta", () => {
    const antes = foto([refugio("a", 24), refugio("b", 30)], online);
    const depois = foto([refugio("a", 24, "14:01"), refugio("b", 31), refugio("c", 20)], online);
    expect([...quaisMudaram(antes, depois)]).toEqual(["b"]); // o "c" é novo, não "mudou"
    expect([...quaisMudaram(antes, foto([refugio("a", 24)], new Map([["a", "sem_comunicacao"]])))]).toEqual(["a"]);
  });

  it("CA02: sem leitura boa, não diz que está atualizado", () => {
    expect(textoAtualizacao("14:05", true)).toBe("Atualizado 14:05");
    expect(textoAtualizacao("14:05", false)).toBe("Dado das 14:05, não confirmado");
  });
});
