"""Gera o diagrama de blocos da arquitetura final da solução (Seção 3.3.7).

Uso: python gera_diagrama_final.py
Saída: diagrama-blocos-final.svg, na mesma pasta. O texto fica como texto no SVG,
para que o diagrama possa ser editado aqui ou em um editor de SVG. O PNG da documentação
é exportado a partir desse SVG.
"""
from pathlib import Path
from xml.sax.saxutils import escape

LARGURA, ALTURA = 2100, 1120
FONTE = "DejaVu Sans, Verdana, Arial, sans-serif"
TINTA = "#1a1a1a"
CORES = {  # preenchimento e contorno de cada grupo de blocos
    "sensor": ("#dbe9f8", "#2f6aa3"),
    "micro": ("#e5e0f4", "#5b3fa0"),
    "saida": ("#ddf0ee", "#1f7f78"),
    "led": ("#fdf0d8", "#b06d00"),
    "energia": ("#f3f3f3", "#6b6b6b"),
    "rede": ("#ececec", "#555555"),
}
partes = []


def texto(x, y, conteudo, tamanho=14, negrito=False, cor=TINTA, ancora="middle"):
    peso = ' font-weight="bold"' if negrito else ""
    partes.append(f'<text x="{x}" y="{y}" font-family="{FONTE}" font-size="{tamanho}"{peso} '
                  f'fill="{cor}" text-anchor="{ancora}">{escape(conteudo)}</text>')


def bloco(x, y, w, h, grupo, titulo, linhas, tracejado=False):
    """Desenha um bloco com título em negrito e as linhas de descrição centralizadas."""
    fundo, borda = CORES[grupo]
    traco = ' stroke-dasharray="10 6"' if tracejado else ""
    partes.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="12" fill="{fundo}" '
                  f'stroke="{borda}" stroke-width="2.5"{traco}/>')
    cy = y + 30
    for t in titulo:
        texto(x + w / 2, cy, t, 17, True)
        cy += 22
    cy += 6
    for t in linhas:
        texto(x + w / 2, cy, t, 14)
        cy += 20


def ligacao(pontos, rotulo=None, pos=None, sem_fio=False, duas_pontas=False, ancora="middle"):
    """Linha cheia para ligação com fio e tracejada para ligação sem fio ou pela rede."""
    d = " ".join(f"{'M' if i == 0 else 'L'} {px} {py}" for i, (px, py) in enumerate(pontos))
    traco = ' stroke-dasharray="9 6"' if sem_fio else ""
    inicio = ' marker-start="url(#seta-inicio)"' if duas_pontas else ""
    partes.append(f'<path d="{d}" fill="none" stroke="{TINTA}" stroke-width="2.4"{traco}'
                  f'{inicio} marker-end="url(#seta)"/>')
    if rotulo:
        for i, t in enumerate(rotulo):
            texto(pos[0], pos[1] + i * 17, t, 13.5, ancora=ancora)


texto(505, 45, "DISPOSITIVO NO REFÚGIO", 20, True)
texto(1560, 45, "REDE, PLATAFORMA E INTERFACES", 20, True)

# Entradas do dispositivo
bloco(30, 90, 340, 105, "sensor", ["AHT10"], ["Temperatura e umidade do ar", "Base do nível de conforto"])
bloco(30, 220, 340, 105, "sensor", ["HC-SR04"], ["Presença a até 1 m", "Liga as telas e os LEDs de nível"])
bloco(30, 350, 340, 105, "sensor", ["GPS NEO-6M"], ["Experimento, sem posição válida", "Fora da classificação e do envio"], tracejado=True)
bloco(30, 480, 340, 125, "sensor", ["Botões"], ["Envio imediato da leitura", "Reinício no local"])
bloco(30, 630, 340, 105, "energia", ["Alimentação USB de 5 V"], ["Usada em todos os testes"])
bloco(30, 760, 340, 105, "energia", ["Tomada e bateria"], ["Configuração prevista", "Sem teste registrado"], tracejado=True)

# Processamento
bloco(530, 90, 430, 515, "micro", ["ESP32"],
      ["Firmware sprint-04_esp32_v04", "", "Lê o AHT10 a cada 2 s", "Classifica o nível pela RN02",
       "Mostra o nível com presença", "Sinaliza a falha do sensor", "",
       "Mantém a interface local sem rede", "Reinicia pelo botão de reinício", "",
       "Publica a cada 30 s ou pelo botão", "Recebe a confirmação do registro"])

# Interface local
bloco(530, 690, 205, 125, "saida", ["LCD 16×2"], ["Valores e nível", "ou falha"])
bloco(755, 690, 205, 125, "saida", ["OLED"], ["Rosto do nível", "ou da falha"])
bloco(530, 840, 430, 105, "led", ["LEDs verde, amarelo e vermelho"], ["Cor do nível · amarelo pisca na falha"])

# Rede, plataforma e avisos
bloco(1120, 90, 360, 125, "rede", ["Servidor do Solaris"], ["Broker MQTT com chave por dispositivo", "Valida, grava e confirma a leitura", "API de administração do painel"])
bloco(1640, 90, 400, 125, "rede", ["Alerta de manutenção"], ["Abre chamado sem comunicação", "ou com falha do sensor", "Encerra quando o dispositivo volta"])
bloco(1640, 320, 400, 105, "rede", ["E-mail e push"], ["Aviso à equipe de manutenção", "Resend e ntfy"])
bloco(1120, 400, 360, 125, "rede", ["Banco de dados Supabase"], ["Refúgios, dispositivos e chaves", "Leituras e chamados", "Login e permissão por perfil"])
bloco(1120, 690, 400, 140, "rede", ["Dashboard da gestão"], ["Última leitura, histórico e status", "Manutenção e exportação em CSV", "Acesso com login"])
bloco(1640, 690, 400, 140, "rede", ["App da população"], ["Refúgio mais próximo", "e condição de cada refúgio", "Instalável no celular"])

# Ligações do dispositivo
ligacao([(370, 142), (530, 142)], ["I2C"], (450, 132))
ligacao([(370, 272), (530, 272)], ["Pulso e eco"], (450, 262))
ligacao([(370, 402), (530, 402)], ["UART"], (450, 392))
ligacao([(370, 542), (530, 542)], ["Entradas digitais"], (450, 532))
ligacao([(370, 682), (450, 682), (450, 580), (530, 580)], ["5 V"], (410, 674))
ligacao([(370, 812), (480, 812), (480, 600), (530, 600)])
ligacao([(632, 605), (632, 690)], ["I2C"], (642, 652), ancora="start")
ligacao([(857, 605), (857, 690)], ["I2C"], (867, 652), ancora="start")
ligacao([(945, 605), (945, 660), (1000, 660), (1000, 892), (960, 892)], ["Pinos digitais"], (1010, 780), ancora="start")

# Tráfego por rede
ligacao([(960, 152), (1120, 152)], ["Wi-Fi · MQTT"], (1040, 140), sem_fio=True, duas_pontas=True)
texto(1040, 178, "leitura e", 13.5)
texto(1040, 195, "confirmação", 13.5)
ligacao([(1300, 215), (1300, 400)], ["Grava e consulta"], (1312, 312), sem_fio=True, duas_pontas=True, ancora="start")
ligacao([(1480, 152), (1640, 152)], ["Roda no servidor", "e consulta o banco"], (1560, 123))
ligacao([(1840, 215), (1840, 320)], ["HTTPS"], (1852, 272), sem_fio=True, ancora="start")
ligacao([(1240, 525), (1240, 690)], ["HTTPS"], (1252, 612), sem_fio=True, duas_pontas=True, ancora="start")
ligacao([(1420, 525), (1420, 600), (1840, 600), (1840, 690)], ["HTTPS"], (1630, 590), sem_fio=True, duas_pontas=True)
ligacao([(1520, 760), (1580, 760), (1580, 195), (1480, 195)], ["API HTTP"], (1592, 470), sem_fio=True, ancora="start")

# Legenda
partes.append(f'<path d="M 1120 990 L 1230 990" stroke="{TINTA}" stroke-width="2.4"/>')
texto(1250, 995, "Ligação com fio ou fluxo interno do servidor", 15, ancora="start")
partes.append(f'<path d="M 1120 1035 L 1230 1035" stroke="{TINTA}" stroke-width="2.4" stroke-dasharray="9 6"/>')
texto(1250, 1040, "Comunicação sem fio ou pela rede", 15, ancora="start")
partes.append('<rect x="1120" y="1062" width="110" height="32" rx="8" fill="#f3f3f3" stroke="#6b6b6b" stroke-width="2" stroke-dasharray="10 6"/>')
texto(1250, 1084, "Experimento ou configuração prevista, sem teste", 15, ancora="start")

svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{LARGURA}" height="{ALTURA}" '
       f'viewBox="0 0 {LARGURA} {ALTURA}">\n'
       '<defs>\n'
       f'<marker id="seta" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="{TINTA}"/></marker>\n'
       f'<marker id="seta-inicio" viewBox="0 0 10 10" refX="1" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M10 0 L0 5 L10 10 z" fill="{TINTA}"/></marker>\n'
       '</defs>\n'
       f'<rect width="{LARGURA}" height="{ALTURA}" fill="#ffffff"/>\n'
       + "\n".join(partes) + "\n</svg>\n")
Path(__file__).with_name("diagrama-blocos-final.svg").write_text(svg, encoding="utf-8")
print("diagrama-blocos-final.svg gerado")
