/**
 * Alerta de manutenção (card #256; RF018, RF019, RN11 e RN17): quando um dispositivo ativo passa a "sem comunicação" ou a "falha de
 * sensor", abre um chamado (o dashboard mostra) e avisa a manutenção por e-mail (Resend) e por push (ntfy), os dois ao mesmo tempo.
 * O status vem do banco (visão `dispositivo_status`). "Sem comunicação" é justamente não chegar mensagem, por isso o servidor
 * confere de tempos em tempos em vez de esperar a ingestão.
 * Nada aqui escreve valor do .env no log: o endereço do ntfy leva o tópico, que funciona como senha.
 */

const PROBLEMAS = {
  sem_comunicacao: { componente: "Módulo Wi-Fi", motivo: "sem comunicação" },
  falha_sensor: { componente: "Sensor de temperatura e umidade", motivo: "com falha de sensor" },
};
/** Todo chamado aberto pelo servidor começa assim; só esses ele encerra sozinho. */
export const MARCA_AUTOMATICA = "Alerta automático";

const horaDeBrasilia = (data) =>
  data.toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }).replace(",", " às");

/** Os dois canais, cada um com `configurado` e `enviar({ titulo, texto }, signal)`, que devolve a resposta do serviço. */
export function criarCanais(env, buscar = fetch) {
  const { RESEND_API_KEY, ALERTA_EMAIL_PARA, NTFY_TOPICO } = env;
  return [
    {
      nome: "e-mail (Resend)",
      configurado: Boolean(RESEND_API_KEY && ALERTA_EMAIL_PARA),
      enviar: ({ titulo, texto }, signal) =>
        buscar("https://api.resend.com/emails", {
          method: "POST",
          signal,
          headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
          body: JSON.stringify({ from: "Solaris <onboarding@resend.dev>", to: [ALERTA_EMAIL_PARA], subject: titulo, text: texto }),
        }),
    },
    {
      nome: "push (ntfy)",
      configurado: Boolean(NTFY_TOPICO),
      // Publicação em JSON: o tópico não vai no endereço e o título pode ter acento.
      enviar: ({ titulo, texto }, signal) =>
        buscar("https://ntfy.sh/", {
          method: "POST",
          signal,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ topic: NTFY_TOPICO, title: titulo, message: texto, priority: 4 }),
        }),
    },
  ];
}

/** Envia o aviso por todos os canais ao mesmo tempo. A falha de um não segura o outro. Devolve um resumo sem segredo. */
export async function enviarPelosCanais(canais, aviso, prazoMs = 15_000) {
  return Promise.all(
    canais.map(async ({ nome, enviar }) => {
      try {
        const r = await enviar(aviso, AbortSignal.timeout(prazoMs));
        return { nome, aceito: r.ok, resultado: `${r.status} ${r.ok ? "aceito" : "recusado"}` };
      } catch (e) {
        return { nome, aceito: false, resultado: `sem resposta (${e.name})` }; // a mensagem do erro pode trazer o endereço
      }
    }),
  );
}

export function montarAviso(dispositivo, agora) {
  const { motivo } = PROBLEMAS[dispositivo.status];
  return {
    titulo: `Solaris, manutenção: ${dispositivo.id} ${motivo}`,
    texto:
      `O dispositivo ${dispositivo.id} (${dispositivo.refugio}) está ${motivo}. Detectado em ${horaDeBrasilia(agora)}.\n` +
      "Aviso interno para a equipe de manutenção. Não é um alerta oficial.",
  };
}

function diagnosticoDe(dispositivo, agora) {
  if (dispositivo.status === "falha_sensor") return `${MARCA_AUTOMATICA}: o dispositivo informa falha do sensor desde ${horaDeBrasilia(agora)}`;
  const ultima = dispositivo.recebidaEm ? horaDeBrasilia(new Date(dispositivo.recebidaEm)) : null;
  return `${MARCA_AUTOMATICA}: sem comunicação${ultima ? `, última mensagem em ${ultima}` : ""}`;
}

/**
 * Compara o status de agora com o da conferência anterior. A primeira conferência só registra como cada um está: quem já estava com
 * problema quando o servidor subiu não gera aviso. O mesmo problema no mesmo dispositivo não avisa de novo dentro de `repeticaoMs`.
 * shortcut: o que mudou com o servidor desligado não é avisado; para isso, o último status precisaria ficar gravado no banco.
 */
export function criarVigia({ banco, canais, log, agora = () => new Date(), repeticaoMs = 10 * 60_000 }) {
  let anteriores = null;
  const avisados = new Map(); // "id|status" -> instante do último aviso
  let conferindo = false;

  async function atualizarChamados(lista, mudaram, quando) {
    const abertos = await banco.chamadosAbertos();
    for (const c of abertos) {
      if (!c.automatico) continue;
      const d = lista.find((x) => x.id === c.dispositivoId);
      // O de comunicação se resolve quando as mensagens voltam; o de sensor, só quando o dispositivo fica online.
      const resolvido = d && (d.status === "online" || (c.componente === PROBLEMAS.sem_comunicacao.componente && d.status !== "sem_comunicacao"));
      if (!resolvido) continue;
      await banco.encerrarChamado(c.id, quando);
      log(`${d.id}: chamado ${c.id} encerrado`);
    }
    for (const d of mudaram) {
      const { componente } = PROBLEMAS[d.status];
      if (abertos.some((c) => c.dispositivoId === d.id && c.componente === componente)) continue;
      await banco.abrirChamado({ dispositivoId: d.id, componente, diagnostico: diagnosticoDe(d, quando) });
      log(`${d.id}: chamado aberto (${componente})`);
    }
  }

  return {
    async conferir() {
      if (conferindo) return;
      conferindo = true;
      try {
        const lista = await banco.statusDosDispositivos();
        const quando = agora();
        const primeira = anteriores === null;
        const mudaram = primeira
          ? []
          : lista.filter((d) => d.situacao === "ativo" && PROBLEMAS[d.status] && anteriores.has(d.id) && anteriores.get(d.id) !== d.status);
        anteriores = new Map(lista.map((d) => [d.id, d.status]));
        if (primeira) log(`conferência inicial: ${lista.length} dispositivos`);

        // Chamado e avisos são independentes: se o banco recusar o chamado, o aviso sai do mesmo jeito.
        await atualizarChamados(lista, mudaram, quando).catch(() => log("não foi possível atualizar os chamados"));

        for (const d of mudaram) {
          const chave = `${d.id}|${d.status}`;
          if (quando - (avisados.get(chave) ?? -Infinity) < repeticaoMs) {
            log(`${d.id}: ${PROBLEMAS[d.status].motivo} de novo, aviso não repetido`);
            continue;
          }
          avisados.set(chave, quando);
          const envios = await enviarPelosCanais(canais, montarAviso(d, quando));
          log(`${d.id}: ${PROBLEMAS[d.status].motivo}; ${envios.map((e) => `${e.nome} ${e.resultado}`).join(", ")}`);
        }
      } catch {
        log("não foi possível conferir os dispositivos"); // mantém o que sabia e tenta na próxima
      } finally {
        conferindo = false;
      }
    },
  };
}
