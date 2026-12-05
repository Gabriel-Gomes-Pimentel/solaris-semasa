"""Gera o diagrama de blocos da arquitetura do protótipo na visão de tecnologia (Seção 3.3.6).

Uso: python gera_diagrama_tecnologia.py
Saída: diagrama-blocos-tecnologia.svg, na mesma pasta. O texto fica como texto no SVG,
para que o diagrama possa ser editado aqui ou em um editor de SVG. O PNG da documentação
é exportado a partir desse SVG.
"""
from pathlib import Path
from xml.sax.saxutils import escape

LARGURA, ALTURA = 2240, 1200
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


texto(560, 45, "DISPOSITIVO · SPRINT 4", 19, True)
texto(1695, 45, "REDE, SERVIDOR E INTERFACES", 19, True)

# Sensores, botões e alimentação de bancada
bloco(35, 95, 350, 105, "sensor", ["AHT10"], ["Temperatura e umidade do ar", "Leitura a cada 2 s"])
bloco(35, 230, 350, 112, "sensor", ["HC-SR04"], ["Distância para detecção de presença", "Proteção do eco a confirmar em bancada"])
bloco(35, 370, 350, 112, "sensor", ["GPS GY-GPS6MV2 / NEO-6M"], ["Experimental, com antena própria", "Posição só no Serial, sem fix demonstrado"])
bloco(35, 510, 350, 140, "sensor", ["Botões de envio e reinício"], ["GPIO 27: solicitar envio MQTT", "GPIO 14: reiniciar o ESP32", "Acionamento a 3,3 V e filtro de 50 ms"])
bloco(35, 680, 350, 105, "energia", ["Cabo micro-USB"], ["Alimentação usada nos testes: 5 V", "Gravação e Monitor Serial a 115200 baud"])

# Processamento e interface local
bloco(550, 95, 540, 690, "micro", ["ESP32 DevKit, módulo ESP-32U"],
      ["Firmware sprint-04_esp32_v04", "Classifica conforto pela RN02",
       "Detecta presença para ativar a interface local", "Mantém o aviso amarelo quando falha o AHT10",
       "Publica a cada 30 s ou quando solicitado", "Registra confirmação e GPS no Monitor Serial"])
bloco(605, 390, 430, 190, "micro", ["Bibliotecas do firmware"],
      ["Adafruit AHTX0 · sensor", "LiquidCrystal I2C · LCD", "Adafruit SSD1306 e GFX · OLED",
       "TinyGPSPlus · NMEA", "PubSubClient · MQTT"])
bloco(35, 865, 325, 110, "saida", ["LCD 16×2 I2C"], ["Temperatura e umidade na 1ª linha", "Nível ou falha na 2ª linha"])
bloco(400, 865, 325, 110, "saida", ["OLED SSD1306"], ["128 × 64 pontos, segundo I2C", "Apenas o rosto de conforto ou falha"])
bloco(765, 865, 325, 110, "led", ["Três LEDs de 5 mm"], ["Verde, amarelo, vermelho e resistores de 220 Ω", "Amarelo piscante indica falha do sensor"])
bloco(35, 1035, 640, 130, "energia", ["Alimentação pela tomada e pela bateria"],
      ["Configuração prevista, sem teste registrado", "Fonte de 5 V, receptáculo, conector DC, X801 e chave ON-OFF",
       "Duas células 18650, regulador de 5 V e diodo"], tracejado=True)
bloco(715, 1035, 375, 130, "energia", ["Protoboard e fios jumper"], ["Suporte físico às ligações do circuito"])

# Rede, dados, administração e alertas
bloco(1190, 95, 260, 110, "rede", ["Antena externa Wi-Fi"], ["2,4 GHz, conector SMA"])
bloco(1560, 95, 340, 125, "rede", ["Rede Wi-Fi de 2,4 GHz"], ["802.11 b/g/n", "Acesso ao broker e aos servidores NTP", "pool.ntp.org e time.google.com"])
bloco(1540, 315, 380, 160, "rede", ["Servidor do Solaris"], ["Node.js · Broker MQTT Aedes",
      "Valida e grava a leitura, depois confirma", "API HTTP · operações do painel", "Exemplo: emitir ou revogar chave"])
bloco(1980, 315, 230, 145, "rede", ["Alerta de manutenção"], ["Consulta o banco", "Abre ou encerra chamado", "Dispara avisos"])
bloco(1980, 560, 230, 115, "rede", ["Resend e ntfy"], ["E-mail e push à manutenção"])
bloco(1540, 590, 380, 125, "rede", ["Supabase / PostgreSQL"], ["Leituras, dispositivos e chamados", "Cadastro, autenticação e consulta"])
bloco(1170, 850, 350, 135, "rede", ["Dashboard da gestão"], ["React, Vite, TypeScript e Leaflet", "Leituras, histórico e manutenção", "Acesso autenticado"])
bloco(1570, 850, 350, 135, "rede", ["App da população"], ["React, Vite, React Leaflet e Capacitor", "Consulta a refúgios e leituras"])

# Ligações do dispositivo
ligacao([(385, 150), (550, 150)], ["I2C 0x38", "GPIO 22/23"], (465, 123), duas_pontas=True)
ligacao([(385, 285), (550, 285)], ["TRIG: GPIO 25", "ECHO: GPIO 26"], (465, 258), duas_pontas=True)
ligacao([(385, 425), (550, 425)], ["UART a 9600 baud", "GPIO 19/18"], (465, 398), duas_pontas=True)
ligacao([(385, 578), (550, 578)], ["Entradas digitais", "GPIO 27/14"], (465, 551))
ligacao([(385, 729), (550, 729)], ["USB, 5 V e serial"], (465, 716), duas_pontas=True)
ligacao([(600, 785), (600, 816), (195, 816), (195, 865)], ["I2C 22/23 · 0x27 ou 0x3F"], (348, 809))
ligacao([(660, 785), (660, 865)], ["I2C 16/17", "0x3C ou 0x3D"], (671, 815), ancora="start")
ligacao([(910, 785), (910, 865)], ["GPIO 4, 2 e 15"], (922, 825), ancora="start")
ligacao([(655, 1035), (655, 1018), (745, 1018), (745, 844), (785, 844), (785, 785)])
texto(650, 1006, "5 V · alimentação prevista", 12.5, ancora="end")

# Tráfego por rede
ligacao([(1090, 150), (1190, 150)], ["SMA"], (1140, 139), duas_pontas=True)
ligacao([(1450, 150), (1560, 150)], ["Wi-Fi"], (1505, 140), sem_fio=True, duas_pontas=True)
ligacao([(1730, 220), (1730, 315)], ["MQTT 3.1.1/TCP 1883, sem TLS no teste", "QoS 0 · leitura e confirmação JSON"], (1744, 254), sem_fio=True, duas_pontas=True, ancora="start")
ligacao([(1730, 475), (1730, 590)], ["HTTPS · Supabase"], (1743, 519), sem_fio=True, duas_pontas=True, ancora="start")
ligacao([(1920, 385), (1980, 385)])
ligacao([(2095, 460), (2095, 560)], ["HTTPS"], (2110, 510), sem_fio=True, ancora="start")
ligacao([(1540, 420), (1340, 420), (1340, 850)], ["HTTP local /api"], (1352, 477), sem_fio=True, duas_pontas=True, ancora="start")
ligacao([(1590, 715), (1590, 785), (1460, 785), (1460, 850)], ["HTTPS"], (1512, 776), sem_fio=True, duas_pontas=True)
ligacao([(1740, 715), (1740, 850)], ["HTTPS"], (1753, 783), sem_fio=True, duas_pontas=True, ancora="start")

# Legenda
partes.append(f'<path d="M 1170 1050 L 1280 1050" stroke="{TINTA}" stroke-width="2.4"/>')
texto(1300, 1055, "Ligação física ou fluxo interno do servidor", 14, ancora="start")
partes.append(f'<path d="M 1170 1090 L 1280 1090" stroke="{TINTA}" stroke-width="2.4" stroke-dasharray="9 6"/>')
texto(1300, 1095, "Comunicação sem fio ou pela rede", 14, ancora="start")
partes.append('<rect x="1170" y="1115" width="110" height="30" rx="8" fill="#f3f3f3" stroke="#6b6b6b" stroke-width="2" stroke-dasharray="10 6"/>')
texto(1300, 1135, "Configuração prevista, ainda sem teste", 14, ancora="start")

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
