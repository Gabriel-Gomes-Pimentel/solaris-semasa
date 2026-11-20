/**
 * Broker MQTT do Solaris: recebe as leituras dos dispositivos e só deixa entrar quem tem a chave emitida pelo SEMASA (RF009, RF010, RF012).
 *
 * Como o dispositivo prova que é um dos nossos:
 *  - na CONEXÃO: usuário = id do dispositivo (RC-NN), senha = a chave que a administração gerou no painel. O broker confere a chave no banco
 *    (`chave_do_dispositivo_vale`, que compara o hash). O client id tem de ser igual ao usuário. Errou, é revogada ou o dispositivo está
 *    inativo: a conexão é recusada, sempre com a MESMA resposta;
 *  - em CADA mensagem: a chave é conferida de novo na hora de gravar (`registrar_leitura`), então uma chave revogada para de valer na
 *    próxima mensagem, e o dispositivo só publica no PRÓPRIO tópico, com o PRÓPRIO id no conteúdo.
 *  - o dispositivo só ASSINA o PRÓPRIO tópico de confirmação (`.../confirmacao`, onde o servidor avisa que gravou a leitura) e não publica em outro tópico.
 *
 * A confirmação do MQTT (PUBACK, em QoS 1) só sai DEPOIS de gravar no banco: se o banco falhar, o dispositivo reenvia (RN20), e o reenvio
 * não duplica (RN10). Erro de credencial ou de mensagem fecha a conexão (o MQTT não devolve motivo de erro de publicação ao cliente).
 * A chave só existe na memória, ligada à conexão, e nunca vai para o log.
 */
import { Aedes } from "aedes";
import { criarLimite } from "./limite.mjs";
import { ID_DE_DISPOSITIVO, TAMANHO_MAXIMO_BYTES, TOPICO, TOPICO_CONFIRMACAO, lerMensagem } from "./leitura.mjs";

const RECUSADO = 4; // CONNACK "usuário ou senha inválidos"

const recusa = (motivo, returnCode) => Object.assign(new Error(motivo), returnCode ? { returnCode } : {});

/**
 * @param {object} o
 * @param {(id: string, chave: string) => Promise<boolean>} o.verificar  a chave vale? (chamada na conexão)
 * @param {(id: string, chave: string, leitura: object) => Promise<"registrada" | "duplicada">} o.registrar  grava; lança erro com `credencial: true` se a chave deixou de valer
 * @param {(texto: string) => void} [o.log]  nunca recebe a chave
 */
export async function criarBroker({ verificar, registrar, log = () => {}, agora = Date.now, falhasPorIp = 10, mensagensPorMinuto = 20 }) {
  const aedes = await Aedes.createBroker({ drainTimeout: 30_000, connectTimeout: 10_000 });
  const chaves = new WeakMap(); // conexão -> chave (só na memória)
  const falhas = criarLimite({ max: falhasPorIp, janelaMs: 5 * 60_000, agora });
  const taxa = criarLimite({ max: mensagensPorMinuto, janelaMs: 60_000, agora });
  const ip = (c) => c.conn?.remoteAddress ?? "?";

  aedes.authenticate = (client, usuario, senha, cb) => {
    (async () => {
      if (falhas.estourou(ip(client))) return cb(recusa("tentativas demais", RECUSADO), false);
      const id = usuario ?? "";
      const chave = senha ? senha.toString("utf8") : "";
      const vale = ID_DE_DISPOSITIVO.test(id) && client.id === id && chave !== "" && (await verificar(id, chave));
      if (!vale) {
        falhas.registrar(ip(client));
        log(`conexão recusada (ip ${ip(client)})`);
        return cb(recusa("credencial", RECUSADO), false);
      }
      client.dispositivo = id;
      chaves.set(client, chave);
      log(`${id} conectou`);
      cb(null, true);
    })().catch(() => cb(recusa("indisponível", 3), false)); // 3 = servidor indisponível; o dispositivo tenta de novo
  };

  // Só o tópico exato de confirmação do PRÓPRIO dispositivo (sem curinga): ele não escuta nada de outros dispositivos.
  aedes.authorizeSubscribe = (client, sub, cb) => {
    const id = client?.dispositivo;
    if (!id || sub.topic !== TOPICO_CONFIRMACAO(id)) {
      log(`${id ?? "?"}: assinatura negada`);
      return cb(recusa("assinatura negada"), null);
    }
    cb(null, { ...sub, qos: Math.min(sub.qos, 1) });
  };

  aedes.authorizePublish = (client, packet, cb) => {
    (async () => {
      const id = client?.dispositivo;
      if (!id) return cb(recusa("sem dispositivo"));
      if (packet.topic !== TOPICO(id) || packet.retain || packet.qos > 1 || packet.payload.length > TAMANHO_MAXIMO_BYTES) {
        log(`${id}: publicação fora do permitido`);
        return cb(recusa("publicação negada"));
      }
      if (!taxa.registrar(id)) {
        log(`${id}: mensagens demais`);
        return cb(recusa("limite de mensagens"));
      }
      const m = lerMensagem(packet.payload, id);
      if (!m.ok) {
        log(`${id}: mensagem recusada (${m.motivo})`);
        return cb(recusa("mensagem inválida"));
      }
      try {
        const r = await registrar(id, chaves.get(client), m.leitura);
        log(`${id}: leitura ${r}`);
        cb(null);
        // avisa o dispositivo (que assinou este tópico) de que a leitura chegou ao banco
        aedes.publish({ cmd: "publish", qos: 0, retain: false, dup: false, topic: TOPICO_CONFIRMACAO(id), payload: JSON.stringify({ situacao: r, coletada_em: m.leitura.coletadaEm }) }, () => {});
      } catch (e) {
        if (e?.inaceitavel) {
          // data fora do aceitável ou valor que o banco recusa: reenviar não adianta, então confirma e descarta (fica só no log)
          log(`${id}: leitura descartada (o banco a recusou)`);
          return cb(null);
        }
        log(`${id}: ${e?.credencial ? "chave deixou de valer" : "falha ao gravar"}`);
        cb(recusa(e?.credencial ? "credencial" : "falha ao gravar")); // fecha; o dispositivo reconecta e reenvia
      }
    })().catch(() => cb(recusa("erro")));
  };

  return aedes;
}
