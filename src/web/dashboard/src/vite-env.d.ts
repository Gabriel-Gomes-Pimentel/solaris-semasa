/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Endereço do projeto Supabase. Sem ele (e sem a chave pública), o dashboard usa os dados simulados. */
  readonly VITE_SUPABASE_URL?: string;
  /** Chave PÚBLICA (publishable) do Supabase. Nunca a secreta. */
  readonly VITE_SUPABASE_PUBLISHABLE_KEY?: string;
  /** Endereço do servidor (src/servidor) para criar usuários. Vazio: o mesmo endereço do painel. */
  readonly VITE_API_URL?: string;
}
