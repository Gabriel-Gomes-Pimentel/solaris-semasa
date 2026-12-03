-- APAGA tudo que o esquema criou, DADOS INCLUSOS (card #157). Serve para recriar o banco do zero.
-- Só roda pelo executor com --confirmo (ver README.md). Nunca rodar em um banco com dados reais sem cópia.

begin;

drop view if exists manutencao_painel, dispositivo_painel, historico_refugio, refugio_painel, refugio_publico, dispositivo_status, ultima_leitura_valida, ultima_leitura;

drop table if exists alerta_lido, configuracao, registro_acesso, usuario, chamado, leitura, credencial_dispositivo, dispositivo, refugio, bairro cascade;

drop function if exists nivel_de(numeric, numeric);
drop function if exists agora();
drop function if exists perfil_atual();
drop function if exists gerar_chave_dispositivo(text);
drop function if exists revogar_chave_dispositivo(text);
drop function if exists usuario_protege_campos();
drop function if exists eh_administracao_geral();
drop function if exists cadastrar_refugio(text, text, text, text, numeric, numeric, boolean, text[], time, time, text, text, text, text, integer, text, date);
drop function if exists excluir_refugio(text);
drop function if exists chave_do_dispositivo_vale(text, text);
drop function if exists registrar_leitura(text, text, timestamptz, text, numeric, numeric);

commit;
