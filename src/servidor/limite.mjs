/**
 * Limite de tentativas por chave (endereço IP ou dispositivo), em janela deslizante e na memória do processo.
 * shortcut: a contagem vive em um processo só e some ao reiniciar; com mais de uma instância, mover para um armazenamento compartilhado.
 */
export function criarLimite({ max, janelaMs, agora = Date.now }) {
  const marcas = new Map(); // chave -> instantes (ms)
  const recentes = (chave) => {
    const limite = agora() - janelaMs;
    const l = (marcas.get(chave) ?? []).filter((t) => t > limite);
    if (l.length) marcas.set(chave, l);
    else marcas.delete(chave);
    return l;
  };
  return {
    /** Já passou do limite? (não conta nada) */
    estourou: (chave) => recentes(chave).length >= max,
    /** Conta uma ocorrência. Devolve `false` se, com ela, o limite foi ultrapassado. */
    registrar(chave) {
      const l = recentes(chave);
      l.push(agora());
      marcas.set(chave, l);
      return l.length <= max;
    },
  };
}
