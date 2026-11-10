/**
 * Gera `src/tokens.css` a partir de `src/tokens.ts` (a única fonte dos design tokens).
 *
 * Uso: `npm run tokens` (na raiz). O arquivo gerado tem variáveis CSS e uma classe por estilo de texto:
 *   --painel-cor-fundo, --app-cor-papel, --painel-espaco-1, --app-esp-1, ...
 *   .painel-texto-corpo, .app-texto-titulo, ...
 * Não edite `tokens.css` à mão: a próxima geração apaga a edição e o teste de tokens falha.
 */
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  coresApp,
  coresPainel,
  estilosTextoApp,
  estilosTextoPainel,
  medidasApp,
  medidasPainel,
  type EstiloTexto,
} from "../src/tokens.ts";

/** Monta o texto do `tokens.css`. Exportada para o teste comparar com o arquivo gravado. */
export function montarCss(): string {
  const linhas: string[] = [
    "/* GERADO por `npm run tokens` a partir de src/tokens.ts. Não edite à mão. */",
    ":root {",
    "  /* Dashboard: cores */",
  ];
  for (const [nome, valor] of Object.entries(coresPainel)) linhas.push(`  --painel-cor-${nome}: ${valor};`);
  linhas.push("", "  /* Dashboard: medidas */");
  for (const [nome, valor] of Object.entries(medidasPainel)) linhas.push(`  --painel-${nome}: ${valor}px;`);
  linhas.push("", "  /* App: cores */");
  for (const [nome, valor] of Object.entries(coresApp)) linhas.push(`  --app-cor-${nome}: ${valor};`);
  linhas.push("", "  /* App: medidas */");
  for (const [nome, valor] of Object.entries(medidasApp)) linhas.push(`  --app-${nome}: ${valor}px;`);
  linhas.push("}", "");
  linhas.push(...classesDeTexto("painel", estilosTextoPainel), ...classesDeTexto("app", estilosTextoApp));
  return linhas.join("\n");
}

/** Uma classe CSS por estilo de texto, como `.painel-texto-corpo`. */
function classesDeTexto(prefixo: string, estilos: Record<string, EstiloTexto>): string[] {
  const linhas: string[] = [];
  for (const [nome, e] of Object.entries(estilos)) {
    const espacamento = e.espacamentoEmPercentual ? `${e.espacamento / 100}em` : `${e.espacamento}px`;
    linhas.push(
      `.${prefixo}-texto-${nome} {`,
      `  font-family: "${e.familia}", system-ui, sans-serif;`,
      `  font-weight: ${e.peso};`,
      `  font-size: ${e.tamanho}px;`,
      `  line-height: ${e.linha}px;`,
      `  letter-spacing: ${espacamento};`,
      "}",
      "",
    );
  }
  return linhas;
}

// Só grava quando o arquivo é executado direto (e não quando o teste importa `montarCss`).
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const destino = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "tokens.css");
  writeFileSync(destino, montarCss(), "utf-8");
  console.log(`tokens.css gravado em ${destino}`);
}
