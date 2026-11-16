/**
 * Confere (#161) que o app, lendo o banco real SEM LOGIN (como qualquer pessoa), mostra o mesmo que os dados simulados:
 * mesmos refúgios, mesmo status e mesmo nível no "agora" do banco. Só faz GET, como o app, e sem posição.
 *   cd src/web && node --env-file=../banco/.env --import tsx app/scripts/conferir-banco.ts
 */
import { AGORA, calcularNivel, calcularStatus, definirAgora, dispositivoDoRefugio, paraBrasilia, refugios } from "@solaris/compartilhado";
import { refugioPublicoDe } from "../src/dados/banco.ts";

const url = process.env.VITE_SUPABASE_URL!;
const get = async (c: string) => (await fetch(`${url}/rest/v1/${c}`, { method: "GET", headers: { apikey: process.env.VITE_SUPABASE_PUBLISHABLE_KEY!, Range: "0-999" } })).json();
const linhas = (await get("refugio_publico?select=*&order=id")) as Record<string, unknown>[];
definirAgora(paraBrasilia((await get("rpc/agora")) as string));
let falhas = 0;
const confere = (nome: string, ok: boolean, detalhe = "") => {
  if (!ok) falhas++;
  console.log(`${ok ? "OK    " : "DIFERE"} ${nome} ${detalhe}`);
};
confere(`${linhas.length} refúgios lidos sem login`, linhas.length === refugios.length);
const lidos = linhas.map(refugioPublicoDe);
for (const r of [...refugios].sort((a, b) => a.id.localeCompare(b.id))) {
  const b = lidos.find((x) => x.id === r.id)!;
  const l = linhas.find((x) => x.id === r.id)!;
  const status = calcularStatus(r.leitura, dispositivoDoRefugio(r.id)!, AGORA);
  const nivelSeed = status === "online" ? calcularNivel(r.leitura) : null;
  const ok =
    b.nome === r.nome && b.tipo === r.tipo && b.bairro === r.bairro && b.latitude === r.latitude && b.longitude === r.longitude &&
    JSON.stringify(b.funcionamento) === JSON.stringify(r.funcionamento) && l.status === status && (l.nivel ?? null) === nivelSeed &&
    (status !== "online" || (b.leitura?.temperatura_c === r.leitura?.temperatura_c && b.leitura?.coletada_em === r.leitura?.coletada_em));
  confere(`${r.id} ${r.nome}`, ok, `status=${String(l.status)} nivel=${String(l.nivel)}`);
}
// o app não pode enxergar o que é do dashboard
const negado = await fetch(`${url}/rest/v1/dispositivo_painel?select=*`, { headers: { apikey: process.env.VITE_SUPABASE_PUBLISHABLE_KEY! } });
confere("sem login não lê o painel do dashboard", !negado.ok || ((await negado.json()) as unknown[]).length === 0, `(HTTP ${negado.status})`);
console.log(falhas ? `\n${falhas} diferença(s)` : "\nTudo igual ao seed");
process.exit(falhas ? 1 : 0);
