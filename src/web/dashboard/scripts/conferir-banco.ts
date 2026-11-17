/**
 * Confere (CR01 do #160) que as telas mostram o MESMO conteúdo da carga inicial: lê as visões do dashboard no banco real, como um
 * usuário cadastrado, passa pelo mapeamento que o dashboard usa e compara com os dados simulados de `@solaris/compartilhado`.
 * Roda numa transação desfeita (nada fica no banco). Precisa do `.env` e do certificado de `src/banco` (README de lá).
 *   cd src/web && node --env-file=../banco/.env --import tsx dashboard/scripts/conferir-banco.ts
 */
import { chamados, dispositivos, historico, refugios } from "@solaris/compartilhado";
import { chamadoDe, dispositivoDe, historicoDe, refugioDe } from "../src/dados/mapeamento.ts";

const { abrir } = await import(new URL("../../../banco/conexao.mjs", import.meta.url).href);

const client = await abrir();
// O PostgREST (o que o dashboard usa) devolve datas e instantes como texto ISO; aqui o driver deve fazer o mesmo.
client.setTypeParser(1082, (v: string) => v);
client.setTypeParser(1184, (v: string) => new Date(v).toISOString().replace("Z", "+00:00"));
const norm = (v: unknown) => JSON.parse(JSON.stringify(v, (_, x) => (x === null ? undefined : x))); // null e ausente valem o mesmo
let falhas = 0;
const confere = (nome: string, a: unknown, b: unknown) => {
  const ok = JSON.stringify(norm(a)) === JSON.stringify(norm(b));
  if (!ok) falhas++;
  console.log(`${ok ? "OK    " : "DIFERE"} ${nome}`);
  if (!ok) for (const [i, x] of (a as unknown[]).entries()) if (JSON.stringify(norm(x)) !== JSON.stringify(norm((b as unknown[])[i]))) { console.log("  banco :", JSON.stringify(norm(x)).slice(0, 400), "\n  seed  :", JSON.stringify(norm((b as unknown[])[i])).slice(0, 400)); break; }
};
try {
  await client.query("begin");
  await client.query("update usuario set auth_id = gen_random_uuid() where email = 'alice.nunes@exemplo.invalid'");
  const { rows: [u] } = await client.query("select auth_id from usuario where email = 'alice.nunes@exemplo.invalid'");
  await client.query(`set local role authenticated; select set_config('request.jwt.claim.sub', '${u.auth_id}', true)`);
  const ler = async (sql: string) => (await client.query(sql)).rows;
  const r = await ler("select * from refugio_painel order by id");
  const d = await ler("select * from dispositivo_painel order by id");
  const c = await ler("select * from manutencao_painel order by chamado_id");
  const h = await ler("select * from historico_refugio");
  const k = await ler("select dispositivo_id, chave_final from credencial_dispositivo");
  const finais = Object.fromEntries(k.map((x: { dispositivo_id: string; chave_final: string }) => [x.dispositivo_id, x.chave_final]));
  const ord = <T extends { id: string }>(l: T[]) => [...l].sort((x, y) => x.id.localeCompare(y.id));
  confere(`refúgios (${r.length})`, r.map(refugioDe), ord(refugios));
  // a chave do seed é só o final de um sorteio: no banco o final vem do hash, então só a forma é conferida
  const semChave = (l: { chave_final: string }[]) => l.map((x) => ({ ...x, chave_final: "" }));
  confere(`dispositivos (${d.length})`, semChave(d.map((x) => dispositivoDe(x, finais))), semChave(ord(dispositivos)));
  console.log(d.every((x: { id: string }) => /^•••• [0-9A-F]{4}$/.test(dispositivoDe(x, finais).chave_final)) ? "OK     chave_final no formato •••• XXXX" : "DIFERE chave_final");
  const num = (l: { id: string }[]) => [...l].sort((x, y) => Number(x.id.slice(1)) - Number(y.id.slice(1)));
  confere(`chamados (${c.length})`, num(c.map(chamadoDe)), num(chamados));
  const hh = historicoDe(h);
  confere(`histórico (${h.length} leituras, ${Object.keys(hh).length} refúgios)`, Object.entries(hh).sort(), Object.entries(historico).sort());
} finally {
  await client.query("rollback").catch(() => {});
  await client.end();
}
console.log(falhas ? `\n${falhas} diferença(s)` : "\nTudo igual ao seed");
process.exit(falhas ? 1 : 0);
