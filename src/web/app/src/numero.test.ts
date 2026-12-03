import { describe, expect, it } from "vitest";
import { parcial } from "./componentes/NumeroSubindo.tsx";

describe("temperatura contando no detalhe (card #278)", () => {
  it("termina exatamente no valor lido, com a mesma casa decimal, e nunca passa dele", () => {
    expect(parcial("24,2", 1)).toBe("24,2");
    expect(parcial("24,2", 0)).toBe("16,9");
    expect(Number(parcial("24,2", 0.5).replace(",", "."))).toBeLessThan(24.2);
    expect(parcial("—", 0.5)).toBe("—");
  });
});
