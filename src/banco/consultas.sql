-- Consultas do dashboard (card #158): uma visão por tela, para o dashboard ler por uma chamada só.
-- PostgreSQL PADRÃO. Roda depois de visoes.sql e antes de acesso.sql. Só leem: as escritas (cadastro, perfil) vão direto nas tabelas.
-- A lista de qual consulta atende qual tela está no README.md. O app usa a visão pública refugio_publico (visoes.sql).
--
-- Estas visões são do DASHBOARD: o acesso.sql libera só para quem está logado, e nunca para o app (anon).
-- Elas rodam com as permissões do dono e ignoram a RLS, então cada uma filtra por `perfil_atual() is not null`: só devolve linhas
-- a quem tem cadastro ativo em `usuario`. Uma conta criada no serviço de login, sem cadastro, lê zero linhas.
-- Nenhuma tem a credencial do dispositivo: a administração lê chave_final direto na tabela credencial_dispositivo (RN21).

begin;

-- Visão geral e Refúgios (RF015, RF018, RN02, RN05, RN11, RN17): o refúgio com o dispositivo, o status, o nível e a leitura.
-- Sem leitura atual (sem comunicação ou falha de sensor) o nível vem nulo; a última leitura válida vem à parte, marcada pela
-- tela como desatualizada (RN17). A "diferença" é a temperatura do refúgio menos a da rua, só com leitura atual.
create view refugio_painel as
select
  r.id,
  r.nome,
  r.tipo,
  b.nome as bairro,
  r.endereco,
  r.latitude,
  r.longitude,
  r.funcionamento_24h,
  r.dias_funcionamento,
  r.abre,
  r.fecha,
  r.responsavel,
  r.comodidades,
  d.id        as dispositivo_id,
  d.situacao  as dispositivo_situacao,
  coalesce(s.status, 'sem_comunicacao') as status,
  coalesce(s.desatualizada, true)       as desatualizada,
  s.coletada_em        as ultima_coleta_em,
  s.estado_operacional as ultima_estado,
  s.temperatura_c,
  s.umidade_pct,
  ul.temperatura_rua_c,
  case when s.status = 'online' then nivel_de(s.temperatura_c, s.umidade_pct) end as nivel,
  case when s.status = 'online' and ul.temperatura_rua_c is not null
       then round(s.temperatura_c - ul.temperatura_rua_c, 1) end as diferenca,
  v.coletada_em    as valida_coletada_em,
  v.temperatura_c  as valida_temperatura_c,
  v.umidade_pct    as valida_umidade_pct
from refugio r
join bairro b on b.id = r.bairro_id
left join dispositivo d          on d.refugio_id = r.id
left join dispositivo_status s   on s.dispositivo_id = d.id
left join ultima_leitura ul      on ul.dispositivo_id = d.id
left join ultima_leitura_valida v on v.dispositivo_id = d.id
where perfil_atual() is not null;

-- Histórico (RF016, RF017, RN08, RN09, RN10, RN16): as leituras de um refúgio. A tela filtra por refugio_id e pelo período
-- e ordena por coletada_em. Falha de sensor vem com temperatura e umidade nulas: é lacuna no gráfico, nunca medição.
create view historico_refugio as
select
  d.refugio_id,
  l.dispositivo_id,
  l.coletada_em,
  l.temperatura_c,
  l.umidade_pct,
  l.estado_operacional,
  l.temperatura_rua_c
from leitura l
join dispositivo d on d.id = l.dispositivo_id
where perfil_atual() is not null;

-- Dispositivos (RF012, RF018, RF019, RN11, RN21): status, bateria, sinal, firmware e o que está em destaque.
-- Os limites de bateria (abaixo de 20%) e de sinal (-67 e -75 dBm) são de apresentação, os mesmos dos protótipos.
create view dispositivo_painel as
select
  d.id,
  d.refugio_id,
  r.nome as refugio_nome,
  b.nome as bairro,
  d.nome,
  d.localizacao_descritiva,
  d.situacao,
  d.intervalo_envio_s,
  d.firmware,
  d.proxima_manutencao,
  d.bateria_pct,
  d.sinal_wifi_dbm,
  s.status,
  s.desatualizada,
  s.coletada_em        as ultima_coleta_em,
  s.estado_operacional as ultima_estado,
  (d.situacao = 'em_manutencao')                                  as em_manutencao,
  (s.status <> 'online' and d.situacao <> 'em_manutencao')         as com_problema,
  (d.bateria_pct is not null and d.bateria_pct < 20)               as bateria_baixa,
  case when d.sinal_wifi_dbm is null then 'Sem sinal'
       when d.sinal_wifi_dbm >= -67  then 'Bom'
       when d.sinal_wifi_dbm >= -75  then 'Regular'
       else 'Fraco' end                                            as sinal,
  -- quando começou a falha de sensor atual: a primeira leitura da sequência de falhas que chega até a mais recente (RN08)
  case when s.status = 'falha_sensor' then
    (select min(l.coletada_em) from leitura l
      where l.dispositivo_id = d.id
        and l.coletada_em > coalesce((select max(v.coletada_em) from leitura v
                                       where v.dispositivo_id = d.id and v.estado_operacional = 'em_operacao'),
                                     '-infinity'::timestamptz))
  end                                                              as falha_desde,
  (select c.id from chamado c
    where c.dispositivo_id = d.id and c.encerrado_em is null
    order by c.aberto_em desc limit 1)                             as chamado_aberto_id
from dispositivo d
join refugio r on r.id = d.refugio_id
join bairro b  on b.id = r.bairro_id
join dispositivo_status s on s.dispositivo_id = d.id
where perfil_atual() is not null;

-- Manutenção (RF019, RN17): os chamados abertos, com a prioridade e a situação calculadas.
-- Prioridade: alta se o dispositivo está sem comunicação ou com falha (e não em manutenção de propósito); média com bateria
-- baixa; baixa nos demais. A exportação em CSV da tela sai desta visão, que não tem chave (RN21).
create view manutencao_painel as
select
  c.id as chamado_id,
  c.componente,
  c.diagnostico,
  c.aberto_em,
  c.prazo,
  c.equipe,
  p.id as dispositivo_id,
  p.refugio_id,
  p.refugio_nome,
  p.bairro,
  p.status,
  p.em_manutencao,
  p.bateria_pct,
  p.bateria_baixa,
  case when p.com_problema then 'alta' when p.bateria_baixa then 'media' else 'baixa' end as prioridade,
  case when p.em_manutencao then 'Em manutenção'
       when c.equipe is not null then 'Em andamento'
       else 'Aberto, sem responsável' end                                                  as situacao,
  (c.prazo is not null and c.prazo < (agora() at time zone 'America/Sao_Paulo')::date)      as atrasado
from chamado c
join dispositivo_painel p on p.id = c.dispositivo_id
where c.encerrado_em is null and perfil_atual() is not null;

commit;
