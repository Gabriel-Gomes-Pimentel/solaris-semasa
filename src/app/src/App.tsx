/**
 * Tela inicial da BASE do app (pensado primeiro para celular).
 *
 * Lista os refúgios do mais perto para o mais longe, com o nível (cor + palavra) e o status, usando as regras
 * compartilhadas e os dados simulados. A posição é a padrão ("Centro"): a permissão da localização, a escolha
 * do bairro, o mapa, o detalhe e os estados de exceção entram nos cards seguintes. A localização, quando existir,
 * fica só no aparelho (RN18): aqui a distância já é calculada no próprio app, sem enviar nada a lugar nenhum.
 */
import {
  AGORA,
  POSICAO_PADRAO,
  ROTULO_NIVEL,
  abertoAgora,
  calcularNivel,
  calcularStatus,
  dispositivoDoRefugio,
  distanciaKm,
  formatarNumero,
  horaDe,
  refugios,
  type Nivel,
  type Refugio,
} from "@solaris/compartilhado";

/** Uma linha da lista, com os valores já calculados no aparelho. */
interface ItemLista {
  refugio: Refugio;
  distancia: number;
  /** Nível atual, ou nulo quando não há leitura confiável (falha de sensor, sem comunicação ou desatualizada). */
  nivel: Nivel | null;
  aberto: boolean;
}

/** Monta a lista ordenada por distância. Sem leitura confiável o app mostra "Sem nível", nunca um nível antigo (RN05 e RN20). */
function montarLista(): ItemLista[] {
  return refugios
    .map((refugio) => {
      const dispositivo = dispositivoDoRefugio(refugio.id)!;
      const status = calcularStatus(refugio.leitura, dispositivo, AGORA);
      return {
        refugio,
        distancia: distanciaKm(POSICAO_PADRAO, refugio),
        nivel: status === "online" ? calcularNivel(refugio.leitura) : null,
        aberto: abertoAgora(refugio.funcionamento, AGORA),
      };
    })
    .sort((a, b) => a.distancia - b.distancia);
}

export function App() {
  const lista = montarLista();
  return (
    <div className="tela">
      <header className="topo">
        <p className="app-texto-marca marca">Solaris</p>
      </header>

      <main>
        <h1 className="app-texto-titulo">Refúgios perto de você</h1>
        <p className="app-texto-apoio apoio">
          Base do protótipo · posição: {POSICAO_PADRAO.nome} · atualizado {horaDe(AGORA)} · dados simulados
        </p>

        <ul className="lista">
          {lista.map(({ refugio, distancia, nivel, aberto }) => (
            <li key={refugio.id} className={`item nivel-${nivel ?? "sem-nivel"}`}>
              <div className="linha-topo">
                <span className="app-texto-corpo-forte">{refugio.nome}</span>
                <span className="app-texto-corpo-forte">{formatarNumero(distancia)} km</span>
              </div>
              <p className="app-texto-apoio apoio">
                {refugio.bairro} · {refugio.tipo === "aberto" ? "Ao ar livre" : "Local fechado"}
              </p>
              <span className={`selo selo-${nivel ?? "sem-nivel"} app-texto-apoio-forte`}>
                {nivel ? ROTULO_NIVEL[nivel] : "Sem nível"}
              </span>
              <span className="app-texto-apoio apoio"> {aberto ? "Aberto agora" : "Fechado agora"}</span>
            </li>
          ))}
        </ul>
      </main>

      <footer className="aviso app-texto-apoio">Não é alerta oficial. Alertas: Defesa Civil.</footer>
    </div>
  );
}
