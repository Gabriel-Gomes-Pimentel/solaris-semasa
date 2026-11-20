/**
 * Publica UMA leitura de teste no servidor, sem precisar do ESP32 (para separar "o servidor funciona" de "o ESP funciona").
 * A chave vem de uma variável de ambiente, para não ficar no histórico do terminal nem em arquivo:
 *   PowerShell:  $env:CHAVE = "<a chave>"; node exemplos/publicar-teste.mjs RC-90 127.0.0.1
 *   Bash:        CHAVE="<a chave>" node exemplos/publicar-teste.mjs RC-90 127.0.0.1
 * Argumentos: id do dispositivo, endereço do servidor, porta (padrão 1883) e a temperatura (padrão 27.5). A chave nunca é impressa.
 */
import mqtt from "mqtt";

const [id, host = "127.0.0.1", porta = "1883", temperatura = "27.5"] = process.argv.slice(2);
const chave = process.env.CHAVE;
if (!id || !chave) {
  console.error("Use: CHAVE=<chave> node exemplos/publicar-teste.mjs <RC-NN> [servidor] [porta] [temperatura]");
  process.exit(1);
}
const c = mqtt.connect(`mqtt://${host}:${porta}`, { username: id, password: chave, clientId: id, reconnectPeriod: 0, connectTimeout: 5000 });
const agora = () => new Date().toISOString();
c.once("error", (e) => {
  console.error(`NÃO conectou: ${e.message} (recusa = chave ou id errados, chave revogada, ou o IP foi bloqueado por tentativas demais)`);
  process.exit(2);
});
c.once("connect", () => {
  const msg = { id, temperatura_c: Number(temperatura), umidade_pct: 55, coletada_em: agora(), estado_operacional: "em_operacao" };
  let confirmou = false;
  c.publish(`solaris/dispositivos/${id}/leituras`, JSON.stringify(msg), { qos: 1 }, (erro) => {
    confirmou = !erro;
    console.log(erro ? `NÃO confirmou: ${erro.message}` : `confirmado pelo servidor (gravado no banco): ${JSON.stringify(msg)}`);
    c.end(true, () => process.exit(erro ? 3 : 0));
  });
  // se a conexão cai ANTES da confirmação, o servidor recusou a mensagem (chave revogada, id ou tópico errado, valor inválido)
  c.once("close", () => {
    if (!confirmou) {
      console.log("(o servidor fechou a conexão antes de confirmar: a mensagem foi recusada; veja o motivo no terminal do servidor)");
      process.exit(3);
    }
  });
});
