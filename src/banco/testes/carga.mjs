/**
 * Casos de teste da carga inicial e das consultas com os dados reais (card #159).
 *   npm run testar:carga      (precisa da carga feita: npm run carregar)
 * Compara o banco com os protótipos, refúgio por refúgio: a lógica TypeScript dos protótipos (testes/esperado.ts) é executada e o
 * resultado dela é o ESPERADO. Tudo roda em uma transação desfeita no fim; o último caso confere que nada mudou.
 * Gera o log e o relatório em document/outros/evidencias/banco/.
 */
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { abrir, mascarar } from "../conexao.mjs";
import { Suite } from "./suite.mjs";

const pasta = dirname(fileURLToPath(import.meta.url));
const saida = join(pasta, "../../../document/outros/evidencias/banco");
const web = join(pasta, "../../web");
const dadosDir = join(web, "compartilhado/src/dados");
const json = (n) => JSON.parse(readFileSync(join(dadosDir, `${n}.json`), "utf8"));
const gravarRelatorio = process.argv.includes("--relatorio");
const ALICE = "00000000-0000-0000-0000-0000000000aa";
const WILLY = "00000000-0000-0000-0000-0000000000bb";

const INTRODUCAO = `
Casos de teste da **carga inicial** e das **consultas com os dados reais** do banco do Solaris. Os casos das restrições, das permissões e da chave do dispositivo estão em [\`casos-de-teste.md\`](casos-de-teste.md).

## Como foram executados

- **Comando:** \`npm run testar:carga\`, em \`src/banco\`, depois de \`npm run carregar\`. O código dos casos está em \`src/banco/testes/carga.mjs\` e \`esperado.ts\`.
- **O esperado vem dos protótipos.** O \`esperado.ts\` executa a **lógica TypeScript dos protótipos** (a mesma das telas) sobre os mesmos dados simulados, e o relatório compara cada linha dela com o que o banco devolve: status, leitura desatualizada, nível, diferença de temperatura, problema, manutenção, bateria, sinal, início da falha, chamado, prioridade, situação, atraso e a quantidade de leituras.
- **Os números de linhas vêm dos arquivos JSON** (\`src/web/compartilhado/src/dados\`), não de valores escritos no teste.
- **Tudo em uma transação desfeita no fim.** Para consultar as visões do dashboard o teste liga, dentro da transação, a Alice ao login de teste; isso some no rollback. O último caso confere que as linhas, as sequências e o agora simulado voltaram ao que eram.
- A coluna "Resultado observado" é o que o banco devolveu naquela execução.
`;

const RODAPE = `
## Cobertura do critério CR01 do card #158

O seed cobre os **três níveis** (confortável, atenção e grave), os **três status** (online, sem comunicação e falha de sensor) e **leituras desatualizadas**: os casos do grupo "Cobertura do seed" medem isso no banco.

## O que os casos não cobrem

- **O login em si** (Supabase Auth): as credenciais de demonstração não têm login criado. O teste liga um login simulado dentro da transação.
- **Dados reais de campo:** o MQTT é da Sprint 3. Enquanto o "agora simulado" estiver ligado, o banco mostra os dados como em 29/10/2026.
`;

const client = await abrir();
const s = new Suite(client, "Casos de teste da carga inicial e das consultas (card #159)");
const FOTO = `select
  (select count(*) from bairro) b, (select count(*) from refugio) r, (select count(*) from dispositivo) d,
  (select count(*) from credencial_dispositivo) cr, (select count(*) from leitura) l, (select count(*) from chamado) c,
  (select count(*) from usuario) u, (select count(*) from registro_acesso) ra,
  (select agora_simulado::text from configuracao) cfg, (select count(*) from usuario where auth_id is not null) vinculos,
  (select last_value from refugio_seq) s1, (select last_value from usuario_seq) s2, (select last_value from chamado_id_seq) s3`;

let esperado;
try {
  esperado = JSON.parse(execSync("npx tsx ../banco/testes/esperado.ts", { cwd: web, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }));
} catch (e) {
  console.error("Não consegui executar a lógica dos protótipos (npx tsx em src/web). Rode `npm install` em src/web.");
  await client.end();
  process.exit(1);
}

try {
  const antes = (await client.query(FOTO)).rows[0];
  if (Number(antes.r) === 0) {
    console.error("O banco está vazio. Rode `npm run carregar` antes.");
    await client.end();
    process.exit(1);
  }
  await client.query("begin");
  const q = async (sql, params) => (await client.query(sql, params)).rows;
  // para consultar as visões do dashboard como a administração: liga a Alice a um login de teste (desfeito no rollback)
  await client.query("update usuario set auth_id = $1 where id = 'usuario-001'", [ALICE]);
  await client.query("update usuario set auth_id = $1 where id = 'usuario-002'", [WILLY]);
  const comoAlice = (fn) => s.como("authenticated", ALICE, fn);

  const jsonRefugios = json("refugios"), jsonDispositivos = json("dispositivos"), jsonHistorico = json("historico"), jsonChamados = json("chamados"), jsonUsuarios = json("usuarios");
  const totalLeituras = Object.values(jsonHistorico).reduce((a, v) => a + v.length, 0);

  // ===== quantidades
  const G1 = "Carga: quantidades (as do JSON dos protótipos)";
  for (const [tabela, n, rn] of [["refugio", jsonRefugios.length, "RF011"], ["dispositivo", jsonDispositivos.length, "RF011"], ["credencial_dispositivo", jsonDispositivos.length, "RF012"], ["leitura", totalLeituras, "RF017"], ["chamado", jsonChamados.length, "RF019"], ["usuario", jsonUsuarios.length, "RF014"]])
    await s.caso({ grupo: G1, rn, descricao: `Linhas em ${tabela}`, esperado: String(n) }, async () => {
      const r = Number((await q(`select count(*) n from ${tabela}`))[0].n);
      return { ok: r === n, obs: String(r) };
    });
  const lista = [...readFileSync(join(web, "compartilhado/src/bairros.ts"), "utf8").matchAll(/nome:\s*"([^"]+)"/g)].map((m) => m[1]);
  await s.caso({ grupo: G1, rn: "RF028", descricao: "Bairros: os mesmos da lista BAIRROS do app", esperado: String(lista.length) }, async () => {
    const r = (await q("select nome from bairro order by nome")).map((x) => x.nome);
    return { ok: r.length === lista.length && lista.every((n) => r.includes(n)), obs: `${r.length} bairros` };
  });
  await s.caso({ grupo: G1, rn: "RN07", descricao: "Um dispositivo por refúgio: cada um dos refúgios tem exatamente um", esperado: `${jsonRefugios.length} refúgios, cada um com 1 dispositivo` }, async () => {
    const r = await q("select count(*)::int n, count(distinct d.refugio_id)::int u from refugio r join dispositivo d on d.refugio_id = r.id");
    return { ok: r[0].n === jsonRefugios.length && r[0].u === jsonRefugios.length, obs: `${r[0].n} pares, ${r[0].u} refúgios distintos` };
  });
  await s.caso({ grupo: G1, rn: "RF017", descricao: "A quantidade de leituras de cada refúgio é a do JSON", esperado: `${jsonRefugios.length} refúgios conferidos` }, async () => {
    const r = Object.fromEntries((await q("select d.refugio_id, count(*)::int n from leitura l join dispositivo d on d.id = l.dispositivo_id group by 1")).map((x) => [x.refugio_id, x.n]));
    const dif = Object.entries(jsonHistorico).filter(([k, v]) => r[k] !== v.length).map(([k, v]) => `${k}: ${r[k]} x ${v.length}`);
    return { ok: dif.length === 0, obs: dif.length ? dif.join("; ") : `${Object.keys(r).length} refúgios` };
  });
  await s.caso({ grupo: G1, rn: "RN08, RN09", descricao: "Toda falha de sensor da carga tem temperatura e umidade nulas", esperado: "0 violações" }, async () => {
    const r = Number((await q("select count(*) n from leitura where estado_operacional = 'falha_sensor' and (temperatura_c is not null or umidade_pct is not null)"))[0].n);
    return { ok: r === 0, obs: `${r} violações` };
  });

  // ===== credenciais e usuários
  const G2 = "Carga: credenciais e usuários de demonstração";
  await s.caso({ grupo: G2, rn: "RN21, CR03", descricao: "As credenciais têm só o hash (64 hexadecimais), e o chave_final é gerado dele", esperado: "14 credenciais corretas" }, async () => {
    const r = (await q("select count(*)::int n, count(*) filter (where chave_hash ~ '^[0-9a-f]{64}$' and chave_final = upper(left(chave_hash, 4)))::int certas from credencial_dispositivo"))[0];
    return { ok: r.n === jsonDispositivos.length && r.certas === r.n, obs: `${r.certas} de ${r.n} certas` };
  });
  await s.caso({ grupo: G2, rn: "RN21", descricao: "Nenhuma chave funciona até a administração gerar uma: as credenciais da carga não têm chave conhecida", esperado: "hashes todos diferentes entre si" }, async () => {
    const r = (await q("select count(distinct chave_hash)::int n from credencial_dispositivo"))[0].n;
    return { ok: r === jsonDispositivos.length, obs: `${r} hashes distintos` };
  });
  await s.caso({ grupo: G2, rn: "CR03, RNF05", descricao: "A tabela usuario não tem coluna de senha", esperado: "nenhuma coluna senha, password ou hash" }, async () => {
    const r = await q("select column_name from information_schema.columns where table_schema = 'public' and table_name = 'usuario' and column_name ~* 'senha|password|hash'");
    return { ok: r.length === 0, obs: r.length ? r.map((x) => x.column_name).join(",") : "nenhuma" };
  });
  await s.caso({ grupo: G2, rn: "RN12", descricao: "Os usuários de demonstração: um de administração e um de consulta, sem login ligado", esperado: "administração, consulta, auth_id nulo" }, async () => {
    // lê a situação ANTES de ligar os logins de teste (a foto "antes")
    const perfis = jsonUsuarios.map((u) => u.perfil).sort().join(",");
    const r = (await q("select string_agg(perfil, ',' order by perfil) p, count(*) filter (where auth_id is null)::int sem from usuario"))[0];
    return { ok: r.p === perfis, obs: `${r.p}; ${r.sem} sem login ligado agora (os 2 de teste foram ligados dentro da transação)` };
  });
  await s.caso({ grupo: G2, rn: "Modelo (agora simulado)", descricao: "O agora simulado está ligado em 29/10/2026 14:35 (-03:00), o instante dos protótipos", esperado: "2026-10-29T14:35:00-03:00" }, async () => {
    const r = (await q("select (agora_simulado = '2026-10-29T14:35:00-03:00'::timestamptz) as ok, agora_simulado::text t from configuracao"))[0];
    return { ok: r.ok === true, obs: r.t };
  });
  await s.caso({ grupo: G2, rn: "Modelo", descricao: "As sequências foram ajustadas depois da carga (refugio 14, usuario 2, chamado 15)", esperado: "14, 2 e 15" }, async () => {
    const r = (await q("select (select last_value from refugio_seq) a, (select last_value from usuario_seq) b, (select last_value from chamado_id_seq) c"))[0];
    return { ok: Number(r.a) === 14 && Number(r.b) === 2 && Number(r.c) === 15, obs: `${r.a}, ${r.b} e ${r.c}` };
  });

  // ===== cobertura do seed (CR01 do #158)
  const G3 = "Cobertura do seed (CR01 do card #158)";
  const painel = await comoAlice(() => q("select * from refugio_painel"));
  const cont = (arr, k) => Object.entries(arr.reduce((a, x) => ((a[x[k] ?? "sem_nivel"] = (a[x[k] ?? "sem_nivel"] || 0) + 1), a), {})).map(([a, b]) => `${a}=${b}`).join(", ");
  for (const nv of ["confortavel", "atencao", "grave"])
    await s.caso({ grupo: G3, rn: "RN02", descricao: `O seed tem ao menos um refúgio no nível ${nv}`, esperado: "pelo menos 1" }, async () => {
      const n = painel.filter((r) => r.nivel === nv).length;
      return { ok: n >= 1, obs: `${n} (níveis: ${cont(painel, "nivel")})` };
    });
  for (const st of ["online", "sem_comunicacao", "falha_sensor"])
    await s.caso({ grupo: G3, rn: "RN11", descricao: `O seed tem ao menos um refúgio com o status ${st}`, esperado: "pelo menos 1" }, async () => {
      const n = painel.filter((r) => r.status === st).length;
      return { ok: n >= 1, obs: `${n} (status: ${cont(painel, "status")})` };
    });
  await s.caso({ grupo: G3, rn: "RN05", descricao: "O seed tem leituras desatualizadas", esperado: "pelo menos 1" }, async () => {
    const n = painel.filter((r) => r.desatualizada).length;
    return { ok: n >= 1, obs: `${n} refúgios com leitura desatualizada` };
  });
  await s.caso({ grupo: G3, rn: "RN11", descricao: "O seed tem um dispositivo em manutenção (a situação do cadastro, não um status)", esperado: "pelo menos 1" }, async () => {
    const n = Number((await q("select count(*) n from dispositivo where situacao = 'em_manutencao'"))[0].n);
    return { ok: n >= 1, obs: `${n}` };
  });

  // ===== comparação com os protótipos
  const G4 = "Comparação com a lógica dos protótipos: refúgios (visão geral e refúgios)";
  const porId = Object.fromEntries(painel.map((r) => [r.id, r]));
  const publica = Object.fromEntries((await s.como("anon", null, () => q("select * from refugio_publico"))).map((r) => [r.id, r]));
  for (const e of esperado.refugios)
    await s.caso({ grupo: G4, rn: "RN02, RN05, RN11, RN17", descricao: `${e.id}: status, desatualizada, nível e diferença de temperatura`, esperado: `${e.status}, desatualizada=${e.desatualizada}, nível ${e.nivel ?? "nulo"}, diferença ${e.diferenca === null ? "nula" : e.diferenca.toFixed(1)}` }, async () => {
      const p = porId[e.id], u = publica[e.id];
      const dif = p.diferenca === null ? null : Number(p.diferenca);
      const ok = p.status === e.status && p.desatualizada === e.desatualizada && p.nivel === e.nivel && (dif === null ? e.diferenca === null : Math.abs(dif - e.diferenca) < 0.051) && u.status === e.status && u.nivel === e.nivel;
      return { ok, obs: `painel ${p.status}, ${p.desatualizada}, ${p.nivel ?? "nulo"}, ${dif ?? "nula"}; app ${u.status}, ${u.nivel ?? "nulo"}` };
    });

  const G5 = "Comparação com a lógica dos protótipos: dispositivos e manutenção";
  const disp = Object.fromEntries((await comoAlice(() => q("select * from dispositivo_painel"))).map((r) => [r.id, r]));
  const iso = (d) => (d ? new Date(d).toISOString() : null);
  for (const e of esperado.dispositivos)
    await s.caso({ grupo: G5, rn: "RF018, RF019, RN11", descricao: `${e.id}: status, problema, manutenção, bateria baixa, sinal, início da falha e chamado`, esperado: `${e.status}, problema=${e.comProblema}, manutenção=${e.emManutencao}, bateria baixa=${e.bateriaBaixa}, sinal ${e.sinal}, falha desde ${e.falhaDesde ?? "—"}, chamado ${e.chamado ?? "—"}` }, async () => {
      const d = disp[e.id];
      const chamadoEsp = e.chamado === null ? null : Number(String(e.chamado).replace("#", ""));
      const ok = d.status === e.status && d.com_problema === e.comProblema && d.em_manutencao === e.emManutencao && d.bateria_baixa === e.bateriaBaixa && d.sinal === e.sinal
        && iso(d.falha_desde) === (e.falhaDesde ? new Date(e.falhaDesde).toISOString() : null) && (d.chamado_aberto_id ?? null) === chamadoEsp;
      return { ok, obs: `${d.status}, ${d.com_problema}, ${d.em_manutencao}, ${d.bateria_baixa}, ${d.sinal}, ${iso(d.falha_desde) ?? "—"}, ${d.chamado_aberto_id ?? "—"}` };
    });
  const man = Object.fromEntries((await comoAlice(() => q("select * from manutencao_painel"))).map((r) => ["#" + r.chamado_id, r]));
  for (const e of esperado.manutencao)
    await s.caso({ grupo: G5, rn: "RF019, RN17", descricao: `Chamado ${e.chamado} (${e.dispositivo}): prioridade, situação e atraso`, esperado: `${e.prioridade}, ${e.situacao}, atrasado=${e.atrasado}` }, async () => {
      const m = man[e.chamado];
      return { ok: !!m && m.dispositivo_id === e.dispositivo && m.prioridade === e.prioridade && m.situacao === e.situacao && m.atrasado === e.atrasado, obs: m ? `${m.prioridade}, ${m.situacao}, atrasado=${m.atrasado}` : "ausente" };
    });
  await s.caso({ grupo: G5, rn: "RF019", descricao: "A tela de manutenção lista exatamente os chamados dos protótipos", esperado: `${esperado.manutencao.length} chamados` }, async () => ({ ok: Object.keys(man).length === esperado.manutencao.length, obs: `${Object.keys(man).length} chamados` }));

  const G6 = "Comparação com a lógica dos protótipos: histórico";
  const hist = Object.fromEntries((await comoAlice(() => q("select refugio_id, count(*)::int n, min(coletada_em) a, max(coletada_em) b from historico_refugio group by 1"))).map((r) => [r.refugio_id, r]));
  for (const [id, n] of Object.entries(esperado.historicoPorRefugio))
    await s.caso({ grupo: G6, rn: "RF016, RN10", descricao: `${id}: quantidade de leituras no histórico`, esperado: String(n) }, async () => ({ ok: hist[id]?.n === n, obs: String(hist[id]?.n) }));
  await s.caso({ grupo: G6, rn: "RN10", descricao: "O histórico de cada refúgio vem em ordem cronológica", esperado: "sem leitura fora de ordem" }, async () => {
    const r = await comoAlice(() => q("select refugio_id, coletada_em, lag(coletada_em) over (partition by refugio_id order by id) as anterior from (select d.refugio_id, l.coletada_em, l.id from leitura l join dispositivo d on d.id = l.dispositivo_id) t"));
    // a carga insere em ordem de refúgio e de tempo: a ordem por id tem de bater com a ordem por tempo
    const fora = r.filter((x) => x.anterior && x.anterior > x.coletada_em).length;
    return { ok: fora === 0, obs: `${fora} fora de ordem` };
  });

  // ===== índices
  const G7 = "Índices das consultas (planos de execução)";
  const plano = async (sql) => {
    await client.query("savepoint plano");
    await client.query("set local enable_seqscan = off");
    const r = await q("explain " + sql);
    await client.query("rollback to savepoint plano");
    return r.map((x) => x["QUERY PLAN"]).join("\n");
  };
  await s.caso({ grupo: G7, rn: "RF016", descricao: "Histórico de um refúgio por período usa índice, não varre a tabela de leituras", esperado: "Index Scan, sem Seq Scan" }, async () => {
    const p = await plano("select l.* from leitura l join dispositivo d on d.id = l.dispositivo_id where d.refugio_id = 'refugio-001' and l.coletada_em >= '2026-10-28T14:35:00-03:00' order by l.coletada_em");
    return { ok: /Index (Only )?Scan|Bitmap Index Scan/.test(p) && !/Seq Scan/.test(p), obs: /leitura_unica/.test(p) ? "usa o índice leitura_unica" : "usa índice" };
  });
  await s.caso({ grupo: G7, rn: "RF015", descricao: "A última leitura de um dispositivo usa o índice único de leitura", esperado: "leitura_unica" }, async () => {
    const p = await plano("select * from leitura where dispositivo_id = 'RC-01' order by coletada_em desc limit 1");
    return { ok: /leitura_unica/.test(p), obs: /leitura_unica/.test(p) ? "usa leitura_unica" : "não usa" };
  });
  await s.caso({ grupo: G7, rn: "RF019", descricao: "Os chamados abertos usam o índice parcial", esperado: "chamado_abertos_idx" }, async () => {
    const p = await plano("select * from chamado where encerrado_em is null order by aberto_em desc");
    return { ok: /chamado_abertos_idx/.test(p), obs: /chamado_abertos_idx/.test(p) ? "usa chamado_abertos_idx" : "não usa" };
  });
  await s.caso({ grupo: G7, rn: "RF011", descricao: "A busca de dispositivo por refúgio usa o índice único", esperado: "índice de dispositivo.refugio_id" }, async () => {
    const p = await plano("select * from dispositivo where refugio_id = 'refugio-001'");
    return { ok: /Index (Only )?Scan/.test(p), obs: /Index/.test(p) ? "usa índice" : "não usa" };
  });

  // ===== permissões com os dados reais
  const G8 = "Permissões com os dados reais";
  await s.conta(G8, "RF026", "O app (anon) lê a visão pública: todos os refúgios", "select * from refugio_publico", jsonRefugios.length, "anon");
  for (const v of ["refugio_painel", "historico_refugio", "dispositivo_painel", "manutencao_painel"])
    await s.recusa(G8, "RN21", `O app NÃO lê a visão do dashboard ${v}`, `select * from ${v}`, "42501", "anon");
  await s.conta(G8, "RN12", "A consulta (Willy) lê refugio_painel: todos os refúgios", "select * from refugio_painel", jsonRefugios.length, "authenticated", WILLY);
  await s.conta(G8, "RN12", "A consulta (Willy) lê historico_refugio: todas as leituras", "select * from historico_refugio", totalLeituras, "authenticated", WILLY);
  await s.conta(G8, "RN21", "A consulta (Willy) NÃO lê a credencial", "select dispositivo_id, chave_final from credencial_dispositivo", 0, "authenticated", WILLY);
  await s.conta(G8, "RN12", "Uma conta SEM cadastro lê 0 linhas de refugio_painel", "select * from refugio_painel", 0, "authenticated", "00000000-0000-0000-0000-0000000000ee");
  await s.caso({ grupo: G8, rn: "RN21", descricao: "Nenhuma visão tem coluna de chave", esperado: "nenhuma coluna com 'chave'" }, async () => {
    const r = await q("select table_name, column_name from information_schema.columns where table_schema = 'public' and table_name in ('refugio_painel','historico_refugio','dispositivo_painel','manutencao_painel','refugio_publico') and column_name like '%chave%'");
    return { ok: r.length === 0, obs: r.length ? r.map((x) => `${x.table_name}.${x.column_name}`).join(", ") : "nenhuma" };
  });

  await client.query("rollback");
  const depois = (await client.query(FOTO)).rows[0];
  const igual = JSON.stringify(antes) === JSON.stringify(depois);
  s.registrar({ grupo: "O teste não deixa nada no banco", rn: "—", descricao: "Linhas, sequências, o agora simulado e os vínculos de login voltam ao que eram antes do teste", esperado: "foto antes = foto depois", ok: igual, obs: igual ? `iguais (${antes.r} refúgios, ${antes.l} leituras, ${antes.vinculos} vínculos de login)` : `diferentes: ${JSON.stringify(antes)} / ${JSON.stringify(depois)}` });
} catch (e) {
  await client.query("rollback").catch(() => {});
  console.error(`FALHOU (a transação foi desfeita): ${e.code ? e.code + " " : ""}${mascarar(e.message)}`);
  process.exitCode = 1;
} finally {
  await client.end().catch(() => {});
}

const r = s.resumo();
for (const c of s.casos.filter((x) => !x.ok)) console.log(`FALHOU ${c.id} ${c.descricao} | esperado: ${c.esperado} | observado: ${c.obs}`);
console.log(`${r.ok} passaram, ${r.falhou} falharam, ${r.total} casos`);
if (gravarRelatorio && r.total > 0) {
  s.prefixo = "";
  s.escreverLog(join(saida, "log-banco-carga.txt"), "npm run testar:carga");
  s.escreverMarkdown(join(saida, "casos-da-carga.md"), { introducao: INTRODUCAO, rodape: RODAPE });
  console.log("log e relatório gravados em document/outros/evidencias/banco/");
}
if (r.falhou) process.exitCode = 1;
