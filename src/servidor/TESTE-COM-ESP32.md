# Testar o servidor com o ESP32, passo a passo

Objetivo: a leitura do AHT10 sair do ESP32 (com o **firmware do protótipo**, `src/firmware/versoes/sprint-03_esp32_v03`), passar pelo servidor (que só aceita a chave emitida pelo SEMASA) e aparecer na tabela `leitura` do banco. É um teste **local, sem TLS**, na sua rede.

```
ESP32 + AHT10 ──Wi-Fi──► servidor (seu computador, porta 1883) ──► Supabase (tabela leitura) ──► dashboard e app
```

## 0. O que você precisa

- O ESP32 do protótipo (a placa ESP32 DevKit com o AHT10 nos GPIOs 22 e 23, como na Tabela 13 da documentação) e um cabo USB.
- Um computador com Node 20.19 ou mais novo e o repositório (esta branch, `feat/#192/...`, ou a `dev` depois do merge).
- O `src/banco/.env` preenchido (o mesmo dos cards de banco): dele saem a URL e a chave secreta do Supabase.
- **O computador e o ESP32 na mesma rede Wi-Fi.** Atenção: redes de escola e de empresa costumam **isolar** os aparelhos entre si, e o ESP não alcança o computador. Se for o caso, use o **roteador de casa ou o ponto de acesso do celular**. A rede tem de ser de **2,4 GHz** (o ESP32 não usa 5 GHz).
- Arduino IDE 2, com o pacote de placas **esp32** (Espressif) e as bibliotecas **PubSubClient** (Nick O'Leary) e **Adafruit AHTX0** (instale também a Adafruit BusIO, se pedir).

## 1. Conferir o banco

No computador, em `src/banco`:

```bash
cd src/banco
npm install
npm run migrar      # idempotente: instala as funções registrar_leitura e chave_do_dispositivo_vale (se já estiverem lá, não faz mal)
```

Um banco criado do zero com `npm run criar` já traz tudo e dispensa o `migrar`.

## 2. Subir o servidor (sem TLS, só para o teste)

```bash
cd src/servidor
npm install
cp .env.example .env
```

Edite o `src/servidor/.env` (o arquivo não vai para o Git):

```
SUPABASE_URL=<o mesmo valor de VITE_SUPABASE_URL do src/banco/.env>
SUPABASE_SECRET_KEY=<o mesmo valor de SUPABASE_SECRET_KEY do src/banco/.env>
MQTT_PORTA=1883
HTTP_PORTA=3000
ACEITA_SEM_TLS=sim
```

Suba:

```bash
npm run iniciar
```

Deve aparecer `MQTT na porta 1883` e `API na porta 3000`. **Deixe esse terminal aberto**: é nele que você vê, em tempo real, se cada dispositivo conectou e se a leitura foi gravada. A chave nunca aparece nesse log.

Se o servidor disser que falta o `SUPABASE_URL`, o `.env` está no lugar errado ou vazio.

## 3. Achar o IP do computador e liberar a porta

1. No PowerShell: `ipconfig`. Anote o **Endereço IPv4** da rede Wi-Fi (por exemplo `192.168.0.10`). É o que vai no ESP.
2. O Firewall do Windows costuma bloquear a porta. Libere **só para a rede privada** (PowerShell **como administrador**):

```powershell
New-NetFirewallRule -DisplayName "Solaris MQTT (teste)" -Direction Inbound -Protocol TCP -LocalPort 1883 -Action Allow -Profile Private
```

Se o Windows tratar a sua rede como **"Pública"** (é o caso de redes como a Inteli-Alunos), a regra acima não vale. Use esta, que serve para qualquer tipo de rede mas libera só aparelhos da mesma sub-rede:

```powershell
New-NetFirewallRule -DisplayName "Solaris MQTT (teste)" -Direction Inbound -Protocol TCP -LocalPort 1883 -Action Allow -Profile Any -RemoteAddress LocalSubnet
```

Ao terminar o teste, remova a regra (passo 10).

## 4. Cadastrar o dispositivo de teste e gerar a chave

Não use o RC-01 a RC-14: são os dispositivos da carga inicial e têm dados de demonstração. Crie um **RC-90**.

1. Ligue o dashboard ao banco: copie `src/web/dashboard/.env.example` para `.env` e preencha `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY` (a chave **pública**; os valores estão no `src/banco/.env`).
2. Crie o seu login de administração (uma vez): `cd src/banco && npm run criar-usuario -- alice.nunes@exemplo.invalid`. O script pede a senha (você escolhe) e não a mostra. Se preferir outro e-mail, troque antes o e-mail da linha de `usuario` no banco.
3. Em `src/web`: `npm install` (se ainda não fez) e `npm run dashboard`. Abra `http://localhost:5173` e entre.
4. **Cadastro** (menu): crie o refúgio de teste com o dispositivo de código **RC-90** (qualquer nome, bairro e coordenadas dentro de Santo André; intervalo de envio 30 ou mais).
5. **Dispositivos → RC-90 → Credencial → Rotacionar chave → Confirmar.** A chave (64 caracteres) aparece **uma única vez**. Clique em **Copiar chave**, cole no passo 7 e só então feche. Se perder, rotacione de novo (a anterior deixa de valer).

## 5. Testar o servidor sem o ESP (recomendado)

Isto separa "o servidor está certo" de "o ESP está certo". No PowerShell, em `src/servidor`:

```powershell
$env:CHAVE = "<cole a chave aqui>"
node exemplos/publicar-teste.mjs RC-90 127.0.0.1
```

Esperado: `confirmado pelo servidor (gravado no banco): ...`, e no terminal do servidor `RC-90 conectou` e `RC-90: leitura registrada`. Rode de novo com a mesma chave: a leitura nova entra (data diferente). Se aparecer `NÃO conectou`, veja a tabela de problemas.

Para testar de outra máquina da rede (simula o ESP), troque `127.0.0.1` pelo IP do passo 3.

## 6. Conferir no banco

No painel do Supabase, **SQL Editor**:

```sql
select dispositivo_id, coletada_em, recebida_em, estado_operacional, temperatura_c, umidade_pct
from leitura where dispositivo_id = 'RC-90' order by coletada_em desc limit 10;
```

## 7. Gravar o firmware no ESP32

Use o **firmware do protótipo**, `src/firmware/versoes/sprint-03_esp32_v03/` (depois do merge do #172, que já publica no contrato do servidor: tópico `solaris/dispositivos/<id>/leituras` e o campo `id`).

1. Na pasta do firmware, copie `mqtt_config.example.h` para `mqtt_config.h` (o Git ignora esse arquivo, então a senha e a chave não vão para o repositório) e preencha:
   - `WIFI_SSID` e `WIFI_PASSWORD`: a rede (veja o aviso sobre redes que isolam aparelhos, na seção 0);
   - `MQTT_BROKER_HOST`: o IPv4 do passo 3;
   - `MQTT_DEVICE_ID`: `RC-90`;
   - `MQTT_DEVICE_TOKEN`: a chave do passo 4, inteira (64 caracteres, sem aspas dentro).
2. Arduino IDE: placa **ESP32 Dev Module**. As bibliotecas são as do firmware: LiquidCrystal_I2C, Adafruit AHTX0, Adafruit GFX, Adafruit SSD1306, TinyGPSPlus e PubSubClient. Grave (se travar em "Connecting...", segure o botão **BOOT**).
3. **Confira no Monitor Serial que ele usa o SEU servidor**: a linha `Conectando ao broker MQTT <o IP do passo 3>:1883`. Se aparecer `broker.hivemq.com`, o `mqtt_config.h` não foi encontrado (precisa estar na mesma pasta do `.ino`) ou você gravou um código antigo.
4. Abra o **Monitor Serial** a **115200**.

Alternativa mínima, sem GPS, displays e LEDs: `exemplos/esp32-teste-mqtt/esp32-teste-mqtt.ino`, que só lê o AHT10 e publica.

O esperado no Monitor Serial:

```
Wi-Fi conectado. IP: 192.168.x.x
Sincronizacao do relogio via NTP solicitada.
Conectando ao broker MQTT <o IP do passo 3>:1883
Conectado ao broker MQTT.
MQTT publicado em solaris/dispositivos/RC-90/leituras: {"id":"RC-90","temperatura_c":23.40,"umidade_pct":58.40,"coletada_em":"2026-11-17T15:21:14-03:00","estado_operacional":"em_operacao"}
```

e, a cada 30 s, uma nova linha `enviado` (no firmware do protótipo: `MQTT publicado em solaris/dispositivos/RC-90/leituras: {...}`). No terminal do servidor: `RC-90 conectou` e `RC-90: leitura registrada`.

## 8. Ver a leitura no dashboard

O banco está com o "agora simulado" ligado em **29/10/2026, 14:35** (a data dos dados de demonstração). Uma leitura de **hoje** fica "no futuro" para as telas e não aparece como atual. Para ver no dashboard, desligue (no SQL Editor):

```sql
update configuracao set agora_simulado = null;
```

Consequência: **os 14 refúgios de demonstração passam a "sem comunicação"**, porque as leituras deles são de 29/10. Só o RC-90 fica online. Para voltar ao modo demonstração:

```sql
update configuracao set agora_simulado = '2026-10-29T14:35:00-03:00';
```

Com o agora real, recarregue o dashboard: o refúgio de teste aparece com o nível calculado do AHT10.

## 9. Testes de segurança com o ESP de verdade

Faça com o ESP ligado e o terminal do servidor visível.

| O que fazer | O que deve acontecer |
|---|---|
| Troque a `CHAVE` por qualquer texto e grave de novo | O ESP não conecta (`falhou, estado 4` ou `5`), e o servidor loga `conexão recusada`. Nada entra no banco. Pare depois de 2 ou 3 tentativas: 10 recusas em 5 minutos bloqueiam o IP |
| No painel, **Rotacionar chave** do RC-90 com o ESP conectado | Na leitura seguinte, a conexão cai (`chave deixou de valer`) e o ESP, com a chave antiga, não volta a conectar. Grave a chave nova para voltar |
| **Revogar chave** | O mesmo: o ESP é derrubado e recusado |
| Mude o `ID_DISPOSITIVO` no sketch para outro (por exemplo `RC-91`) mantendo a chave do RC-90 | Recusado: a chave é de um dispositivo só |
| Desligue o AHT10 (ou o fio SDA) | O sketch envia `falha_sensor` com `null`, e o banco guarda a leitura com temperatura e umidade nulas |

## 10. Limpar depois do teste

```powershell
Remove-NetFirewallRule -DisplayName "Solaris MQTT (teste)"
```

```sql
-- no SQL Editor: apaga as leituras de teste e o dispositivo, depois o refúgio de teste (confira o id antes!)
delete from leitura where dispositivo_id = 'RC-90';
delete from dispositivo where id = 'RC-90';
-- delete from refugio where nome = '<o nome do refúgio de teste>';
update configuracao set agora_simulado = '2026-10-29T14:35:00-03:00';
```

Pare o servidor (Ctrl+C). Se a chave foi colada em algum arquivo, apague e **rotacione a chave** no painel.

## Problemas comuns

| Sintoma | Causa provável | O que fazer |
|---|---|---|
| ESP: `falhou, estado -2` | Não achou o servidor: IP errado, firewall, rede que isola os aparelhos, servidor desligado | Confirme o IP (`ipconfig`), a regra do passo 3 e que o servidor está no ar. Teste o passo 5 de outro aparelho da rede |
| ESP: `estado 4` ou `5` | Chave ou id errados, chave revogada/rotacionada, ou o IP foi bloqueado | Copie a chave de novo (rotacione), confira `ID_DISPOSITIVO` e o terminal do servidor |
| Conecta, mas "leitura descartada" no log | Data fora do aceitável: o relógio do ESP não sincronizou, ou a hora está errada | Veja se o Wi-Fi tem internet (NTP). A data precisa estar entre 7 dias atrás e 5 minutos à frente |
| Conecta e o servidor derruba na primeira mensagem | Mensagem inválida: campo a mais ou a menos, id diferente do usuário, valor fora da faixa | Confira o log do servidor (`mensagem recusada (<motivo>)`) |
| `sensorOk` falso, só `falha_sensor` | AHT10 não responde | Confira SDA no GPIO 22, SCL no 23, 3,3 V e GND |
| Nada no dashboard, mas há linhas em `leitura` | "Agora simulado" ligado | Passo 8 |
| Servidor não sobe | Falta `.env`, ou falta TLS | `ACEITA_SEM_TLS=sim` só para teste local |

## Resultado do teste real (17/11/2026)

Feito com o ESP32 DevKit do protótipo e o AHT10, com o firmware `sprint-03_esp32_v03` ajustado ao contrato do servidor, contra o servidor `src/servidor` e o banco real (Supabase):

- O ESP conectou com o id `RC-90` e a chave gerada no painel, e publicou **a cada 30 s exatos**. No banco, a consulta do passo 6 devolveu as leituras de 18:19:14 a 18:23:44 (UTC), todas `em_operacao`, com temperatura entre 23,3 e 23,5 °C e umidade entre 56,4 e 61,9 %, iguais ao que o Monitor Serial mostrava.
- O banco guarda uma casa decimal (o firmware manda duas).
- Um caso de falha observado: com o código original do firmware (o padrão era o broker público `broker.hivemq.com`), o ESP "conectou" ao broker público e nada chegou ao banco. O sinal é o IP ou o nome na linha `Conectando ao broker MQTT`.
- Na rede `Inteli-Alunos` o ESP e o computador ficaram em sub-redes diferentes (`10.150.1.x` e `10.150.3.x`); o teste que fechou foi feito com os dois em outra rede (`192.168.15.x`). Se o ESP der `Falha MQTT, codigo: -2` com o IP certo e a porta liberada, a rede isola os aparelhos: use o ponto de acesso do celular.
- Não foram feitos neste teste: a revogação e a rotação da chave com o ESP conectado e a falha de sensor no ESP real (todos têm testes automáticos no servidor, e o ESP real só foi conferido no caminho feliz).

## O que este teste não cobre

- **TLS:** a chave passa **sem proteção** na rede. Serve só para a rede local de teste. Em produção, o servidor exige TLS e o ESP deve usar `WiFiClientSecure` conferindo o certificado.
- **Hospedagem:** o servidor roda no seu computador. Hospedagem definitiva pendente (precisa de TCP e TLS).
- **TLS no firmware:** o firmware usa `WiFiClient` (sem TLS). Para a produção, trocar por `WiFiClientSecure` com o certificado do servidor e a porta 8883.
- **Corte de energia, queda de Wi-Fi e reenvio** no ESP real: o servidor trata (o reenvio não duplica), mas o firmware não guarda leituras para reenviar e publica em QoS 0 (a `PubSubClient` não publica em QoS 1).
