import { defineConfig } from "vitest/config";

/** Só o fluxo contra o banco real (scripts/fluxo-banco.e2e.ts). O `npm test` normal NÃO roda isto. */
export default defineConfig({ test: { include: ["scripts/**/*.e2e.ts"], testTimeout: 60_000 } });
