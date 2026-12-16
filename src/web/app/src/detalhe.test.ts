/**
 * Testes do detalhe do refúgio no app (card #74, CR01 a CR03): o nível só aparece com dado recente e com
 * conexão, e cada exceção tem o seu texto, sem nível e sem dado técnico (RN05, RN11, RN17, RN20 e RN21).
 */
import { describe, expect, it } from "vitest";
import { AGORA, POSICAO_PADRAO, pontosDeCalor, quandoDe, refugios } from "@solaris/compartilhado";
import { montarDetalhe } from "./detalhe.ts";
import { montarItens } from "./itens.ts";

const itens = montarItens(refugios, { abertos: false, tipo: null }, POSICAO_PADRAO, AGORA);
const de = (nome: string) => itens.find((i) => i.refugio.nome === nome)!;

describe("detalhe com dado atual (CR01, RN02, RN04)", () => {
  it("confortável: temperatura, umidade, hora e a frase 'Pode ficar aqui.'", () => {
    const d = montarDetalhe(de("Sala Fresca Centro"), false, AGORA);
    expect(d).toMatchObject({ situacao: "nivel", nivel: "confortavel", titulo: "Confortável", temperatura: "28,6" });
    expect(d.apoio).toBe("Umidade 52% · às 14:34");
    expect(d.orientacao).toBe("Pode ficar aqui.");
  });

  it("atenção e grave trazem a orientação do nível", () => {
    expect(montarDetalhe(de("Parque Campestre"), false, AGORA)).toMatchObject({ nivel: "atencao", orientacao: "Beba água. Fique na sombra." });
    const grave = montarDetalhe(de("Praça do Carmo"), false, AGORA);
    expect(grave).toMatchObject({ nivel: "grave", temperatura: "32,4" });
    expect(grave.orientacao).toMatch(/fresco/);
  });
});

describe("campo ausente na leitura atual (nunca vira 0)", () => {
  it("umidade ou temperatura sem medida aparecem como '—', não como 0", () => {
    const base = de("Sala Fresca Centro");
    const semUmidade = { ...base, refugio: { ...base.refugio, leitura: { ...base.refugio.leitura!, umidade_pct: null } } };
    const d = montarDetalhe(semUmidade, false, AGORA);
    expect(d.apoio).toBe("Umidade — · às 14:34");
    expect(d.apoio).not.toMatch(/0%/);
  });
});

describe("exceções: nunca aparecem como condição atual (CR02, RN05, RN11, RN17, RN20)", () => {
  it("sem comunicação recente mostra o último sinal e nenhum nível", () => {
    const d = montarDetalhe(de("Centro Esportivo Jardim"), false, AGORA);
    expect(d).toMatchObject({ situacao: "sem_comunicacao", nivel: null, temperatura: null, titulo: "Sem comunicação", apoio: "Último sinal · 13:02" });
  });

  it("leitura de mais de 3 h vira 'Sem dado recente', sem nível", () => {
    const d = montarDetalhe(de("Escola Vila Luzita"), false, AGORA);
    expect(d).toMatchObject({ situacao: "sem_dado_recente", nivel: null, temperatura: null, apoio: "Última leitura · 09:47" });
  });

  it("falha de sensor não mostra temperatura nem nível, e não repete a última leitura", () => {
    const d = montarDetalhe(de("Parque Central"), false, AGORA);
    expect(d).toMatchObject({ situacao: "falha_sensor", nivel: null, temperatura: null, titulo: "Sem leitura válida" });
  });

  it("sem conexão, até o refúgio online vira 'não confirmado', sem nível e sem temperatura", () => {
    const d = montarDetalhe(de("Praça do Carmo"), true, AGORA);
    expect(d).toMatchObject({ situacao: "nao_confirmado", nivel: null, temperatura: null, titulo: "Nível não confirmado" });
    expect(d.apoio).toContain("14:33");
  });

  it("sem conexão, quem já estava sem comunicação continua com o texto do próprio status", () => {
    expect(montarDetalhe(de("Escola Vila Luzita"), true, AGORA).situacao).toBe("sem_dado_recente");
  });
});

describe("sem dado técnico (CR03, RN21)", () => {
  it("nenhum texto do detalhe cita código, chave, bateria, sinal ou firmware, em nenhuma situação", () => {
    for (const item of itens) {
      for (const semConexao of [false, true]) {
        const d = montarDetalhe(item, semConexao, AGORA);
        const texto = [d.titulo, d.apoio, d.orientacao, d.temperatura ?? ""].join(" ");
        expect(texto).not.toMatch(/RC-\d|chave|••|bateria|wi-?fi|firmware|dBm/i);
      }
    }
  });
});

describe("mapa de calor do detalhe (RN05, RN11, RN17)", () => {
  const pontos = pontosDeCalor(itens);

  it("só entram refúgios online, com temperatura atual", () => {
    expect(pontos).toHaveLength(itens.filter((i) => i.status === "online").length);
    pontos.forEach((p) => expect(Number.isFinite(p.t)).toBe(true));
  });

  it("refúgio sem comunicação, sem dado recente ou com falha de sensor fica de fora", () => {
    for (const nome of ["Centro Esportivo Jardim", "Escola Vila Luzita", "Parque Central"]) {
      const { latitude, longitude } = de(nome).refugio;
      expect(pontos.some((p) => p.lat === latitude && p.lng === longitude)).toBe(false);
    }
  });

  it("sem refúgio com leitura atual não há pontos de calor", () => {
    expect(pontosDeCalor([de("Parque Central"), de("Escola Vila Luzita")])).toEqual([]);
  });
});

describe("leitura de outro dia leva a data (card #300)", () => {
  it("no mesmo dia só a hora; no dia seguinte, data e hora", () => {
    const d = montarDetalhe(de("Escola Vila Luzita"), false, AGORA, "2026-10-30T08:00:00-03:00");
    expect(d.apoio).toBe("Última leitura · 29/10, 09:47");
  });

  it("o dia é o de Brasília, não o de UTC", () => {
    expect(quandoDe("2026-10-29T23:00:00Z", "2026-10-30T01:00:00Z")).toBe("20:00");
    expect(quandoDe("2026-10-30T02:00:00Z", "2026-10-30T04:00:00Z")).toBe("29/10, 23:00");
  });
});
