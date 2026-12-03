# Proyecto #6 — Calculadora

## 🎯 Objetivo

Construir una calculadora funcional con HTML, CSS y TypeScript vanilla, sin `eval()` y sin
frameworks. El proyecto introduce un concepto nuevo: **la máquina de estados**.

La idea central es que un mismo botón hace cosas distintas según el momento:

- Pulsar `5` mientras escribes añade un dígito.
- Pulsar `5` después de un resultado empieza un número nuevo.
- Pulsar `+` con un operador pendiente calcula el parcial (operaciones encadenadas).

Ese comportamiento no se resuelve con `if` sueltos: se modela con **estados + transiciones**.

## 📋 Requisitos obligatorios

### 1. Operaciones
- Suma, resta, multiplicación y división.
- **Operaciones encadenadas**: `2 + 3 + 4 =` debe dar `9` sin pulsar `=` entre medias.
- Evaluación **de izquierda a derecha**, como una calculadora física (`2 + 3 × 4 = 20`).
- Botón `=` que calcula y muestra el resultado.
- **Sin `eval()`**: se calcula por parejas (`acumulador`, `operador`, operando actual).

### 2. Estados
- Máquina de estados explícita: `inicio`, `entrando`, `esperando`, `resultado`, `error`.
- Una única fuente de verdad: `estado`, `pantalla`, `acumulador` y `operador`.
- Un `render()` que pinte el display a partir de ese estado.
- Las acciones **solo cambian el estado**; no tocan el DOM directamente.

### 3. División por cero
- `5 ÷ 0 =` no puede mostrar `Infinity` ni `NaN`.
- Debe entrar en estado `error`, mostrar un aviso claro y bloquear los botones salvo `AC`.

### 4. Teclado físico
- Dígitos `0`–`9`.
- Operadores `+`, `-`, `*`, `/`.
- `Enter` o `=` para calcular.
- `Escape` para borrar todo (`AC`).
- `Backspace` para borrar el último dígito.
- `.` o `,` para el separador decimal.

### 5. Historial
- Cada operación completada con `=` se guarda con su expresión y su resultado.
- Se muestra la más reciente primero.
- Botón para vaciar el historial.
- No se guardan los pasos intermedios de una operación encadenada, solo el `=` final.

### 6. Detalles de entrada
- Separador decimal visible: **coma** (`3,14`), aceptando también punto por teclado.
- Botón `±` para cambiar el signo.
- Botón `⌫` para borrar el último dígito.
- Límite de dígitos para que el número no desborde la pantalla.
- No permitir dos comas en el mismo número ni ceros a la izquierda innecesarios.

### 7. Accesibilidad
- Display con `role="status"` y `aria-live="polite"`.
- Botones con `aria-label` cuando el símbolo no se lee solo (`×`, `÷`, `⌫`, `±`).
- Foco visible en todos los controles.
- Todo operable con teclado.
- El historial es una lista semántica (`<ol>`).

### 8. Responsive
- Escritorio: calculadora e historial lado a lado.
- Móvil: una columna, calculadora arriba e historial debajo.
- Botones cómodos para el pulgar.

## ⭐ Retos opcionales

- Porcentaje (`%`).
- Raíz cuadrada y potencias.
- Memoria (`M+`, `M-`, `MR`, `MC`).
- Historial persistente en `localStorage`.
- Tema claro/oscuro.
- Reutilizar un resultado del historial con un clic.
- Repetir la última operación al pulsar `=` varias veces.
- Animación del display al cambiar de estado.

## 🧠 Conceptos practicados

### HTML
- Estructura semántica (`main`, `section`, `aside`, `output`).
- Botones con `data-*` para delegación de eventos.
- Listas dinámicas.

### CSS
- Grid para el teclado (`repeat(4, 1fr)`).
- `aspect-ratio` para botones cuadrados.
- `font-variant-numeric: tabular-nums`.
- Estados `:hover`, `:active`, `:focus-visible`.
- `clamp()` para tipografía fluida.

### TypeScript
- Uniones de literales para estados y operadores.
- `switch` exhaustivo.
- Máquina de estados y transiciones.
- Funciones puras (`calcular`, `formatearNumero`).
- Delegación de eventos con `closest()` y `dataset`.
- Eventos `keydown` y `preventDefault()`.
- Redondeo de coma flotante con `toPrecision()`.

## 🚫 Restricciones

- Sin frameworks (Angular, React, Vue).
- Sin Bootstrap, Tailwind ni librerías de UI.
- Sin librerías de estado ni de cálculo.
- **Prohibido `eval()` y `new Function()`**.
- Puedes usar **Boxicons** para iconos.

## 📱 Responsive

- Desktop: dos columnas (calculadora + historial).
- Tablet: dos columnas estrechas o apiladas.
- Móvil: una columna, display grande y teclado a ancho completo.

## 🧩 Modelo de datos sugerido

```ts
type Operador = '+' | '-' | '*' | '/';

type Estado =
  | 'inicio'      // nada introducido
  | 'entrando'    // construyendo un número
  | 'esperando'   // operador pulsado, falta el segundo operando
  | 'resultado'   // mostrando el resultado de "="
  | 'error';      // división por cero

interface EntradaHistorial {
  expresion: string; // "2 + 3"
  resultado: string; // "5"
}

let estado: Estado = 'inicio';
let pantalla = '0';                    // texto visible
let acumulador = 0;                    // primer operando o parcial
let operador: Operador | null = null;  // operador pendiente
const historial: EntradaHistorial[] = [];
```

## 💡 Pistas

- La pantalla se construye como **string** (`pantalla += digito`), no como número: así
  conservas la coma que el usuario está escribiendo.
- Convierte a número solo en el momento de calcular (`Number(pantalla.replace(',', '.'))`).
- Al pulsar un operador con otro pendiente, calcula el parcial y guárdalo en `acumulador`.
- `calcular` devuelve `number | null`; `null` significa división por cero.
- Redondea los resultados: `Number(resultado.toPrecision(12))` evita `0.30000000000000004`.
- Para el teclado, un solo `keydown` en `document` y un `switch` sobre `evento.key`.
- Usa `evento.preventDefault()` en `/` y `Backspace` para que el navegador no haga de las suyas.
- El historial se pinta con `replaceChildren`, igual que las vueltas del proyecto 5.

## 🏆 Checklist de finalización

### Obligatorio
- [ ] Suma, resta, multiplicación y división funcionan.
- [ ] Operaciones encadenadas sin pulsar `=` entre medias.
- [ ] División por cero controlada (estado `error`, sin `Infinity`/`NaN`).
- [ ] Teclado físico completo.
- [ ] Historial con expresión y resultado, más reciente primero.
- [ ] Sin `eval()`.
- [ ] Máquina de estados con `render()` único.
- [ ] Coma decimal, `±` y `⌫`.
- [ ] Accesibilidad básica (foco, `aria-live`, etiquetas).
- [ ] Responsive.

### Opcional
- [ ] Porcentaje.
- [ ] Memoria.
- [ ] Historial persistente.
- [ ] Tema claro/oscuro.

## 💡 Aprendizaje clave

La calculadora parece sencilla hasta que intentas escribirla. El problema no es sumar: es
decidir **qué significa cada pulsación en cada momento**. La máquina de estados resuelve eso
sin multiplicar los `if`:

```text
acción + estado actual
        ↓
   nuevo estado
        ↓
      render
        ↓
     display
```

Es el mismo patrón `estado → render` de los proyectos anteriores, pero ahora el estado tiene
varias piezas que cambian juntas. Ese modelo es el que reaparecerá en Angular con
`signal`/`computed` y en cualquier framework de UI.
