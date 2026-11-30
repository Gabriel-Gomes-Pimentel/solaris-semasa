/**
 * Visão geral da BASE do dashboard: lista de refúgios com nível, status do dispositivo e a marca de leitura
 * desatualizada, calculados pelas regras compartilhadas a partir dos dados simulados. A tela completa do Figma
 * (gráfico, cartões e filtros) entra no card seguinte.
 */
import {
  AGORA,
  calcularNivel,
  calcularStatus,
  dispositivoDoRefugio,
  formatarNumero,
  horaDe,
  leituraDesatualizada,
  refugios,
  type Refugio,
} from "@solaris/compartilhado";
import type { CSSProperties } from "react";
import { AvisoOficial, SeloNivel, SeloStatus } from "./refugios/Selos.tsx";
import { ORIGEM_DOS_DADOS } from "./dados/banco.ts";
import { dataBr } from "./dispositivos/Dispositivos.tsx";

/** Uma linha da tabela, com os valores já calculados. */
interface LinhaRefugio {
  refugio: Refugio;
  codigo: string;
  nivel: ReturnType<typeof calcularNivel>;
  status: ReturnType<typeof calcularStatus>;
  desatualizada: boolean;
}

/** Calcula nível, status e desatualizada de cada refúgio. Com falha de sensor ou sem comunicação não há nível atual (RN17). */
function montarLinhas(): LinhaRefugio[] {
  return refugios.map((refugio) => {
    const dispositivo = dispositivoDoRefugio(refugio.id)!;
    const status = calcularStatus(refugio.leitura, dispositivo, AGORA);
    const desatualizada = leituraDesatualizada(refugio.leitura, dispositivo.intervalo_envio_s, AGORA);
    const nivel = status === "online" ? calcularNivel(refugio.leitura) : null;
    return { refugio, codigo: dispositivo.id, nivel, status, desatualizada };
  });
}

export function VisaoGeral() {
  const linhas = montarLinhas();
  return (
    <>
      <header className="cabecalho revela">
        <p className="painel-texto-sobrelinha sobrelinha">Hoje, {dataBr(AGORA.slice(0, 10))}</p>
        <h1 className="painel-texto-titulo">Visão geral dos refúgios</h1>
        <p className="painel-texto-tabela apoio">Base do protótipo · {ORIGEM_DOS_DADOS.toLowerCase()} · atualizado às {horaDe(AGORA)}</p>
      </header>

      <div className="tabela-rolavel revela" style={{ "--i": 1 } as CSSProperties}>
        <table className="tabela painel-texto-tabela">
          <thead>
            <tr>
              <th>Refúgio</th>
              <th>Código</th>
              <th>Nível</th>
              <th>Status do dispositivo</th>
              <th className="numero">No refúgio</th>
              <th className="numero">Na rua</th>
              <th>Última leitura</th>
            </tr>
          </thead>
          <tbody>
            {linhas.map(({ refugio, codigo, nivel, status, desatualizada }, i) => (
              <tr key={refugio.id} className="revela-linha" style={{ "--i": i } as CSSProperties}>
                <td><a className="link-linha painel-texto-tabela-forte" href={`#/refugios/${refugio.id}`}>{refugio.nome}</a></td>
                <td>{codigo}</td>
                <td>
                  <SeloNivel nivel={nivel} />
                </td>
                <td>
                  <SeloStatus status={status} />
                  {desatualizada && status !== "sem_comunicacao" ? <span className="marca"> Desatualizada</span> : null}
                </td>
                <td className="numero">
                  {status === "online" && refugio.leitura?.temperatura_c != null ? `${formatarNumero(refugio.leitura.temperatura_c)} °C` : "—"}
                </td>
                <td className="numero">
                  {status === "online" && refugio.leitura?.temperatura_rua_c != null ? `${formatarNumero(refugio.leitura.temperatura_rua_c)} °C` : "—"}
                </td>
                <td>{refugio.leitura ? `${horaDe(refugio.leitura.coletada_em)}${desatualizada ? " (desatualizada)" : ""}` : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <AvisoOficial />
    </>
  );
}
