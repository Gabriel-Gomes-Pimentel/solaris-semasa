"""Gera o gráfico que compara a carga medida do capacitor com a curva teórica.

Usa os mesmos pontos e eixos do gráfico experimental (gera_grafico_experimental.py)
e acrescenta a curva Vc(t) = V0 (1 - e^(-t/tau)) da Seção 6.1.1, com o tau calculado
na Seção 6.2.4 a partir dos componentes selecionados. Grava o SVG em
document/assets/anexos/circuito-rc-grafico-comparativo.svg e imprime a tabela de
pontos comparados usada no texto.

Uso, a partir da raiz do repositório:
    python document/outros/circuito-rc/gera_grafico_comparativo.py
"""

import math

import gera_grafico_experimental as exp

R1 = 82_000.0      # ohm, valor atribuído ao grupo 3
R2 = 39_000.0      # ohm, valor escolhido na Seção 6.2.3
C = 2200e-6        # farad
V0 = 5.0           # volt, tensão nominal da saída da ESP32 usada na coleta

R_EQ = R1 * R2 / (R1 + R2)
TAU = R_EQ * C     # cerca de 58,1 s

SAIDA = exp.SAIDA.with_name("circuito-rc-grafico-comparativo.svg")
INSTANTES_TABELA = (2.76, 29.78, 59.78, 118.27, 178.27, 295.27)


def vc_teorica(t):
    return V0 * (1.0 - math.exp(-t / TAU))


def montar_svg(pontos):
    linhas = exp.montar_svg(pontos).rstrip().split("\n")
    linhas = linhas[:-1]  # remove o fechamento </svg> para acrescentar a curva
    # a legenda do gráfico experimental é refeita abaixo, com os dois elementos
    linhas = [l for l in linhas if "Leituras medidas" not in l and f'cx="{exp.X1 - 190}"' not in l]
    linhas[2] = linhas[2].replace(
        "Tensão medida no capacitor durante a carga do circuito RC",
        "Carga do capacitor no circuito RC, medida e teórica",
    )
    passos = 600
    curva = " ".join(
        f"{exp.px(exp.T_MAX * i / passos):.2f},{exp.py(vc_teorica(exp.T_MAX * i / passos)):.2f}"
        for i in range(passos + 1)
    )
    # a curva entra antes dos pontos para que os pontos fiquem visíveis por cima
    indice_pontos = next(i for i, l in enumerate(linhas) if l.startswith("<circle"))
    linhas.insert(indice_pontos, f'<polyline points="{curva}" fill="none" stroke="#d9480f" stroke-width="2.5"/>')
    yl = exp.Y_BASE - 50
    xl = exp.X1 - 290
    linhas += [
        f'<rect x="{xl - 14}" y="{yl - 18}" width="300" height="56" fill="#ffffff" stroke="#cccccc"/>',
        f'<line x1="{xl - 6}" y1="{yl - 4}" x2="{xl + 10}" y2="{yl - 4}" stroke="#d9480f" stroke-width="2.5"/>',
        f'<text x="{xl + 18}" y="{yl + 1}" font-size="14" {exp.FONTE} fill="#222">'
        f"Curva teórica, V0 = 5 V e τ = {exp.numero_br(TAU, 1)} s</text>",
        f'<circle cx="{xl + 2}" cy="{yl + 20}" r="4" fill="#1c64b4" stroke="#0b3d73" stroke-width="0.8"/>',
        f'<text x="{xl + 18}" y="{yl + 25}" font-size="14" {exp.FONTE} fill="#222">'
        f"Leituras medidas ({len(pontos)} pontos)</text>",
        "</svg>",
    ]
    return "\n".join(linhas) + "\n"


def main():
    pontos = exp.ler_pontos()
    SAIDA.write_text(montar_svg(pontos), encoding="utf-8")
    print(f"tau = {TAU:.2f} s | Req = {R_EQ:.0f} ohm | {len(pontos)} pontos gravados em {SAIDA}")
    medidos = dict(pontos)
    for t in INSTANTES_TABELA:
        teo = vc_teorica(t)
        print(f"t = {t:7.2f} s | medida {medidos[t]:.2f} V | teórica {teo:.2f} V | diferença {medidos[t] - teo:+.2f} V")


if __name__ == "__main__":
    main()
