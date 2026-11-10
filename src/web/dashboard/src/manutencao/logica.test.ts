import { describe, expect, it } from "vitest";
import { exportarCsv, linhasDeManutencao, resumirManutencao } from "./logica.ts";

const linhas = linhasDeManutencao();
const por = (id: string) => linhas.find((l) => l.chamado.id === id)!;

describe("manutenção", () => {
  it("traz os cinco chamados, cada um ligado ao seu dispositivo", () => {
    expect(linhas.map((l) => l.chamado.id).sort()).toEqual(["#11", "#12", "#13", "#14", "#15"]);
    linhas.forEach((l) => expect(l.dispositivo.dispositivo.id).toBe(l.chamado.dispositivo_id));
  });

  it("calcula a prioridade: alta para falha e sem comunicação, média para bateria baixa, baixa para o resto", () => {
    expect(por("#14").prioridade).toBe("alta"); // falha de sensor (RC-10)
    expect(por("#13").prioridade).toBe("alta"); // sem comunicação (RC-05)
    expect(por("#12").prioridade).toBe("media"); // bateria em 18% (RC-02)
    expect(por("#11").prioridade).toBe("baixa"); // manutenção programada (RC-09)
    expect(por("#15").prioridade).toBe("baixa"); // aberto pela gestão (RC-01)
  });

  it("ordena da prioridade mais alta para a mais baixa", () => {
    const pesos = linhas.map((l) => ({ alta: 0, media: 1, baixa: 2 })[l.prioridade]);
    expect([...pesos].sort((a, b) => a - b)).toEqual(pesos);
  });

  it("descreve a situação do chamado e resume", () => {
    expect(por("#11").situacao).toBe("Em manutenção");
    expect(por("#13").situacao).toBe("Aberto, sem responsável");
    expect(resumirManutencao(linhas)).toMatchObject({ abertos: 5, semResponsavel: 4, semPrazo: 1, atrasados: 0, altaPrioridade: 2 });
  });
});

describe("exportação em CSV", () => {
  const csv = exportarCsv(linhas);

  it("tem cabeçalho e uma linha por chamado, com as aspas certas", () => {
    const partes = csv.split("\r\n");
    expect(partes).toHaveLength(6);
    expect(partes[0]).toContain('"Prioridade"');
    expect(csv).toContain('"Sem responsável"');
  });

  it("nunca leva a chave do dispositivo (RN21)", () => {
    expect(csv).not.toContain("••••");
    expect(csv.toLowerCase()).not.toContain("chave");
  });
});
