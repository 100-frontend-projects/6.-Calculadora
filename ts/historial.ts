import type { EntradaHistorial } from "./tipos.js";

export interface Historial {
  agregar: (entrada: EntradaHistorial) => void;
  vaciar: () => void;
}

export const crearHistorial = (
  lista: HTMLUListElement,
  estadoVacio: HTMLElement
): Historial => {
  let entradas: EntradaHistorial[] = [];

  const render = (): void => {
    estadoVacio.hidden = entradas.length > 0;

    lista.replaceChildren(
      ...entradas.map((entrada) => {
        const item = document.createElement('li');
        item.textContent = `${entrada.expresion} = ${entrada.resultado}`;
        return item;
      })
    );
  };

  render();

  return {
    agregar(entrada) {
      entradas = [entrada, ...entradas];
      render();
    },
    vaciar() {
      entradas = [];
      render();
    }
  };
};