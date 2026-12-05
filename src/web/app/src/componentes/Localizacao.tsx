/**
 * Telas da localização no aparelho (card #72, RN18): a pergunta do primeiro acesso (Figma 159:1190) e a
 * escolha do bairro quando a localização não é usada (prancha `app-detalhe-estados.png`).
 *
 * As duas dizem em uma frase que a posição não é enviada nem guardada. Nenhuma mostra erro técnico: se a pessoa
 * diz "Agora não" ou o navegador não entrega a posição, a saída é a mesma, escolher o bairro.
 * Ao abrir, o foco vai para o título, para o leitor de tela anunciar a tela nova.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Logo } from "../../../dashboard/src/marca/Logo.tsx";
import iconeCadeado from "../assets/icone-cadeado.svg";
import iconeLocal from "../assets/icone-local.svg";
import { AvisoOficial, Cabecalho } from "./Moldura.tsx";

/** Frase de privacidade das duas telas (RN18, CR do #72). */
function SoNoCelular() {
  return (
    <p className="so-no-celular app-texto-apoio-forte">
      <img src={iconeCadeado} alt="" width={20} height={20} />
      Sua posição não é enviada nem guardada.
    </p>
  );
}

interface PropsTelaLocalizacao {
  titulo: string;
  apoio: string;
  children: ReactNode;
}

/** Moldura comum: cabeçalho só com a marca, ícone de local, título, apoio, ações e o aviso oficial. */
function TelaLocalizacao({ titulo, apoio, children }: PropsTelaLocalizacao) {
  const tituloRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    tituloRef.current?.focus();
  }, [titulo]);

  return (
    <div className="tela tela-localizacao">
      <Cabecalho />
      <main className="localizacao">
        <Logo className="marca-dagua" formar />
        <span className="localizacao-icone">
          <img src={iconeLocal} alt="" width={40} height={40} />
        </span>
        <div className="localizacao-texto">
          <h1 ref={tituloRef} tabIndex={-1} className="app-texto-titulo">
            {titulo}
          </h1>
          <p className="apoio app-texto-corpo">{apoio}</p>
        </div>
        <div className="localizacao-acoes">{children}</div>
        <SoNoCelular />
      </main>
      <AvisoOficial />
    </div>
  );
}

interface PropsPedirLocalizacao {
  aoPermitir: () => void;
  aoRecusar: () => void;
}

/** Primeiro acesso (Figma 159:1190): pergunta antes de o navegador pedir a permissão. */
export function PedirLocalizacao({ aoPermitir, aoRecusar }: PropsPedirLocalizacao) {
  return (
    <TelaLocalizacao titulo="Usar sua localização?" apoio="Para achar o refúgio mais perto de você.">
      <button type="button" className="botao-principal app-texto-corpo-forte" onClick={aoPermitir}>
        Permitir
      </button>
      <button type="button" className="botao-secundario app-texto-corpo-forte" onClick={aoRecusar}>
        Agora não
      </button>
    </TelaLocalizacao>
  );
}

interface PropsLocalizacaoNegada {
  /** Verdadeiro quando a pessoa permitiu, mas o aparelho não entregou a posição. */
  falhou: boolean;
  aoEscolherBairro: () => void;
  aoTentarDeNovo: () => void;
}

/**
 * Localização não usada (recusada ou sem resposta do aparelho): oferece escolher o bairro ou tentar de novo.
 * Quando a leitura falhou, o leitor de tela ouve uma frase simples, sem o motivo técnico. A região de aviso
 * já existe vazia quando a tela abre e a frase entra depois, porque leitor de tela costuma ignorar um
 *  que nasce com o texto pronto.
 */
export function LocalizacaoNegada({ falhou, aoEscolherBairro, aoTentarDeNovo }: PropsLocalizacaoNegada) {
  const [aviso, definirAviso] = useState('');
  useEffect(() => {
    definirAviso(falhou ? 'Não deu para achar sua localização.' : '');
  }, [falhou]);
  return (
    <TelaLocalizacao titulo="Escolha seu bairro" apoio="Sem usar sua localização.">
      <p className="visualmente-oculto" role="status">
        {aviso}
      </p>
      <button
        type="button"
        className="botao-principal app-texto-corpo-forte"
        aria-haspopup="dialog"
        onClick={aoEscolherBairro}
      >
        Escolher bairro
      </button>
      <button type="button" className="botao-secundario app-texto-corpo-forte" onClick={aoTentarDeNovo}>
        Tentar de novo
      </button>
    </TelaLocalizacao>
  );
}
