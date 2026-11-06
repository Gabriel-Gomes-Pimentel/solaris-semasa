/** Tela "Você não tem acesso a esta área": perfil de consulta tentando abrir o cadastro (RN12). */
import { motion } from "framer-motion";
import { botao } from "../movimento.ts";
import { ir } from "./rotas.ts";

export function AcessoNegado() {
  return (
    <div className="entrada">
      <main className="entrada-formulario entrada-negado">
        <section className="cartao-entrada revela" aria-labelledby="titulo-negado">
          <h1 id="titulo-negado" className="painel-texto-secao">Você não tem acesso a esta área</h1>
          <p className="painel-texto-tabela apoio">
            O cadastro de dispositivos é só para o perfil Administração. Se precisar, peça acesso à equipe da Semasa.
          </p>
          <motion.button className="botao botao-primario painel-texto-corpo-forte" type="button" {...botao} onClick={() => ir("visao-geral")}>
            Voltar à visão geral
          </motion.button>
        </section>
      </main>
    </div>
  );
}
