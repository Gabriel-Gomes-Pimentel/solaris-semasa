/**
 * Envia UM aviso de teste pelos dois canais do alerta de manutenção (e-mail pelo Resend e push pelo ntfy), com a configuração do .env,
 * para conferir antes de uma demonstração que os dois chegam ao celular:
 *   cd src/servidor && npm run testar-avisos
 * Mostra só o código da resposta de cada serviço; nenhum valor do .env é impresso. "Aceito" não prova a entrega: confira o celular.
 * O disparo automático, por mudança de status do dispositivo, fica em `alerta.mjs`, que também envia por aqui.
 */
import { criarCanais, enviarPelosCanais } from "./alerta.mjs";

const hora = new Date().toLocaleTimeString("pt-BR", { timeZone: "America/Sao_Paulo" });
const aviso = { titulo: "Solaris: teste do alerta de manutenção", texto: `Teste do alerta de manutenção do Solaris, enviado às ${hora}. Nenhum dispositivo está com problema.` };

const canais = criarCanais(process.env);
const envios = await enviarPelosCanais(canais.filter((c) => c.configurado), aviso);
for (const { nome } of canais) {
  const envio = envios.find((e) => e.nome === nome);
  if (!envio?.aceito) process.exitCode = 1;
  console.log(`${nome}: ${envio?.resultado ?? "sem configuração no .env"}`);
}
