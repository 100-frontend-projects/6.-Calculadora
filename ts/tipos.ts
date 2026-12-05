export type Operador = '+' | '-' | '*' | '/';

export type Estado =
'inicio'    |
'entrando'  |
'esperando' |
'resultado' |
'error';

export type Accion =
'percent'   |
'clear'     |
'backspace' |
'sign'      |
'decimal'   |
'equals';

export interface EntradaHistorial {
  expresion: string;
  resultado: string;
}