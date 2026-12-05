import { describe, expect, it } from "vitest";
import { contar, diagnosticosDe, falhaDesde, filtrarDispositivos, sinalDe, todasAsLinhasDeDispositivos } from "./logica.ts";

const linhas = todasAsLinhasDeDispositivos();
const codigos = (l: typeof linhas) => l.map((x) => x.dispositivo.id);

describe("lista de dispositivos", () => {
  it("traz os 14 dispositivos, cada um ligado ao seu refúgio", () => {
    expect(linhas).toHaveLength(14);
    linhas.forEach((l) => expect(l.refugio.id).toBe(l.dispositivo.refugio_id));
  });

  it("CR01: conta por status sem tratar a manutenção como problema de comunicação (RN11)", () => {
    const c = contar(linhas);
    expect(c).toMatchObject({ total: 14, online: 10, falhaSensor: 1, semComunicacao: 2, emManutencao: 1, bateriaBaixa: 1, enviando: 11, comProblema: 3 });
  });

  it("CR01: coloca primeiro os que têm falha ou estão sem comunicação, depois a manutenção e a bateria baixa", () => {
    expect(linhas.slice(0, 3).every((l) => l.comProblema)).toBe(true);
    expect(codigos(linhas.slice(0, 3)).sort()).toEqual(["RC-05", "RC-10", "RC-11"]);
    expect(linhas[3]!.dispositivo.id).toBe("RC-09"); // em manutenção
    expect(linhas[4]!.dispositivo.id).toBe("RC-02"); // bateria em 18%
  });

  it("filtra por problema e por manutenção, e busca por refúgio ou código sem depender de acento", () => {
    expect(filtrarDispositivos(linhas, "problema", "")).toHaveLength(3);
    expect(codigos(filtrarDispositivos(linhas, "manutencao", ""))).toEqual(["RC-09"]);
    expect(codigos(filtrarDispositivos(linhas, "todos", "rc-04"))).toEqual(["RC-04"]);
    expect(filtrarDispositivos(linhas, "todos", "praca").length).toBeGreaterThan(0);
    expect(filtrarDispositivos(linhas, "problema", "utinga")).toHaveLength(0);
  });
});

describe("sinal e sensores", () => {
  it("classifica o sinal Wi-Fi pelos limites", () => {
    expect(sinalDe(-67)).toBe("Bom");
    expect(sinalDe(-68)).toBe("Regular");
    expect(sinalDe(-75)).toBe("Regular");
    expect(sinalDe(-76)).toBe("Fraco");
    expect(sinalDe(null)).toBe("Sem sinal");
  });

  it("mostra uma falha do AHT10 com a comunicação ativa", () => {
    const rc10 = linhas.find((l) => l.dispositivo.id === "RC-10")!;
    const [aht10, comunicacao] = diagnosticosDe(rc10);
    expect(aht10).toMatchObject({ nome: "Sensor de temperatura e umidade (AHT10)", tom: "falha_sensor" });
    expect(comunicacao).toMatchObject({ tom: "online", estado: "Recebendo mensagens" });
    expect(diagnosticosDe(linhas.find((l) => l.dispositivo.id === "RC-01")!).every((d) => d.tom === "online")).toBe(true);
  });
});

describe("diagnóstico de comunicação", () => {
  const rc01 = linhas.find((l) => l.dispositivo.id === "RC-01")!;
  it("reconhece as mensagens quando a intensidade do Wi-Fi não foi informada", () => {
    const dispositivo = { ...rc01.dispositivo, sinal_wifi_dbm: null };
    const [, comunicacao] = diagnosticosDe({ ...rc01, dispositivo });
    expect(comunicacao).toMatchObject({ tom: "online", detalhe: "Intensidade Wi-Fi não informada" });
  });
  it("mostra sensor indisponível quando deixa de receber mensagens", () => {
    const rc05 = linhas.find((l) => l.dispositivo.id === "RC-05")!;
    const [aht10, comunicacao] = diagnosticosDe(rc05);
    expect(aht10).toMatchObject({ tom: "sem_comunicacao", detalhe: "Sem leitura recente" });
    expect(comunicacao).toMatchObject({ tom: "sem_comunicacao", detalhe: "Sem mensagens recentes" });
  });
});

describe("falha de sensor atual", () => {
  it("diz desde quando a falha dura (primeira leitura sem valor da sequência) e é nulo sem falha", () => {
    expect(falhaDesde("refugio-010")).toBe("2026-10-29T13:52:00-03:00");
    expect(falhaDesde("refugio-001")).toBeNull(); // a falha de 25/10 já passou
    expect(falhaDesde("refugio-999")).toBeNull();
  });
});
