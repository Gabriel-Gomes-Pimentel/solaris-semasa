import { describe, expect, it } from "vitest";
import { montarAlertas } from "./logica.ts";

const chamado = (id: number, dispositivo_id: string, encerrado_em: string | null) => ({
  id, dispositivo_id, encerrado_em, componente: "Módulo Wi-Fi", diagnostico: "Alerta automático: sem comunicação", aberto_em: "2026-12-02T16:00:00Z",
});

describe("alertas do sino", () => {
  it("junta o refúgio, marca o que a pessoa leu e o que já foi resolvido, e esconde os simulados", () => {
    const lista = montarAlertas(
      [chamado(20, "RC-90", null), chamado(19, "RC-90", "2026-12-02T17:00:00Z"), chamado(11, "RC-01", null)],
      [{ chamado_id: 19 }],
      [{ id: "RC-90", refugio_id: "refugio-090" }],
      [{ id: "refugio-090", nome: "Bancada" }],
    );
    expect(lista.map((a) => [a.id, a.refugio, a.lido, a.resolvido, a.texto])).toEqual([
      [20, "Bancada", false, false, "Sem comunicação"],
      [19, "Bancada", true, true, "Sem comunicação"],
    ]);
  });
});
