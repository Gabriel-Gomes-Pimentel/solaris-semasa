/**
 * Tela "Manutenção" (P7 do Figma): relatório dos chamados de manutenção com a prioridade e a exportação em CSV
 * (RF019 e RN17). A prioridade é calculada pela regra escrita na tela; a chave do dispositivo não aparece nem sai no CSV (RN21).
 */
import type { CSSProperties } from "react";
import { AGORA, horaDe } from "@solaris/compartilhado";
import { SeloDoDispositivo, dataBr } from "../dispositivos/Dispositivos.tsx";
import { dataHoraDe } from "../refugios/logica.ts";
import { ROTULO_PRIORIDADE, exportarCsv, linhasDeManutencao, resumirManutencao } from "./logica.ts";
import { ORIGEM_DOS_DADOS } from "../dados/banco.ts";

const indice = (n: number): CSSProperties => ({ "--i": n }) as CSSProperties;

export function Manutencao() {
  const linhas = linhasDeManutencao();
  const r = resumirManutencao(linhas);

  function exportar() {
    // BOM no começo para o Excel abrir os acentos certos; o arquivo só existe no aparelho de quem exportou.
    const blob = new Blob(["﻿" + exportarCsv(linhas)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "manutencao-solaris.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <header className="cabecalho cabecalho-com-acoes revela">
        <div>
          <p className="painel-texto-sobrelinha sobrelinha">Hoje, {dataBr(AGORA.slice(0, 10))}</p>
          <h1 className="painel-texto-titulo">Manutenção</h1>
          <p className="painel-texto-tabela apoio">Chamados dos dispositivos com problema, em manutenção ou abertos pela gestão. Atualizado às {horaDe(AGORA)}. {ORIGEM_DOS_DADOS}.</p>
        </div>
        <button className="botao botao-secundario painel-texto-corpo-forte" type="button" onClick={exportar}>Exportar CSV</button>
      </header>

      <section className="indicadores revela" style={indice(1)} aria-label="Resumo dos chamados">
        <div className="cartao"><p className="painel-texto-rotulo-medio rotulo">Chamados abertos</p><p className="painel-texto-indicador">{r.abertos}</p><p className="painel-texto-tabela apoio">No relatório de hoje</p></div>
        <div className="cartao"><p className="painel-texto-rotulo-medio rotulo">Prioridade alta</p><p className={`painel-texto-indicador${r.altaPrioridade ? " texto-grave" : ""}`}>{r.altaPrioridade}</p><p className="painel-texto-tabela apoio">Sem comunicação ou falha de sensor</p></div>
        <div className="cartao"><p className="painel-texto-rotulo-medio rotulo">Sem responsável</p><p className={`painel-texto-indicador${r.semResponsavel ? " texto-atencao" : ""}`}>{r.semResponsavel}</p><p className="painel-texto-tabela apoio">Ainda sem equipe atribuída</p></div>
        <div className="cartao"><p className="painel-texto-rotulo-medio rotulo">Sem prazo ou atrasados</p><p className="painel-texto-indicador">{r.semPrazo + r.atrasados}</p><p className="painel-texto-tabela apoio">{r.semPrazo} sem prazo · {r.atrasados} atrasados</p></div>
      </section>

      <div className="tabela-rolavel revela" style={indice(2)}>
        <table className="tabela painel-texto-tabela">
          <caption className="so-leitor">Chamados de manutenção, da prioridade mais alta para a mais baixa</caption>
          <thead>
            <tr><th>Prioridade</th><th>Refúgio e dispositivo</th><th>Componente</th><th>O que foi informado</th><th>Aberto em</th><th>Prazo</th><th>Equipe</th></tr>
          </thead>
          <tbody>
            {linhas.map((l, i) => (
              <tr key={l.chamado.id} className={`revela-linha${l.prioridade === "alta" ? " linha-problema" : ""}`} style={indice(i)}>
                <td><span className={`selo selo-prioridade-${l.prioridade}`}>{ROTULO_PRIORIDADE[l.prioridade]}</span><span className="sublinha">{l.chamado.id}</span></td>
                <td>
                  <a className="link-linha painel-texto-tabela-forte" href={`#/dispositivos/${l.dispositivo.dispositivo.id}`}>{l.dispositivo.refugio.nome}</a>
                  <span className="sublinha">{l.dispositivo.dispositivo.id} · <SeloDoDispositivo l={l.dispositivo} /></span>
                </td>
                <td>{l.chamado.componente}</td>
                <td>{l.chamado.diagnostico}</td>
                <td>{dataHoraDe(l.chamado.aberto_em)}</td>
                <td className={l.atrasado ? "texto-grave" : ""}>{l.chamado.prazo ? dataBr(l.chamado.prazo) : "Sem prazo"}</td>
                <td>{l.chamado.equipe ?? <span className="marca">Sem responsável</span>}<span className="sublinha">{l.situacao}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="painel-texto-tabela apoio revela" style={indice(3)}>
        Prioridade: <strong>alta</strong> quando o dispositivo está sem comunicação ou com falha de sensor; <strong>média</strong> com bateria abaixo de 20%; <strong>baixa</strong> nos demais casos (manutenção programada, chamado aberto pela gestão). Última atualização: {dataHoraDe(AGORA)}.
      </p>
    </>
  );
}
