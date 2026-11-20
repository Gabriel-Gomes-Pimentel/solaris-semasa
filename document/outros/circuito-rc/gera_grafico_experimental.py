"""Gera o gráfico de dispersão da tensão no capacitor a partir da coleta do circuito RC.

Lê dados-carga-rc.csv (tempo em segundos e tensão em volts) e grava um SVG em
document/assets/anexos/circuito-rc-grafico-experimental.svg. Usa só a biblioteca
padrão do Python, para que o gráfico possa ser refeito em qualquer máquina.

Uso, a partir da raiz do repositório:
    python document/outros/circuito-rc/gera_grafico_experimental.py
"""

import csv
from pathlib import Path

PASTA = Path(__file__).resolve().parent
ENTRADA = PASTA / "dados-carga-rc.csv"
SAIDA = PASTA.parents[1] / "assets" / "anexos" / "circuito-rc-grafico-experimental.svg"

FONTE = 'font-family="Arial, Helvetica, sans-serif"'
LARGURA, ALTURA = 760, 480
X0, X1 = 90, 720          # limites horizontais da área do gráfico, em pixels
Y_BASE, Y_TOPO = 400, 70  # limites verticais da área do gráfico, em pixels
T_MAX, V_MAX = 300.0, 5.0


def ler_pontos():
    with ENTRADA.open(encoding="utf-8") as arquivo:
        return [(float(l["tempo_s"]), float(l["tensao_v"])) for l in csv.DictReader(arquivo)]


def px(t):
    return X0 + (X1 - X0) * t / T_MAX


def py(v):
    return Y_BASE - (Y_BASE - Y_TOPO) * v / V_MAX


def numero_br(valor, casas):
    return f"{valor:.{casas}f}".replace(".", ",")


def montar_svg(pontos):
    s = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {LARGURA} {ALTURA}" width="{LARGURA}" height="{ALTURA}">',
        f'<rect width="{LARGURA}" height="{ALTURA}" fill="#ffffff"/>',
        f'<text x="{(X0 + X1) / 2}" y="34" text-anchor="middle" font-size="18" font-weight="bold" {FONTE} fill="#222">'
        "Tensão medida no capacitor durante a carga do circuito RC</text>",
    ]
    # grade e marcações dos eixos
    for t in range(0, 301, 30):
        s.append(f'<line x1="{px(t):.1f}" y1="{Y_TOPO}" x2="{px(t):.1f}" y2="{Y_BASE}" stroke="#e5e5e5"/>')
        s.append(f'<text x="{px(t):.1f}" y="{Y_BASE + 22}" text-anchor="middle" font-size="14" {FONTE} fill="#222">{t}</text>')
    for i in range(0, 11):
        v = i * 0.5
        s.append(f'<line x1="{X0}" y1="{py(v):.1f}" x2="{X1}" y2="{py(v):.1f}" stroke="#e5e5e5"/>')
        s.append(f'<text x="{X0 - 10}" y="{py(v) + 5:.1f}" text-anchor="end" font-size="14" {FONTE} fill="#222">{numero_br(v, 1)}</text>')
    s.append(f'<line x1="{X0}" y1="{Y_BASE}" x2="{X1}" y2="{Y_BASE}" stroke="#222" stroke-width="1.5"/>')
    s.append(f'<line x1="{X0}" y1="{Y_BASE}" x2="{X0}" y2="{Y_TOPO}" stroke="#222" stroke-width="1.5"/>')
    s.append(f'<text x="{(X0 + X1) / 2}" y="{ALTURA - 20}" text-anchor="middle" font-size="15" {FONTE} fill="#222">Tempo (s)</text>')
    s.append(f'<text transform="translate(28 {(Y_BASE + Y_TOPO) / 2}) rotate(-90)" text-anchor="middle" font-size="15" {FONTE} fill="#222">'
             "Tensão no capacitor (V)</text>")
    # pontos medidos, sem linha ligando, porque o gráfico é de dispersão
    for t, v in pontos:
        s.append(f'<circle cx="{px(t):.2f}" cy="{py(v):.2f}" r="4" fill="#1c64b4" stroke="#0b3d73" stroke-width="0.8"/>')
    # legenda
    s.append(f'<circle cx="{X1 - 190}" cy="{Y_BASE - 22}" r="4" fill="#1c64b4" stroke="#0b3d73" stroke-width="0.8"/>')
    s.append(f'<text x="{X1 - 180}" y="{Y_BASE - 17}" font-size="14" {FONTE} fill="#222">Leituras medidas ({len(pontos)} pontos)</text>')
    s.append("</svg>")
    return "\n".join(s) + "\n"


def main():
    pontos = ler_pontos()
    SAIDA.write_text(montar_svg(pontos), encoding="utf-8")
    print(f"{len(pontos)} pontos gravados em {SAIDA}")


if __name__ == "__main__":
    main()
