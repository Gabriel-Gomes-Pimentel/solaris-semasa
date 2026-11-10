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
  filtrarRefugios,
  formatarNumero,
  horaDe,
  LIMITE_DADO_RECENTE_S,
  ORIENTACAO_NIVEL,
  leituraDesatualizada,
  ordenarPorDistancia,
  posicaoDoAparelho,
  posicaoDoBairro,
  textoFuncionamento,
  ultimoSinalRecente,
  NOME_POSICAO_APARELHO,
} from "./regras.ts";
import { BAIRROS } from "./bairros.ts";
import type { Dispositivo, Leitura, Refugio } from "./tipos.ts";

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

/** Monta um refúgio mínimo para os testes de ordenação e filtro. */
function refugio(id: string, latitude: number, tipo: Refugio["tipo"] = "aberto", funcionamento: Refugio["funcionamento"] = "24h"): Refugio {
  return { id, nome: id, tipo, bairro: "Centro", latitude, longitude: -46.53, funcionamento, leitura: null };
}

describe("ordenarPorDistancia (US-10, CR01 do #70)", () => {
  const posicao = { latitude: -23.66, longitude: -46.53 };
  it("ordena do mais perto para o mais longe sem alterar a lista recebida", () => {
    const lista = [refugio("longe", -23.69), refugio("perto", -23.661), refugio("meio", -23.67)];
    expect(ordenarPorDistancia(lista, posicao).map((r) => r.id)).toEqual(["perto", "meio", "longe"]);
    expect(lista.map((r) => r.id)).toEqual(["longe", "perto", "meio"]);
  });
  it("mantém a ordem original entre refúgios à mesma distância", () => {
    const lista = [refugio("b", -23.67), refugio("a", -23.67), refugio("c", -23.65)];
    expect(ordenarPorDistancia(lista, posicao).map((r) => r.id)).toEqual(["b", "a", "c"]);
  });
});

describe("filtrarRefugios (US-10, CR03 do #70)", () => {
  // 29/10/2026 é quinta-feira, 14:35 em Brasília.
  const lista = [
    refugio("praca", -23.66, "aberto"),
    refugio("biblioteca", -23.66, "fechado", { dias: ["seg", "ter", "qua", "qui", "sex"], abre: "08:00", fecha: "18:00" }),
    refugio("escola", -23.66, "fechado", { dias: ["sab", "dom"], abre: "08:00", fecha: "17:00" }),
  ];
  it("sem filtros devolve todos, na mesma ordem", () => {
    expect(filtrarRefugios(lista, { abertos: false, tipo: null }, AGORA).map((r) => r.id)).toEqual(["praca", "biblioteca", "escola"]);
  });
  it("filtra os abertos agora e o tipo, combinados", () => {
    expect(filtrarRefugios(lista, { abertos: true, tipo: null }, AGORA).map((r) => r.id)).toEqual(["praca", "biblioteca"]);
    expect(filtrarRefugios(lista, { abertos: false, tipo: "fechado" }, AGORA).map((r) => r.id)).toEqual(["biblioteca", "escola"]);
    expect(filtrarRefugios(lista, { abertos: true, tipo: "fechado" }, AGORA).map((r) => r.id)).toEqual(["biblioteca"]);
  });
  it("devolve lista vazia quando nenhum refúgio atende aos filtros", () => {
    expect(filtrarRefugios([lista[2]], { abertos: true, tipo: null }, AGORA)).toEqual([]);
  });
});

describe("posicaoDoBairro (RN18, escolha do bairro do #70)", () => {
  it("acha o bairro pelo nome, sem ligar para acento, maiúscula ou espaço", () => {
    expect(posicaoDoBairro("  vila   assuncao ")).toEqual(BAIRROS.find((b) => b.nome === "Vila Assunção"));
    expect(posicaoDoBairro("CAMILÓPOLIS")?.nome).toBe("Camilópolis");
  });
  it("devolve null para nome vazio ou fora da lista", () => {
    expect(posicaoDoBairro("")).toBeNull();
    expect(posicaoDoBairro("   ")).toBeNull();
    expect(posicaoDoBairro("Copacabana")).toBeNull();
    expect(posicaoDoBairro("Centro", [])).toBeNull();
  });
});

describe("orientações e último sinal (RN04, RN05 e RN17, detalhe do #74)", () => {
  it("RN04: atenção e grave orientam sombra, água ou local fresco; o confortável só diz que pode ficar", () => {
    expect(ORIENTACAO_NIVEL.atencao).toMatch(/água/);
    expect(ORIENTACAO_NIVEL.atencao).toMatch(/sombra/);
    expect(ORIENTACAO_NIVEL.grave).toMatch(/fresco/);
    expect(ORIENTACAO_NIVEL.confortavel).toBe("Pode ficar aqui.");
  });

  it("a leitura de 93 min atrás ainda é último sinal; a de 3 h exatas também; a de 3 h e 1 min é sem dado recente", () => {
    expect(ultimoSinalRecente(leitura(29.4, 41, "2026-10-29T13:02:00-03:00"), AGORA)).toBe(true);
    expect(ultimoSinalRecente(leitura(29.4, 41, "2026-10-29T11:35:00-03:00"), AGORA)).toBe(true);
    expect(ultimoSinalRecente(leitura(29.4, 41, "2026-10-29T11:34:00-03:00"), AGORA)).toBe(false);
    expect(LIMITE_DADO_RECENTE_S).toBe(10800);
  });

  it("sem leitura nunca é recente", () => {
    expect(ultimoSinalRecente(null, AGORA)).toBe(false);
  });
});

describe("posicaoDoAparelho (RN18, localização no aparelho do #72)", () => {
  it("arredonda para três casas (cerca de 100 m) e dá o nome da posição", () => {
    expect(posicaoDoAparelho(-23.654321, -46.531987)).toEqual({
      latitude: -23.654,
      longitude: -46.532,
      nome: NOME_POSICAO_APARELHO,
    });
  });
  it("aceita os extremos e devolve null para coordenada inválida", () => {
    expect(posicaoDoAparelho(90, -180)).toEqual({ latitude: 90, longitude: -180, nome: NOME_POSICAO_APARELHO });
    expect(Object.is(posicaoDoAparelho(-0.0001, 0)?.latitude, -0)).toBe(false);
    expect(posicaoDoAparelho(Number.NaN, -46.53)).toBeNull();
    expect(posicaoDoAparelho(-23.65, Number.POSITIVE_INFINITY)).toBeNull();
    expect(posicaoDoAparelho(90.1, 0)).toBeNull();
    expect(posicaoDoAparelho(0, -180.5)).toBeNull();
  });
});
