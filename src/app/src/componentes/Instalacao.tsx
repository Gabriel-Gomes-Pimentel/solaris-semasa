/**
 * Telas Sobre, Instalar, Baixar para Android e Compartilhar (Figma A5 e A6, card #77, US-10).
 *
 * No site, "Instalar" leva à página de instalação universal: Google Play e App Store aparecem como "em breve" e
 * o instalador Android (.apk) é baixado direto do site, com o aviso de que o arquivo só deve vir do site
 * oficial. No app instalado, "Compartilhar" no lugar de "Instalar" envia o link do site, sem posição (RN18).
 *
 * Divergências do Figma: a frase de privacidade da tela Sobre é a do card #72 ("Sua posição não é enviada nem
 * guardada"), e as telas "Baixando" e "Solaris instalado" não existem aqui, porque o download e a instalação
 * são feitos pelo navegador e pelo Android, não pelo app. Ao abrir cada tela, o foco vai para o título.
 */
import { Share } from "@capacitor/share";
import { useEffect, useRef, useState, type ReactNode } from "react";
import qrcode from "qrcode-generator";
import iconeArquivo from "../assets/icone-arquivo.svg";
import iconeCadeado from "../assets/icone-cadeado-28.svg";
import iconeCheck from "../assets/icone-check-28.svg";
import iconeGlobo from "../assets/icone-globo.svg";
import iconeInfoNota from "../assets/icone-info-nota.svg";
import iconeInfo from "../assets/icone-info-28.svg";
import iconeLink from "../assets/icone-link.svg";
import iconeLoja from "../assets/icone-loja.svg";
import iconeMensagem from "../assets/icone-mensagem.svg";
import iconePin from "../assets/icone-pin-28.svg";
import iconePlay from "../assets/icone-play.svg";
import iconeQr from "../assets/icone-qr.svg";
import iconeSetaDireita from "../assets/icone-seta-direita.svg";
import iconeSetaEscura from "../assets/icone-seta-escura.svg";
import iconeVoltar from "../assets/icone-voltar.svg";
import {
  ARQUIVO_DO_APK,
  MENSAGEM_DE_COMPARTILHAR,
  URL_DO_SITE,
  VERSAO_DO_APP,
} from "../instalacao.ts";
import { AvisoOficial, BarraInferior, Cabecalho, useNavegacao } from "./Moldura.tsx";

interface PropsTela {
  titulo: string;
  apoio?: string;
  /** Botão "Voltar" acima do título (só na tela de baixar). */
  aoVoltar?: () => void;
  children: ReactNode;
}

/** Moldura comum: cabeçalho, título (com o foco ao abrir), conteúdo, aviso oficial e a barra inferior. */
function TelaInfo({ titulo, apoio, aoVoltar, children }: PropsTela) {
  const tituloRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    tituloRef.current?.focus();
  }, [titulo]);

  return (
    <div className="tela tela-info">
      <Cabecalho />
      <main className="info">
        {aoVoltar && (
          <button type="button" className="info-voltar app-texto-corpo-forte" onClick={aoVoltar}>
            <img src={iconeVoltar} alt="" width={22} height={22} />
            Voltar
          </button>
        )}
        <div className="info-titulo">
          <h1 ref={tituloRef} tabIndex={-1} className="app-texto-titulo">
            {titulo}
          </h1>
          {apoio && <p className="apoio app-texto-apoio">{apoio}</p>}
        </div>
        {children}
      </main>
      <AvisoOficial />
      <BarraInferior />
    </div>
  );
}

/** Um ponto da tela Sobre: ícone, frase em destaque e a explicação. */
function Ponto({ icone, titulo, texto }: { icone: string; titulo: string; texto: string }) {
  return (
    <li className="info-ponto">
      <img src={icone} alt="" width={28} height={28} />
      <div className="info-ponto-texto">
        <p className="app-texto-corpo-forte">{titulo}</p>
        <p className="apoio app-texto-apoio">{texto}</p>
      </div>
    </li>
  );
}

/** Sobre (A5): privacidade, aviso oficial e as luzes do refúgio; no app instalado, a versão e "Compartilhar". */
export function Sobre() {
  const { instalado, irPara } = useNavegacao();
  return (
    <TelaInfo titulo="Sobre">
      <ul className="info-pontos">
        <Ponto
          icone={iconeCadeado}
          titulo="Sua posição não é enviada nem guardada"
          texto="Ela só ordena a lista, no seu celular. O mapa carrega imagens do OpenStreetMap."
        />
        <Ponto icone={iconeInfo} titulo="Não é alerta oficial" texto="Alertas: Defesa Civil." />
        <Ponto icone={iconePin} titulo="Luzes no refúgio" texto="O nível aparece no próprio local." />
        {instalado && <Ponto icone={iconeCheck} titulo={`Versão ${VERSAO_DO_APP}`} texto="Esta é a versão instalada." />}
      </ul>
      <div className="info-acao">
        <button
          type="button"
          className="botao-principal app-texto-corpo-forte"
          onClick={() => irPara(instalado ? "compartilhar" : "instalar")}
        >
          {instalado ? "Compartilhar o Solaris" : "Instalar o app"}
        </button>
      </div>
    </TelaInfo>
  );
}

/** Botão de loja ainda indisponível: aparece, mas não leva a lugar nenhum ("Em breve"). */
function LojaEmBreve({ icone, linha1, linha2 }: { icone: string; linha1: string; linha2: string }) {
  return (
    <div className="opcao-instalar opcao-loja" role="group" aria-label={`${linha1} ${linha2}, em breve`}>
      <img src={icone} alt="" width={30} height={30} />
      <span className="opcao-texto">
        <span className="opcao-linha1 app-texto-apoio-pequeno-forte">{linha1}</span>
        <span className="opcao-linha2 app-texto-subtitulo">{linha2}</span>
      </span>
      <span className="tag-em-breve app-texto-apoio-pequeno-forte">Em breve</span>
    </div>
  );
}

/** Instalar (A5): escolhe onde instalar. Só o instalador Android, baixado do site, funciona nesta versão. */
export function Instalar() {
  const [baixando, setBaixando] = useState(false);
  if (baixando) return <BaixarAndroid aoVoltar={() => setBaixando(false)} />;
  return (
    <TelaInfo titulo="Instale o Solaris" apoio="Escolha onde instalar.">
      <div className="opcoes-instalar">
        <LojaEmBreve icone={iconePlay} linha1="DISPONÍVEL NO" linha2="Google Play" />
        <LojaEmBreve icone={iconeLoja} linha1="BAIXAR NA" linha2="App Store" />
        <div className="opcoes-ou app-texto-apoio" aria-hidden="true">
          ou
        </div>
        <button type="button" className="opcao-instalar opcao-site" onClick={() => setBaixando(true)}>
          <img src={iconeGlobo} alt="" width={30} height={30} />
          <span className="opcao-texto">
            <span className="opcao-linha1 app-texto-apoio-pequeno-forte">BAIXAR DO SITE</span>
            <span className="opcao-linha2 app-texto-subtitulo">Instalador Android</span>
          </span>
          <img src={iconeSetaDireita} alt="" width={22} height={22} />
        </button>
      </div>
      <p className="info-nota apoio app-texto-apoio">
        <img src={iconeInfoNota} alt="" width={20} height={20} />
        Direto do site, sem loja. Só no Android.
      </p>
    </TelaInfo>
  );
}

const PASSOS = ["Baixe o arquivo", "Abra o arquivo", "Toque em Instalar"];

/** Baixar para Android (A5): o arquivo, os três passos e o aviso de que só se baixa do site oficial (CR04). */
function BaixarAndroid({ aoVoltar }: { aoVoltar: () => void }) {
  return (
    <TelaInfo titulo="Baixar para Android" aoVoltar={aoVoltar}>
      <div className="info-arquivo">
        <span className="info-arquivo-icone">
          <img src={iconeArquivo} alt="" width={28} height={28} />
        </span>
        <div className="info-arquivo-texto">
          <p className="app-texto-corpo-forte">Solaris.apk</p>
          <p className="apoio app-texto-apoio">Android · versão {VERSAO_DO_APP}</p>
        </div>
      </div>
      <ol className="passos">
        {PASSOS.map((passo, i) => (
          <li key={passo} className="passo">
            <span className="passo-numero app-texto-titulo-grande" aria-hidden="true">
              {i + 1}
            </span>
            <span className="app-texto-subtitulo">{passo}</span>
          </li>
        ))}
      </ol>
      <div className="info-acao">
        <a className="botao-principal app-texto-corpo-forte" href={ARQUIVO_DO_APK} download>
          Baixar instalador
        </a>
        <p className="apoio app-texto-apoio">Baixe só deste site. iPhone: use a App Store.</p>
        <p className="info-aviso app-texto-apoio-forte">
          Fora das lojas, o arquivo só deve ser baixado do site oficial do Solaris. De outro lugar, não instale.
          O Android pode pedir para permitir a instalação por este site.
        </p>
      </div>
    </TelaInfo>
  );
}

/** QR code do link do site, desenhado em SVG (sem imagem externa e sem enviar nada). */
function QrDoLink({ url }: { url: string }) {
  const qr = qrcode(0, "M");
  qr.addData(url);
  qr.make();
  const n = qr.getModuleCount();
  const margem = 2;
  const quadrados: string[] = [];
  for (let linha = 0; linha < n; linha++) {
    for (let coluna = 0; coluna < n; coluna++) {
      if (qr.isDark(linha, coluna)) quadrados.push(`M${coluna + margem} ${linha + margem}h1v1h-1z`);
    }
  }
  const lado = n + 2 * margem;
  return (
    <svg
      className="qr"
      viewBox={`0 0 ${lado} ${lado}`}
      role="img"
      aria-label="QR code com o link do Solaris"
      shapeRendering="crispEdges"
    >
      <rect width={lado} height={lado} fill="#FFFFFF" />
      <path d={quadrados.join("")} fill="#14221A" />
    </svg>
  );
}

/** Uma linha de opção da tela Compartilhar. */
function OpcaoCompartilhar({ icone, rotulo, aoTocar, expandida }: { icone: string; rotulo: string; aoTocar: () => void; expandida?: boolean }) {
  return (
    <li>
      <button type="button" className="opcao-compartilhar app-texto-corpo-forte" onClick={aoTocar} aria-expanded={expandida}>
        <img src={icone} alt="" width={26} height={26} />
        <span className="opcao-compartilhar-rotulo">{rotulo}</span>
        <img src={iconeSetaEscura} alt="" width={20} height={20} />
      </button>
    </li>
  );
}

/** Compartilhar (A6, só no app instalado): copiar o link, enviar por mensagem e mostrar o QR code. */
export function Compartilhar() {
  const [aviso, setAviso] = useState("");
  const [mostrandoQr, setMostrandoQr] = useState(false);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(URL_DO_SITE);
      setAviso("Link copiado.");
    } catch {
      setAviso("Não deu para copiar o link.");
    }
  }

  async function enviar() {
    try {
      await Share.share({ title: "Solaris", text: MENSAGEM_DE_COMPARTILHAR, url: URL_DO_SITE, dialogTitle: "Enviar o Solaris" });
    } catch {
      // A pessoa fechou a folha de envio, ou o aparelho não tem como enviar: nada a avisar.
    }
  }

  return (
    <TelaInfo titulo="Compartilhar" apoio="Envie o Solaris para quem precisa.">
      <ul className="opcoes-compartilhar">
        <OpcaoCompartilhar icone={iconeLink} rotulo="Copiar link" aoTocar={copiar} />
        <OpcaoCompartilhar icone={iconeMensagem} rotulo="Enviar por mensagem" aoTocar={enviar} />
        <OpcaoCompartilhar icone={iconeQr} rotulo="Mostrar QR code" aoTocar={() => setMostrandoQr((v) => !v)} expandida={mostrandoQr} />
      </ul>
      <p className="info-aviso-copia app-texto-apoio-forte" role="status">
        {aviso}
      </p>
      {mostrandoQr && (
        <div className="qr-caixa">
          <QrDoLink url={URL_DO_SITE} />
          <p className="apoio app-texto-apoio">Aponte a câmera de outro celular para abrir o site.</p>
        </div>
      )}
    </TelaInfo>
  );
}
