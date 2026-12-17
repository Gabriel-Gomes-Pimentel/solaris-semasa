/**
 * Detalhe de um refúgio (`#/refugios/<id>`): leitura atual, nível, status do dispositivo, gráfico do dia, cadastro e chamado.
 * Sem leitura atual (sem comunicação ou falha de sensor), o estado aparece no lugar do valor e a última leitura válida
 * vem com a data original e a marca de desatualizada, nunca como se fosse atual (RN05, RN11 e RN17).
 */
import { useState, type CSSProperties } from "react";
import { AGORA, abertoAgora, chamadosDoDispositivo, formatarNumero, horaDe, refugios, textoFuncionamento, type Perfil } from "@solaris/compartilhado";
import { Grafico } from "./Grafico.tsx";
import { AvisoOficial, SeloNivel, SeloStatus } from "./Selos.tsx";
import { dataHoraDe, haQuanto, leiturasDeHoje, montarLinha, ultimaLeituraValida, horaDaLeitura } from "./logica.ts";
import { MODO_BANCO, ORIGEM_DOS_DADOS, excluirNoBanco } from "../dados/banco.ts";
import { dataBr } from "../dispositivos/Dispositivos.tsx";

const SITUACAO = { ativo: "Ativo", inativo: "Inativo", em_manutencao: "Em manutenção" } as const;
const grau = (n: number | null | undefined) => (n == null ? "—" : `${formatarNumero(n)} °C`);
const indice = (n: number): CSSProperties => ({ "--i": n }) as CSSProperties;

export function DetalheRefugio({ id, perfil }: { id: string; perfil: Perfil }) {
  const [confirmando, setConfirmando] = useState(false);
  const [gravando, setGravando] = useState(false);
  const [erro, setErro] = useState("");
  const refugio = refugios.find((r) => r.id === id);
  if (!refugio) {
    return (
      <>
        <h1 className="painel-texto-titulo revela">Refúgio não encontrado</h1>
        <p className="painel-texto-corpo apoio revela" style={indice(1)}>
          Não existe um refúgio com esse endereço. <a className="link-linha" href="#/refugios">Voltar à lista de refúgios</a>
        </p>
      </>
    );
  }

  const linha = montarLinha(refugio);
  const { dispositivo, status } = linha;
  const l = refugio.leitura;
  const atual = status === "online";
  const valida = atual ? null : ultimaLeituraValida(refugio.id);
  const chamado = chamadosDoDispositivo(dispositivo.id)[0];
  const aberto = abertoAgora(refugio.funcionamento, AGORA);

  async function excluir() {
    setGravando(true);
    setErro("");
    const msg = await excluirNoBanco(id).catch(() => "Não foi possível falar com o banco. Confira a conexão e tente de novo.");
    setGravando(false);
    setConfirmando(false);
    if (msg) return setErro(msg);
    window.location.hash = "#/refugios";
  }

  return (
    <>
      <nav className="migalhas painel-texto-tabela revela" aria-label="Você está em">
        <a href="#/refugios">Refúgios</a> <span aria-hidden="true">›</span> <span aria-current="page">{refugio.nome}</span>
      </nav>

      <header className="cabecalho cabecalho-com-acoes revela" style={indice(1)}>
        <div>
          <h1 className="painel-texto-titulo">{refugio.nome} <SeloNivel nivel={linha.nivel} /></h1>
          <p className="painel-texto-tabela apoio">
            {refugio.tipo === "aberto" ? "Ao ar livre" : "Local fechado"} · {refugio.bairro} · Dispositivo {dispositivo.id} · Atualizado às {horaDe(AGORA)}. {ORIGEM_DOS_DADOS}.
          </p>
        </div>
        <div className="acoes">
          <a className="botao botao-secundario painel-texto-corpo-forte" href="#/refugios">Voltar à lista</a>
          {/* Só cadastro errado ou de teste: quem já enviou leitura ou tem chamado guarda o histórico (o banco confere de novo). */}
          {MODO_BANCO && perfil === "administracao" && !l && !chamado ? (
            <button className="botao botao-secundario painel-texto-corpo-forte" type="button" onClick={() => { setConfirmando(true); setErro(""); }}>Excluir refúgio</button>
          ) : null}
        </div>
      </header>

      {erro ? <p className="aviso aviso-grave painel-texto-tabela" role="alert">{erro}</p> : null}
      {confirmando ? (
        <div className="confirmacao" role="alertdialog" aria-label="Confirmar a exclusão" onKeyDown={(e) => e.key === "Escape" && setConfirmando(false)}>
          <p className="painel-texto-tabela">
            Excluir <strong>{refugio.nome}</strong> e o dispositivo {dispositivo.id}? Ele sai do painel e do app, e isso não pode ser desfeito.
          </p>
          <div className="acoes">
            <button className="botao botao-primario painel-texto-corpo-forte" type="button" disabled={gravando} onClick={excluir}>{gravando ? "Excluindo…" : "Excluir refúgio"}</button>
            {/* O foco começa em Cancelar: um Enter distraído não apaga nada. */}
            <button className="botao botao-secundario painel-texto-corpo-forte" type="button" autoFocus disabled={gravando} onClick={() => setConfirmando(false)}>Cancelar</button>
          </div>
        </div>
      ) : null}

      {!atual ? (
        <p className="aviso aviso-grave painel-texto-tabela revela" role="alert" style={indice(2)}>
          {status === "falha_sensor"
            ? `Falha de sensor no dispositivo ${dispositivo.id}: sem leitura de temperatura e de umidade. O nível não é calculado e a última leitura válida não é mostrada como atual.`
            : l
              ? `Sem comunicação com o dispositivo ${dispositivo.id} desde ${dataHoraDe(l.coletada_em)}: passou de ${dispositivo.intervalo_envio_s * 2} s sem mensagem. O nível não é calculado e a última leitura é de antes disso.`
              : `O dispositivo ${dispositivo.id} ainda não enviou nenhuma leitura. O nível não é calculado até a primeira.`}
        </p>
      ) : null}

      <section className="indicadores revela" style={indice(3)} aria-label="Leitura agora">
        <div className="cartao"><p className="painel-texto-rotulo-medio rotulo">No refúgio agora</p><p className="painel-texto-indicador">{atual ? grau(l?.temperatura_c) : "—"}</p></div>
        <div className="cartao"><p className="painel-texto-rotulo-medio rotulo">Na rua</p><p className="painel-texto-indicador">{atual ? grau(l?.temperatura_rua_c) : "—"}</p>{linha.diferenca != null ? <p className="painel-texto-tabela apoio">Refúgio {formatarNumero(Math.abs(linha.diferenca))} °C {linha.diferenca > 0 ? "mais quente" : "mais fresco"} que a rua</p> : null}</div>
        <div className="cartao"><p className="painel-texto-rotulo-medio rotulo">Umidade do ar</p><p className="painel-texto-indicador">{atual && l?.umidade_pct != null ? `${formatarNumero(l.umidade_pct)}%` : "—"}</p></div>
        <div className="cartao">
          <p className="painel-texto-rotulo-medio rotulo">Última leitura válida</p>
          <p className="painel-texto-indicador">{valida ? grau(valida.temperatura_c) : atual && l ? horaDaLeitura(l.coletada_em) : "—"}</p>
          <p className="painel-texto-tabela apoio">
            {valida
              ? `${formatarNumero(valida.umidade_pct!)}% · ${dataHoraDe(valida.coletada_em)} · desatualizada`
              : atual && l
                ? `${haQuanto(l.coletada_em)} · atual`
                : "Sem leitura válida registrada"}
          </p>
        </div>
      </section>

      <div className="detalhe-grade revela" style={indice(4)}>
        <section className="cartao" aria-labelledby="titulo-grafico">
          <div className="cartao-topo">
            <h2 id="titulo-grafico" className="painel-texto-secao">Temperatura hoje</h2>
            <a className="link-linha painel-texto-tabela-forte" href={`#/historico/${refugio.id}`}>Ver histórico completo ›</a>
          </div>
          <p className="painel-texto-tabela apoio">Leituras de {dataBr(AGORA.slice(0, 10)).slice(0, 5)}; sem leitura, o gráfico mostra uma lacuna em vez de ligar os pontos.</p>
          <Grafico leituras={leiturasDeHoje(refugio.id)} nome={refugio.nome} />
        </section>

        <section className="cartao" aria-labelledby="titulo-cadastro">
          <h2 id="titulo-cadastro" className="painel-texto-secao">Cadastro</h2>
          <dl className="ficha painel-texto-tabela">
            <div><dt>Tipo</dt><dd>{refugio.tipo === "aberto" ? "Ao ar livre" : "Local fechado"}</dd></div>
            <div><dt>Endereço</dt><dd>{refugio.endereco ?? "—"}</dd></div>
            <div><dt>Horário</dt><dd>{textoFuncionamento(refugio.funcionamento)} · {aberto ? "aberto agora" : "fechado agora"}</dd></div>
            <div><dt>Responsável</dt><dd>{refugio.responsavel ?? "—"}</dd></div>
          </dl>
          {refugio.comodidades?.length ? (
            <ul className="chips painel-texto-tabela" aria-label="O que oferece">
              {refugio.comodidades.map((c) => <li key={c}>{c}</li>)}
            </ul>
          ) : null}
        </section>
      </div>

      <div className="detalhe-grade detalhe-grade-iguais revela" style={indice(5)}>
        <section className="cartao" aria-labelledby="titulo-dispositivo">
          <div className="cartao-topo">
            <h2 id="titulo-dispositivo" className="painel-texto-secao">Dispositivo {dispositivo.id}</h2>
            <SeloStatus status={status} />
          </div>
          <dl className="ficha painel-texto-tabela">
            <div><dt>Situação do cadastro</dt><dd>{SITUACAO[dispositivo.situacao]}</dd></div>
            <div><dt>Última leitura</dt><dd>{l ? `${horaDaLeitura(l.coletada_em)} (${haQuanto(l.coletada_em)})${linha.desatualizada ? " · desatualizada" : ""}` : "—"}</dd></div>
            <div><dt>Intervalo de envio</dt><dd>{dispositivo.intervalo_envio_s} s</dd></div>
            {dispositivo.sinal_wifi_dbm != null || status === "sem_comunicacao" ? <div><dt>Sinal Wi-Fi</dt><dd>{dispositivo.sinal_wifi_dbm != null ? `${dispositivo.sinal_wifi_dbm} dBm` : "Sem sinal"}</dd></div> : null}
            {dispositivo.bateria_pct != null ? <div><dt>Bateria</dt><dd>{`${dispositivo.bateria_pct}%`}</dd></div> : null}
            <div><dt>Firmware</dt><dd>{dispositivo.firmware}</dd></div>
            <div><dt>Próxima manutenção</dt><dd>{dispositivo.proxima_manutencao.split("-").reverse().join("/")}</dd></div>
          </dl>
        </section>

        <section className="cartao" aria-labelledby="titulo-chamado">
          <h2 id="titulo-chamado" className="painel-texto-secao">Chamado de manutenção</h2>
          {chamado ? (
            <dl className="ficha painel-texto-tabela">
              <div><dt>Chamado</dt><dd>{chamado.id}</dd></div>
              <div><dt>Componente</dt><dd>{chamado.componente}</dd></div>
              <div><dt>Diagnóstico</dt><dd>{chamado.diagnostico}</dd></div>
              <div><dt>Aberto em</dt><dd>{dataHoraDe(chamado.aberto_em)}</dd></div>
              <div><dt>Prazo</dt><dd>{chamado.prazo ? chamado.prazo.split("-").reverse().join("/") : "Sem prazo"}</dd></div>
              <div><dt>Equipe</dt><dd>{chamado.equipe ?? "Sem responsável"}</dd></div>
            </dl>
          ) : (
            <p className="painel-texto-tabela apoio">Nenhum chamado aberto para este dispositivo.</p>
          )}
        </section>
      </div>
      <AvisoOficial />
    </>
  );
}
