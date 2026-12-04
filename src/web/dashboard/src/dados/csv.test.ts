import { describe, expect, it } from "vitest";
import { montarCsv } from "./csv.ts";

describe("CSV", () => {
  it("neutraliza fórmula, mantém número negativo e dobra as aspas", () => {
    expect(montarCsv([["=1+1", "-0,4", "-x", 'a "b"']])).toBe('"\'=1+1";"-0,4";"\'-x";"a ""b"""');
  });
});
