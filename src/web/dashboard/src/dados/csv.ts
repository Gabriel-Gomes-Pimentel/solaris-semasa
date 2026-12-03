/** CSV para planilha em português (separador `;`), usado pela Manutenção e pelo Relatório. */

/** Uma célula do CSV: entre aspas, com aspas dobradas; texto que começa com = + - @ ganha um apóstrofo (evita fórmula em planilha). */
export function celula(valor: string): string {
  // Um número negativo ("-0,4") não é fórmula e continua número na planilha.
  const seguro = /^[=+\-@]/.test(valor) && !/^-\d+(,\d+)?$/.test(valor) ? `'${valor}` : valor;
  return `"${seguro.replace(/"/g, '""')}"`;
}

export const montarCsv = (linhas: string[][]): string => linhas.map((l) => l.map(celula).join(";")).join("\r\n");

/** Baixa o CSV no aparelho de quem pediu. O BOM no começo faz o Excel abrir os acentos certos. */
export function baixarCsv(nome: string, csv: string): void {
  const url = URL.createObjectURL(new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = nome;
  a.click();
  URL.revokeObjectURL(url);
}
