/**
 * Ponto de entrada do servidor do Solaris (README.md desta pasta): o broker MQTT dos dispositivos (porta MQTT_PORTA, 8883 com TLS), a
 * API do painel (HTTP_PORTA) e o alerta de manutenção (`alerta.mjs`). Precisa de SUPABASE_URL e SUPABASE_SECRET_KEY no .env. Nenhum valor do .env é impresso.
 */
import { readFileSync } from "node:fs";
import { createServer as http } from "node:http";
import { createServer as tcp } from "node:net";
import { createServer as tls } from "node:tls";
import { criarCanais, criarVigia } from "./alerta.mjs";
import { criarBanco } from "./banco.mjs";
import { criarBroker } from "./mqtt.mjs";
import { criarRotas } from "./usuarios.mjs";

const env = process.env;
if (!env.SUPABASE_URL || !env.SUPABASE_SECRET_KEY) {
  console.error("Faltam SUPABASE_URL e SUPABASE_SECRET_KEY no .env (copie o .env.example).");
  process.exit(1);
}
const comTls = Boolean(env.TLS_CERT && env.TLS_KEY);
// Sem TLS a chave do dispositivo e a senha inicial do usuário viajam sem proteção: só se aceita sem TLS quando se diz isso de propósito.
if (!comTls && env.ACEITA_SEM_TLS !== "sim") {
  console.error("Sem TLS_CERT e TLS_KEY o servidor não sobe: a chave do dispositivo passaria sem proteção. Para testar na sua máquina, ACEITA_SEM_TLS=sim.");
  process.exit(1);
}

const banco = criarBanco({ url: env.SUPABASE_URL, chaveSecreta: env.SUPABASE_SECRET_KEY });
const hora = () => new Date().toISOString();
const broker = await criarBroker({
  verificar: banco.verificar,
  registrar: banco.registrar,
  log: (t) => console.log(`${hora()} mqtt ${t}`),
});

const portaMqtt = Number(env.MQTT_PORTA || (comTls ? 8883 : 1883));
const mqtt = comTls ? tls({ cert: readFileSync(env.TLS_CERT), key: readFileSync(env.TLS_KEY) }, broker.handle) : tcp(broker.handle);
mqtt.listen(portaMqtt, () => console.log(`${hora()} MQTT${comTls ? "S" : ""} na porta ${portaMqtt}`));

// Alerta de manutenção: só liga com algum canal configurado, para um servidor sem essa configuração não abrir chamados no banco.
const canais = criarCanais(env).filter((c) => c.configurado);
const logDoAlerta = (t) => console.log(`${hora()} alerta ${t}`);
if (canais.length) {
  const vigia = criarVigia({ banco, canais, log: logDoAlerta });
  logDoAlerta(`ligado: ${canais.map((c) => c.nome).join(" e ")}`);
  vigia.conferir();
  setInterval(() => vigia.conferir(), 15_000);
} else logDoAlerta("desligado: nenhum canal configurado no .env");

const origens = (env.ORIGENS_PERMITIDAS || "http://localhost:5173").split(",").map((o) => o.trim()).filter(Boolean);
const rotear = criarRotas({ banco, origens });
const api = http((req, res) => {
  rotear(req, res).catch(() => {
    if (!res.headersSent) res.writeHead(500, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ erro: "erro interno" }));
  });
});
const portaHttp = Number(env.HTTP_PORTA || 3000);
// shortcut: o HTTP escuta sem TLS, que deve vir do host (proxy reverso) na frente; sem isso a senha inicial do usuário passa sem proteção.
api.listen(portaHttp, () => console.log(`${hora()} API na porta ${portaHttp} (origens: ${origens.join(", ")})`));
