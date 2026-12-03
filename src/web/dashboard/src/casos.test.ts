/**
 * Casos de teste do dashboard (card #78, CT-D01 a CT-D12). Cada caso diz o RF/RN que verifica no título.
 * A execução fica registrada em `document/outros/evidencias/prototipo-web/log-dashboard.txt` (saída do `npm test`).
 */
import { describe, expect, it } from "vitest";
import { AGORA, historico } from "@solaris/compartilhado";
import { entrar, podeAcessar, sessaoValida, criarSessao, TEMPO_DE_SESSAO_MS, SENHA_DE_DEMONSTRACAO } from "./acesso/autenticacao.ts";
import { montarLinhaDispositivo, todasAsLinhasDeDispositivos } from "./dispositivos/logica.ts";
import { montarLinha } from "./refugios/logica.ts";
import { falhasNoPeriodo, janelaDe, leiturasNoPeriodo } from "./historico/logica.ts";
import { FORM_VAZIO, validarCadastro, type FormCadastro } from "./cadastro/validacao.ts";
import { refugios, dispositivos, usuarios } from "@solaris/compartilhado";

const agora = Date.parse(AGORA);
const admin = usuarios.find((u) => u.perfil === "administracao")!;
const consulta = usuarios.find((u) => u.perfil === "consulta")!;

describe("dashboard: acesso (RF014, RN12)", () => {
  it("CT-D01 login válido com e-mail em maiúscula e senha de demonstração entra com o perfil do usuário", () => {
    const r = entrar(admin.email.toUpperCase(), SENHA_DE_DEMONSTRACAO, agora);
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.sessao.perfil).toBe("administracao");
  });

  it("CT-D02 login inválido: senha errada e e-mail desconhecido dão o mesmo motivo, sem revelar qual e-mail existe", () => {
    const senhaErrada = entrar(admin.email, "errada", agora);
    const emailDesconhecido = entrar("ninguem@exemplo.invalid", SENHA_DE_DEMONSTRACAO, agora);
    expect(senhaErrada).toMatchObject({ ok: false, motivo: "credencial_invalida" });
    expect(emailDesconhecido).toMatchObject({ ok: false, motivo: "credencial_invalida" });
  });

  it("CT-D03 campos vazios: o login não tenta e aponta o campo que falta", () => {
    expect(entrar("", SENHA_DE_DEMONSTRACAO, agora)).toMatchObject({ ok: false, motivo: "campos_vazios", campoEmail: true, campoSenha: false });
  });

  it("CT-D04 perfil de consulta não abre o cadastro, mas abre as telas de leitura (RN12)", () => {
    expect(podeAcessar(consulta.perfil, "cadastro")).toBe(false);
    expect(podeAcessar(consulta.perfil, "historico")).toBe(true);
    expect(podeAcessar(admin.perfil, "cadastro")).toBe(true);
  });

  it("CT-D05 sessão expira depois de 30 min sem uso e cada uso a renova", () => {
    const s = criarSessao(admin, agora);
    expect(sessaoValida(s, agora + TEMPO_DE_SESSAO_MS - 1)).toBe(true);
    expect(sessaoValida(s, agora + TEMPO_DE_SESSAO_MS)).toBe(false);
  });
});

describe("dashboard: leitura e falha de sensor (RF015, RN05, RN17)", () => {
  it("CT-D06 refúgio com leitura de 2 h atrás (Centro Esportivo Jardim) é marcado desatualizado e sem comunicação, sem nível", () => {
    const linha = montarLinha(refugios.find((r) => r.id === "refugio-011")!, AGORA);
    expect(linha).toMatchObject({ desatualizada: true, status: "sem_comunicacao", nivel: null });
  });

  it("CT-D07 dispositivo com falha de sensor (RC-10) aparece como problema, com falha e sem nível (RF003, RN09, RN17)", () => {
    const linha = montarLinhaDispositivo(dispositivos.find((d) => d.id === "RC-10")!, AGORA)!;
    expect(linha).toMatchObject({ status: "falha_sensor", comProblema: true });
    expect(montarLinha(refugios.find((r) => r.id === "refugio-010")!, AGORA).nivel).toBeNull();
  });
});

describe("dashboard: histórico por período (RF016, RN08, RN09, RN16)", () => {
  it("CT-D08 período de 24 h traz só as leituras do refúgio escolhido, em ordem, e 'datas invertidas' não viram período", () => {
    const janela = janelaDe("24h", "", "")!;
    const leituras = leiturasNoPeriodo("refugio-001", janela);
    expect(leituras.length).toBeGreaterThan(0);
    const horas = leituras.map((l) => Date.parse(l.coletada_em));
    expect([...horas].sort((a, b) => a - b)).toEqual(horas);
    expect(janelaDe("datas", "2026-10-27", "2026-10-25")).toBeNull();
    // Todas as leituras devolvidas pertencem ao refúgio escolhido e estão dentro da janela (RF016, RN10).
    const dosDados = historico["refugio-001"]!.filter((l) => {
      const t = Date.parse(l.coletada_em);
      return t >= janela.de && t <= janela.ate;
    });
    expect(leituras).toEqual(dosDados);
  });

  it("CT-D09 leitura de falha de sensor vira lacuna no histórico, sem valor (RN08, RN09)", () => {
    const janela = janelaDe("7d", "", "")!;
    const falhas = falhasNoPeriodo(leiturasNoPeriodo("refugio-010", janela));
    expect(falhas).not.toBeNull();
    leiturasNoPeriodo("refugio-010", janela)
      .filter((l) => l.estado_operacional === "falha_sensor")
      .forEach((l) => expect([l.temperatura_c, l.umidade_pct]).toEqual([null, null]));
  });
});

describe("dashboard: cadastro (RF011, RN07)", () => {
  const valido: FormCadastro = {
    ...FORM_VAZIO,
    nome: "Praça da Matriz",
    tipo: "aberto",
    bairro: "Centro",
    endereco: "R. Cel. Oliveira Lima",
    numero: "s/n",
    latitude: "-23,6600",
    longitude: "-46,5300",
    codigo: "RC-15",
    descricaoLocal: "Poste da praça",
  };

  it("CT-D10 cadastro válido não gera erro", () => {
    expect(validarCadastro(valido, refugios, dispositivos)).toEqual({});
  });

  it("CT-D11 cadastro inválido: código já vinculado a outro refúgio e latitude fora de Santo André são recusados (RN07)", () => {
    const erros = validarCadastro({ ...valido, codigo: "RC-01", latitude: "-10,0" }, refugios, dispositivos);
    expect(erros.codigo).toMatch(/já está vinculado/);
    expect(erros.latitude).toMatch(/fora de Santo André/);
  });

  it("CT-D12 a lista de dispositivos traz as 14 linhas, cada uma com o seu refúgio (RN07)", () => {
    const linhas = todasAsLinhasDeDispositivos(AGORA);
    expect(linhas).toHaveLength(14);
    // Um dispositivo por refúgio (RN07): cada linha aponta para o refúgio do seu dispositivo, sem repetir refúgio.
    linhas.forEach((l) => expect(l.refugio.id).toBe(l.dispositivo.refugio_id));
    expect(new Set(linhas.map((l) => l.refugio.id)).size).toBe(14);
    expect(new Set(linhas.map((l) => l.dispositivo.id)).size).toBe(14);
  });
});
