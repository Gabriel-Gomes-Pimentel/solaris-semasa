"""Gera o diagrama de blocos da arquitetura do protótipo na visão de tecnologia (Seção 3.3.6).

Uso: python gera_diagrama_tecnologia.py
Saída: diagrama-blocos-tecnologia.svg, na mesma pasta. O texto fica como texto no SVG,
para que o diagrama possa ser editado aqui ou em um editor de SVG. O PNG da documentação
é exportado a partir desse SVG.
"""
from pathlib import Path
from xml.sax.saxutils import escape

LARGURA, ALTURA = 1810, 1120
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
    cy = y + 28
    for t in titulo:
        texto(x + w / 2, cy, t, 16, True)
        cy += 20
    cy += 6
    for t in linhas:
        texto(x + w / 2, cy, t, 13)
        cy += 18


def ligacao(pontos, rotulo=None, pos=None, sem_fio=False, duas_pontas=False, ancora="middle"):
    """Linha cheia para ligação com fio e tracejada para ligação sem fio ou pela rede."""
    d = " ".join(f"{'M' if i == 0 else 'L'} {px} {py}" for i, (px, py) in enumerate(pontos))
    traco = ' stroke-dasharray="9 6"' if sem_fio else ""
    inicio = ' marker-start="url(#seta-inicio)"' if duas_pontas else ""
    partes.append(f'<path d="{d}" fill="none" stroke="{TINTA}" stroke-width="2.4"{traco}'
                  f'{inicio} marker-end="url(#seta)"/>')
    if rotulo:
        for i, t in enumerate(rotulo):
            texto(pos[0], pos[1] + i * 16, t, 12.5, ancora=ancora)


# Títulos das áreas
texto(540, 40, "DISPOSITIVO", 17, True, "#4d4d4d")
texto(1455, 40, "REDE, SERVIDOR E INTERFACES", 17, True, "#4d4d4d")

# Coluna da esquerda: entradas e alimentação usada nos testes
bloco(30, 70, 330, 120, "sensor", ["AHT10"], ["Sensor", "Temperatura e umidade relativa", "do ar, lidas a cada 2 s"])
bloco(30, 210, 330, 140, "sensor", ["GPS GY-GPS6MV2, com", "chip NEO-6M e antena"], ["Sensor em experimento, fora da", "configuração principal; posição", "só no Monitor Serial, não testada"])
bloco(30, 370, 330, 120, "sensor", ["Botão momentâneo"], ["Entrada digital", "Pede o envio imediato da leitura"])
bloco(30, 510, 330, 130, "energia", ["Cabo micro-USB"], ["Alimentação e comunicação serial", "5 V usados nos testes, gravação", "do firmware e Monitor Serial"])

# Microcontrolador
bloco(470, 70, 580, 570, "micro", ["ESP32 DevKit, com o módulo ESP-32U"],
      ["Microcontrolador", "Xtensa LX6 de 32 bits, até 240 MHz, Wi-Fi 2,4 GHz",
       "Firmware sprint-03_esp32_v03", "",
       "Lê o AHT10 e atualiza as telas a cada 2 s",
       "Classifica o nível pelas faixas da RN02",
       "Acende o LED do nível e lê o GPS de forma contínua",
       "Publica a leitura a cada 30 s ou pelo botão"])
partes.append(f'<rect x="510" y="400" width="500" height="200" rx="10" fill="#ffffff" stroke="#5b3fa0" stroke-width="1.5"/>')
texto(760, 428, "Bibliotecas do firmware", 15, True)
for i, t in enumerate(["Adafruit_AHTX0: leitura do AHT10", "LiquidCrystal_I2C: escrita no LCD",
                       "Adafruit_SSD1306 e Adafruit_GFX: desenho no OLED",
                       "TinyGPSPlus: mensagens NMEA do GPS",
                       "PubSubClient: cliente MQTT 3.1.1, publica em QoS 0"]):
    texto(760, 456 + i * 28, t, 13)

# Saídas
bloco(30, 720, 330, 150, "saida", ["LCD 16×2 com módulo I2C"], ["Display", "Temperatura e umidade na 1ª linha", "e nível por extenso na 2ª"])
bloco(390, 720, 330, 150, "saida", ["OLED de 0,96 pol. com", "controlador SSD1306"], ["Display, 128 × 64 pontos", "Medição, rosto do nível, botão", "e confirmação do servidor"])
bloco(750, 720, 300, 150, "led", ["LEDs de 5 mm verde,", "amarelo e vermelho"], ["Sinalização visual, com os", "Resistores de 220 Ω em série", "Amarelo pisca na falha do sensor"])

# Alimentação prevista e montagem
bloco(30, 940, 640, 150, "energia", ["Alimentação pela tomada e pela bateria"],
      ["Prevista no esquema elétrico v3 e não testada",
       "Receptáculo da rede, fonte de 5 V S-360-60, conector DC,",
       "2 células 18650, regulador T8L05, diodo zener,",
       "módulo comutador X801 e chave ON-OFF"], tracejado=True)
bloco(700, 940, 350, 150, "energia", ["Protoboard e fios jumper"], ["Montagem", "Base sem solda onde os", "componentes do dispositivo", "são encaixados e ligados"])

# Rede, servidor e interfaces
bloco(1130, 70, 270, 110, "rede", ["Antena externa", "de 2,4 GHz"], ["Comunicação sem fio", "Conector SMA"])
bloco(1130, 300, 270, 170, "rede", ["Rede Wi-Fi de 2,4 GHz"], ["Rede, 802.11 b/g/n", "Leva as mensagens ao broker", "e a hora dos servidores NTP", "pool.ntp.org e", "time.google.com"])
bloco(1520, 270, 260, 200, "rede", ["Broker MQTT", "do Solaris"], ["Servidor", "Aedes 1.2.0 em Node.js", "Confere a chave, valida", "a mensagem, grava a", "leitura e confirma"])
bloco(1520, 520, 260, 160, "rede", ["Banco de dados", "Supabase"], ["Banco de dados em nuvem", "PostgreSQL com leituras,", "cadastros e contas"])
bloco(1130, 760, 300, 150, "rede", ["Dashboard"], ["Interface web da gestão", "React, Vite, TypeScript", "e Leaflet, com login"])
bloco(1480, 760, 300, 150, "rede", ["App da população"], ["Interface móvel", "React, Vite, React Leaflet", "e Capacitor (Android)"])

# Ligações com fio no dispositivo
ligacao([(360, 150), (470, 150)], ["I2C, 0x38", "GPIO 22/23"], (415, 122))
ligacao([(360, 300), (470, 300)], ["UART 9600", "GPIO 19/18"], (415, 272))
ligacao([(360, 450), (470, 450)], ["Digital", "GPIO 27"], (415, 422))
ligacao([(360, 600), (470, 600)], ["USB, 5 V", "e serial"], (415, 572))
ligacao([(500, 640), (500, 690), (195, 690), (195, 720)], ["I2C, barramento do AHT10, 0x27 ou 0x3F"], (345, 708))
ligacao([(600, 640), (600, 720)], ["2º I2C", "GPIO 16/17", "0x3C ou 0x3D"], (610, 657), ancora="start")
ligacao([(960, 640), (960, 720)], ["Saída digital", "GPIO 4, 2 e 15"], (970, 668), ancora="start")
ligacao([(640, 940), (640, 905), (735, 905), (735, 640)])
texto(745, 918, "5 V, não testada", 12.5, ancora="start")

# Antena e rede
ligacao([(1050, 125), (1130, 125)], ["Conector", "SMA"], (1090, 105))
ligacao([(1265, 180), (1265, 300)], ["Wi-Fi 802.11 b/g/n", "2,4 GHz"], (1275, 232), sem_fio=True, duas_pontas=True, ancora="start")
ligacao([(1400, 385), (1520, 385)], ["MQTT 3.1.1", "sobre TCP", "QoS 0, porta", "1883 sem TLS", "JSON nos dois", "sentidos"], (1460, 290), sem_fio=True, duas_pontas=True)
ligacao([(1650, 470), (1650, 520)], ["HTTPS, supabase-js", "2.119.0"], (1660, 490), sem_fio=True, ancora="start")
ligacao([(1630, 680), (1630, 760)], None, sem_fio=True)
ligacao([(1630, 720), (1280, 720), (1280, 760)], None, sem_fio=True)
texto(1455, 712, "HTTPS, API do Supabase", 12.5)

# Legenda
partes.append(f'<path d="M 1130 975 L 1230 975" stroke="{TINTA}" stroke-width="2.4"/>')
texto(1245, 980, "Ligação com fio", 14, ancora="start")
partes.append(f'<path d="M 1130 1015 L 1230 1015" stroke="{TINTA}" stroke-width="2.4" stroke-dasharray="9 6"/>')
texto(1245, 1020, "Ligação sem fio ou pela rede", 14, ancora="start")
partes.append('<rect x="1130" y="1042" width="100" height="34" rx="8" fill="#f3f3f3" stroke="#6b6b6b" stroke-width="2" stroke-dasharray="10 6"/>')
texto(1245, 1065, "Previsto no esquema, ainda não testado", 14, ancora="start")

svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{LARGURA}" height="{ALTURA}" '
       f'viewBox="0 0 {LARGURA} {ALTURA}">\n'
       '<defs>\n'
       f'<marker id="seta" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="{TINTA}"/></marker>\n'
       f'<marker id="seta-inicio" viewBox="0 0 10 10" refX="1" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M10 0 L0 5 L10 10 z" fill="{TINTA}"/></marker>\n'
       '</defs>\n'
       f'<rect width="{LARGURA}" height="{ALTURA}" fill="#ffffff"/>\n'
       + "\n".join(partes) + "\n</svg>\n")
Path(__file__).with_name("diagrama-blocos-tecnologia.svg").write_text(svg, encoding="utf-8")
print("diagrama-blocos-tecnologia.svg gerado")
