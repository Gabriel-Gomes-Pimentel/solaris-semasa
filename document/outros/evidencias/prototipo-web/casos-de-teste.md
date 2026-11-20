# Casos de teste dos protótipos (card #78)

Casos escritos no padrão dos casos do protótipo Wokwi (pré-condição, procedimento, pós-condição e resultado esperado). Cada caso aponta os RF e RN que verifica e tem o resultado observado.

## Como foram executados

- **Casos automatizados (23):** cada caso é um teste do Vitest, com o ID no nome (`CT-A01` a `CT-A11` no app, `CT-D01` a `CT-D12` no dashboard). Os testes chamam as mesmas regras e funções das telas (`@solaris/compartilhado`, `app/src/itens.ts`, `dashboard/src/**/logica.ts`), com a data de referência `AGORA` (29/10/2026, 14:35).
- **Registro:** a saída completa fica em `log-app.txt` e `log-dashboard.txt` (modo `verbose`), com `log-tipos.txt` e `log-build.txt`. Cada log começa com a data, o hash do commit em que foi gerado e o comando, e termina com `exit=0`. Os caminhos da máquina foram retirados.
- **Limite:** esses casos conferem a regra que a tela usa, não o clique na tela. Os casos de tela que dependem de interação (login digitado, mapa, botões) estão na seção "Não executados" e precisam de execução manual no navegador.
- **Conferidos à mão:** três casos de tela do app foram conferidos em 06/11/2026, no emulador Android 15, com capturas de tela e o log dos comandos (seção "Conferidos à mão").
- **Sem vídeo** nesta rodada. As evidências dos casos automatizados são os logs; as dos conferidos à mão são as imagens e o `log-apk-emulador.txt`.

## Resumo

| Protótipo | Casos escritos | Executados (passaram) | Falharam | Não executados |
|---|---|---|---|---|
| App | 11 automatizados + 4 de tela | 11 + 3 à mão | 0 | 1 |
| Dashboard | 12 automatizados + 2 de tela | 12 | 0 | 2 |

Nenhum caso executado falhou. Os não executados estão listados abaixo, com o motivo.

## Casos do app

| ID | RF / RN | Pré-condição | Procedimento | Pós-condição | Resultado esperado | Resultado observado |
|---|---|---|---|---|---|---|
| CT-A01 | US-10 (#70 CR01); RN18 | Dados simulados; posição padrão (Centro) | Montar a lista sem filtro | Lista ordenada | Distâncias não decrescentes; números 1 a n | Passou (`log-app.txt`) |
| CT-A02 | US-10 (#70 CR01); RN18 | Idem | Escolher o bairro Vila Assunção | Lista refeita a partir do bairro | Primeiro item é o refúgio mais perto do bairro (conferido à parte com `distanciaKm`); ordem diferente da posição padrão | Passou |
| CT-A03 | RN18 | Idem | Buscar "  PARAÍSO " e "Bairro Inventado" e "   " | Bairro achado ou nulo | Paraíso acha o bairro; inexistente e vazio dão nulo | Passou |
| CT-A04 | US-10 (#70 CR03) | Horário de Brasília 14:35 | Ligar "Funcionando agora" | Lista só com abertos | Todos abertos; menos que o total | Passou |
| CT-A05 | US-10 (#70 CR03) | Idem | Filtrar tipo "Local fechado" | Lista só de fechados | Todos com tipo fechado, e há pelo menos um | Passou |
| CT-A06 | RN02 | — | Aplicar 28,9/40; 29/40; 32/50; 25/29 | Nível por refúgio | Confortável; atenção; grave; grave | Passou |
| CT-A07 | RN01, RN17 | Parque Central (RC-10) com falha de sensor | Montar a lista | Status e nível do refúgio | Status falha de sensor; nível nulo | Passou |
| CT-A08 | RN05, RN11 | Centro Esportivo Jardim, última leitura 13:02 | Montar a lista | Status e nível | Sem comunicação; nível nulo | Passou |
| CT-A09 | RN02, RN11 | Praça do Carmo, online, 32,4 °C | Montar a lista | Status e nível | Online; nível grave | Passou |
| CT-A10 | US-10 (#72 CR02); RN18 | Navegador simulado que concede a posição (-23,668321; -46,534187) | Ler a localização e montar a lista a partir dela | Lista ordenada pela posição do aparelho | Posição arredondada a 3 casas; primeiro item é o refúgio mais perto; distâncias não decrescentes | Passou |
| CT-A11 | US-10 (#72 CR02); RN18 | Navegador simulado que nega a permissão; e navegador sem suporte | Ler a localização | Posição nula | Devolve nulo nos dois casos, sem erro; o bairro escolhido à mão segue disponível (CT-A02) | Passou |

## Casos do dashboard

| ID | RF / RN | Pré-condição | Procedimento | Pós-condição | Resultado esperado | Resultado observado |
|---|---|---|---|---|---|---|
| CT-D01 | RF014; RN12 | Usuário administração cadastrado (e-mail de exemplo) | Entrar com e-mail em maiúscula e senha de demonstração | Sessão criada | Entra com o perfil do usuário | Passou |
| CT-D02 | RF014 | Idem | Entrar com senha errada; depois com e-mail desconhecido | Login recusado | Mesmo motivo nos dois casos (não revela e-mails) | Passou |
| CT-D03 | RF014 | — | Entrar com e-mail vazio | Login não tentado | Motivo "campos vazios" e aponta o e-mail | Passou |
| CT-D04 | RN12 | Perfil de consulta | Verificar acesso ao cadastro e ao histórico | Acesso decidido | Cadastro negado; histórico liberado; administração abre o cadastro | Passou |
| CT-D05 | RF014 | Sessão criada agora | Verificar a validade em 30 min − 1 ms e em 30 min | Sessão válida ou não | Válida até o fim; expirada no instante de 30 min | Passou |
| CT-D06 | RF015; RN05; RN11 | Centro Esportivo Jardim, última leitura 13:02 | Montar a linha do refúgio | Linha com status | Desatualizada; sem comunicação; sem nível | Passou |
| CT-D07 | RF003; RN09; RN17 | RC-10 com falha de sensor | Montar a linha do dispositivo e do refúgio | Linha com status | Falha de sensor; conta como problema; sem nível | Passou |
| CT-D08 | RF016; RN10 | Histórico simulado | Ler o período de 24 h do refúgio 001; testar datas invertidas | Leituras do período | Só do refúgio; em ordem; datas invertidas não viram período | Passou |
| CT-D09 | RN08; RN09; RN16 | Refúgio 010 com falhas no histórico | Ler o período de 7 dias | Lacunas | Há falha; temperatura e umidade nulas nas falhas | Passou |
| CT-D10 | RF011 | Dados simulados | Validar um cadastro completo | Sem erros | Nenhum erro | Passou |
| CT-D11 | RN07; RF011 | Idem | Usar código RC-01 (já vinculado) e latitude -10,0 | Erros | Código "já está vinculado"; latitude "fora de Santo André" | Passou |
| CT-D12 | RN07 | Dados simulados | Listar os dispositivos | 14 linhas | 14 linhas, cada uma com o seu refúgio | Passou |

## Conferidos à mão

Casos de tela conferidos por uma pessoa em 06/11/2026, no **emulador Android 15 (API 35)**, com o instalador de depuração `solaris-1.0-debug.apk` (SHA-256 `d6c2add5ed068b065ef2359f5d72eb327366608f427a62e95b5a12e1fa7396ac`, o mesmo arquivo do Google Drive). Cada caso tem uma imagem com as telas, e os comandos e as respostas estão em [`log-apk-emulador.txt`](log-apk-emulador.txt). O comportamento de cada tela também tem testes automatizados (`src/web/app/src/detalhe.test.ts`, 12 testes do detalhe).

| Protótipo | Caso | Como foi conferido | Resultado | Evidência |
|---|---|---|---|---|
| App | Instalação pelo `.apk` e uso como aplicativo | `adb install` (resposta `Success`), abrir o app, abrir Sobre e Compartilhar | Passou. O app abre em tela cheia, sem a barra do navegador; Sobre mostra a versão 1.0; Compartilhar mostra o QR code do link e abre a folha de envio do Android | [`app-instalacao-apk.jpg`](app-instalacao-apk.jpg) e o log |
| App | Localização concedida e negada pela tela (RN25, RN26, RF027, RF028) | Tocar em "Permitir" e responder à pergunta do Android ("Precise" e "While using the app", e, em outra execução, "Don't allow"); "Agora não" leva à mesma tela da negativa. A posição vem de um provedor de teste do emulador (latitude -23,668321 e longitude -46,534187), não de GPS real | Passou. Concedida: lista "Perto de você", ordenada, com a marca "Você" no mapa. Negada: "Escolha seu bairro", sem erro técnico. Depois de usar a posição, o armazenamento local do app está vazio e nenhum arquivo de dados contém a posição (conferido com `grep`, com um controle que acha outro texto) | [`app-localizacao.jpg`](app-localizacao.jpg) e o log |
| App | Sem conexão, na lista e no detalhe (RN20, RN28) | Modo avião ligado (o log mostra `Active default network: none`), app aberto de novo e "Permitir" | Passou. A lista mostra a faixa "Sem internet. Dados podem estar antigos." e os refúgios com "Sem nível" e "Dado das 14:34"; o detalhe mostra "Nível não confirmado" e "Sem internet. Último dado · 14:34", sem nível nem temperatura | [`app-sem-conexao.jpg`](app-sem-conexao.jpg) e o log |

Limites: foi um emulador, não um celular físico, e o app é a versão de depuração. Antes de configurar o provedor de teste, a leitura esgotou o tempo e o app mostrou "Escolha seu bairro", sem erro técnico.

## Não executados nesta versão

Estes casos não foram executados. O motivo está em cada linha. Os que dependem de tela ou de um aparelho físico devem virar issue no GitLab, com o card de origem.

| Protótipo | Caso | Motivo | Onde fica |
|---|---|---|---|
| App | Instalação pelo .apk em um celular Android físico | A instalação foi conferida no emulador (seção "Conferidos à mão"); falta um aparelho físico | Manual |
| Dashboard | Login e sessão expirada pela tela, e perfil sem permissão pela tela | Os casos lógicos estão em CT-D01 a CT-D05; a tela precisa de execução manual no navegador | Manual |

## Casos da Seção 3.4.1 (Wokwi)

Os casos CT01 a CT10 do protótipo Wokwi continuam na Seção 3.4.1 da documentação. Eles não são repetidos aqui.
