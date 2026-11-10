/**
 * Dados simulados dos protótipos, com tipos do contrato.
 *
 * Os JSON desta pasta são GERADOS por `npm run dados` (veja `scripts/gerar-dados.ts`): não edite à mão.
 * São fictícios, sem dado pessoal e sem senha. Para o "agora" simulado, use `AGORA` (`../agora.ts`).
 */
import type { Chamado, Dispositivo, Historico, Refugio, Usuario } from "../tipos.ts";
import chamadosJson from "./chamados.json";
import dispositivosJson from "./dispositivos.json";
import historicoJson from "./historico.json";
import refugiosJson from "./refugios.json";
import usuariosJson from "./usuarios.json";

// O JSON entra com tipos "largos" (string no lugar de uniões); a conversão é conferida pelos testes de contrato.
export const refugios = refugiosJson as unknown as Refugio[];
export const dispositivos = dispositivosJson as unknown as Dispositivo[];
export const chamados = chamadosJson as unknown as Chamado[];
export const usuarios = usuariosJson as unknown as Usuario[];
export const historico = historicoJson as unknown as Historico;

/** Dispositivo vinculado a um refúgio (cada dispositivo se vincula a um único refúgio, RN07). */
export function dispositivoDoRefugio(refugioId: string): Dispositivo | undefined {
  return dispositivos.find((d) => d.refugio_id === refugioId);
}

/** Chamados de manutenção de um dispositivo, do mais recente para o mais antigo. */
export function chamadosDoDispositivo(dispositivoId: string): Chamado[] {
  return chamados
    .filter((c) => c.dispositivo_id === dispositivoId)
    .sort((a, b) => Date.parse(b.aberto_em) - Date.parse(a.aberto_em));
}
