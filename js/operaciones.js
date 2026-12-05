export const redondear = (valor) => Number(valor.toPrecision(12));
export const calcular = (izquierda, derecha, operador) => {
    switch (operador) {
        case '+':
            return redondear(izquierda + derecha);
        case '-':
            return redondear(izquierda - derecha);
        case '*':
            return redondear(izquierda * derecha);
        case '/':
            return derecha === 0 ? null : redondear(izquierda / derecha);
    }
};
export const parsearNumero = (texto) => Number(texto.replace(',', '.'));
export const formatearNumero = (valor) => String(redondear(valor)).replace('.', ',');
export const simboloOperador = (operador) => {
    switch (operador) {
        case '+': return '+';
        case '-': return '−';
        case '*': return '×';
        case "/": return '÷';
    }
};
