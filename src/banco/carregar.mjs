/**
 * Carga inicial do banco (card #158): converte os dados simulados dos protótipos (src/web/compartilhado) em linhas.
 *   npm run carregar
 * A fonte é a MESMA dos protótipos (os JSON e a lista de bairros), para o banco e as telas mostrarem o mesmo.
 * Tudo em uma transação: se algo falha, nada é gravado. Só roda em banco VAZIO (use `npm run remover` e `npm run criar` antes).
 * No fim liga o "agora simulado" (29/10/2026, 14:35), porque as leituras são dessa data; para tempo real, ver o README.
 * Nenhuma senha, chave ou valor do .env é impresso.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { abrir, mascarar } from "./conexao.mjs";

const compartilhado = join(dirname(fileURLToPath(import.meta.url)), "../web/compartilhado/src");
const json = (nome) => JSON.parse(readFileSync(join(compartilhado, "dados", `${nome}.json`), "utf8"));

// Bairros: lidos da lista BAIRROS do app (bairros.ts), para a tabela ser a mesma.
const bairrosTs = readFileSync(join(compartilhado, "bairros.ts"), "utf8");
const bairros = [...bairrosTs.matchAll(/\{\s*nome:\s*"([^"]+)",\s*latitude:\s*(-?[\d.]+),\s*longitude:\s*(-?[\d.]+)\s*\}/g)]
  .map((m) => ({ nome: m[1], latitude: Number(m[2]), longitude: Number(m[3]) }));
const AGORA = readFileSync(join(compartilhado, "agora.ts"), "utf8").match(/AGORA\s*=\s*"([^"]+)"/)?.[1];
if (bairros.length < 10 || !AGORA) {
  console.error("Não consegui ler os bairros ou o AGORA de src/web/compartilhado/src. A estrutura da pasta mudou?");
  process.exit(1);
}

const refugios = json("refugios");
const dispositivos = json("dispositivos");
const historico = json("historico");
const chamados = json("chamados");
const usuarios = json("usuarios");

const client = await abrir();
try {
  const jaTem = (await client.query("select (select count(*) from refugio) + (select count(*) from usuario) as n")).rows[0].n;
  if (Number(jaTem) > 0) {
    console.error("O banco já tem dados. Para recarregar do zero: npm run remover, npm run criar e npm run carregar.");
    process.exit(1);
  }

  await client.query("begin");

  // bairro
  const idDoBairro = new Map();
  for (const b of bairros) {
    const r = await client.query("insert into bairro (nome, latitude_centro, longitude_centro) values ($1,$2,$3) returning id", [b.nome, b.latitude, b.longitude]);
    idDoBairro.set(b.nome, r.rows[0].id);
  }

  // refúgio (a leitura atual vem do histórico: é a última de cada um)
  for (const r of refugios) {
    const bairroId = idDoBairro.get(r.bairro);
    if (!bairroId) throw new Error(`Bairro "${r.bairro}" do refúgio ${r.id} não está na lista de bairros.`);
    const f = r.funcionamento;
    const em24h = f === "24h";
    await client.query(
      `insert into refugio (id, nome, tipo, bairro_id, endereco, latitude, longitude, funcionamento_24h, dias_funcionamento, abre, fecha, responsavel, comodidades)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)`,
      [r.id, r.nome, r.tipo, bairroId, r.endereco, r.latitude, r.longitude, em24h, em24h ? null : f.dias, em24h ? null : f.abre, em24h ? null : f.fecha, r.responsavel ?? null, r.comodidades ?? []],
    );
  }

  // dispositivo e credencial. A chave real não existe nos dados simulados (só o final mascarado): o hash guardado é de um valor
  // aleatório descartado, então nenhuma chave funciona até a administração gerar uma (gerar_chave_dispositivo).
  for (const d of dispositivos) {
    await client.query(
      `insert into dispositivo (id, refugio_id, nome, localizacao_descritiva, situacao, intervalo_envio_s, firmware, proxima_manutencao, bateria_pct, sinal_wifi_dbm)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
      [d.id, d.refugio_id, d.nome, d.localizacao_descritiva, d.situacao, d.intervalo_envio_s, d.firmware ?? null, d.proxima_manutencao ?? null, d.bateria_pct, d.sinal_wifi_dbm],
    );
    const final = String(d.chave_final).replace(/[^0-9A-Za-z]/g, "").slice(-4);
    await client.query(
      "insert into credencial_dispositivo (dispositivo_id, chave_hash, chave_final) values ($1, encode(sha256(convert_to(gen_random_uuid()::text, 'UTF8')), 'hex'), $2)",
      [d.id, final],
    );
  }

  // leituras: o histórico de cada refúgio vai para o dispositivo dele. recebida_em = coletada_em (chegaram na hora).
  const dispDoRefugio = new Map(dispositivos.map((d) => [d.refugio_id, d.id]));
  const col = { d: [], c: [], e: [], t: [], u: [], r: [] };
  for (const [refugioId, lista] of Object.entries(historico)) {
    const disp = dispDoRefugio.get(refugioId);
    if (!disp) throw new Error(`O refúgio ${refugioId} do histórico não tem dispositivo.`);
    for (const l of lista) {
      col.d.push(disp);
      col.c.push(l.coletada_em);
      col.e.push(l.estado_operacional);
      col.t.push(l.temperatura_c);
      col.u.push(l.umidade_pct);
      col.r.push(l.temperatura_rua_c ?? null);
    }
  }
  await client.query(
    `insert into leitura (dispositivo_id, coletada_em, recebida_em, estado_operacional, temperatura_c, umidade_pct, temperatura_rua_c)
     select d, c, c, e, t, u, r from unnest($1::text[], $2::timestamptz[], $3::text[], $4::numeric[], $5::numeric[], $6::numeric[]) as x(d, c, e, t, u, r)`,
    [col.d, col.c, col.e, col.t, col.u, col.r],
  );

  // chamados: o número "#11" vira 11, para a tela mostrar o mesmo
  for (const c of chamados) {
    await client.query(
      "insert into chamado (id, dispositivo_id, componente, diagnostico, aberto_em, prazo, equipe) values ($1,$2,$3,$4,$5,$6,$7)",
      [Number(String(c.id).replace("#", "")), c.dispositivo_id, c.componente, c.diagnostico, c.aberto_em, c.prazo, c.equipe],
    );
  }

  // usuários de demonstração: sem login ligado (auth_id nulo; a senha nunca fica nas tabelas). Para entrar, a administração cria o login no Supabase
  // Auth e liga ao usuário (ver o README).
  for (const u of usuarios) {
    await client.query("insert into usuario (id, nome, email, perfil) values ($1,$2,$3,$4)", [u.id, u.nome, u.email, u.perfil]);
  }

  // sequências: a carga usou ids explícitos
  await client.query(
    "select setval('refugio_seq', $1), setval('usuario_seq', $2), setval(pg_get_serial_sequence('chamado', 'id'), (select max(id) from chamado))",
    [refugios.length, usuarios.length],
  );

  // as leituras são de 29/10/2026: liga o "agora simulado" (como nos protótipos)
  await client.query("update configuracao set agora_simulado = $1", [AGORA]);

  await client.query("commit");

  const n = (await client.query(
    "select (select count(*) from bairro) b, (select count(*) from refugio) r, (select count(*) from dispositivo) d, (select count(*) from leitura) l, (select count(*) from chamado) c, (select count(*) from usuario) u",
  )).rows[0];
  console.log(`Carga feita: ${n.b} bairros, ${n.r} refúgios, ${n.d} dispositivos, ${n.l} leituras, ${n.c} chamados e ${n.u} usuários.`);
  console.log(`"Agora simulado" ligado em ${AGORA}.`);
} catch (e) {
  await client.query("rollback").catch(() => {});
  console.error(`FALHOU (nada foi gravado): ${e.code ? e.code + " " : ""}${mascarar(e.message)}`);
  process.exitCode = 1;
} finally {
  await client.end().catch(() => {});
}
