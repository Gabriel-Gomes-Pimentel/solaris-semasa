/**
 * Tela inicial da BASE do dashboard.
 *
 * Mostra a lista de refúgios com nível, status do dispositivo e a marca de leitura desatualizada, calculados
 * pelas regras compartilhadas a partir dos dados simulados. Serve para provar que a base funciona (tokens,
 * dados e regras vêm de `@solaris/compartilhado`); as telas completas do Figma entram nos cards seguintes
 * (login e perfis, visão geral, refúgios, histórico, dispositivos, cadastro e manutenção).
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

export function App() {
  const linhas = montarLinhas();
  return (
    <div className="pagina">
      <header className="cabecalho">
        <div>
          <p className="painel-texto-sobrelinha sobrelinha">SEMASA · Prefeitura de Santo André</p>
          <h1 className="painel-texto-titulo">Solaris — refúgios climáticos</h1>
          <p className="painel-texto-tabela apoio">
            Base do protótipo do dashboard · dados simulados · agora: 29/10/2026, {horaDe(AGORA)}
          </p>
        </div>
      </header>

      <main>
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
            {linhas.map(({ refugio, codigo, nivel, status, desatualizada }) => (
              <tr key={refugio.id}>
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
      </main>
    </div>
  );
}
