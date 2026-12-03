/**
 * Casos de teste do banco (card #159): restrições, valores calculados, visões do app e do dashboard, permissões e chave do dispositivo.
 *   npm run testar
 * Tudo roda dentro de UMA transação que é DESFEITA no fim (ROLLBACK), com um cenário próprio montado depois de um TRUNCATE
 * também desfeito. Os dados da carga (se existirem) e as sequências voltam como estavam; o último caso confere isso.
 * Gera o log e o relatório em document/outros/evidencias/banco/.
 */
import { writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { abrir, mascarar } from "../conexao.mjs";
import { Suite, nomeDoCodigo } from "./suite.mjs";

const INTRODUCAO = `
Casos de teste do banco de dados do Solaris (PostgreSQL no Supabase): as restrições do esquema, os valores calculados, as visões do app e do dashboard, as permissões por perfil e a chave do dispositivo. Os casos da carga inicial estão em [\`casos-da-carga.md\`](casos-da-carga.md).

## Como foram executados

- **Comando:** \`npm run testar\`, em \`src/banco\` (precisa do \`.env\` e do certificado do Supabase; veja o \`README.md\` da pasta). O código dos casos está em \`src/banco/testes/testar.mjs\`.
- **Tudo dentro de uma transação que é desfeita no fim.** O teste monta um cenário próprio (6 refúgios, 5 dispositivos, 8 leituras, 5 chamados e 3 usuários, entre eles um inativo), depois de um \`TRUNCATE\` que também é desfeito. Se o banco tiver a carga inicial, os dados e as sequências voltam como estavam: o último caso do relatório confere isso.
- **Cada caso roda num \`SAVEPOINT\` desfeito**, então um caso não afeta o seguinte. A coluna "Resultado observado" é o que o banco devolveu naquela execução: nada foi suposto.
- **Os papéis são os do Supabase** (\`anon\` é o app, \`authenticated\` é quem está logado, \`service_role\` é o servidor), usando \`SET ROLE\` e o login simulado pelo \`sub\` do JWT. O perfil vem da tabela \`usuario\`.
- **O "agora" dos casos de status é o \`now()\` da transação**, que não muda durante o teste. Por isso os limites de 2 x o intervalo (120 s) são exatos.
- **Cada restrição tem um caso que a viola e um que a respeita** (critério CR01): nos grupos de restrições, o par aparece com o mesmo assunto (por exemplo, latitude -23,81 recusada e -23,80 aceita). O caso do grupo "Cobertura" confere, no próprio banco, que **toda** restrição do esquema (chave primária, \`UNIQUE\`, chave estrangeira e \`CHECK\`) foi violada por pelo menos um caso.
`;

const RODAPE = `
## Falhas encontradas e o que foi feito

Os testes e as revisões acharam estas falhas, todas **corrigidas** antes do merge e cobertas pelos casos acima:

1. **O app não conseguia ler a visão pública** (\`refugio_publico\`): a visão chama \`nivel_de()\`, e o banco confere a permissão de executar funções de quem consulta, não do dono da visão. Corrigido no \`acesso.sql\` (permissão de executar \`nivel_de\` e \`agora\`). Casos do grupo "Visão pública do app".
2. **Estar logado bastava para ler o painel.** As políticas de leitura eram \`using (true)\` para qualquer pessoa autenticada, e o cadastro aberto do serviço de login permitiria a qualquer um criar uma conta e ler tudo. Corrigido: a leitura exige uma linha **ativa** em \`usuario\`, nas tabelas e dentro das visões do dashboard, e as visões de apoio deixaram de ser liberadas. Casos do grupo "conta sem cadastro e usuário inativo".
3. **O \`chave_final\` guardava um pedaço da chave** (revisão do !111). Agora é uma coluna gerada a partir do **hash**: nenhum pedaço da chave fica no banco. Casos do grupo "Chave do dispositivo".
4. **A tabela \`usuario\` tinha \`senha_hash\`** apesar de a senha ficar só no Supabase Auth (revisão do !109). A coluna foi removida.
5. **Um usuário inativo ainda lia a própria linha.** Corrigido na política de leitura de \`usuario\`.

## O que os casos não cobrem

- **O login em si** (Supabase Auth): o teste simula o login pelo \`sub\` do JWT. Criar uma conta, entrar e o cadastro aberto são configurações do painel do Supabase, fora do banco.
- **O MQTT e o envio real das leituras:** é a Sprint 3. O teste do servidor usa o papel \`service_role\` para inserir uma leitura.
- **Desempenho e volume:** com 14 refúgios e cerca de 1.900 leituras não há o que medir. Os índices foram conferidos nos planos de execução da carga (ver \`casos-da-carga.md\`).
`;

const pasta = dirname(fileURLToPath(import.meta.url));
const saida = join(pasta, "../../../document/outros/evidencias/banco");
const gravarRelatorio = process.argv.includes("--relatorio");

const A = "00000000-0000-0000-0000-0000000000aa"; // administração
const C = "00000000-0000-0000-0000-0000000000cc"; // consulta
const I = "00000000-0000-0000-0000-0000000000dd"; // administrador INATIVO
const N = "00000000-0000-0000-0000-0000000000ee"; // conta do login SEM cadastro em usuario

// ---------------------------------------------------------------------------------------------------------------
// Montadores de comandos (cada um devolve um INSERT com valores padrão válidos, que o caso altera)
// ---------------------------------------------------------------------------------------------------------------
const insere = (tabela, padrao, o) => {
  const d = { ...padrao, ...o };
  const cols = Object.keys(d).filter((k) => d[k] !== null);
  return `insert into ${tabela} (${cols.join(", ")}) values (${cols.map((k) => d[k]).join(", ")})`;
};
const refugio = (o = {}) =>
  insere("refugio", { nome: "'Novo refúgio'", tipo: "'aberto'", bairro_id: "(select id from bairro where nome = 'Centro')", endereco: "'Rua A, 1'", latitude: "-23.66", longitude: "-46.52" }, o);
const dispositivo = (o = {}) =>
  insere("dispositivo", { id: "'RC-07'", refugio_id: "'refugio-006'", nome: "'Disp 7'", localizacao_descritiva: "'Poste'" }, o);
const leitura = (o = {}) =>
  insere("leitura", { dispositivo_id: "'RC-01'", coletada_em: "now() + interval '1 hour'", estado_operacional: "'em_operacao'", temperatura_c: "25", umidade_pct: "50" }, o);
const chamado = (o = {}) => insere("chamado", { dispositivo_id: "'RC-01'", componente: "'Bateria'", diagnostico: "'x'" }, o);
const usuario = (o = {}) => insere("usuario", { nome: "'Ana Lima'", email: "'ana@exemplo.invalid'", perfil: "'consulta'" }, o);

// ---------------------------------------------------------------------------------------------------------------
// Cenário de teste (montado dentro da transação, depois de um TRUNCATE que também será desfeito)
// ---------------------------------------------------------------------------------------------------------------
const CENARIO = `
update configuracao set agora_simulado = null;
insert into bairro (nome, latitude_centro, longitude_centro) values ('Centro', -23.6553, -46.5322), ('Utinga', -23.6255, -46.5300);
insert into refugio (id, nome, tipo, bairro_id, endereco, latitude, longitude, funcionamento_24h, dias_funcionamento, abre, fecha, responsavel, comodidades) values
  ('refugio-001', 'Praça do Carmo',   'aberto',  (select id from bairro where nome = 'Centro'), 'Praça do Carmo, s/n', -23.65662, -46.52866, true,  null, null, null, 'Equipe de gestão ambiental', '{Sombra,Bancos}'),
  ('refugio-002', 'Biblioteca Central','fechado', (select id from bairro where nome = 'Utinga'), 'Rua A, 10',          -23.63000, -46.53000, false, '{seg,ter,qua,qui,sex}', '08:00', '18:00', null, '{}'),
  ('refugio-003', 'Parque do Sul',    'aberto',  (select id from bairro where nome = 'Centro'), 'Rua B, 20',          -23.66000, -46.52000, true,  null, null, null, null, '{}'),
  ('refugio-004', 'Terminal Norte',   'aberto',  (select id from bairro where nome = 'Utinga'), 'Rua C, 30',          -23.62500, -46.52500, true,  null, null, null, null, '{}'),
  ('refugio-005', 'Escola Municipal', 'fechado', (select id from bairro where nome = 'Centro'), 'Rua D, 40',          -23.65000, -46.54000, true,  null, null, null, null, '{}'),
  ('refugio-006', 'Sem aparelho',     'aberto',  (select id from bairro where nome = 'Centro'), 'Rua E, 50',          -23.67000, -46.51000, true,  null, null, null, null, '{}');
select setval('refugio_seq', 6);
insert into dispositivo (id, refugio_id, nome, localizacao_descritiva, situacao, intervalo_envio_s, firmware, proxima_manutencao, bateria_pct, sinal_wifi_dbm) values
  ('RC-01', 'refugio-001', 'Disp 1', 'Poste',  'ativo',         60, '1.0.2', '2026-12-01', 86,   -58),
  ('RC-02', 'refugio-002', 'Disp 2', 'Parede', 'ativo',         60, '1.0.2', null,         15,   -70),
  ('RC-03', 'refugio-003', 'Disp 3', 'Teto',   'ativo',         60, '1.0.2', null,         64,   -80),
  ('RC-04', 'refugio-004', 'Disp 4', 'Poste',  'ativo',         60, '1.0.2', null,         69,   null),
  ('RC-05', 'refugio-005', 'Disp 5', 'Mesa',   'em_manutencao', 60, '1.0.1', null,         null, null);
-- "agora" nos testes é now(), que é fixo dentro da transação: as diferenças abaixo são exatas.
insert into leitura (dispositivo_id, coletada_em, recebida_em, estado_operacional, temperatura_c, umidade_pct, temperatura_rua_c)
select d, now() - (s || ' seconds')::interval, now() - (s || ' seconds')::interval, e, t, u, r from (values
  ('RC-01',  30, 'em_operacao', 32.4::numeric, 38::numeric, 32.0::numeric),   -- online, grave, 0,4 acima da rua
  ('RC-02', 110, 'em_operacao', 25.0, 50, 24.0),                              -- 110 s: dentro de 2 x 60 s, online, confortável
  ('RC-03', 121, 'em_operacao', 25.0, 50, 24.0),                              -- 121 s: passou de 2 x 60 s, sem comunicação
  ('RC-04', 300, 'em_operacao', 24.0, 55, 23.0),                              -- última leitura válida
  ('RC-04', 200, 'falha_sensor', null, null, null),                           -- a falha atual começa aqui
  ('RC-04', 100, 'falha_sensor', null, null, null),
  ('RC-04',  10, 'falha_sensor', null, null, null),
  ('RC-05',  20, 'em_operacao', 29.0, 40, 28.0)                               -- atenção, com o dispositivo em manutenção
) as v(d, s, e, t, u, r);
insert into chamado (id, dispositivo_id, componente, diagnostico, aberto_em, prazo, equipe, encerrado_em) values
  (1, 'RC-02', 'Bateria',               'Bateria abaixo de 20%',        now() - interval '1 day',  (now() at time zone 'America/Sao_Paulo')::date - 1, 'Equipe A', null),
  (2, 'RC-03', 'Módulo Wi-Fi',          'Sem comunicação',              now() - interval '2 hours', null,                                              null,       null),
  (3, 'RC-04', 'Sensor de temperatura', 'Falha de sensor',              now() - interval '3 hours', (now() at time zone 'America/Sao_Paulo')::date + 2, 'Equipe B', null),
  (4, 'RC-05', 'Manutenção programada', 'Desligado para manutenção',    now() - interval '4 hours', (now() at time zone 'America/Sao_Paulo')::date + 5, null,       null),
  (5, 'RC-01', 'Limpeza',               'Limpeza do sensor (encerrado)', now() - interval '5 days', null,                                              'Equipe A', now() - interval '4 days');
select setval(pg_get_serial_sequence('chamado', 'id'), 5);
insert into usuario (id, auth_id, nome, email, perfil, ativo) values
  ('usuario-001', '${A}', 'Alice Nunes',  'alice.nunes@exemplo.invalid', 'administracao', true),
  ('usuario-002', '${C}', 'Willy Moussa', 'willy.moussa@exemplo.invalid', 'consulta',     true),
  ('usuario-003', '${I}', 'Inativo',      'inativo@exemplo.invalid',      'administracao', false);
select setval('usuario_seq', 3);
insert into credencial_dispositivo (dispositivo_id, chave_hash) values ('RC-01', 'a1b2c3d4e5hashdeteste');
`;

const TABELAS = ["bairro", "refugio", "dispositivo", "credencial_dispositivo", "leitura", "chamado", "usuario", "registro_acesso"];
const FOTO = `select
  (select count(*) from bairro) b, (select count(*) from refugio) r, (select count(*) from dispositivo) d,
  (select count(*) from credencial_dispositivo) cr, (select count(*) from leitura) l, (select count(*) from chamado) c,
  (select count(*) from usuario) u, (select count(*) from registro_acesso) ra,
  (select agora_simulado::text from configuracao) cfg,
  (select last_value from refugio_seq) s1, (select last_value from usuario_seq) s2,
  (select last_value from chamado_id_seq) s3, (select last_value from leitura_id_seq) s4`;

const client = await abrir();
const s = new Suite(client, "Casos de teste do banco (card #159)");
try {
  const antes = (await client.query(FOTO)).rows[0];
  await client.query("begin");
  await client.query(`truncate ${TABELAS.join(", ")} restart identity cascade`);
  await client.query(CENARIO);

  // =========================================================================================================
  const G1 = "Restrições: bairro e refúgio";
  // ---- bairro
  await s.recusa(G1, "Modelo (bairro)", "Bairro com nome repetido", `insert into bairro (nome, latitude_centro, longitude_centro) values ('Centro', 0, 0)`, "23505");
  await s.aceita(G1, "Modelo (bairro)", "Bairro com nome novo", `insert into bairro (nome, latitude_centro, longitude_centro) values ('Vila Nova', -23.688, -46.5245)`);
  await s.recusa(G1, "Modelo (bairro)", "Bairro apagado enquanto há refúgio nele", "delete from bairro where nome = 'Centro'", "23503");
  // ---- refúgio
  await s.aceita(G1, "RF011", "Refúgio válido, com todos os valores padrão", refugio());
  await s.caso({ grupo: G1, rn: "Modelo (refugio)", descricao: "O id do refúgio é gerado no formato refugio-NNN, na sequência", esperado: "refugio-007" }, async () => {
    await client.query("select setval('refugio_seq', 6)"); // a sequência não volta sozinha com o savepoint: acerta aqui
    const r = await s.linhas(`${refugio()} returning id`);
    return { ok: r[0].id === "refugio-007", obs: r[0].id };
  });
  await s.recusa(G1, "Modelo (refugio)", "Id do refúgio fora do formato", refugio({ id: "'x-1'" }), "23514");
  await s.aceita(G1, "Modelo (refugio)", "Id do refúgio no formato, informado à mão", refugio({ id: "'refugio-050'" }));
  await s.recusa(G1, "Modelo (refugio)", "Id de refúgio repetido, informado à mão", refugio({ id: "'refugio-001'", nome: "'Outro nome'" }), "23505");
  await s.recusa(G1, "RF029, RN31", "Tipo do refúgio inválido", refugio({ tipo: "'coberto'" }), "23514");
  await s.aceita(G1, "RF029, RN31", "Tipo 'fechado'", refugio({ tipo: "'fechado'" }));
  await s.recusa(G1, "Modelo (refugio)", "Nome com 1 caractere", refugio({ nome: "'A'" }), "23514");
  await s.aceita(G1, "Modelo (refugio)", "Nome com 2 caracteres (limite)", refugio({ nome: "'Ab'" }), );
  await s.aceita(G1, "Modelo (refugio)", "Nome com 80 caracteres (limite)", refugio({ nome: "repeat('a', 80)" }));
  await s.recusa(G1, "Modelo (refugio)", "Nome com 81 caracteres", refugio({ nome: "repeat('a', 81)" }), "23514");
  await s.recusa(G1, "Modelo (refugio)", "Nome repetido, com outra caixa", refugio({ nome: "'PRAÇA DO CARMO'" }), "23505");
  await s.recusa(G1, "RF026", "Refúgio em bairro que não existe", refugio({ bairro_id: "999" }), "23503");
  // RN29: coordenadas dentro de Santo André
  await s.recusa(G1, "RN29", "Latitude fora de Santo André (-10)", refugio({ latitude: "-10" }), "23514");
  await s.recusa(G1, "RN29", "Latitude logo abaixo do limite (-23,81)", refugio({ latitude: "-23.81" }), "23514");
  await s.aceita(G1, "RN29", "Latitude no limite inferior (-23,80)", refugio({ latitude: "-23.8" }));
  await s.aceita(G1, "RN29", "Latitude no limite superior (-23,60)", refugio({ latitude: "-23.6" }));
  await s.recusa(G1, "RN29", "Latitude logo acima do limite (-23,59)", refugio({ latitude: "-23.59" }), "23514");
  await s.recusa(G1, "RN29", "Longitude fora de Santo André (-40)", refugio({ longitude: "-40" }), "23514");
  await s.recusa(G1, "RN29", "Longitude logo abaixo do limite (-46,63)", refugio({ longitude: "-46.63" }), "23514");
  await s.aceita(G1, "RN29", "Longitude no limite inferior (-46,62)", refugio({ longitude: "-46.62" }));
  await s.aceita(G1, "RN29", "Longitude no limite superior (-46,43)", refugio({ longitude: "-46.43" }));
  await s.recusa(G1, "RN29", "Longitude logo acima do limite (-46,42)", refugio({ longitude: "-46.42" }), "23514");
  // RN31: funcionamento
  await s.aceita(G1, "RN31", "Funcionamento 24 h (sem dias nem horário)", refugio({ funcionamento_24h: "true" }));
  await s.recusa(G1, "RN31", "Funcionamento 24 h com horário preenchido", refugio({ funcionamento_24h: "true", abre: "'08:00'", fecha: "'18:00'" }), "23514");
  await s.aceita(G1, "RN31", "Funcionamento por horário, com dias e abre antes de fecha", refugio({ funcionamento_24h: "false", dias_funcionamento: "'{seg,ter}'", abre: "'08:00'", fecha: "'18:00'" }));
  await s.recusa(G1, "RN31", "Horário com abre depois de fecha", refugio({ funcionamento_24h: "false", dias_funcionamento: "'{seg}'", abre: "'18:00'", fecha: "'08:00'" }), "23514");
  await s.recusa(G1, "RN31", "Horário com abre igual a fecha", refugio({ funcionamento_24h: "false", dias_funcionamento: "'{seg}'", abre: "'08:00'", fecha: "'08:00'" }), "23514");
  await s.recusa(G1, "RN31", "Dia da semana inválido", refugio({ funcionamento_24h: "false", dias_funcionamento: "'{segunda}'", abre: "'08:00'", fecha: "'18:00'" }), "23514");
  await s.recusa(G1, "RN31", "Funcionamento por horário sem nenhum dia", refugio({ funcionamento_24h: "false", dias_funcionamento: "'{}'", abre: "'08:00'", fecha: "'18:00'" }), "23514");
  await s.recusa(G1, "RN31", "Funcionamento por horário sem dias (nulo)", refugio({ funcionamento_24h: "false", abre: "'08:00'", fecha: "'18:00'" }), "23514");
  await s.recusa(G1, "Modelo (refugio)", "Refúgio apagado enquanto tem dispositivo", "delete from refugio where id = 'refugio-001'", "23503");
  await s.aceita(G1, "Modelo (refugio)", "Refúgio sem dispositivo pode ser apagado", "delete from refugio where id = 'refugio-006'");

  // =========================================================================================================
  const G2 = "Restrições: dispositivo e credencial";
  await s.aceita(G2, "RF011, RN07", "Dispositivo válido, ligado a um refúgio sem dispositivo", dispositivo());
  await s.caso({ grupo: G2, rn: "RN24", descricao: "O intervalo de envio padrão é de 60 s", esperado: "60" }, async () => {
    const r = await s.linhas(`${dispositivo()} returning intervalo_envio_s, situacao`);
    return { ok: r[0].intervalo_envio_s === 60 && r[0].situacao === "ativo", obs: `${r[0].intervalo_envio_s} s, ${r[0].situacao}` };
  });
  await s.recusa(G2, "RN07", "Id do dispositivo fora do formato (DISP-1)", dispositivo({ id: "'DISP-1'" }), "23514");
  await s.recusa(G2, "RN07", "Id do dispositivo com um dígito só (RC-7)", dispositivo({ id: "'RC-7'" }), "23514");
  await s.recusa(G2, "RN07", "DOIS dispositivos no mesmo refúgio", dispositivo({ refugio_id: "'refugio-001'" }), "23505");
  await s.recusa(G2, "RN07", "Id de dispositivo repetido", dispositivo({ id: "'RC-01'" }), "23505");
  await s.recusa(G2, "RF011", "Dispositivo de um refúgio que não existe", dispositivo({ refugio_id: "'refugio-999'" }), "23503");
  await s.aceita(G2, "RF011", "Situação 'inativo'", dispositivo({ situacao: "'inativo'" }));
  await s.recusa(G2, "RF011", "Situação inválida", dispositivo({ situacao: "'quebrado'" }), "23514");
  await s.recusa(G2, "RN24", "Intervalo de envio de 29 s", dispositivo({ intervalo_envio_s: "29" }), "23514");
  await s.aceita(G2, "RN24", "Intervalo de envio de 30 s (limite)", dispositivo({ intervalo_envio_s: "30" }));
  await s.recusa(G2, "RN24", "Intervalo de envio de 0", dispositivo({ intervalo_envio_s: "0" }), "23514");
  await s.recusa(G2, "Modelo (dispositivo)", "Bateria acima de 100%", dispositivo({ bateria_pct: "101" }), "23514");
  await s.recusa(G2, "Modelo (dispositivo)", "Bateria abaixo de 0%", dispositivo({ bateria_pct: "-1" }), "23514");
  await s.aceita(G2, "Modelo (dispositivo)", "Bateria em 0% (limite)", dispositivo({ bateria_pct: "0" }));
  await s.aceita(G2, "Modelo (dispositivo)", "Bateria em 100% (limite)", dispositivo({ bateria_pct: "100" }));
  await s.aceita(G2, "Modelo (dispositivo)", "Bateria e sinal nulos (sem origem no MVP)", dispositivo({ bateria_pct: "null", sinal_wifi_dbm: "null" }));
  await s.recusa(G2, "Modelo (dispositivo)", "Dispositivo apagado enquanto tem leituras", "delete from dispositivo where id = 'RC-01'", "23503");
  await s.recusa(G2, "RF012", "Segunda credencial para o mesmo dispositivo", "insert into credencial_dispositivo (dispositivo_id, chave_hash) values ('RC-01', 'outro')", "23505");
  await s.recusa(G2, "RF012", "Credencial de um dispositivo que não existe", "insert into credencial_dispositivo (dispositivo_id, chave_hash) values ('RC-99', 'h')", "23503");
  await s.aceita(G2, "RF012", "Credencial válida (só o hash)", "insert into credencial_dispositivo (dispositivo_id, chave_hash) values ('RC-02', 'abcd1234hash')");
  await s.recusa(G2, "RN21", "Credencial sem o hash", "insert into credencial_dispositivo (dispositivo_id, chave_hash) values ('RC-02', null)", "23502");
  await s.recusa(G2, "RN21", "Gravar o chave_final direto (é coluna gerada do hash)", "update credencial_dispositivo set chave_final = 'ABCD'", "428C9");
  await s.caso({ grupo: G2, rn: "RN21", descricao: "O chave_final é gerado dos 4 primeiros caracteres do hash, em maiúsculas", esperado: "A1B2" }, async () => {
    const r = await s.linhas("select chave_final from credencial_dispositivo where dispositivo_id = 'RC-01'");
    return { ok: r[0].chave_final === "A1B2", obs: r[0].chave_final };
  });
  await s.caso({ grupo: G2, rn: "Modelo (credencial)", descricao: "Apagar o dispositivo apaga a credencial dele", esperado: "0 credenciais" }, async () => {
    await client.query(`${dispositivo()}; insert into credencial_dispositivo (dispositivo_id, chave_hash) values ('RC-07', 'h')`);
    await client.query("delete from dispositivo where id = 'RC-07'");
    const n = (await s.linhas("select count(*)::int n from credencial_dispositivo where dispositivo_id = 'RC-07'"))[0].n;
    return { ok: n === 0, obs: `${n} credenciais` };
  });

  // =========================================================================================================
  const G3 = "Restrições: leitura";
  await s.aceita(G3, "RF009, RN08", "Leitura válida em operação", leitura());
  await s.caso({ grupo: G3, rn: "RN20", descricao: "A leitura recebe recebida_em sozinha (a hora da recepção)", esperado: "recebida_em preenchido" }, async () => {
    const r = await s.linhas(`${leitura()} returning recebida_em`);
    return { ok: r[0].recebida_em !== null, obs: String(r[0].recebida_em) };
  });
  await s.recusa(G3, "RF013, RN08", "Estado operacional inválido", leitura({ estado_operacional: "'quebrado'" }), "23514");
  await s.aceita(G3, "RN01", "Temperatura de 80 °C (limite)", leitura({ temperatura_c: "80" }));
  await s.recusa(G3, "RN01", "Temperatura de 81 °C", leitura({ temperatura_c: "81" }), "23514");
  await s.aceita(G3, "RN01", "Temperatura de -40 °C (limite)", leitura({ temperatura_c: "-40" }));
  await s.recusa(G3, "RN01", "Temperatura de -41 °C", leitura({ temperatura_c: "-41" }), "23514");
  await s.aceita(G3, "RN01", "Umidade de 0% (limite)", leitura({ umidade_pct: "0" }));
  await s.recusa(G3, "RN01", "Umidade de -1%", leitura({ umidade_pct: "-1" }), "23514");
  await s.aceita(G3, "RN01", "Umidade de 100% (limite)", leitura({ umidade_pct: "100" }));
  await s.recusa(G3, "RN01", "Umidade de 101%", leitura({ umidade_pct: "101" }), "23514");
  await s.recusa(G3, "RN16", "Em operação com temperatura e umidade nulas", leitura({ temperatura_c: "null", umidade_pct: "null" }), "23514");
  await s.recusa(G3, "RN16", "Em operação só com a umidade nula", leitura({ umidade_pct: "null" }), "23514");
  await s.recusa(G3, "RN16", "Em operação só com a temperatura nula", leitura({ temperatura_c: "null" }), "23514");
  await s.aceita(G3, "RN08, RN09", "Falha de sensor com temperatura e umidade nulas", leitura({ estado_operacional: "'falha_sensor'", temperatura_c: "null", umidade_pct: "null" }));
  await s.recusa(G3, "RN08, RN09", "Falha de sensor com temperatura e umidade preenchidas", leitura({ estado_operacional: "'falha_sensor'" }), "23514");
  await s.recusa(G3, "RN08, RN09", "Falha de sensor só com a temperatura preenchida", leitura({ estado_operacional: "'falha_sensor'", umidade_pct: "null" }), "23514");
  await s.aceita(G3, "RN10, RN20", "Duas leituras do mesmo dispositivo em instantes diferentes", `${leitura()}; ${leitura({ coletada_em: "now() + interval '2 hours'" })}`);
  await s.recusa(G3, "RN10, RN20", "Duas leituras do mesmo dispositivo no mesmo instante (reenvio)", `${leitura()}; ${leitura({ temperatura_c: "26" })}`, "23505");
  await s.aceita(G3, "RN10", "Mesmo instante em dispositivos diferentes", `${leitura()}; ${leitura({ dispositivo_id: "'RC-02'" })}`);
  await s.recusa(G3, "RF017", "Leitura de um dispositivo que não existe", leitura({ dispositivo_id: "'RC-99'" }), "23503");
  await s.recusa(G3, "RF017", "Leitura sem o momento da coleta", leitura({ coletada_em: "null" }), "23502");

  // =========================================================================================================
  const G4 = "Restrições: chamado, usuário, registro de acesso e configuração";
  await s.aceita(G4, "RF019", "Chamado válido (abre sozinho com a hora atual)", chamado());
  await s.recusa(G4, "RF019", "Chamado de um dispositivo que não existe", chamado({ dispositivo_id: "'RC-99'" }), "23503");
  await s.recusa(G4, "RF019", "Chamado sem componente", chamado({ componente: "null" }), "23502");
  await s.recusa(G4, "RF019", "Chamado encerrado antes de aberto", chamado({ aberto_em: "now()", encerrado_em: "now() - interval '1 day'" }), "23514");
  await s.aceita(G4, "RF019", "Chamado encerrado depois de aberto", chamado({ aberto_em: "now() - interval '1 day'", encerrado_em: "now()" }));
  await s.aceita(G4, "RF019", "Chamado encerrado no mesmo instante em que abriu (limite)", chamado({ aberto_em: "now()", encerrado_em: "now()" }));
  await s.recusa(G4, "RF019", "Id de chamado repetido, informado à mão", chamado({ id: "1" }), "23505");
  await s.recusa(G4, "Modelo (usuario)", "Id de usuário repetido, informado à mão", usuario({ id: "'usuario-001'", email: "'novo@exemplo.invalid'" }), "23505");
  await s.aceita(G4, "RF014, RN12", "Usuário válido", usuario());
  await s.caso({ grupo: G4, rn: "Modelo (usuario)", descricao: "O id do usuário é gerado no formato usuario-NNN, na sequência", esperado: "usuario-004" }, async () => {
    await client.query("select setval('usuario_seq', 3)");
    const r = await s.linhas(`${usuario()} returning id, ativo`);
    return { ok: r[0].id === "usuario-004" && r[0].ativo === true, obs: `${r[0].id}, ativo=${r[0].ativo}` };
  });
  await s.recusa(G4, "Modelo (usuario)", "Id do usuário fora do formato", usuario({ id: "'u-1'" }), "23514");
  await s.recusa(G4, "Modelo (usuario)", "Nome do usuário com 1 caractere", usuario({ nome: "'A'" }), "23514");
  await s.aceita(G4, "Modelo (usuario)", "Nome do usuário com 2 caracteres (limite)", usuario({ nome: "'Ab'" }));
  await s.recusa(G4, "RF014", "E-mail sem arroba", usuario({ email: "'sem-arroba'" }), "23514");
  await s.recusa(G4, "RF014", "E-mail com espaço", usuario({ email: "'ana lima@exemplo.invalid'" }), "23514");
  await s.recusa(G4, "RN12", "Perfil inválido", usuario({ perfil: "'chefe'" }), "23514");
  await s.aceita(G4, "RN12", "Perfil 'administracao'", usuario({ perfil: "'administracao'" }));
  await s.recusa(G4, "RN12", "E-mail repetido, com outra caixa", usuario({ email: "'ALICE.NUNES@exemplo.invalid'" }), "23505");
  await s.recusa(G4, "Modelo (usuario)", "Mesmo login ligado a duas linhas (auth_id repetido)", usuario({ auth_id: `'${A}'` }), "23505");
  await s.recusa(G4, "RN12", "Quem cadastrou é um usuário que não existe", usuario({ cadastrado_por: "'usuario-999'" }), "23503");
  await s.aceita(G4, "RN12", "Quem cadastrou é um usuário que existe", usuario({ cadastrado_por: "'usuario-001'" }));
  await s.aceita(G4, "RNF05", "Registro de acesso válido", "insert into registro_acesso (usuario_id, ip, resultado) values ('usuario-001', '10.0.0.1', 'sucesso')");
  await s.aceita(G4, "RNF05", "Registro de acesso de e-mail que não existe (usuário nulo)", "insert into registro_acesso (ip, resultado) values ('10.0.0.1', 'falha')");
  await s.recusa(G4, "RNF05", "Registro de acesso com resultado inválido", "insert into registro_acesso (ip, resultado) values ('10.0.0.1', 'talvez')", "23514");
  await s.recusa(G4, "RNF05", "Registro de acesso sem endereço IP", "insert into registro_acesso (resultado) values ('sucesso')", "23502");
  await s.recusa(G4, "RNF05", "Registro de acesso de um usuário que não existe", "insert into registro_acesso (usuario_id, ip, resultado) values ('usuario-999', '10.0.0.1', 'sucesso')", "23503");
  await s.aceita(G4, "Modelo (configuracao)", "Ligar o agora simulado", "update configuracao set agora_simulado = '2026-10-29T14:35:00-03:00'");
  await s.recusa(G4, "Modelo (configuracao)", "Segunda linha de configuração (id falso)", "insert into configuracao (id) values (false)", "23514");
  await s.recusa(G4, "Modelo (configuracao)", "Segunda linha de configuração (id repetido)", "insert into configuracao (id) values (true)", "23505");

  // =========================================================================================================
  const G5 = "Valores calculados: nível, status e leitura desatualizada";
  for (const [t, u, esp, rn] of [
    [25, 50, "confortavel", "RN02"], [28.9, 40, "confortavel", "RN02"], [29, 40, "atencao", "RN02"], [29, 39.9, "atencao", "RN02"], [31.9, 50, "atencao", "RN02"],
    [25, 30, "atencao", "RN02"], [32, 50, "grave", "RN02"], [25, 29.9, "grave", "RN02"], [33, 25, "grave", "RN02"], [null, null, null, "RN01, RN02"], [25, null, null, "RN01, RN02"],
  ]) {
    await s.caso({ grupo: G5, rn, descricao: `nivel_de(${t}, ${u})`, esperado: String(esp) }, async () => {
      const r = await s.linhas("select nivel_de($1::numeric, $2::numeric) as n", [t, u]);
      return { ok: r[0].n === esp, obs: String(r[0].n) };
    });
  }
  const status = async (id) => (await s.linhas("select status, desatualizada from dispositivo_status where dispositivo_id = $1", [id]))[0];
  for (const [id, st, ds, nota] of [
    ["RC-01", "online", false, "30 s sem mensagem"], ["RC-02", "online", false, "110 s, dentro de 2 x 60 s"], ["RC-03", "sem_comunicacao", true, "121 s, passou de 2 x 60 s"],
    ["RC-04", "falha_sensor", false, "a última mensagem informa falha"], ["RC-05", "online", false, "em manutenção NÃO é status: o status segue a leitura"],
  ]) {
    await s.caso({ grupo: G5, rn: "RN05, RN11", descricao: `Status de ${id} (${nota})`, esperado: `${st}, desatualizada=${ds}` }, async () => {
      const r = await status(id);
      return { ok: r.status === st && r.desatualizada === ds, obs: `${r.status}, desatualizada=${r.desatualizada}` };
    });
  }
  const comLeitura = async (segundos, intervalo = 60) => {
    await client.query(`${dispositivo({ intervalo_envio_s: String(intervalo) })}; insert into leitura (dispositivo_id, coletada_em, recebida_em, estado_operacional, temperatura_c, umidade_pct) values ('RC-07', now() - interval '${segundos}', now() - interval '${segundos}', 'em_operacao', 25, 50)`);
    return status("RC-07");
  };
  await s.caso({ grupo: G5, rn: "RN05", descricao: "Exatamente 2 x o intervalo (120 s) ainda é atual", esperado: "online" }, async () => {
    const r = await comLeitura("120 seconds");
    return { ok: r.status === "online" && !r.desatualizada, obs: `${r.status}, desatualizada=${r.desatualizada}` };
  });
  await s.caso({ grupo: G5, rn: "RN05, RN11", descricao: "120 s e 1 ms passa de 2 x o intervalo", esperado: "sem_comunicacao" }, async () => {
    const r = await comLeitura("120.001 seconds");
    return { ok: r.status === "sem_comunicacao" && r.desatualizada, obs: `${r.status}, desatualizada=${r.desatualizada}` };
  });
  await s.caso({ grupo: G5, rn: "RN05, RN24", descricao: "Com intervalo de 30 s, 61 s já é sem comunicação", esperado: "sem_comunicacao" }, async () => {
    const r = await comLeitura("61 seconds", 30);
    return { ok: r.status === "sem_comunicacao", obs: r.status };
  });
  await s.caso({ grupo: G5, rn: "RN11", descricao: "Dispositivo que nunca enviou leitura", esperado: "sem_comunicacao, desatualizada=true" }, async () => {
    await client.query(dispositivo());
    const r = await status("RC-07");
    return { ok: r.status === "sem_comunicacao" && r.desatualizada, obs: `${r.status}, desatualizada=${r.desatualizada}` };
  });
  await s.caso({ grupo: G5, rn: "RN20", descricao: "Leitura reenviada depois: vale a hora em que a plataforma recebeu, não a da coleta", esperado: "online" }, async () => {
    await client.query(`${dispositivo()}; insert into leitura (dispositivo_id, coletada_em, recebida_em, estado_operacional, temperatura_c, umidade_pct) values ('RC-07', now() - interval '1 hour', now() - interval '5 seconds', 'em_operacao', 25, 50)`);
    const r = await status("RC-07");
    return { ok: r.status === "online", obs: r.status };
  });
  await s.caso({ grupo: G5, rn: "Modelo (agora simulado)", descricao: "Com o agora simulado 1 hora à frente, todos ficam sem comunicação", esperado: "RC-01 sem_comunicacao" }, async () => {
    await client.query("update configuracao set agora_simulado = now() + interval '1 hour'");
    const r = await status("RC-01");
    return { ok: r.status === "sem_comunicacao" && r.desatualizada, obs: r.status };
  });
  await s.caso({ grupo: G5, rn: "Modelo (agora simulado)", descricao: "Com o agora simulado desligado (nulo), vale o now()", esperado: "RC-01 online" }, async () => {
    await client.query("update configuracao set agora_simulado = null");
    const r = await status("RC-01");
    return { ok: r.status === "online", obs: r.status };
  });
  await s.caso({ grupo: G5, rn: "RF015", descricao: "ultima_leitura de RC-04 é a falha mais recente", esperado: "falha_sensor, temperatura nula" }, async () => {
    const r = (await s.linhas("select estado_operacional, temperatura_c from ultima_leitura where dispositivo_id = 'RC-04'"))[0];
    return { ok: r.estado_operacional === "falha_sensor" && r.temperatura_c === null, obs: `${r.estado_operacional}, ${r.temperatura_c}` };
  });
  await s.caso({ grupo: G5, rn: "RN17", descricao: "ultima_leitura_valida de RC-04 é a última em operação (24 °C, 55%)", esperado: "24,0 e 55,0" }, async () => {
    const r = (await s.linhas("select temperatura_c, umidade_pct from ultima_leitura_valida where dispositivo_id = 'RC-04'"))[0];
    return { ok: Number(r.temperatura_c) === 24 && Number(r.umidade_pct) === 55, obs: `${r.temperatura_c} e ${r.umidade_pct}` };
  });

  // =========================================================================================================
  const G6 = "Visão pública do app (refugio_publico)";
  const pub = async () => Object.fromEntries((await s.como("anon", null, () => s.linhas("select * from refugio_publico"))).map((r) => [r.id, r]));
  await s.conta(G6, "RF026", "O app (anon) lê a visão pública", "select * from refugio_publico", 6, "anon");
  await s.conta(G6, "RF028", "O app (anon) lê a lista de bairros", "select * from bairro", 2, "anon");
  for (const [id, st, nv, temp, nota] of [
    ["refugio-001", "online", "grave", 32.4, "online, 32,4 °C e 38%"], ["refugio-002", "online", "confortavel", 25, "online, 25 °C e 50%"],
    ["refugio-003", "sem_comunicacao", null, null, "121 s sem mensagem: sem nível nem temperatura (RN28)"], ["refugio-004", "falha_sensor", null, null, "falha de sensor: sem nível (RN28)"],
    ["refugio-005", "online", "atencao", 29, "online, 29 °C e 40%, com o dispositivo em manutenção"], ["refugio-006", "sem_comunicacao", null, null, "refúgio sem dispositivo"],
  ]) {
    await s.caso({ grupo: G6, rn: "RN02, RN28", descricao: `${id}: ${nota}`, esperado: `${st}, nível ${nv ?? "nulo"}, temperatura ${temp ?? "nula"}` }, async () => {
      const r = (await pub())[id];
      const t = r.temperatura_c === null ? null : Number(r.temperatura_c);
      return { ok: r.status === st && r.nivel === nv && t === temp, obs: `${r.status}, nível ${r.nivel ?? "nulo"}, temperatura ${t ?? "nula"}` };
    });
  }
  await s.caso({ grupo: G6, rn: "RN28", descricao: "Sem leitura atual, a hora do último dado continua disponível (o app mostra 'Dado das …')", esperado: "ultima_coleta_em preenchida em refugio-003" }, async () => {
    const r = (await pub())["refugio-003"];
    return { ok: r.ultima_coleta_em !== null, obs: String(r.ultima_coleta_em) };
  });
  await s.caso({ grupo: G6, rn: "RN31", descricao: "A visão traz o funcionamento (24 h, ou dias e horário)", esperado: "refugio-002 com dias e horário" }, async () => {
    const r = (await pub())["refugio-002"];
    return { ok: r.funcionamento_24h === false && r.dias_funcionamento.length === 5 && r.abre === "08:00:00" && r.fecha === "18:00:00", obs: `${r.dias_funcionamento}, ${r.abre} às ${r.fecha}` };
  });
  await s.caso({ grupo: G6, rn: "RN21", descricao: "A visão NÃO tem endereço, responsável, comodidades, bateria, firmware nem chave", esperado: "nenhuma dessas colunas" }, async () => {
    const campos = await s.como("anon", null, async () => (await client.query("select * from refugio_publico limit 1")).fields.map((f) => f.name));
    const proibidas = ["endereco", "responsavel", "comodidades", "bateria_pct", "firmware", "sinal_wifi_dbm", "chave_hash", "chave_final", "dispositivo_id"].filter((c) => campos.includes(c));
    return { ok: proibidas.length === 0, obs: proibidas.length ? `tem: ${proibidas}` : `${campos.length} colunas, nenhuma interna` };
  });

  // =========================================================================================================
  const G7 = "Consultas do dashboard, por tela";
  const painel = async (sql, sub = A) => s.como("authenticated", sub, () => s.linhas(sql));
  await s.conta(G7, "RF015, RF018", "Visão geral e Refúgios: refugio_painel devolve os 6 refúgios", "select * from refugio_painel", 6, "authenticated", A);
  await s.caso({ grupo: G7, rn: "RN02, RN05, RN11", descricao: "Refúgios: refugio-001 tem nível grave e 0,4 °C acima da rua", esperado: "grave, diferença 0,4" }, async () => {
    const r = (await painel("select nivel, diferenca, status from refugio_painel where id = 'refugio-001'"))[0];
    return { ok: r.nivel === "grave" && Number(r.diferenca) === 0.4, obs: `${r.nivel}, diferença ${r.diferenca}` };
  });
  await s.caso({ grupo: G7, rn: "RN17", descricao: "Refúgios: com falha de sensor não há nível, mas a última leitura válida vem à parte (24 °C)", esperado: "nível nulo, valida_temperatura_c 24" }, async () => {
    const r = (await painel("select nivel, status, temperatura_c, valida_temperatura_c from refugio_painel where id = 'refugio-004'"))[0];
    return { ok: r.nivel === null && r.status === "falha_sensor" && r.temperatura_c === null && Number(r.valida_temperatura_c) === 24, obs: `nível ${r.nivel}, válida ${r.valida_temperatura_c}` };
  });
  await s.caso({ grupo: G7, rn: "RF011", descricao: "Refúgios: o refúgio sem dispositivo aparece, sem dispositivo_id, como sem comunicação", esperado: "dispositivo_id nulo, sem_comunicacao" }, async () => {
    const r = (await painel("select dispositivo_id, status, desatualizada from refugio_painel where id = 'refugio-006'"))[0];
    return { ok: r.dispositivo_id === null && r.status === "sem_comunicacao" && r.desatualizada === true, obs: `${r.dispositivo_id}, ${r.status}` };
  });
  await s.caso({ grupo: G7, rn: "Modelo (refugio)", descricao: "Refúgios: o detalhe traz endereço, responsável e comodidades (só o dashboard)", esperado: "campos preenchidos em refugio-001" }, async () => {
    const r = (await painel("select endereco, responsavel, comodidades from refugio_painel where id = 'refugio-001'"))[0];
    return { ok: r.endereco === "Praça do Carmo, s/n" && r.responsavel === "Equipe de gestão ambiental" && r.comodidades.length === 2, obs: `${r.endereco}; ${r.responsavel}; ${r.comodidades}` };
  });
  await s.caso({ grupo: G7, rn: "RF016, RN10", descricao: "Histórico: as 4 leituras de refugio-004, em ordem cronológica", esperado: "4 linhas, em ordem" }, async () => {
    const r = await painel("select coletada_em, estado_operacional from historico_refugio where refugio_id = 'refugio-004' order by coletada_em");
    const ordem = r.every((x, i) => i === 0 || r[i - 1].coletada_em <= x.coletada_em);
    return { ok: r.length === 4 && ordem, obs: `${r.length} linhas, ordem ${ordem ? "certa" : "errada"}` };
  });
  await s.caso({ grupo: G7, rn: "RF016", descricao: "Histórico: o filtro de período (últimos 150 s) devolve só as 2 leituras mais recentes", esperado: "2 linhas" }, async () => {
    const r = await painel("select * from historico_refugio where refugio_id = 'refugio-004' and coletada_em >= now() - interval '150 seconds'");
    return { ok: r.length === 2, obs: `${r.length} linhas` };
  });
  await s.caso({ grupo: G7, rn: "RN08, RN09", descricao: "Histórico: a falha de sensor vem com temperatura e umidade nulas (lacuna no gráfico)", esperado: "3 falhas, todas nulas" }, async () => {
    const r = await painel("select * from historico_refugio where refugio_id = 'refugio-004' and estado_operacional = 'falha_sensor'");
    return { ok: r.length === 3 && r.every((x) => x.temperatura_c === null && x.umidade_pct === null), obs: `${r.length} falhas` };
  });
  await s.caso({ grupo: G7, rn: "RN10", descricao: "Histórico: o filtro por refúgio não mistura as leituras de outro", esperado: "só leituras do RC-01 em refugio-001" }, async () => {
    const r = await painel("select distinct dispositivo_id from historico_refugio where refugio_id = 'refugio-001'");
    return { ok: r.length === 1 && r[0].dispositivo_id === "RC-01", obs: r.map((x) => x.dispositivo_id).join(",") };
  });
  await s.conta(G7, "RF018", "Dispositivos: dispositivo_painel devolve os 5 dispositivos", "select * from dispositivo_painel", 5, "authenticated", A);
  await s.caso({ grupo: G7, rn: "RF018, RF019", descricao: "Dispositivos: sinal, problema, manutenção e bateria baixa de cada um", esperado: "RC-01 Bom; RC-02 Regular e bateria baixa; RC-03 Fraco e problema; RC-04 Sem sinal e problema; RC-05 em manutenção sem problema" }, async () => {
    const r = Object.fromEntries((await painel("select id, sinal, com_problema, em_manutencao, bateria_baixa from dispositivo_painel")).map((x) => [x.id, x]));
    const ok = r["RC-01"].sinal === "Bom" && !r["RC-01"].com_problema && r["RC-02"].sinal === "Regular" && r["RC-02"].bateria_baixa && !r["RC-02"].com_problema
      && r["RC-03"].sinal === "Fraco" && r["RC-03"].com_problema && r["RC-04"].sinal === "Sem sinal" && r["RC-04"].com_problema
      && r["RC-05"].em_manutencao && !r["RC-05"].com_problema && !r["RC-01"].bateria_baixa;
    return { ok, obs: Object.values(r).map((x) => `${x.id}:${x.sinal}${x.com_problema ? "+problema" : ""}${x.em_manutencao ? "+manutenção" : ""}${x.bateria_baixa ? "+bateria" : ""}`).join(" ") };
  });
  await s.caso({ grupo: G7, rn: "RN08", descricao: "Dispositivos: a falha atual de RC-04 começou na primeira leitura da sequência (200 s atrás)", esperado: "falha_desde = 200 s atrás" }, async () => {
    const r = (await painel("select (falha_desde = now() - interval '200 seconds') as certo, falha_desde from dispositivo_painel where id = 'RC-04'"))[0];
    return { ok: r.certo === true, obs: String(r.falha_desde) };
  });
  await s.caso({ grupo: G7, rn: "RF019", descricao: "Dispositivos: falha_desde só existe quando o status é falha de sensor", esperado: "nulo em RC-01 e RC-03" }, async () => {
    const r = await painel("select id, falha_desde from dispositivo_painel where id in ('RC-01','RC-03')");
    return { ok: r.every((x) => x.falha_desde === null), obs: "nulo nos dois" };
  });
  await s.caso({ grupo: G7, rn: "RF019", descricao: "Dispositivos: o chamado aberto aparece (RC-02 → #1) e o encerrado não (RC-01)", esperado: "RC-02 = 1; RC-01 nulo" }, async () => {
    const r = Object.fromEntries((await painel("select id, chamado_aberto_id from dispositivo_painel")).map((x) => [x.id, x.chamado_aberto_id]));
    return { ok: r["RC-02"] === 1 && r["RC-01"] === null, obs: `RC-02=${r["RC-02"]}, RC-01=${r["RC-01"]}` };
  });
  await s.conta(G7, "RF019", "Manutenção: manutencao_painel devolve só os 4 chamados abertos (o encerrado não)", "select * from manutencao_painel", 4, "authenticated", A);
  await s.caso({ grupo: G7, rn: "RF019, RN17", descricao: "Manutenção: prioridade (alta, média ou baixa) de cada chamado", esperado: "#1 media; #2 alta; #3 alta; #4 baixa" }, async () => {
    const r = Object.fromEntries((await painel("select chamado_id, prioridade from manutencao_painel")).map((x) => [x.chamado_id, x.prioridade]));
    return { ok: r[1] === "media" && r[2] === "alta" && r[3] === "alta" && r[4] === "baixa", obs: `#1 ${r[1]}; #2 ${r[2]}; #3 ${r[3]}; #4 ${r[4]}` };
  });
  await s.caso({ grupo: G7, rn: "RF019", descricao: "Manutenção: situação de cada chamado", esperado: "#1 Em andamento; #2 Aberto, sem responsável; #3 Em andamento; #4 Em manutenção" }, async () => {
    const r = Object.fromEntries((await painel("select chamado_id, situacao from manutencao_painel")).map((x) => [x.chamado_id, x.situacao]));
    return { ok: r[1] === "Em andamento" && r[2] === "Aberto, sem responsável" && r[3] === "Em andamento" && r[4] === "Em manutenção", obs: `#1 ${r[1]}; #2 ${r[2]}; #3 ${r[3]}; #4 ${r[4]}` };
  });
  await s.caso({ grupo: G7, rn: "RF019", descricao: "Manutenção: só o chamado com prazo de ontem está atrasado", esperado: "#1 atrasado; os outros não" }, async () => {
    const r = Object.fromEntries((await painel("select chamado_id, atrasado from manutencao_painel")).map((x) => [x.chamado_id, x.atrasado]));
    return { ok: r[1] === true && !r[2] && !r[3] && !r[4], obs: `#1 ${r[1]}; #2 ${r[2]}; #3 ${r[3]}; #4 ${r[4]}` };
  });
  await s.caso({ grupo: G7, rn: "RN21", descricao: "Nenhuma visão do dashboard tem coluna de chave", esperado: "nenhuma coluna com 'chave'" }, async () => {
    const r = await s.linhas("select table_name, column_name from information_schema.columns where table_schema = 'public' and table_name in ('refugio_painel','historico_refugio','dispositivo_painel','manutencao_painel','refugio_publico') and column_name like '%chave%'");
    return { ok: r.length === 0, obs: r.length ? r.map((x) => `${x.table_name}.${x.column_name}`).join(", ") : "nenhuma" };
  });
  for (const [v, n] of [["refugio_painel", 6], ["dispositivo_painel", 5], ["manutencao_painel", 4], ["historico_refugio", 8]])
    await s.conta(G7, "RN12", `A consulta (Willy) lê a visão ${v}`, `select * from ${v}`, n, "authenticated", C);

  // =========================================================================================================
  const G8 = "Permissões: o app (anon)";
  for (const t of ["refugio", "dispositivo", "leitura", "chamado", "usuario", "credencial_dispositivo", "registro_acesso", "configuracao"])
    await s.recusa(G8, "RN21", `O app NÃO lê a tabela ${t}`, `select * from ${t}`, "42501", "anon");
  for (const v of ["refugio_painel", "historico_refugio", "dispositivo_painel", "manutencao_painel", "ultima_leitura", "ultima_leitura_valida", "dispositivo_status"])
    await s.recusa(G8, "RN21", `O app NÃO lê a visão ${v}`, `select * from ${v}`, "42501", "anon");
  await s.recusa(G8, "RN18, CR02", "O app NÃO insere refúgio", refugio({ bairro_id: "1" }), "42501", "anon");
  await s.recusa(G8, "RN18, CR02", "O app NÃO insere leitura", leitura(), "42501", "anon");
  await s.recusa(G8, "RN18, CR02", "O app NÃO insere chamado", chamado(), "42501", "anon");
  await s.recusa(G8, "RN18, CR02", "O app NÃO insere usuário", usuario(), "42501", "anon");
  await s.recusa(G8, "RN18, CR02", "O app NÃO atualiza refúgio", "update refugio set nome = 'x'", "42501", "anon");
  await s.recusa(G8, "RN18, CR02", "O app NÃO apaga refúgio", "delete from refugio", "42501", "anon");
  await s.recusa(G8, "RN18, CR02", "O app NÃO atualiza a visão pública (a visão não aceita escrita)", "update refugio_publico set nome = 'x'", "55000", "anon");
  await s.recusa(G8, "RN18, CR02", "O app NÃO escreve em bairro", "insert into bairro (nome, latitude_centro, longitude_centro) values ('X', 0, 0)", "42501", "anon");
  await s.recusa(G8, "RN21", "O app NÃO executa gerar_chave_dispositivo", "select gerar_chave_dispositivo('RC-01')", "42501", "anon");
  await s.recusa(G8, "RN21", "O app NÃO executa revogar_chave_dispositivo", "select revogar_chave_dispositivo('RC-01')", "42501", "anon");
  await s.recusa(G8, "RN12", "O app NÃO executa perfil_atual", "select perfil_atual()", "42501", "anon");

  // =========================================================================================================
  const G9 = "Permissões: consulta (Willy) e administração (Alice)";
  for (const t of ["refugio", "dispositivo", "leitura", "chamado"])
    await s.conta(G9, "RN12", `A consulta lê a tabela ${t}`, `select * from ${t}`, { refugio: 6, dispositivo: 5, leitura: 8, chamado: 5 }[t], "authenticated", C);
  await s.recusa(G9, "RN12", "A consulta NÃO insere refúgio", refugio(), "42501", "authenticated", C);
  await s.caso({ grupo: G9, rn: "RN12", descricao: "A consulta NÃO atualiza dispositivo (a política filtra: 0 linhas)", esperado: "0 linhas atualizadas" }, async () => {
    const n = await s.como("authenticated", C, async () => (await client.query("update dispositivo set nome = 'x'")).rowCount);
    return { ok: n === 0, obs: `${n} linhas` };
  });
  await s.recusa(G9, "RN12", "A consulta NÃO insere chamado", chamado(), "42501", "authenticated", C);
  await s.recusa(G9, "RN10, RN16", "A consulta NÃO altera uma leitura", "update leitura set temperatura_c = 1", "42501", "authenticated", C);
  await s.recusa(G9, "RN12", "A consulta NÃO apaga nada", "delete from refugio", "42501", "authenticated", C);
  await s.conta(G9, "RN21", "A consulta NÃO lê a credencial (a política devolve 0 linhas)", "select dispositivo_id, chave_final from credencial_dispositivo", 0, "authenticated", C);
  await s.recusa(G9, "RN21", "A consulta NÃO lê o chave_hash (permissão por coluna)", "select chave_hash from credencial_dispositivo", "42501", "authenticated", C);
  await s.conta(G9, "RNF05", "A consulta NÃO lê o registro de acessos", "select * from registro_acesso", 0, "authenticated", C);
  await s.conta(G9, "RN12", "A consulta lê só a PRÓPRIA linha de usuário", "select * from usuario", 1, "authenticated", C);
  await s.aceita(G9, "RN12", "A consulta muda o PRÓPRIO nome", `update usuario set nome = 'Willy M.' where auth_id = '${C}'`, "authenticated", C);
  await s.recusa(G9, "RN12", "A consulta NÃO muda o próprio perfil", `update usuario set perfil = 'administracao' where auth_id = '${C}'`, "42501", "authenticated", C);
  await s.recusa(G9, "RN12", "A consulta NÃO muda o próprio e-mail", `update usuario set email = 'outro@exemplo.invalid' where auth_id = '${C}'`, "42501", "authenticated", C);
  await s.recusa(G9, "RN12", "A consulta NÃO muda o próprio vínculo com o login (auth_id)", `update usuario set auth_id = null where auth_id = '${C}'`, "42501", "authenticated", C);
  await s.recusa(G9, "RN12", "A consulta NÃO desativa o próprio usuário", `update usuario set ativo = false where auth_id = '${C}'`, "42501", "authenticated", C);
  await s.caso({ grupo: G9, rn: "RN12", descricao: "A consulta NÃO muda a linha de outro usuário (a política filtra: 0 linhas)", esperado: "0 linhas atualizadas" }, async () => {
    const n = await s.como("authenticated", C, async () => (await client.query(`update usuario set nome = 'x' where auth_id = '${A}'`)).rowCount);
    return { ok: n === 0, obs: `${n} linhas` };
  });
  await s.recusa(G9, "RN12", "A consulta NÃO cadastra usuário", usuario(), "42501", "authenticated", C);
  await s.recusa(G9, "RN21", "A consulta NÃO gera chave de dispositivo", "select gerar_chave_dispositivo('RC-01')", "42501", "authenticated", C);
  await s.recusa(G9, "RN21", "A consulta NÃO revoga chave de dispositivo", "select revogar_chave_dispositivo('RC-01')", "42501", "authenticated", C);
  await s.aceita(G9, "RF011", "A administração insere refúgio", refugio(), "authenticated", A);
  await s.aceita(G9, "RF011", "A administração insere dispositivo", dispositivo(), "authenticated", A);
  await s.aceita(G9, "RF019", "A administração abre chamado", chamado(), "authenticated", A);
  await s.aceita(G9, "RF019", "A administração encerra chamado", "update chamado set encerrado_em = now() where id = 2", "authenticated", A);
  await s.aceita(G9, "RF011", "A administração atualiza refúgio", "update refugio set responsavel = 'Setor X' where id = 'refugio-001'", "authenticated", A);
  await s.aceita(G9, "RN12", "A administração cadastra usuário (quem cadastrou: ela mesma)", usuario({ cadastrado_por: "'usuario-001'" }), "authenticated", A);
  await s.aceita(G9, "RN12", "A administração muda o perfil de outro usuário", `update usuario set perfil = 'administracao' where auth_id = '${C}'`, "authenticated", A);
  await s.aceita(G9, "RN12", "A administração corrige o nome de outra administração", `update usuario set nome = 'Nome certo' where auth_id = '${I}'`, "authenticated", A);
  await s.recusa(G9, "RN12", "A administração NÃO rebaixa outra administração", `update usuario set perfil = 'consulta' where auth_id = '${I}'`, "42501", "authenticated", A);
  await s.recusa(G9, "RN12", "A administração NÃO muda o e-mail de outra administração", `update usuario set email = 'outro@exemplo.invalid' where auth_id = '${I}'`, "42501", "authenticated", A);
  await s.recusa(G9, "RN12", "Conta de consulta não pode ser a geral", usuario({ geral: "true" }), "23514");
  await s.caso({ grupo: G9, rn: "RN12", descricao: "Só existe uma administração geral", esperado: "recusa a segunda" }, async () => {
    await client.query("update usuario set geral = false where geral");
    await client.query(`update usuario set geral = true where auth_id = '${A}'`);
    const e = await s.tentar(`update usuario set geral = true where auth_id = '${I}'`);
    if (e?.constraint) s.violadas.add(e.constraint);
    return { ok: e?.code === "23505", obs: e ? `recusou [${e.constraint}]` : "aceitou (devia recusar)" };
  });
  const LIDO = (u, c = "(select min(id) from chamado)") => `insert into alerta_lido (usuario_id, chamado_id) values ('${u}', ${c})`;
  await s.recusa(G9, "RF019", "Alerta lido de chamado que não existe", LIDO("usuario-002", "999999"), "23503");
  await s.recusa(G9, "RF019", "Alerta lido de usuário que não existe", LIDO("usuario-999"), "23503");
  await s.caso({ grupo: G9, rn: "RF019", descricao: "O mesmo alerta não é marcado duas vezes pela mesma pessoa", esperado: "recusa a segunda" }, async () => {
    await client.query(LIDO("usuario-001"));
    const e = await s.tentar(LIDO("usuario-001"));
    if (e?.constraint) s.violadas.add(e.constraint);
    return { ok: e?.code === "23505", obs: e ? `recusou [${e.constraint}]` : "aceitou (devia recusar)" };
  });
  await s.aceita(G9, "RN12", "A consulta marca o próprio alerta como lido", LIDO("usuario-002"), "authenticated", C);
  await s.recusa(G9, "RN12", "Ninguém marca alerta em nome de outra pessoa", LIDO("usuario-001"), "42501", "authenticated", C);
  await s.recusa(G9, "RN12", "O usuário INATIVO não marca alerta", LIDO("usuario-003"), "42501", "authenticated", I);
  await s.recusa(G9, "RN12", "O app (anon) não lê as marcações", "select * from alerta_lido", "42501", "anon");
  await s.caso({ grupo: G9, rn: "RN12", descricao: "Cada pessoa só vê as próprias marcações", esperado: "só a dela" }, async () => {
    await client.query(LIDO("usuario-001"));
    await client.query(LIDO("usuario-002"));
    const r = await s.como("authenticated", C, () => s.linhas("select usuario_id from alerta_lido"));
    return { ok: r.length === 1 && r[0].usuario_id === "usuario-002", obs: `${r.length} linha(s)` };
  });
  const MARCAR = (id) => `update usuario set geral = true where auth_id = '${id}'`;
  await s.recusa(G9, "RN12", "A administração NÃO se torna geral", MARCAR(A), "42501", "authenticated", A);
  await s.recusa(G9, "RN12", "A consulta NÃO se torna geral", MARCAR(C), "42501", "authenticated", C);
  await s.recusa(G9, "RN12", "A administração NÃO cadastra conta já geral", usuario({ perfil: "'administracao'", geral: "true" }), "42501", "authenticated", A);
  await s.caso({ grupo: G9, rn: "RN12", descricao: "A administração geral rebaixa outra, mas não a própria conta", esperado: "rebaixa a outra; recusa a própria" }, async () => {
    await client.query("update usuario set geral = false where geral");
    await client.query(MARCAR(A));
    const r = await s.como("authenticated", A, async () => ({
      outra: await s.tentar(`update usuario set perfil = 'consulta' where auth_id = '${I}'`),
      propria: await s.tentar(`update usuario set email = 'novo@exemplo.invalid' where auth_id = '${A}'`),
    }));
    return { ok: !r.outra && r.propria?.code === "42501", obs: `outra: ${r.outra ? nomeDoCodigo(r.outra.code) : "aceitou"}; própria: ${r.propria ? nomeDoCodigo(r.propria.code) : "aceitou"}` };
  });
  await s.conta(G9, "RN12", "A administração lê todos os usuários", "select * from usuario", 3, "authenticated", A);
  await s.conta(G9, "RNF05", "A administração lê o registro de acessos", "select * from registro_acesso", 0, "authenticated", A);
  await s.conta(G9, "RN21", "A administração lê a credencial SEM o hash (chave_final, datas)", "select dispositivo_id, chave_final, criada_em, revogada_em from credencial_dispositivo", 1, "authenticated", A);
  await s.recusa(G9, "RN21", "A administração NÃO lê o chave_hash", "select chave_hash from credencial_dispositivo", "42501", "authenticated", A);
  await s.recusa(G9, "RN21", "A administração NÃO grava credencial direto (só pela função)", "insert into credencial_dispositivo (dispositivo_id, chave_hash) values ('RC-02', 'h')", "42501", "authenticated", A);
  await s.recusa(G9, "RN10, RN16", "A administração NÃO altera uma leitura (o histórico não é reescrito)", "update leitura set temperatura_c = 1", "42501", "authenticated", A);
  await s.recusa(G9, "RN10, RN16", "A administração NÃO apaga uma leitura", "delete from leitura", "42501", "authenticated", A);
  await s.recusa(G9, "RN12", "A administração NÃO apaga refúgio", "delete from refugio", "42501", "authenticated", A);
  await s.recusa(G9, "RN07", "A administração NÃO cria um segundo dispositivo no mesmo refúgio (as restrições valem para ela também)", dispositivo({ refugio_id: "'refugio-001'" }), "23505", "authenticated", A);
  await s.recusa(G9, "RN29", "A administração NÃO cadastra refúgio fora de Santo André", refugio({ latitude: "-10" }), "23514", "authenticated", A);
  await s.recusa(G9, "RN12", "A administração NÃO lê a configuração", "select * from configuracao", "42501", "authenticated", A);

  // =========================================================================================================
  const G10 = "Permissões: conta sem cadastro e usuário inativo";
  for (const [rotulo, sub] of [["Conta SEM cadastro (login criado, sem linha em usuario)", N], ["Usuário INATIVO (mesmo sendo administrador)", I]]) {
    for (const t of ["refugio", "dispositivo", "leitura", "chamado", "usuario", "registro_acesso"])
      await s.conta(G10, "RN12", `${rotulo}: lê 0 linhas de ${t}`, `select * from ${t}`, 0, "authenticated", sub);
    await s.conta(G10, "RN21", `${rotulo}: lê 0 linhas da credencial`, "select dispositivo_id, chave_final from credencial_dispositivo", 0, "authenticated", sub);
    for (const v of ["refugio_painel", "historico_refugio", "dispositivo_painel", "manutencao_painel"])
      await s.conta(G10, "RN12", `${rotulo}: lê 0 linhas da visão ${v}`, `select * from ${v}`, 0, "authenticated", sub);
    for (const v of ["ultima_leitura", "ultima_leitura_valida", "dispositivo_status"])
      await s.recusa(G10, "RN12", `${rotulo}: NÃO lê a visão de apoio ${v}`, `select * from ${v}`, "42501", "authenticated", sub);
    await s.conta(G10, "RN18", `${rotulo}: lê só a visão pública (dado público)`, "select * from refugio_publico", 6, "authenticated", sub);
    await s.recusa(G10, "RN12", `${rotulo}: NÃO insere refúgio`, refugio(), "42501", "authenticated", sub);
    await s.recusa(G10, "RN12", `${rotulo}: NÃO insere chamado`, chamado(), "42501", "authenticated", sub);
    await s.recusa(G10, "RN12", `${rotulo}: NÃO cadastra usuário`, usuario(), "42501", "authenticated", sub);
    await s.recusa(G10, "RN21", `${rotulo}: NÃO gera chave de dispositivo`, "select gerar_chave_dispositivo('RC-01')", "42501", "authenticated", sub);
  }

  // =========================================================================================================
  const G11 = "Chave do dispositivo";
  const gerar = async (id = "RC-02") => s.como("authenticated", A, async () => (await client.query("select gerar_chave_dispositivo($1) as c", [id])).rows[0].c);
  const cred = async (id = "RC-02") => (await s.linhas("select chave_hash, chave_final, criada_em, revogada_em from credencial_dispositivo where dispositivo_id = $1", [id]))[0];
  await s.caso({ grupo: G11, rn: "RF012", descricao: "gerar_chave_dispositivo devolve a chave: 64 caracteres hexadecimais", esperado: "64 hex" }, async () => {
    const k = await gerar();
    return { ok: /^[0-9a-f]{64}$/.test(k), obs: `${k.length} caracteres` };
  });
  await s.caso({ grupo: G11, rn: "RN21, RNF05", descricao: "No banco fica SÓ o hash: o hash (64 hex) confere com o SHA-256 da chave, e a chave não está em nenhuma coluna", esperado: "hash = sha256(chave); chave ausente" }, async () => {
    const k = await gerar();
    const c = await cred();
    const h = (await s.linhas("select encode(sha256(convert_to($1, 'UTF8')), 'hex') as h", [k]))[0].h;
    const achada = JSON.stringify(c).includes(k);
    return { ok: c.chave_hash === h && /^[0-9a-f]{64}$/.test(c.chave_hash) && !achada, obs: `hash confere=${c.chave_hash === h}; chave na linha=${achada}` };
  });
  await s.caso({ grupo: G11, rn: "RN21", descricao: "O chave_final vem do HASH (4 primeiros caracteres), não da chave", esperado: "chave_final = início do hash em maiúsculas" }, async () => {
    await gerar();
    const c = await cred();
    return { ok: c.chave_final === c.chave_hash.slice(0, 4).toUpperCase(), obs: `${c.chave_final} de ${c.chave_hash.slice(0, 8)}…` };
  });
  await s.caso({ grupo: G11, rn: "RN21", descricao: "O chave_final é coluna gerada pelo banco, calculada só do chave_hash", esperado: "ALWAYS, expressão com chave_hash" }, async () => {
    const r = (await s.linhas("select is_generated, generation_expression from information_schema.columns where table_name = 'credencial_dispositivo' and column_name = 'chave_final'"))[0];
    return { ok: r.is_generated === "ALWAYS" && /chave_hash/.test(r.generation_expression), obs: `${r.is_generated}: ${r.generation_expression}` };
  });
  await s.caso({ grupo: G11, rn: "RF012", descricao: "Rotacionar gera outra chave e troca o hash (a antiga deixa de valer)", esperado: "chave e hash diferentes" }, async () => {
    const k1 = await gerar();
    const h1 = (await cred()).chave_hash;
    const k2 = await gerar();
    const h2 = (await cred()).chave_hash;
    return { ok: k1 !== k2 && h1 !== h2, obs: `chave diferente=${k1 !== k2}; hash diferente=${h1 !== h2}` };
  });
  await s.caso({ grupo: G11, rn: "RF012", descricao: "Revogar preenche revogada_em", esperado: "revogada_em preenchido" }, async () => {
    await gerar();
    await s.como("authenticated", A, () => client.query("select revogar_chave_dispositivo('RC-02')"));
    const c = await cred();
    return { ok: c.revogada_em !== null, obs: String(c.revogada_em) };
  });
  await s.caso({ grupo: G11, rn: "RF012", descricao: "Gerar de novo depois de revogar limpa a revogação", esperado: "revogada_em nulo" }, async () => {
    await gerar();
    await s.como("authenticated", A, () => client.query("select revogar_chave_dispositivo('RC-02')"));
    await gerar();
    const c = await cred();
    return { ok: c.revogada_em === null, obs: String(c.revogada_em) };
  });
  await s.recusa(G11, "RF012", "Gerar chave de um dispositivo que não existe", "select gerar_chave_dispositivo('RC-77')", "P0002", "authenticated", A);
  await s.caso({ grupo: G11, rn: "RF011, RF012", descricao: "Cadastro completo pela administração: refúgio, dispositivo e chave, na ordem", esperado: "credencial criada para o novo dispositivo" }, async () => {
    const r = await s.como("authenticated", A, async () => {
      await client.query(`${refugio({ id: "'refugio-060'" })}`);
      await client.query(dispositivo({ id: "'RC-60'", refugio_id: "'refugio-060'" }));
      return (await client.query("select gerar_chave_dispositivo('RC-60') as c")).rows[0].c;
    });
    const c = await cred("RC-60");
    return { ok: /^[0-9a-f]{64}$/.test(r) && !!c, obs: `chave de ${r.length} caracteres; credencial ${c ? "criada" : "ausente"}` };
  });

  // =========================================================================================================
  const G12 = "Servidor (service_role, a rotina do MQTT)";
  await s.aceita(G12, "RF009, RF017", "O servidor insere uma leitura", leitura(), "service_role");
  await s.aceita(G12, "RF019", "O servidor abre um chamado automático", chamado(), "service_role");
  await s.aceita(G12, "RNF05", "O servidor registra um acesso", "insert into registro_acesso (ip, resultado) values ('10.0.0.1', 'falha')", "service_role");
  await s.conta(G12, "RN21", "O servidor lê o hash para conferir a chave do dispositivo", "select chave_hash from credencial_dispositivo", 1, "service_role");
  await s.recusa(G12, "RN18", "As restrições valem para o servidor também (leitura fora da faixa)", leitura({ temperatura_c: "99" }), "23514", "service_role");

  // =========================================================================================================
  const G14 = "Cadastro atômico do refúgio com o dispositivo (cadastrar_refugio)";
  const contar = async (tabela) => Number((await s.linhas(`select count(*) n from ${tabela}`))[0].n);
  const CAD = (o = {}) => {
    const p = { nome: "'Praça Nova'", bairro: "'Centro'", lat: "-23.65", cod: "'RC-61'", intervalo: "60", ...o };
    return `select cadastrar_refugio(${p.nome}, 'aberto', ${p.bairro}, 'Rua X, 1', ${p.lat}, -46.53, true, null, null, null, 'Equipe de gestão ambiental', ${p.cod}, 'Poste', 'ativo', ${p.intervalo}, '1.0.2', '2027-01-31')`;
  };
  const cadastro = async (sql, sub) => {
    const antes = { r: await contar("refugio"), d: await contar("dispositivo") };
    const e = await s.como("authenticated", sub, () => s.tentar(sql));
    return { e, antes, depois: { r: await contar("refugio"), d: await contar("dispositivo") } };
  };
  await s.caso({ grupo: G14, rn: "RF011, RF012", descricao: "A administração cadastra o refúgio e o dispositivo juntos, e a função devolve o id do refúgio", esperado: "+1 refúgio e +1 dispositivo" }, async () => {
    const antes = { r: await contar("refugio"), d: await contar("dispositivo") };
    const id = await s.como("authenticated", A, async () => (await client.query(CAD())).rows[0].cadastrar_refugio);
    const r = await contar("refugio"), d = await contar("dispositivo");
    return { ok: /^refugio-\d{3}$/.test(id) && r === antes.r + 1 && d === antes.d + 1, obs: `${id}; refúgios ${antes.r}→${r}, dispositivos ${antes.d}→${d}` };
  });
  await s.caso({ grupo: G14, rn: "RN07", descricao: "Código de dispositivo repetido: o banco recusa e NENHUM refúgio órfão fica (review do !119)", esperado: "23505 e refúgios e dispositivos como antes" }, async () => {
    const x = await cadastro(CAD({ cod: "'RC-01'" }), A);
    return { ok: x.e?.code === "23505" && x.depois.r === x.antes.r && x.depois.d === x.antes.d, obs: `${x.e ? nomeDoCodigo(x.e.code) : "aceitou"}; refúgios ${x.antes.r}→${x.depois.r}, dispositivos ${x.antes.d}→${x.depois.d}` };
  });
  await s.caso({ grupo: G14, rn: "RN29", descricao: "Latitude fora de Santo André: recusa e não grava nada", esperado: "23514 e nada gravado" }, async () => {
    const x = await cadastro(CAD({ lat: "-23.90" }), A);
    return { ok: x.e?.code === "23514" && x.depois.r === x.antes.r && x.depois.d === x.antes.d, obs: `${x.e ? nomeDoCodigo(x.e.code) : "aceitou"}; refúgios ${x.antes.r}→${x.depois.r}` };
  });
  await s.caso({ grupo: G14, rn: "RN24", descricao: "Intervalo de envio abaixo de 30 s no dispositivo: o refúgio já inserido é desfeito junto", esperado: "23514 e nenhum refúgio novo" }, async () => {
    const x = await cadastro(CAD({ intervalo: "10" }), A);
    return { ok: x.e?.code === "23514" && x.depois.r === x.antes.r && x.depois.d === x.antes.d, obs: `${x.e ? nomeDoCodigo(x.e.code) : "aceitou"}; refúgios ${x.antes.r}→${x.depois.r}` };
  });
  await s.caso({ grupo: G14, rn: "RF011", descricao: "Bairro que não existe: recusa e não grava nada", esperado: "P0002 e nada gravado" }, async () => {
    const x = await cadastro(CAD({ bairro: "'Lugar Nenhum'" }), A);
    return { ok: x.e?.code === "P0002" && x.depois.r === x.antes.r && x.depois.d === x.antes.d, obs: `${x.e ? nomeDoCodigo(x.e.code) : "aceitou"}` };
  });
  await s.caso({ grupo: G14, rn: "RN12", descricao: "A consulta NÃO cadastra (a RLS vale, a função é SECURITY INVOKER)", esperado: "42501 e nada gravado" }, async () => {
    const x = await cadastro(CAD(), C);
    return { ok: x.e?.code === "42501" && x.depois.r === x.antes.r, obs: `${x.e ? nomeDoCodigo(x.e.code) : "aceitou"}` };
  });
  await s.recusa(G14, "RN12", "O app (anon) não executa cadastrar_refugio", CAD(), "42501", "anon");
  await s.caso({ grupo: G14, rn: "RN12", descricao: "O administrador INATIVO não cadastra", esperado: "42501 e nada gravado" }, async () => {
    const x = await cadastro(CAD(), I);
    return { ok: x.e?.code === "42501" && x.depois.r === x.antes.r, obs: `${x.e ? nomeDoCodigo(x.e.code) : "aceitou"}` };
  });

  // =========================================================================================================
  const EXCLUIR = (id) => `select excluir_refugio('${id}')`;
  await s.caso({ grupo: G14, rn: "RN12", descricao: "A administração exclui o refúgio que nunca teve leitura nem chamado, com o dispositivo", esperado: "refúgios e dispositivos como antes do cadastro" }, async () => {
    const antes = { r: await contar("refugio"), d: await contar("dispositivo") };
    const e = await s.como("authenticated", A, async () => {
      const id = (await client.query(CAD())).rows[0].cadastrar_refugio;
      return s.tentar(EXCLUIR(id));
    });
    const r = await contar("refugio"), d = await contar("dispositivo");
    return { ok: !e && r === antes.r && d === antes.d, obs: `${e ? nomeDoCodigo(e.code) : "excluiu"}; refúgios ${antes.r}→${r}, dispositivos ${antes.d}→${d}` };
  });
  await s.recusa(G14, "RF017", "Refúgio com histórico não é excluído", EXCLUIR("refugio-001"), "23503", "authenticated", A);
  await s.recusa(G14, "RN12", "A consulta não exclui refúgio", EXCLUIR("refugio-001"), "42501", "authenticated", C);
  await s.recusa(G14, "RN12", "O administrador INATIVO não exclui refúgio", EXCLUIR("refugio-001"), "42501", "authenticated", I);
  await s.recusa(G14, "RN12", "O app (anon) não executa excluir_refugio", EXCLUIR("refugio-001"), "42501", "anon");
  await s.recusa(G14, "RN12", "Refúgio que não existe", EXCLUIR("refugio-999"), "P0002", "authenticated", A);

  const G15 = "Ingestão do dispositivo (registrar_leitura, chamada só pelo servidor)";
  const chamar = (sql, params, papel = "service_role", sub = null) =>
    s.como(papel, sub, async () => {
      await client.query("savepoint ch");
      try {
        const v = (await client.query(sql, params)).rows[0];
        await client.query("release savepoint ch");
        return { v };
      } catch (e) {
        await client.query("rollback to savepoint ch; release savepoint ch"); // o erro não derruba o caso, que continua conferindo
        return { e };
      }
    });
  const REG = "select registrar_leitura($1, $2, $3::timestamptz, $4, $5, $6) as r";
  // o now() do banco fica parado durante a transação (que dura minutos), então os instantes saem dele, não do relógio do Node
  const agoraDoBanco = Date.parse((await s.linhas("select now()::timestamptz as n"))[0].n);
  const instante = (seg) => new Date(agoraDoBanco + seg * 1000).toISOString();
  const chaveNova = async (id = "RC-02") => gerar(id);

  await s.caso({ grupo: G15, rn: "RF009, RF012, RF013", descricao: "Chave certa: a leitura é gravada e a função responde 'registrada'", esperado: "registrada; +1 leitura" }, async () => {
    const k = await chaveNova();
    const antes = await contar("leitura");
    const r = await chamar(REG, ["RC-02", k, instante(-30), "em_operacao", 27.5, 55]);
    return { ok: r.v?.r === "registrada" && (await contar("leitura")) === antes + 1, obs: `${r.v?.r ?? nomeDoCodigo(r.e?.code)}; leituras ${antes}→${await contar("leitura")}` };
  });
  await s.caso({ grupo: G15, rn: "RN10, RN20", descricao: "O MESMO reenvio (mesmo dispositivo e mesma coleta) não duplica: 'duplicada'", esperado: "registrada, depois duplicada; +1 leitura só" }, async () => {
    const k = await chaveNova();
    const antes = await contar("leitura");
    const quando = instante(-45);
    const a = await chamar(REG, ["RC-02", k, quando, "em_operacao", 27.5, 55]);
    const b = await chamar(REG, ["RC-02", k, quando, "em_operacao", 27.5, 55]);
    return { ok: a.v?.r === "registrada" && b.v?.r === "duplicada" && (await contar("leitura")) === antes + 1, obs: `${a.v?.r}, ${b.v?.r}; leituras ${antes}→${await contar("leitura")}` };
  });
  await s.caso({ grupo: G15, rn: "RF012, RNF05", descricao: "Chave errada, dispositivo inexistente e chave vazia dão o MESMO erro (28000), sem revelar o que existe", esperado: "28000 e mesma mensagem nos três" }, async () => {
    await chaveNova();
    const lista = [await chamar(REG, ["RC-02", "x".repeat(64), instante(-60), "em_operacao", 27, 50]), await chamar(REG, ["RC-99", "x".repeat(64), instante(-60), "em_operacao", 27, 50]), await chamar(REG, ["RC-02", "", instante(-60), "em_operacao", 27, 50])];
    const msgs = new Set(lista.map((x) => x.e?.message));
    return { ok: lista.every((x) => x.e?.code === "28000") && msgs.size === 1, obs: lista.map((x) => nomeDoCodigo(x.e?.code)).join(", ") + `; mensagens iguais=${msgs.size === 1}` };
  });
  await s.caso({ grupo: G15, rn: "RF012", descricao: "Chave de OUTRO dispositivo não grava no dispositivo pedido (o dispositivo gravado é o autenticado)", esperado: "28000; nenhuma leitura" }, async () => {
    const k1 = await chaveNova("RC-01");
    const antes = await contar("leitura");
    const r = await chamar(REG, ["RC-03", k1, instante(-60), "em_operacao", 27, 50]);
    return { ok: r.e?.code === "28000" && (await contar("leitura")) === antes, obs: `${nomeDoCodigo(r.e?.code)}; leituras ${antes}→${await contar("leitura")}` };
  });
  await s.caso({ grupo: G15, rn: "RF012", descricao: "Chave REVOGADA para de valer na hora", esperado: "28000" }, async () => {
    const k = await chaveNova();
    await s.como("authenticated", A, () => client.query("select revogar_chave_dispositivo('RC-02')"));
    const r = await chamar(REG, ["RC-02", k, instante(-60), "em_operacao", 27, 50]);
    return { ok: r.e?.code === "28000", obs: nomeDoCodigo(r.e?.code) };
  });
  await s.caso({ grupo: G15, rn: "RF012", descricao: "Chave ROTACIONADA: a antiga deixa de valer e a nova vale", esperado: "antiga 28000; nova registrada" }, async () => {
    const k1 = await chaveNova();
    const k2 = await chaveNova();
    const a = await chamar(REG, ["RC-02", k1, instante(-60), "em_operacao", 27, 50]);
    const b = await chamar(REG, ["RC-02", k2, instante(-60), "em_operacao", 27, 50]);
    return { ok: a.e?.code === "28000" && b.v?.r === "registrada", obs: `antiga ${nomeDoCodigo(a.e?.code)}; nova ${b.v?.r}` };
  });
  await s.caso({ grupo: G15, rn: "RF012", descricao: "Dispositivo INATIVO não grava, mesmo com a chave certa", esperado: "28000" }, async () => {
    const k = await chaveNova();
    await client.query("update dispositivo set situacao = 'inativo' where id = 'RC-02'");
    const r = await chamar(REG, ["RC-02", k, instante(-60), "em_operacao", 27, 50]);
    return { ok: r.e?.code === "28000", obs: nomeDoCodigo(r.e?.code) };
  });
  await s.caso({ grupo: G15, rn: "RN19", descricao: "Dispositivo em manutenção ainda grava (continua enviando)", esperado: "registrada" }, async () => {
    const k = await chaveNova("RC-05");
    const r = await chamar(REG, ["RC-05", k, instante(-60), "em_operacao", 27, 50]);
    return { ok: r.v?.r === "registrada", obs: String(r.v?.r ?? nomeDoCodigo(r.e?.code)) };
  });
  await s.caso({ grupo: G15, rn: "RN20", descricao: "Coleta no futuro (mais de 5 minutos) é recusada; 4 minutos ainda passa (relógio levemente adiantado)", esperado: "22008 com +10 min; registrada com +4 min" }, async () => {
    const k = await chaveNova();
    const a = await chamar(REG, ["RC-02", k, instante(600), "em_operacao", 27, 50]);
    const b = await chamar(REG, ["RC-02", k, instante(240), "em_operacao", 27, 50]);
    return { ok: a.e?.code === "22008" && b.v?.r === "registrada", obs: `+10 min ${nomeDoCodigo(a.e?.code)}; +4 min ${b.v?.r}` };
  });
  await s.caso({ grupo: G15, rn: "RN20", descricao: "Coleta com mais de 7 dias é recusada (relógio errado); 6 dias passa (reenvio depois de uma queda longa)", esperado: "22008 com 8 dias; registrada com 6 dias" }, async () => {
    const k = await chaveNova();
    const a = await chamar(REG, ["RC-02", k, instante(-8 * 86400), "em_operacao", 27, 50]);
    const b = await chamar(REG, ["RC-02", k, instante(-6 * 86400), "em_operacao", 27, 50]);
    return { ok: a.e?.code === "22008" && b.v?.r === "registrada", obs: `8 dias ${nomeDoCodigo(a.e?.code)}; 6 dias ${b.v?.r}` };
  });
  await s.caso({ grupo: G15, rn: "RN08, RN09", descricao: "Falha de sensor com valores nulos é aceita (nunca vira medição)", esperado: "registrada" }, async () => {
    const k = await chaveNova();
    const r = await chamar(REG, ["RC-02", k, instante(-60), "falha_sensor", null, null]);
    return { ok: r.v?.r === "registrada", obs: String(r.v?.r ?? nomeDoCodigo(r.e?.code)) };
  });
  await s.caso({ grupo: G15, rn: "RN01, RN16", descricao: "As restrições da leitura valem: temperatura 99 °C, e em operação sem valor, são recusadas", esperado: "23514 nos dois" }, async () => {
    const k = await chaveNova();
    const a = await chamar(REG, ["RC-02", k, instante(-60), "em_operacao", 99, 50]);
    const b = await chamar(REG, ["RC-02", k, instante(-70), "em_operacao", null, null]);
    return { ok: a.e?.code === "23514" && b.e?.code === "23514", obs: `${nomeDoCodigo(a.e?.code)}; ${nomeDoCodigo(b.e?.code)}` };
  });
  await s.caso({ grupo: G15, rn: "RF013", descricao: "Estado operacional inválido é recusado", esperado: "23514" }, async () => {
    const k = await chaveNova();
    const r = await chamar(REG, ["RC-02", k, instante(-60), "ligado", 27, 50]);
    return { ok: r.e?.code === "23514", obs: nomeDoCodigo(r.e?.code) };
  });
  for (const [papel, sub, rotulo] of [["anon", null, "O app (anon)"], ["authenticated", A, "A administração logada"], ["authenticated", C, "A consulta logada"]]) {
    await s.caso({ grupo: G15, rn: "RN21, RNF05", descricao: `${rotulo} NÃO executa registrar_leitura nem chave_do_dispositivo_vale`, esperado: "42501 nas duas" }, async () => {
      const k = await chaveNova();
      const a = await chamar(REG, ["RC-02", k, instante(-60), "em_operacao", 27, 50], papel, sub);
      const b = await chamar("select chave_do_dispositivo_vale($1, $2) as r", ["RC-02", k], papel, sub);
      return { ok: a.e?.code === "42501" && b.e?.code === "42501", obs: `${nomeDoCodigo(a.e?.code)}; ${nomeDoCodigo(b.e?.code)}` };
    });
  }
  await s.caso({ grupo: G15, rn: "RN21", descricao: "chave_do_dispositivo_vale responde verdadeiro só para a chave certa", esperado: "true com a chave; false com outra" }, async () => {
    const k = await chaveNova();
    const a = await chamar("select chave_do_dispositivo_vale($1, $2) as r", ["RC-02", k]);
    const b = await chamar("select chave_do_dispositivo_vale($1, $2) as r", ["RC-02", k.slice(0, 63) + (k.endsWith("0") ? "1" : "0")]);
    return { ok: a.v?.r === true && b.v?.r === false, obs: `certa=${a.v?.r}; errada=${b.v?.r}` };
  });

  // =========================================================================================================
  const G16 = "Funções com privilégio de dono (SECURITY DEFINER)";
  await s.caso({ grupo: G16, rn: "RNF05", descricao: "TODA função SECURITY DEFINER do schema public tem search_path vazio (review do !119)", esperado: "nenhuma sem search_path vazio" }, async () => {
    const r = await s.linhas(`select p.proname from pg_proc p where p.pronamespace = 'public'::regnamespace and p.prosecdef and p.proname <> 'rls_auto_enable' -- esta é do próprio Supabase, não nossa
      and not exists (select 1 from unnest(coalesce(p.proconfig, '{}')) c where c = 'search_path=""')`);
    const todas = (await s.linhas(`select count(*) n from pg_proc where pronamespace = 'public'::regnamespace and prosecdef`))[0].n;
    return { ok: r.length === 0, obs: r.length ? `sem search_path vazio: ${r.map((x) => x.proname).join(", ")}` : `${todas} funções, todas com search_path vazio` };
  });
  await s.caso({ grupo: G16, rn: "RNF05", descricao: "A criação de usuário por dentro do schema auth foi removida (criar_usuario e criar_login_interno não existem)", esperado: "0 funções" }, async () => {
    const r = await s.linhas("select proname from pg_proc where pronamespace = 'public'::regnamespace and proname in ('criar_usuario', 'criar_login_interno')");
    return { ok: r.length === 0, obs: `${r.length} funções` };
  });

  // =========================================================================================================
  const G13 = "Cobertura: cada restrição do esquema foi violada por um caso";
  await s.caso({ grupo: G13, rn: "CR01", descricao: "Toda restrição (chave primária, UNIQUE, chave estrangeira e CHECK) do esquema aparece em um caso que a viola", esperado: "nenhuma restrição sem caso de violação" }, async () => {
    const todas = await s.linhas(`
      select conname as nome from pg_constraint where connamespace = 'public'::regnamespace and contype in ('p','u','f','c')
      union
      select c.relname from pg_index i join pg_class c on c.oid = i.indexrelid join pg_class t on t.oid = i.indrelid
       where t.relnamespace = 'public'::regnamespace and t.relkind = 'r' and i.indisunique and not i.indisprimary
         and not exists (select 1 from pg_constraint k where k.conindid = i.indexrelid)`);
    // as chaves primárias de colunas "generated always as identity" não aceitam id informado à mão: não dá para violá-las
    const SEM_COMO_VIOLAR = new Set(["bairro_pkey", "leitura_pkey", "registro_acesso_pkey"]);
    const sem = todas.map((r) => r.nome).filter((n) => !s.violadas.has(n) && !SEM_COMO_VIOLAR.has(n));
    return { ok: sem.length === 0, obs: sem.length ? `sem caso: ${sem.join(", ")}` : `${todas.length} restrições, ${s.violadas.size} violadas por casos (as ${SEM_COMO_VIOLAR.size} chaves de identidade automática ficam de fora)` };
  });

  // ---------------------------------------------------------------------------------------------------------------
  await client.query("rollback");
  const depois = (await client.query(FOTO)).rows[0];
  const igual = JSON.stringify(antes) === JSON.stringify(depois);
  s.registrar({
    grupo: "O teste não deixa nada no banco",
    rn: "—",
    descricao: "Linhas de todas as tabelas, sequências e o agora simulado voltam exatamente ao que eram antes do teste",
    esperado: "foto antes = foto depois",
    ok: igual,
    obs: igual ? `iguais (${antes.r} refúgios, ${antes.l} leituras, agora simulado ${antes.cfg ?? "desligado"})` : `diferentes: antes ${JSON.stringify(antes)} / depois ${JSON.stringify(depois)}`,
  });
} catch (e) {
  await client.query("rollback").catch(() => {});
  console.error(`FALHOU (a transação foi desfeita): ${e.code ? e.code + " " : ""}${mascarar(e.message)}`);
  process.exitCode = 1;
} finally {
  await client.end().catch(() => {});
}

const r = s.resumo();
for (const c of s.casos.filter((x) => !x.ok)) console.log(`FALHOU ${c.id} ${c.descricao} | esperado: ${c.esperado} | observado: ${c.obs}`);
console.log(`${r.ok} passaram, ${r.falhou} falharam, ${r.total} casos`);
if (gravarRelatorio && r.total > 0) {
  s.escreverLog(join(saida, "log-banco-restricoes-e-permissoes.txt"), "npm run testar");
  s.escreverMarkdown(join(saida, "casos-de-teste.md"), { introducao: INTRODUCAO, rodape: RODAPE });
  console.log("log e relatório gravados em document/outros/evidencias/banco/");
}
if (r.falhou) process.exitCode = 1;
