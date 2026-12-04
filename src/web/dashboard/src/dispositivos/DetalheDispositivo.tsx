/**
 * Detalhe de um dispositivo (`#/dispositivos/<id>`): status, sensores, dados do equipamento, chamado de manutenção e a
 * credencial. A credencial (rotacionar e revogar a chave) só aparece para a administração, e a chave nunca é mostrada
 * inteira: só o final mascarado (RN12 e RN21). Rotacionar e revogar são simulações da sessão.
 */
import { useState, type CSSProperties } from "react";
import { AGORA, dispositivos, horaDe } from "@solaris/compartilhado";
import type { Perfil } from "@solaris/compartilhado";
import { chaveRevogada, revogarChave, rotacionarChave } from "../dados/armazem.ts";
import { MODO_BANCO, ORIGEM_DOS_DADOS, chaveRevogadaNoBanco, trocarChaveNoBanco } from "../dados/banco.ts";
import { dataHoraDe, haQuanto } from "../refugios/logica.ts";
import { SeloDoDispositivo, dataBr } from "./Dispositivos.tsx";
import { montarLinhaDispositivo, sensoresDe } from "./logica.ts";

const indice = (n: number): CSSProperties => ({ "--i": n }) as CSSProperties;

export function DetalheDispositivo({ id, perfil }: { id: string; perfil: Perfil }) {
  const [, atualizar] = useState(0);
  const [confirmando, setConfirmando] = useState<"rotacionar" | "revogar" | null>(null);
  const [aviso, setAviso] = useState("");
  /** A chave recém-gerada: só existe aqui, enquanto o diálogo está aberto. Nunca vai para o console nem para o armazenamento. */
  const [chaveNova, setChaveNova] = useState<string | null>(null);
  const [copiada, setCopiada] = useState(false);
  const d = dispositivos.find((x) => x.id === id);
  const l = d ? montarLinhaDispositivo(d) : null;
  if (!d || !l) {
    return (
      <>
        <h1 className="painel-texto-titulo revela">Dispositivo não encontrado</h1>
        <p className="painel-texto-corpo apoio revela" style={indice(1)}>
          Não existe um dispositivo com esse código. <a className="link-linha" href="#/dispositivos">Voltar à lista de dispositivos</a>
        </p>
      </>
    );
  }

  const revogada = MODO_BANCO ? chaveRevogadaNoBanco(d.id) : chaveRevogada(d.id);
  const sensores = sensoresDe(l);
  const comDefeito = sensores.filter((s) => s.defeito).length;

  async function confirmar() {
    const acao = confirmando;
    setConfirmando(null);
    if (MODO_BANCO && acao) {
      const r = await trocarChaveNoBanco(d!.id, acao).catch(() => ({ erro: "Não foi possível falar com o banco. Tente de novo." }));
      if ("erro" in r) setAviso(r.erro);
      else if (r.chave) {
        setCopiada(false);
        setChaveNova(r.chave);
        setAviso("Chave gerada. Copie e guarde agora: ela não aparece de novo.");
      } else setAviso("Chave revogada. O dispositivo precisa de uma chave nova para voltar a enviar dados.");
    } else if (acao === "rotacionar") {
      const nova = rotacionarChave(d!.id);
      setAviso(`Chave rotacionada (simulação). O final novo é ${nova}; a chave inteira não é mostrada.`);
    } else if (acao === "revogar") {
      revogarChave(d!.id);
      setAviso("Chave revogada (simulação). O dispositivo precisa de uma chave nova para voltar a enviar dados.");
    }
    atualizar((n) => n + 1);
  }

  async function copiar() {
    if (!chaveNova) return;
    try {
      await navigator.clipboard.writeText(chaveNova);
      setCopiada(true);
    } catch {
      setCopiada(false); // sem permissão para copiar: a pessoa seleciona o texto à mão
    }
  }

  function fecharChave() {
    setChaveNova(null); // some da memória da tela
    if (copiada) void navigator.clipboard?.writeText("").catch(() => {}); // não deixa a chave esquecida na área de transferência
    setCopiada(false);
  }

  return (
    <>
      {chaveNova ? (
        <div className="confirmacao" role="alertdialog" aria-labelledby="titulo-chave-nova" aria-describedby="aviso-chave-nova">
          <h2 id="titulo-chave-nova" className="painel-texto-secao">Chave do dispositivo {d.id}</h2>
          <p id="aviso-chave-nova" className="painel-texto-tabela">
            Esta é a única vez que a chave aparece. O banco guarda só o hash e não consegue mostrá-la de novo. Coloque-a no dispositivo e não a envie por mensagem nem a guarde em arquivo aberto. A chave anterior já não vale.
          </p>
          <p><code style={{ wordBreak: "break-all", userSelect: "all" }} data-testid="chave-nova">{chaveNova}</code></p>
          <div className="acoes">
            <button className="botao botao-primario painel-texto-corpo-forte" type="button" onClick={copiar}>{copiada ? "Copiada" : "Copiar chave"}</button>
            <button className="botao botao-secundario painel-texto-corpo-forte" type="button" onClick={fecharChave}>Já guardei, fechar</button>
          </div>
        </div>
      ) : null}
      <nav className="migalhas painel-texto-tabela revela" aria-label="Você está em">
        <a href="#/dispositivos">Dispositivos</a> <span aria-hidden="true">›</span> <span aria-current="page">{d.id}</span>
      </nav>

      <header className="cabecalho cabecalho-com-acoes revela" style={indice(1)}>
        <div>
          <h1 className="painel-texto-titulo">Dispositivo {d.id} <SeloDoDispositivo l={l} /></h1>
          <p className="painel-texto-tabela apoio">
            <a className="link-linha" href={`#/refugios/${l.refugio.id}`}>{l.refugio.nome}</a> · {d.localizacao_descritiva} · Atualizado às {horaDe(AGORA)}. {ORIGEM_DOS_DADOS}.
          </p>
        </div>
        <a className="botao botao-secundario painel-texto-corpo-forte" href="#/dispositivos">Voltar à lista</a>
      </header>

      {l.comProblema ? (
        <p className="aviso aviso-grave painel-texto-tabela revela" role="alert" style={indice(2)}>
          {l.status === "falha_sensor"
            ? `${comDefeito} sensores do dispositivo ${d.id} estão com defeito: sem leitura de temperatura e de umidade. O nível do refúgio não é calculado e a última leitura não aparece como atual.`
            : `O dispositivo ${d.id} está sem comunicação${l.leitura ? ` desde ${dataHoraDe(l.leitura.coletada_em)}` : ""}. O nível do refúgio não é calculado e a última leitura não aparece como atual.`}
        </p>
      ) : l.emManutencao ? (
        <p className="aviso aviso-atencao painel-texto-tabela revela" role="status" style={indice(2)}>
          O dispositivo {d.id} está em manutenção, desligado de propósito: isso é a situação do cadastro, não uma falha de comunicação.
        </p>
      ) : null}

      <div className="detalhe-grade detalhe-grade-iguais revela" style={indice(3)}>
        <section className="cartao" aria-labelledby="titulo-sensores">
          <div className="cartao-topo">
            <h2 id="titulo-sensores" className="painel-texto-secao">Sensores</h2>
            <span className={comDefeito ? "marca texto-grave" : "apoio painel-texto-tabela"}>{comDefeito ? `${comDefeito} com defeito` : "Todos funcionando"}</span>
          </div>
          <p className="painel-texto-tabela apoio">O dispositivo informa se o AHT10 está em operação ou em falha. Sem mensagens recentes, o painel indica falta de comunicação.</p>
          <div className="tabela-rolavel tabela-interna">
            <table className="tabela painel-texto-tabela">
              <thead><tr><th>Componente</th><th>Estado</th><th>O que foi informado</th></tr></thead>
              <tbody>
                {sensores.map((s) => (
                  <tr key={s.nome} className={s.defeito ? "linha-problema" : ""}>
                    <td>{s.nome}</td>
                    <td><span className={s.defeito ? "selo selo-status-falha_sensor" : "selo selo-status-online"}>{s.defeito ? "Com defeito" : "Funcionando"}</span></td>
                    <td>{s.detalhe}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="cartao" aria-labelledby="titulo-equipamento">
          <h2 id="titulo-equipamento" className="painel-texto-secao">Equipamento</h2>
          <dl className="ficha painel-texto-tabela">
            <div><dt>Situação do cadastro</dt><dd>{{ ativo: "Ativo", inativo: "Inativo", em_manutencao: "Em manutenção" }[d.situacao]}</dd></div>
            <div><dt>Última leitura</dt><dd>{l.leitura ? `${horaDe(l.leitura.coletada_em)} (${haQuanto(l.leitura.coletada_em)})${l.desatualizada ? " · desatualizada" : ""}` : "Ainda sem leitura"}</dd></div>
            {d.sinal_wifi_dbm !== null || l.status === "sem_comunicacao" ? <div><dt>Sinal Wi-Fi</dt><dd>{d.sinal_wifi_dbm !== null ? `${d.sinal_wifi_dbm} dBm · ${l.sinal.toLowerCase()}` : "Sem sinal"}</dd></div> : null}
            {d.bateria_pct !== null ? <div><dt>Bateria</dt><dd>{`${d.bateria_pct}%${l.bateriaBaixa ? " · baixa" : ""}`}</dd></div> : null}
            <div><dt>Firmware</dt><dd>{d.firmware}</dd></div>
            <div><dt>Próxima manutenção</dt><dd>{dataBr(d.proxima_manutencao)}</dd></div>
          </dl>
        </section>
      </div>

      <div className="detalhe-grade detalhe-grade-iguais revela" style={indice(4)}>
        <section className="cartao" aria-labelledby="titulo-chamado-disp">
          <h2 id="titulo-chamado-disp" className="painel-texto-secao">Chamado de manutenção</h2>
          {l.chamado ? (
            <dl className="ficha painel-texto-tabela">
              <div><dt>Chamado</dt><dd>{l.chamado.id}</dd></div>
              <div><dt>Componente</dt><dd>{l.chamado.componente}</dd></div>
              <div><dt>Diagnóstico</dt><dd>{l.chamado.diagnostico}</dd></div>
              <div><dt>Aberto em</dt><dd>{dataHoraDe(l.chamado.aberto_em)}</dd></div>
              <div><dt>Prazo</dt><dd>{l.chamado.prazo ? dataBr(l.chamado.prazo) : "Sem prazo"}</dd></div>
              <div><dt>Equipe</dt><dd>{l.chamado.equipe ?? "Sem responsável"}</dd></div>
            </dl>
          ) : (
            <p className="painel-texto-tabela apoio">Nenhum chamado aberto para este dispositivo.</p>
          )}
          <a className="link-linha painel-texto-tabela-forte" href="#/manutencao">Ver todos os chamados ›</a>
        </section>

        {perfil === "administracao" ? (
          <section className="cartao" aria-labelledby="titulo-credencial">
            <h2 id="titulo-credencial" className="painel-texto-secao">Credencial</h2>
            <p className="painel-texto-tabela apoio">{MODO_BANCO ? "A chave aparece uma única vez, quando é gerada. Depois, só o final." : "A chave nunca aparece inteira, nem na tela nem no console: só o final."}</p>
            <dl className="ficha painel-texto-tabela">
              <div><dt>Chave</dt><dd><code>{d.chave_final}</code>{revogada ? <span className="marca"> · revogada</span> : null}</dd></div>
            </dl>
            {confirmando ? (
              <div className="confirmacao" role="alertdialog" aria-label="Confirmar a ação na chave">
                <p className="painel-texto-tabela">{confirmando === "rotacionar" ? "Rotacionar a chave? A chave atual deixa de valer." : "Revogar a chave? O dispositivo para de enviar dados até receber outra."}</p>
                <div className="acoes">
                  <button className="botao botao-primario painel-texto-corpo-forte" type="button" onClick={confirmar}>Confirmar</button>
                  <button className="botao botao-secundario painel-texto-corpo-forte" type="button" onClick={() => setConfirmando(null)}>Cancelar</button>
                </div>
              </div>
            ) : (
              <div className="acoes">
                <button className="botao botao-secundario painel-texto-corpo-forte" type="button" onClick={() => setConfirmando("rotacionar")}>Rotacionar chave</button>
                <button className="botao botao-secundario painel-texto-corpo-forte" type="button" onClick={() => setConfirmando("revogar")} disabled={revogada}>Revogar chave</button>
              </div>
            )}
            <p className="painel-texto-tabela apoio" role="status">{aviso}</p>
          </section>
        ) : null}
      </div>
    </>
  );
}
