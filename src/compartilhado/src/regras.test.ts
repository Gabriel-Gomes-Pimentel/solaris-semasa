/**
 * Testes das regras compartilhadas: nível (RN02), leitura desatualizada (RN05), status (RN11),
 * distância e funcionamento. Rodam com `npm test` (na raiz).
 */
import { describe, expect, it } from "vitest";
import { AGORA } from "./agora.ts";
import {
  abertoAgora,
  calcularNivel,
  calcularStatus,
  distanciaKm,
  formatarNumero,
  horaDe,
  leituraDesatualizada,
  textoFuncionamento,
} from "./regras.ts";
import type { Dispositivo, Leitura } from "./tipos.ts";

/** Monta uma leitura válida para os testes. */
function leitura(t: number | null, u: number | null, coletada = "2026-10-29T14:34:00-03:00", estado: Leitura["estado_operacional"] = "em_operacao"): Leitura {
  return { temperatura_c: t, umidade_pct: u, coletada_em: coletada, estado_operacional: estado };
}

const dispositivo: Dispositivo = {
  id: "RC-99",
  refugio_id: "refugio-099",
  nome: "Dispositivo de teste",
  localizacao_descritiva: "Poste",
  situacao: "ativo",
  intervalo_envio_s: 60,
  bateria_pct: 80,
  sinal_wifi_dbm: -60,
  firmware: "1.0.2",
  proxima_manutencao: "2026-12-01",
  chave_final: "•••• 0000",
};

describe("calcularNivel (RN02)", () => {
  it("é grave com temperatura a partir de 32 °C", () => {
    expect(calcularNivel(leitura(32, 60))).toBe("grave");
    expect(calcularNivel(leitura(33.1, 41))).toBe("grave");
  });
  it("é grave com umidade abaixo de 30%, mesmo com temperatura baixa", () => {
    expect(calcularNivel(leitura(25, 29))).toBe("grave");
  });
  it("é atenção a partir de 29 °C ou com umidade abaixo de 40%", () => {
    expect(calcularNivel(leitura(29, 60))).toBe("atencao");
    expect(calcularNivel(leitura(28.7, 37))).toBe("atencao");
  });
  it("é confortável nos demais casos", () => {
    expect(calcularNivel(leitura(28.6, 52))).toBe("confortavel");
    expect(calcularNivel(leitura(28.9, 40))).toBe("confortavel");
  });
  it("não calcula nível com falha de sensor, valores nulos ou sem leitura", () => {
    expect(calcularNivel(leitura(null, null, undefined, "falha_sensor"))).toBeNull();
    expect(calcularNivel(leitura(null, 50))).toBeNull();
    expect(calcularNivel(null)).toBeNull();
  });
});

describe("leituraDesatualizada (RN05)", () => {
  it("com 60 s de intervalo, até 120 s ainda é atual (exatamente duas vezes não passa do limite)", () => {
    expect(leituraDesatualizada(leitura(30, 40, "2026-10-29T14:33:00-03:00"), 60, AGORA)).toBe(false);
  });
  it("passou de 120 s: desatualizada", () => {
    expect(leituraDesatualizada(leitura(30, 40, "2026-10-29T14:32:59-03:00"), 60, AGORA)).toBe(true);
    expect(leituraDesatualizada(leitura(30, 40, "2026-10-29T13:02:00-03:00"), 60, AGORA)).toBe(true);
  });
  it("sem leitura conta como desatualizada", () => {
    expect(leituraDesatualizada(null, 60, AGORA)).toBe(true);
  });
  it("o limite acompanha o intervalo configurado", () => {
    expect(leituraDesatualizada(leitura(30, 40, "2026-10-29T14:30:00-03:00"), 300, AGORA)).toBe(false);
  });
});

describe("calcularStatus (RN11)", () => {
  it("online: mensagem recente e operação normal", () => {
    expect(calcularStatus(leitura(28, 50), dispositivo, AGORA)).toBe("online");
  });
  it("falha de sensor: mensagem recente que informa falha", () => {
    expect(calcularStatus(leitura(null, null, "2026-10-29T14:34:00-03:00", "falha_sensor"), dispositivo, AGORA)).toBe("falha_sensor");
  });
  it("sem comunicação: passou de duas vezes o intervalo", () => {
    expect(calcularStatus(leitura(28, 50, "2026-10-29T13:02:00-03:00"), dispositivo, AGORA)).toBe("sem_comunicacao");
  });
  it("sem comunicação prevalece sobre a falha antiga: leitura velha de falha não é falha atual", () => {
    expect(calcularStatus(leitura(null, null, "2026-10-29T13:00:00-03:00", "falha_sensor"), dispositivo, AGORA)).toBe("sem_comunicacao");
  });
  it("sem leitura nenhuma: sem comunicação", () => {
    expect(calcularStatus(null, dispositivo, AGORA)).toBe("sem_comunicacao");
  });
});

describe("distanciaKm", () => {
  it("é zero entre pontos iguais", () => {
    expect(distanciaKm({ latitude: -23.66, longitude: -46.53 }, { latitude: -23.66, longitude: -46.53 })).toBe(0);
  });
  it("calcula cerca de 1,1 km para 0,01 grau de latitude", () => {
    expect(distanciaKm({ latitude: -23.66, longitude: -46.53 }, { latitude: -23.67, longitude: -46.53 })).toBe(1.1);
  });
});

describe("abertoAgora e textos", () => {
  // 29/10/2026 é quinta-feira, 14:35 em Brasília.
  it("24h está sempre aberto", () => {
    expect(abertoAgora("24h", AGORA)).toBe(true);
  });
  it("dentro do dia e da hora está aberto", () => {
    expect(abertoAgora({ dias: ["seg", "ter", "qua", "qui", "sex"], abre: "08:00", fecha: "18:00" }, AGORA)).toBe(true);
  });
  it("fora do horário ou do dia está fechado", () => {
    expect(abertoAgora({ dias: ["qui"], abre: "08:00", fecha: "14:00" }, AGORA)).toBe(false);
    expect(abertoAgora({ dias: ["sab", "dom"], abre: "08:00", fecha: "17:00" }, AGORA)).toBe(false);
  });
  it("formata números com vírgula e casas fixas", () => {
    expect(formatarNumero(32)).toBe("32,0");
    expect(formatarNumero(28.6)).toBe("28,6");
    expect(formatarNumero(1, 1)).toBe("1,0");
  });
  it("formata hora e funcionamento", () => {
    expect(horaDe("2026-10-29T14:34:00-03:00")).toBe("14:34");
    expect(textoFuncionamento("24h")).toBe("24h");
    expect(textoFuncionamento({ dias: ["seg", "ter", "qua"], abre: "09:00", fecha: "17:00" })).toBe("seg–qua, 09:00–17:00");
  });
});
