/**
 * Tela inicial do app: mapa e lista dos refúgios próximos (Figma A1 91:78, card #70, US-10).
 *
 * O app é um site pensado primeiro para o celular: no celular ocupa a largura toda e, em tela grande, fica
 * numa coluna centralizada. A lista vai do refúgio mais perto para o mais longe (CR01), com o nível em cor,
 * palavra e ícone (CR02) e os filtros "Abertos" e de tipo, que mudam a lista e o mapa (CR03).
 *
 * A posição ainda é a fixa de teste (`POSICAO_PADRAO`); a localização no aparelho e a escolha do bairro são
 * o card #72. A distância é calculada no próprio aparelho e nada é enviado (RN18, CR04).
 */
import { useState } from "react";
import { AGORA, POSICAO_PADRAO, horaDe, refugios, type FiltrosRefugio } from "@solaris/compartilhado";
import iconeInstalar from "./assets/icone-instalar-faixa.svg";
import { Filtros } from "./componentes/Filtros.tsx";
import { ListaRefugios } from "./componentes/ListaRefugios.tsx";
import { Mapa } from "./componentes/Mapa.tsx";
import { AvisoOficial, BarraInferior, Cabecalho } from "./componentes/Moldura.tsx";
import { montarItens } from "./itens.ts";

/** Filtros ao abrir o app: só os refúgios abertos agora, de qualquer tipo. */
const FILTROS_INICIAIS: FiltrosRefugio = { abertos: true, tipo: null };

/** Faixa que convida a instalar o app; a instalação é de outro card, então ainda não navega. */
function FaixaInstalar() {
  return (
    <button type="button" className="faixa-instalar">
      <img src={iconeInstalar} alt="" width={20} height={20} />
      <span className="faixa-texto app-texto-apoio-medio-forte">Instale o Solaris no celular</span>
      <span className="faixa-acao app-texto-apoio-medio-forte">Instalar</span>
    </button>
  );
}

export function App() {
  const [filtros, setFiltros] = useState<FiltrosRefugio>(FILTROS_INICIAIS);
  const itens = montarItens(refugios, filtros, POSICAO_PADRAO, AGORA);

  return (
    <div className="tela">
      <Cabecalho contexto="Perto de você" />
      <main className="conteudo">
        <FaixaInstalar />
        <div className="titulo">
          <h1 className="app-texto-titulo">Refúgios perto de você</h1>
          <div className="titulo-linha">
            <span className="apoio app-texto-apoio">Atualizado {horaDe(AGORA)}</span>
            {/* TODO #72: abrir a escolha do bairro. */}
            <button type="button" className="link app-texto-apoio-forte">
              Escolher bairro
            </button>
          </div>
        </div>
        <Mapa itens={itens} posicao={POSICAO_PADRAO} />
        <Filtros filtros={filtros} aoMudar={setFiltros} />
        <div className="lista-titulo app-texto-rotulo">
          <span>Mais perto primeiro</span>
          <span>{itens.length} refúgios</span>
        </div>
        <ListaRefugios itens={itens} agora={AGORA} />
      </main>
      <AvisoOficial />
      <BarraInferior />
    </div>
  );
}
