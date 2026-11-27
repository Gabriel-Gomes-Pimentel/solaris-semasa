/**
 * Envia UM aviso de teste pelos dois canais do alerta de manutenção (e-mail pelo Resend e push pelo ntfy), com a configuração do .env,
 * para conferir antes de uma demonstração que os dois chegam ao celular:
 *   cd src/servidor && npm run testar-avisos
 * Mostra só o código da resposta de cada serviço; nenhum valor do .env é impresso. "Aceito" não prova a entrega: confira o celular.
 * O disparo automático do alerta (por mudança de status do dispositivo) é o card #256 e não está aqui.
 */
const { RESEND_API_KEY, ALERTA_EMAIL_PARA, NTFY_TOPICO } = process.env;
const hora = new Date().toLocaleTimeString("pt-BR", { timeZone: "America/Sao_Paulo" });
const texto = `Teste do alerta de manutenção do Solaris, enviado às ${hora}. Nenhum dispositivo está com problema.`;

const canais = [
  {
    nome: "e-mail (Resend)",
    configurado: RESEND_API_KEY && ALERTA_EMAIL_PARA,
    enviar: (signal) =>
      fetch("https://api.resend.com/emails", {
        method: "POST",
        signal,
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from: "Solaris <onboarding@resend.dev>", to: [ALERTA_EMAIL_PARA], subject: "Solaris: teste do alerta de manutenção", text: texto }),
      }),
  },
  {
    nome: "push (ntfy)",
    configurado: NTFY_TOPICO,
    enviar: (signal) => fetch(`https://ntfy.sh/${NTFY_TOPICO}`, { method: "POST", signal, headers: { Title: "Solaris: teste do alerta", Priority: "high" }, body: texto }),
  },
];

await Promise.all(
  canais.map(async ({ nome, configurado, enviar }) => {
    let resultado = "sem configuração no .env";
    let aceito = false;
    if (configurado) {
      try {
        const r = await enviar(AbortSignal.timeout(15_000));
        aceito = r.ok;
        resultado = `${r.status} ${r.ok ? "aceito" : "recusado"}`;
      } catch (e) {
        resultado = `sem resposta (${e.name})`; // a mensagem do erro pode trazer o endereço com o tópico
      }
    }
    if (!aceito) process.exitCode = 1;
    console.log(`${nome}: ${resultado}`);
  }),
);
