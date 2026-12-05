import type { Operador } from "./tipos.js";

export const redondear = (valor: number): number => 
  Number(valor.toPrecision(12));

export const calcular = (
  izquierda: number,
  derecha: number,
  operador: Operador
): number | null => {
  switch (operador) {
    case '+':
      return redondear(izquierda + derecha);
    case '-':
      return redondear(izquierda - derecha);
    case '*':
      return redondear(izquierda * derecha);
    case '/':
      return derecha === 0 ? null : redondear (izquierda / derecha);
  }
};

export const parsearNumero = (texto: string): number => 
  Number(texto.replace(',', '.'));

export const formatearNumero = (valor: number): string =>
  String(redondear(valor)).replace('.', ',');

export const simboloOperador = (operador: Operador): string => {
  switch (operador) {
    case '+': return '+';
    case '-': return '−';
    case '*': return '×';
    case "/": return '÷';
  }
};