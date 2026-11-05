/**
 * Visão geral da BASE do dashboard: lista de refúgios com nível, status do dispositivo e a marca de leitura
 * desatualizada, calculados pelas regras compartilhadas a partir dos dados simulados. A tela completa do Figma
 * (gráfico, cartões e filtros) entra no card seguinte.
 */
import {
  AGORA,
  ROTULO_NIVEL,
  ROTULO_STATUS,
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
        <p className="painel-texto-sobrelinha sobrelinha">Hoje, 29/10/2026</p>
        <h1 className="painel-texto-titulo">Visão geral dos refúgios</h1>
        <p className="painel-texto-tabela apoio">Base do protótipo · dados simulados · atualizado às {horaDe(AGORA)}</p>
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
                <td className="painel-texto-tabela-forte">{refugio.nome}</td>
                <td>{codigo}</td>
                <td>
                  <span className={`selo selo-${nivel ?? "sem-nivel"}`}>{nivel ? ROTULO_NIVEL[nivel] : "Sem nível"}</span>
                </td>
                <td>
                  <span className={`selo selo-status-${status}`}>{ROTULO_STATUS[status]}</span>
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
    </>
  );
}
