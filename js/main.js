import { calcular, formatearNumero, parsearNumero, simboloOperador } from "./operaciones.js";
import { crearHistorial } from "./historial.js";
const display = document.getElementById('display');
const keypad = document.getElementById('keypad');
const listaHistorial = document.getElementById('history-list');
const estadoHistorial = document.getElementById('status');
const limpiarHistorial = document.getElementById('clear-history');
const historial = crearHistorial(listaHistorial, estadoHistorial);
let estado = 'inicio';
let pantalla = '0';
let acumulador = 0;
let operador = null;
let partes = [];
const render = () => {
    display.classList.toggle('is-error', estado === 'error');
    display.textContent = pantalla;
};
const esOperador = (valor) => valor === '+' || valor === '-' || valor === '*' || valor === '/';
const esAccion = (valor) => ['percent', 'clear', 'backspace', 'sign', 'decimal', 'equals'].includes(valor);
const entrarEnError = () => {
    estado = 'error';
    pantalla = 'No se puede dividir entre 0';
    operador = null;
    partes = [];
    render();
};
const pulsarDigito = (digito) => {
    if (estado === 'error' || !/^\d$/.test(digito))
        return;
    if (estado === 'inicio' || estado === 'resultado' || estado === 'esperando') {
        if (estado !== 'esperando')
            partes = [];
        pantalla = digito === '0' ? '0' : digito;
        estado = 'entrando';
    }
    else if (pantalla === '0') {
        pantalla = digito;
    }
    else if (pantalla === '-0') {
        pantalla = digito === '0' ? '-0' : `-${digito}`;
    }
    else if (pantalla.replace(/\D/g, '').length < 12) {
        pantalla += digito;
    }
    render();
};
const pulsarOperador = (nuevo) => {
    if (estado === 'error')
        return;
    if (estado === 'esperando') {
        operador = nuevo;
        if (partes.length > 0) {
            partes[partes.length - 1] = simboloOperador(nuevo);
        }
        return;
    }
    if (operador === null) {
        acumulador = parsearNumero(pantalla);
        partes = [formatearNumero(acumulador), simboloOperador(nuevo)];
    }
    else {
        const derecha = parsearNumero(pantalla);
        const resultado = calcular(acumulador, derecha, operador);
        if (resultado === null) {
            entrarEnError();
            return;
        }
        partes.push(formatearNumero(derecha), simboloOperador(nuevo));
        acumulador = resultado;
        pantalla = formatearNumero(resultado);
    }
    operador = nuevo;
    estado = 'esperando';
    render();
};
const pulsarAccion = (accion) => {
    if (estado === 'error' && accion !== 'clear')
        return;
    switch (accion) {
        case 'clear':
            estado = 'inicio';
            pantalla = '0';
            acumulador = 0;
            operador = null;
            partes = [];
            break;
        case 'sign':
            if (estado === 'esperando' || pantalla === '0')
                break;
            if (estado === 'resultado')
                partes = [];
            pantalla = pantalla.startsWith('-')
                ? pantalla.slice(1)
                : `-${pantalla}`;
            break;
        case 'backspace':
            if (estado === 'esperando')
                break;
            if (estado === 'resultado') {
                pantalla = '0';
                acumulador = 0;
                estado = 'inicio';
                partes = [];
            }
            else {
                pantalla = pantalla.slice(0, -1);
                if (pantalla === '' || pantalla === '-')
                    pantalla = '0';
            }
            break;
        case 'decimal':
            if (estado === 'inicio' || estado === 'resultado' || estado === 'esperando') {
                if (estado !== 'esperando')
                    partes = [];
                pantalla = '0,';
                estado = 'entrando';
            }
            else if (!pantalla.includes(',')) {
                pantalla += ',';
            }
            break;
        case 'equals': {
            if (operador === null)
                return;
            const derecha = parsearNumero(pantalla);
            const resultado = calcular(acumulador, derecha, operador);
            if (resultado === null) {
                entrarEnError();
                return;
            }
            const expresion = partes.length > 0
                ? [...partes, formatearNumero(derecha)].join(' ')
                : `${formatearNumero(acumulador)} ${simboloOperador(operador)} ${formatearNumero(derecha)}`;
            const textoResultado = formatearNumero(resultado);
            historial.agregar({
                expresion,
                resultado: textoResultado
            });
            pantalla = textoResultado;
            acumulador = resultado;
            operador = null;
            partes = [];
            estado = 'resultado';
            break;
        }
        case 'percent': {
            if (estado === 'esperando')
                break;
            const valor = parsearNumero(pantalla);
            const porcentaje = operador === '+' || operador === '-'
                ? acumulador * valor / 100
                : valor / 100;
            pantalla = formatearNumero(porcentaje);
            break;
        }
    }
    render();
};
keypad.addEventListener('click', (evento) => {
    if (!(evento.target instanceof Element))
        return;
    const boton = evento.target.closest('button');
    if (boton === null)
        return;
    const { value, operator, action } = boton.dataset;
    if (value !== undefined) {
        pulsarDigito(value);
    }
    else if (operator !== undefined && esOperador(operator)) {
        pulsarOperador(operator);
    }
    else if (action !== undefined && esAccion(action)) {
        pulsarAccion(action);
    }
});
limpiarHistorial.addEventListener('click', () => {
    historial.vaciar();
});
document.addEventListener('keydown', (evento) => {
    if (evento.ctrlKey || evento.metaKey || evento.altKey)
        return;
    const objetivo = evento.target;
    if (objetivo instanceof HTMLInputElement || objetivo instanceof HTMLTextAreaElement)
        return;
    if (objetivo instanceof HTMLElement && objetivo.isContentEditable)
        return;
    const tecla = evento.key;
    if (/^\d$/.test(tecla)) {
        pulsarDigito(tecla);
        evento.preventDefault();
        return;
    }
    if (esOperador(tecla)) {
        pulsarOperador(tecla);
        evento.preventDefault();
        return;
    }
    switch (tecla) {
        case 'Enter':
        case '=':
            pulsarAccion('equals');
            evento.preventDefault();
            break;
        case 'Escape':
            pulsarAccion('clear');
            evento.preventDefault();
            break;
        case 'Backspace':
            pulsarAccion('backspace');
            evento.preventDefault();
            break;
        case ',':
        case '.':
            pulsarAccion('decimal');
            evento.preventDefault();
            break;
        case '%':
            pulsarAccion('percent');
            evento.preventDefault();
            break;
    }
});
render();
