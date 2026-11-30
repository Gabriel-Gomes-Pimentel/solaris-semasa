/** Regra do alerta de manutenção com banco e envios falsos: nada aqui toca o banco real nem os serviços de aviso. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { criarCanais, criarVigia } from "./alerta.mjs";

function cenario({ falhaNoEmail = false, falhaNoChamado = false } = {}) {
  const estado = { dispositivos: [], chamados: [], pedidos: [], log: [], agora: new Date("2026-12-01T15:00:00Z"), falhaNaLeitura: false, proximoId: 20 };
  const banco = {
    statusDosDispositivos: async () => {
      if (estado.falhaNaLeitura) throw new Error("banco fora");
      return estado.dispositivos.map((d) => ({ ...d }));
    },
    chamadosAbertos: async () => estado.chamados.filter((c) => !c.encerradoEm),
    abrirChamado: async (c) => {
      if (falhaNoChamado) throw new Error("recusado");
      estado.chamados.push({ ...c, id: estado.proximoId++, automatico: c.diagnostico.startsWith("Alerta automático") });
    },
    encerrarChamado: async (id, quando) => {
      estado.chamados.find((c) => c.id === id).encerradoEm = quando;
    },
  };
  const buscar = async (url, opcoes) => {
    if (falhaNoEmail && url.includes("resend")) throw new TypeError("fetch failed com chave-secreta");
    estado.pedidos.push({ url, corpo: JSON.parse(opcoes.body) });
    return { ok: true, status: 200 };
  };
  const canais = criarCanais({ RESEND_API_KEY: "chave-secreta", ALERTA_EMAIL_PARA: "equipe@exemplo.invalid", NTFY_TOPICO: "topico-secreto" }, buscar);
  const vigia = criarVigia({ banco, canais, log: (t) => estado.log.push(t), agora: () => estado.agora });
  const mudar = (status, id = "RC-90") => (estado.dispositivos.find((d) => d.id === id).status = status);
  const passar = (minutos) => (estado.agora = new Date(estado.agora.getTime() + minutos * 60_000));
  estado.dispositivos = [
    { id: "RC-90", refugio: "Refúgio de teste", situacao: "ativo", status: "online", recebidaEm: "2026-12-01T14:59:30Z" },
    { id: "RC-01", refugio: "Praça", situacao: "ativo", status: "sem_comunicacao", recebidaEm: null },
  ];
  return { estado, vigia, mudar, passar };
}

test("a primeira conferência não avisa, nem de quem já estava com problema", async () => {
  const { estado, vigia } = cenario();
  await vigia.conferir();
  assert.equal(estado.pedidos.length, 0);
  assert.equal(estado.chamados.length, 0);
});

test("online para sem comunicação: um chamado e um aviso em cada canal, sem repetir", async () => {
  const { estado, vigia, mudar } = cenario();
  await vigia.conferir();
  mudar("sem_comunicacao");
  await vigia.conferir();
  await vigia.conferir();
  assert.equal(estado.pedidos.length, 2);
  assert.equal(estado.chamados.length, 1);
  assert.equal(estado.chamados[0].componente, "Módulo Wi-Fi");
  assert.match(estado.chamados[0].diagnostico, /^Alerta automático: sem comunicação, última mensagem em 01\/12 às 11:59$/);
  for (const p of estado.pedidos) {
    const texto = p.corpo.text ?? p.corpo.message;
    assert.match(texto, /RC-90 \(Refúgio de teste\) está sem comunicação\. Detectado em 01\/12 às 12:00/);
    assert.match(texto, /Não é um alerta oficial/);
    assert.doesNotMatch(texto, /https?:|secret|\d+\.\d+\.\d+\.\d+/);
  }
  assert.equal(estado.pedidos.find((p) => p.url === "https://ntfy.sh/").corpo.topic, "topico-secreto");
});

test("falha de sensor avisa; ao voltar a ficar online, o chamado é encerrado", async () => {
  const { estado, vigia, mudar } = cenario();
  await vigia.conferir();
  mudar("falha_sensor");
  await vigia.conferir();
  assert.equal(estado.chamados[0].componente, "Sensor de temperatura e umidade");
  mudar("online");
  await vigia.conferir();
  assert.ok(estado.chamados[0].encerradoEm);
  assert.equal(estado.pedidos.length, 2);
});

test("voltar com falha de sensor encerra o chamado de comunicação e abre o de sensor", async () => {
  const { estado, vigia, mudar } = cenario();
  await vigia.conferir();
  mudar("sem_comunicacao");
  await vigia.conferir();
  mudar("falha_sensor");
  await vigia.conferir();
  assert.deepEqual(estado.chamados.map((c) => [c.componente, Boolean(c.encerradoEm)]), [["Módulo Wi-Fi", true], ["Sensor de temperatura e umidade", false]]);
  assert.equal(estado.pedidos.length, 4);
});

test("dispositivo em manutenção não avisa", async () => {
  const { estado, vigia, mudar } = cenario();
  estado.dispositivos[0].situacao = "em_manutencao";
  await vigia.conferir();
  mudar("sem_comunicacao");
  await vigia.conferir();
  assert.equal(estado.pedidos.length, 0);
  assert.equal(estado.chamados.length, 0);
});

test("o mesmo problema que vai e volta não repete o aviso dentro de 10 minutos", async () => {
  const { estado, vigia, mudar, passar } = cenario();
  await vigia.conferir();
  for (const status of ["falha_sensor", "online", "falha_sensor"]) {
    mudar(status);
    passar(1);
    await vigia.conferir();
  }
  assert.equal(estado.pedidos.length, 2);
  assert.equal(estado.chamados.filter((c) => !c.encerradoEm).length, 1); // o dashboard continua mostrando o problema atual
  mudar("online");
  await vigia.conferir();
  passar(10);
  mudar("falha_sensor");
  await vigia.conferir();
  assert.equal(estado.pedidos.length, 4);
});

test("chamado já aberto para o mesmo componente não ganha outro, e o aberto pela gestão não é encerrado", async () => {
  const { estado, vigia, mudar } = cenario();
  estado.chamados.push({ id: 13, dispositivoId: "RC-90", componente: "Módulo Wi-Fi", diagnostico: "Aberto pela gestão", automatico: false });
  await vigia.conferir();
  mudar("sem_comunicacao");
  await vigia.conferir();
  mudar("online");
  await vigia.conferir();
  assert.equal(estado.chamados.length, 1);
  assert.equal(estado.chamados[0].encerradoEm, undefined);
});

test("um canal falhando não impede o outro, e o log não leva segredo", async () => {
  const { estado, vigia, mudar } = cenario({ falhaNoEmail: true });
  await vigia.conferir();
  mudar("sem_comunicacao");
  await vigia.conferir();
  assert.deepEqual(estado.pedidos.map((p) => p.url), ["https://ntfy.sh/"]);
  assert.match(estado.log.at(-1), /e-mail \(Resend\) sem resposta \(TypeError\), push \(ntfy\) 200 aceito/);
  assert.doesNotMatch(estado.log.join("\n"), /secret|exemplo\.invalid/);
});

test("banco recusando o chamado não impede o aviso", async () => {
  const { estado, vigia, mudar } = cenario({ falhaNoChamado: true });
  await vigia.conferir();
  mudar("sem_comunicacao");
  await vigia.conferir();
  assert.equal(estado.pedidos.length, 2);
  assert.ok(estado.log.includes("não foi possível atualizar os chamados"));
});

test("conferência que falha mantém o que sabia", async () => {
  const { estado, vigia, mudar } = cenario();
  await vigia.conferir();
  estado.falhaNaLeitura = true;
  mudar("sem_comunicacao");
  await vigia.conferir();
  assert.equal(estado.pedidos.length, 0);
  estado.falhaNaLeitura = false;
  await vigia.conferir();
  assert.equal(estado.pedidos.length, 2);
});

test("canal sem configuração fica desligado", () => {
  assert.deepEqual(criarCanais({ NTFY_TOPICO: "x" }).map((c) => c.configurado), [false, true]);
  assert.deepEqual(criarCanais({ RESEND_API_KEY: "x" }).map((c) => c.configurado), [false, false]);
});
