"""
Gera, a partir de arquivos públicos do IBGE (Censo 2022), src/relatorio/bairros-ibge.json com os bairros de Santo André
e src/refugios/limite-santo-andre.json com o contorno do município, usado nos mapas.
Fontes e limites: document/outros/levantamento-dados-investimento.md. Só usa a biblioteca padrão do Python.

Uso:  python scripts/gerar-bairros-ibge.py <pasta>
A pasta precisa ter, baixados do IBGE: Agregados_por_bairros_demografia_BR.zip,
Agregados_por_bairros_entorno_domicilios_BR.zip (no site o nome tem acento), SP_bairros_CD2022.gpkg e api-idade.json
(resposta da API de agregados 9514 para o município, por faixa etária).
"""
import csv
import io
import json
import sqlite3
import struct
import sys
import zipfile
from pathlib import Path

MUNICIPIO = "3547809"
SAIDA = Path(__file__).resolve().parent.parent / "src" / "relatorio" / "bairros-ibge.json"
LIMITE = SAIDA.parent.parent / "refugios" / "limite-santo-andre.json"
# Colunas "total por faixa" do arquivo de demografia, com as faixas da API que cada uma soma. O sentido foi inferido por
# conferência com a API; a soma dos bairros precisa ficar a menos de 0,5% do total oficial, senão o script falha.
FAIXAS = {
    "V01031": ["0 a 4 anos"], "V01032": ["5 a 9 anos"], "V01033": ["10 a 14 anos"], "V01034": ["15 a 19 anos"],
    "V01035": ["20 a 24 anos"], "V01036": ["25 a 29 anos"], "V01037": ["30 a 34 anos", "35 a 39 anos"],
    "V01038": ["40 a 44 anos", "45 a 49 anos"], "V01039": ["50 a 54 anos", "55 a 59 anos"],
    "V01040": ["60 a 64 anos", "65 a 69 anos"],
    "V01041": ["70 a 74 anos", "75 a 79 anos", "80 a 84 anos", "85 a 89 anos", "90 a 94 anos", "95 a 99 anos", "100 anos ou mais"],
}


def numero(texto):
    return int(texto) if texto.strip().isdigit() else 0  # "X" e "." são valores omitidos pelo IBGE


def tabela(pasta, arquivo):
    """As linhas de Santo André de um CSV de agregados por bairro, pelo código do bairro."""
    z = zipfile.ZipFile(pasta / arquivo)
    bruto = z.read(z.namelist()[0])
    try:
        texto = bruto.decode("utf-8-sig")
    except UnicodeDecodeError:
        texto = bruto.decode("latin-1")
    separador = ";" if texto.split("\n")[0].count(";") > texto.split("\n")[0].count(",") else ","
    linhas = csv.DictReader(io.StringIO(texto), delimiter=separador)
    return {x["CD_BAIRRO"]: x for x in linhas if x["CD_BAIRRO"].startswith(MUNICIPIO)}


def arborizacao(x):
    """Domicílios com a face da rua observada e quantos deles sem nenhuma árvore (dicionário do entorno do IBGE).
    V05030 = sem árvores, V05031 a V05033 = 1 ou mais. Com algum valor omitido ("X"), o bairro fica sem o dado."""
    colunas = [x[c].strip() for c in ("V05030", "V05031", "V05032", "V05033")]
    if not all(c.isdigit() for c in colunas):
        return None, None
    valores = [int(c) for c in colunas]
    assert sum(valores) <= numero(x["V05000"]), f"{x['CD_BAIRRO']}: mais domicílios observados que o total"
    return sum(valores), valores[0]


def conferir(dados, pasta):
    oficial = {}
    for resultado in json.loads((pasta / "api-idade.json").read_text(encoding="utf-8"))[0]["resultados"]:
        nomes = [list(c["categoria"].values())[0] for c in resultado["classificacoes"]]
        idade = next(n for n in nomes if "ano" in n)
        oficial[idade] = int(list(resultado["series"][0]["serie"].values())[0])
    for coluna, faixas in FAIXAS.items():
        soma = sum(numero(x[coluna]) for x in dados.values())
        total = sum(oficial[f] for f in faixas)
        assert abs(soma - total) / total < 0.005, f"{coluna}: bairros {soma}, oficial {total}"


def aneis(blob):
    """Polígonos de um blob GeoPackage (cabeçalho "GP" + WKB), como listas de anéis [lon, lat]."""
    indicadores = blob[3]
    envelope = {0: 0, 1: 32, 2: 48, 3: 48, 4: 64}[(indicadores >> 1) & 7]
    dados = memoryview(blob)[8 + envelope:]
    posicao = 0

    def ler(formato, ordem):
        nonlocal posicao
        valor = struct.unpack_from(ordem + formato, dados, posicao)
        posicao += struct.calcsize(ordem + formato)
        return valor

    def geometria():
        ordem = "<" if ler("B", "<")[0] == 1 else ">"
        tipo = ler("I", ordem)[0]
        dimensoes = 2 + (1 if tipo // 1000 in (1, 2) else 2 if tipo // 1000 == 3 else 0)
        tipo %= 1000
        if tipo == 3:
            poligono = []
            for _ in range(ler("I", ordem)[0]):
                n = ler("I", ordem)[0]
                poligono.append([list(ler("d" * dimensoes, ordem)[:2]) for _ in range(n)])
            return [poligono]
        assert tipo == 6, f"geometria inesperada: {tipo}"
        return [p for _ in range(ler("I", ordem)[0]) for p in geometria()]

    return geometria()


def centroide(anel):
    area = cx = cy = 0.0
    for (x1, y1), (x2, y2) in zip(anel, anel[1:]):
        k = x1 * y2 - x2 * y1
        area += k
        cx += (x1 + x2) * k
        cy += (y1 + y2) * k
    return area / 2, cx / (3 * area), cy / (3 * area)


def simplificar(anel, folga=0.00015):
    """Douglas-Peucker: tira os pontos que mudam o contorno em menos de uns 15 m."""
    if len(anel) < 3:
        return anel
    (x1, y1), (x2, y2) = anel[0], anel[-1]
    dx, dy = x2 - x1, y2 - y1
    comprimento = (dx * dx + dy * dy) ** 0.5
    distancias = [abs(dy * (x - x1) - dx * (y - y1)) / comprimento if comprimento else ((x - x1) ** 2 + (y - y1) ** 2) ** 0.5 for x, y in anel[1:-1]]
    maior = max(distancias)
    if maior <= folga:
        return [anel[0], anel[-1]]
    i = distancias.index(maior) + 1
    return simplificar(anel[: i + 1], folga)[:-1] + simplificar(anel[i:], folga)


def contorno(todos_os_aneis):
    """O contorno da união dos bairros: as arestas que aparecem em um só deles, emendadas em anéis [lon, lat]."""
    vezes = {}
    for anel in todos_os_aneis:
        pontos = [(round(a, 7), round(b, 7)) for a, b in anel]
        for aresta in zip(pontos, pontos[1:]):
            chave = frozenset(aresta)
            if len(chave) == 2:
                vezes[chave] = vezes.get(chave, 0) + 1
    vizinhos = {}
    for chave, n in vezes.items():
        if n == 1:
            a, b = tuple(chave)
            vizinhos.setdefault(a, []).append(b)
            vizinhos.setdefault(b, []).append(a)
    aneis_fechados = []
    while vizinhos:
        inicio = next(iter(vizinhos))
        anel, atual = [inicio], inicio
        while atual in vizinhos:
            proximo = vizinhos[atual].pop()
            vizinhos[proximo].remove(atual)
            for ponto in (atual, proximo):
                if not vizinhos[ponto]:
                    del vizinhos[ponto]
            anel.append(proximo)
            atual = proximo
            if atual == inicio:
                break
        assert anel[0] == anel[-1], "contorno aberto: os bairros vizinhos não compartilham os mesmos pontos"
        aneis_fechados.append([list(p) for p in anel])
    return aneis_fechados


def area_km2(anel):
    return abs(centroide(anel)[0]) * 101.9 * 110.9  # graus para km, na latitude de Santo André


def main(pasta):
    dados = tabela(pasta, "Agregados_por_bairros_demografia_BR.zip")
    conferir(dados, pasta)
    entorno = tabela(pasta, "Agregados_por_bairros_entorno_domicilios_BR.zip")
    banco = sqlite3.connect(pasta / "SP_bairros_CD2022.gpkg")
    saida = []
    todos = []
    consulta = "select CD_BAIRRO, NM_BAIRRO, AREA_KM2, geom from SP_bairros_CD2022 where CD_MUN like ? order by NM_BAIRRO"
    for codigo, nome, area, geom in banco.execute(consulta, (MUNICIPIO + "%",)):
        poligonos = aneis(geom)
        todos += [anel for p in poligonos for anel in p]
        externos = [p[0] for p in poligonos]
        _, lon, lat = max((centroide(a) for a in externos), key=lambda c: abs(c[0]))
        x = dados[codigo]
        observados, sem_arvore = arborizacao(entorno[codigo]) if codigo in entorno else (None, None)
        saida.append({
            "codigo": codigo, "nome": nome, "populacao": numero(x["V01006"]),
            "idosos": numero(x["V01040"]) + numero(x["V01041"]), "area_km2": round(float(area), 3),
            "latitude": round(lat, 5), "longitude": round(lon, 5),
            "domicilios_observados": observados, "domicilios_sem_arvore": sem_arvore,
            "contornos": [[[round(a, 5), round(b, 5)] for a, b in simplificar(anel)] for anel in externos],
        })
    assert len(saida) == len(dados) == 113, (len(saida), len(dados))
    SAIDA.parent.mkdir(exist_ok=True)
    SAIDA.write_text(json.dumps(saida, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8", newline="\n")
    # Frestas menores que 0,05 km² entre bairros não são parte do limite da cidade.
    limite = sorted((a for a in contorno(todos) if len(a) > 3 and area_km2(a) > 0.05), key=area_km2, reverse=True)
    # A cidade vem em duas partes (a urbana, ao norte, e a de Paranapiacaba, ao sul): confere a soma dos anéis.
    cidade = sum(area_km2(a) for a in limite)
    soma = sum(b["area_km2"] for b in saida)
    assert abs(cidade - soma) / soma < 0.03, f"o contorno tem {cidade:.1f} km2 e os bairros somam {soma:.1f}"
    simples = [[[round(a, 5), round(b, 5)] for a, b in simplificar(anel, 0.00008)] for anel in limite]
    LIMITE.write_text(json.dumps(simples, separators=(",", ":")) + "\n", encoding="utf-8", newline="\n")
    print(f"limite: {len(simples)} anéis, {[round(area_km2(a), 2) for a in limite][:5]} km2, bairros somam {soma:.1f} km2, {LIMITE.stat().st_size} bytes")
    com = [b for b in saida if b["domicilios_observados"]]
    print(f"arborização em {len(com)} bairros: {sum(b['domicilios_sem_arvore'] for b in com)} de {sum(b['domicilios_observados'] for b in com)} domicílios sem árvore")
    print(f"{len(saida)} bairros, {sum(b['populacao'] for b in saida)} habitantes, {sum(b['idosos'] for b in saida)} com 60 anos ou mais, {SAIDA.stat().st_size} bytes")


if __name__ == "__main__":
    main(Path(sys.argv[1]))
