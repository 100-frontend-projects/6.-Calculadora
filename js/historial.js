export const crearHistorial = (lista, estadoVacio) => {
    let entradas = [];
    const render = () => {
        estadoVacio.hidden = entradas.length > 0;
        lista.replaceChildren(...entradas.map((entrada) => {
            const item = document.createElement('li');
            item.textContent = `${entrada.expresion} = ${entrada.resultado}`;
            return item;
        }));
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
