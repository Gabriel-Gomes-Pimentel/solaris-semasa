/**
 * O voo da logo na saída da abertura: mede onde a logo e o nome estão e onde ficam na tela de baixo (a entrada ou o menu)
 * e devolve a transformação que leva um ao outro. O destino já está desenhado, só escondido enquanto a viagem dura.
 */
import { CAIXA } from "./Logo.tsx";

export interface Retangulo {
  x: number;
  y: number;
  largura: number;
  altura: number;
}

const [, , LARGURA_DA_CAIXA, ALTURA_DA_CAIXA] = CAIXA.split(" ").map(Number) as [number, number, number, number];

/** Onde o desenho da logo cai dentro de uma caixa: inteiro, sem deformar e centrado (como o SVG faz). */
export function desenhoNaCaixa(c: Retangulo): Retangulo {
  const escala = Math.min(c.largura / LARGURA_DA_CAIXA, c.altura / ALTURA_DA_CAIXA);
  const largura = LARGURA_DA_CAIXA * escala;
  const altura = ALTURA_DA_CAIXA * escala;
  return { x: c.x + (c.largura - largura) / 2, y: c.y + (c.altura - altura) / 2, largura, altura };
}

/**
 * A transformação (com a origem no canto de cima à esquerda do elemento) que leva o `desenho`, que está dentro do
 * `elemento`, a cair sobre o `alvo`.
 */
export function transformacao(elemento: { x: number; y: number }, desenho: { x: number; y: number }, alvo: { x: number; y: number }, escala: number): string {
  const dx = alvo.x - elemento.x - escala * (desenho.x - elemento.x);
  const dy = alvo.y - elemento.y - escala * (desenho.y - elemento.y);
  return `translate(${dx}px, ${dy}px) scale(${escala})`;
}

const retangulo = (e: Element): Retangulo => {
  const r = e.getBoundingClientRect();
  return { x: r.x, y: r.y, largura: r.width, altura: r.height };
};

/** A parte de dentro de um elemento, sem o recuo (`padding`). */
function miolo(e: Element): Retangulo {
  const r = retangulo(e);
  const s = getComputedStyle(e);
  const [cima, direita, baixo, esquerda] = [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map((v) => parseFloat(v) || 0) as [number, number, number, number];
  return { x: r.x + esquerda, y: r.y + cima, largura: r.largura - esquerda - direita, altura: r.altura - cima - baixo };
}

/** Leva a logo e o nome da abertura até o destino na tela. `false` quando não há destino visível. */
export function voarAte(abertura: HTMLElement): boolean {
  const logo = abertura.querySelector<SVGElement>(".abertura-logo");
  const nome = abertura.querySelector<HTMLElement>(".abertura-nome");
  const destino = document.querySelector(".entrada-logo") ?? document.querySelector(".topo-logo");
  const nomeDestino = document.querySelector(".entrada-marca") ?? document.querySelector(".topo-nome-marca");
  if (!logo || !nome || !destino || destino.getBoundingClientRect().width === 0) return false;

  const caixa = retangulo(logo);
  const origem = desenhoNaCaixa(miolo(logo));
  const alvo = desenhoNaCaixa(miolo(destino));
  logo.style.transform = transformacao(caixa, origem, alvo, alvo.largura / origem.largura);

  const alvoDoNome = nomeDestino?.getBoundingClientRect();
  if (nomeDestino && alvoDoNome && alvoDoNome.width > 0) {
    const r = retangulo(nome);
    const estilo = getComputedStyle(nomeDestino);
    nome.style.transform = transformacao(r, r, { x: alvoDoNome.x, y: alvoDoNome.y }, parseFloat(estilo.fontSize) / parseFloat(getComputedStyle(nome).fontSize));
    nome.style.color = estilo.color;
  } else nome.style.opacity = "0";
  abertura.classList.add("abertura-voando");
  return true;
}
