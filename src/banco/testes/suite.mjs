/**
 * Mini executor de casos de teste do banco (card #159). Cada caso roda dentro de um SAVEPOINT desfeito no fim,
 * então um caso não afeta o seguinte. O resultado (esperado x observado) é o do caso executado: nada é suposto.
 * Gera o relatório em Markdown e o log, no formato dos casos de teste dos protótipos web.
 */
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const CODIGOS = {
  "23505": "UNIQUE",
  "23514": "CHECK",
  "23503": "chave estrangeira",
  "23502": "NOT NULL",
  "42501": "permissão negada",
  "428C9": "coluna gerada",
  P0002: "registro não existe",
  "42883": "função não existe",
  "55000": "visão não atualizável",
};
export const nomeDoCodigo = (c) => (CODIGOS[c] ? `${c} (${CODIGOS[c]})` : String(c));

export class Suite {
  constructor(client, titulo) {
    this.client = client;
    this.titulo = titulo;
    this.casos = [];
    this.prefixo = "";
    this.violadas = new Set(); // nomes das restrições que algum caso conseguiu violar
  }

  /** Executa um caso. `fn` devolve { ok, obs }. Qualquer erro inesperado reprova o caso. */
  async caso({ grupo, rn, descricao, esperado }, fn) {
    const id = `${this.prefixo}${String(this.casos.length + 1).padStart(3, "0")}`;
    await this.client.query("savepoint caso");
    let r;
    try {
      r = await fn();
    } catch (e) {
      r = { ok: false, obs: `erro inesperado: ${e.code ? nomeDoCodigo(e.code) + " " : ""}${String(e.message).slice(0, 140)}` };
    }
    await this.client.query("rollback to savepoint caso; release savepoint caso");
    this.casos.push({ id, grupo, rn, descricao, esperado, ok: !!r.ok, obs: r.obs ?? "" });
    return r.ok;
  }

  /** Registra um caso medido fora de uma transação (ex.: o que sobrou depois do teste). */
  registrar({ grupo, rn, descricao, esperado, ok, obs }) {
    const id = `${this.prefixo}${String(this.casos.length + 1).padStart(3, "0")}`;
    this.casos.push({ id, grupo, rn, descricao, esperado, ok: !!ok, obs });
  }

  /** Roda um comando; devolve o erro (com `code`) ou null. Usa o próprio savepoint: o erro não derruba o caso. */
  async tentar(sql, params) {
    try {
      if (params) {
        await this.client.query("savepoint t");
        await this.client.query(sql, params);
      } else {
        await this.client.query(`savepoint t; ${sql}`); // sem parâmetros, os dois vão numa ida só
      }
      await this.client.query("release savepoint t");
      return null;
    } catch (e) {
      await this.client.query("rollback to savepoint t; release savepoint t");
      return e;
    }
  }

  /** Roda como um papel (anon, authenticated, service_role) e, se for o caso, como um login (sub do JWT). */
  async como(papel, sub, fn) {
    await this.client.query(`set local role ${papel}; select set_config('request.jwt.claim.sub', '${String(sub ?? "").replace(/'/g, "")}', true)`);
    try {
      return await fn();
    } finally {
      await this.client.query("reset role");
    }
  }

  async linhas(sql, params) {
    return (await this.client.query(sql, params)).rows;
  }

  // ---- atalhos que viram casos ---------------------------------------------------------------------------------
  /** O banco tem de RECUSAR o comando, com o código indicado. */
  recusa(grupo, rn, descricao, sql, codigo, papel = null, sub = null) {
    return this.caso({ grupo, rn, descricao, esperado: `recusa com ${nomeDoCodigo(codigo)}` }, async () => {
      const e = papel ? await this.como(papel, sub, () => this.tentar(sql)) : await this.tentar(sql);
      if (e?.code === codigo && e.constraint) this.violadas.add(e.constraint);
      return { ok: e?.code === codigo, obs: e ? `recusou com ${nomeDoCodigo(e.code)}${e.constraint ? ` [${e.constraint}]` : ""}` : "aceitou (devia recusar)" };
    });
  }

  /** O banco tem de ACEITAR o comando. */
  aceita(grupo, rn, descricao, sql, papel = null, sub = null) {
    return this.caso({ grupo, rn, descricao, esperado: "aceita" }, async () => {
      const e = papel ? await this.como(papel, sub, () => this.tentar(sql)) : await this.tentar(sql);
      return { ok: !e, obs: e ? `recusou com ${nomeDoCodigo(e.code)}: ${String(e.message).slice(0, 90)}` : "aceitou" };
    });
  }

  /** Conta as linhas devolvidas por uma consulta feita como um papel. */
  conta(grupo, rn, descricao, sql, esperadoN, papel, sub = null) {
    return this.caso({ grupo, rn, descricao, esperado: `${esperadoN} linha(s)` }, async () => {
      const r = await this.como(papel, sub, async () => {
        try {
          return { n: (await this.client.query(sql)).rows.length };
        } catch (e) {
          return { erro: e };
        }
      });
      if (r.erro) return { ok: false, obs: `recusou com ${nomeDoCodigo(r.erro.code)}` };
      return { ok: r.n === esperadoN, obs: `${r.n} linha(s)` };
    });
  }

  // ---- relatório -----------------------------------------------------------------------------------------------
  resumo() {
    const ok = this.casos.filter((c) => c.ok).length;
    return { total: this.casos.length, ok, falhou: this.casos.length - ok };
  }

  /** Cabeçalho do log: data, commit e comando (como nos logs dos protótipos web). */
  cabecalho(comando) {
    let commit = "?";
    try {
      const pasta = dirname(dirname(fileURLToPath(import.meta.url))); // src/banco
      commit = execFileSync("git", ["rev-parse", "--short", "HEAD"], { encoding: "utf8", cwd: pasta }).trim();
      // se o código do banco tem alteração não commitada, o hash sozinho não diz em que versão o teste rodou
      if (execFileSync("git", ["status", "--porcelain", "--", "."], { encoding: "utf8", cwd: pasta }).trim()) commit += " (com alterações ainda não commitadas em src/banco)";
    } catch {
      // fora do git: segue sem o commit
    }
    const data = new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", dateStyle: "short", timeStyle: "short" });
    return { data, commit, comando };
  }

  escreverLog(arquivo, comando) {
    const h = this.cabecalho(comando);
    const r = this.resumo();
    const linhas = [`# ${this.titulo}`, `# data: ${h.data} (Brasília) | commit: ${h.commit} | comando: ${h.comando}`, ""];
    for (const c of this.casos) linhas.push(`${c.ok ? "PASSOU " : "FALHOU "} ${c.id}  ${c.descricao}  | esperado: ${c.esperado} | observado: ${c.obs}`);
    linhas.push("", `${r.ok} passaram, ${r.falhou} falharam, ${r.total} no total`, `exit=${r.falhou ? 1 : 0}`);
    mkdirSync(dirname(arquivo), { recursive: true });
    writeFileSync(arquivo, linhas.join("\n") + "\n", "utf8");
  }

  /** Documento completo: título, introdução, resumo por grupo, as tabelas de casos e o rodapé. */
  escreverMarkdown(arquivo, { introducao, rodape = "" }) {
    const grupos = [...new Set(this.casos.map((c) => c.grupo))];
    const r = this.resumo();
    const resumo = ["| Grupo | Casos | Passaram | Falharam |", "|---|---:|---:|---:|"];
    for (const g of grupos) {
      const l = this.casos.filter((c) => c.grupo === g);
      resumo.push(`| ${g} | ${l.length} | ${l.filter((c) => c.ok).length} | ${l.filter((c) => !c.ok).length} |`);
    }
    resumo.push(`| **Total** | **${r.total}** | **${r.ok}** | **${r.falhou}** |`);
    const h = this.cabecalho("");
    const texto = [
      `# ${this.titulo}`, "", introducao.trim(), "",
      `Última execução: **${h.data}** (horário de Brasília), commit ${h.commit.includes("(") ? h.commit : "\`" + h.commit + "\`"}. **${r.ok} de ${r.total} casos passaram.**`, "",
      "## Resumo", "", resumo.join("\n"), "", "## Casos", "", this.tabelas(), rodape.trim(), "",
    ].join("\n");
    mkdirSync(dirname(arquivo), { recursive: true });
    writeFileSync(arquivo, texto, "utf8");
  }

  /** Tabelas por grupo, com o esperado e o observado de cada caso. */
  tabelas() {
    const grupos = [...new Set(this.casos.map((c) => c.grupo))];
    const esc = (s) => String(s).replace(/\|/g, "\\|").replace(/\n/g, " ");
    const partes = [];
    for (const g of grupos) {
      const lista = this.casos.filter((c) => c.grupo === g);
      partes.push(`### ${g}`, "", "| ID | RF / RN | Caso | Resultado esperado | Resultado observado | |", "|---|---|---|---|---|:---:|");
      for (const c of lista) partes.push(`| ${c.id} | ${esc(c.rn)} | ${esc(c.descricao)} | ${esc(c.esperado)} | ${esc(c.obs)} | ${c.ok ? "Passou" : "**Falhou**"} |`);
      partes.push("");
    }
    return partes.join("\n");
  }
}
