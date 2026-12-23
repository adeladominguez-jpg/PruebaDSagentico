# Mapa de Figma

> **Archivo generado**: no lo edites a mano. Sale de [`contracts/`](../contracts/) y [`figma/reglas.json`](../figma/reglas.json) con `npm run figma-map`.

Qué propiedad de Figma le toca a cada prop de cada componente, y por qué. Cada propiedad de Figma se llama igual que su prop del código, con un punto al final o sin él (ADR-002). La única que no sale de una prop es `state`. Todo lo que acaba en Figma va en inglés: los nombres de las propiedades, sus tipos, sus valores y los nombres de las capas. Solo la explicación del porqué va en español.

**Resumen:** 9 componentes y 72 props. 47 pasan a Figma (6 de ellas por una excepción de su contrato) y 25 no pasan.

## Reglas

Cada prop se compara con las reglas en este orden y se queda con la primera que encaja. Lo que no encaja en ninguna va como excepción en el contrato del componente, y lo aprueba una persona. Una excepción puede cambiar el tipo de una propiedad, pero no su nombre. Las propiedades de Figma van en el mismo orden que las props del contrato, y al final las que existen solo en Figma.

| Regla | Qué dice |
| --- | --- |
| `not-in-figma` | Evento (on…), atributo de HTML, id, ref, className o datos: no pasa a Figma. |
| `fixed-values` | Valores fijos: VARIANT con el mismo nombre y los mismos valores. |
| `boolean-visibility` | true/false que solo enseña u oculta una parte: BOOLEAN con el mismo nombre. |
| `boolean-appearance` | true/false que cambia cómo se ve (color, tamaño o ancho, como disabled, isLoading o fullWidth): VARIANT con el mismo nombre y los valores false y true. |
| `text` | Texto: TEXT con el nombre de la prop. |
| `optional-text` | Texto opcional: BOOLEAN con el nombre y un punto al final (hint.) y TEXT con el nombre. |
| `icon` | Icono (con los nombres de docs/prop-map.md, como iconStart e iconEnd): INSTANCE_SWAP con su nombre y, si es opcional, un BOOLEAN con el nombre y un punto al final. |
| `slot` | Hueco para otro contenido: BOOLEAN con su nombre que enseña u oculta el hueco. |
| `list` | Lista de elementos (como options): VARIANT con su nombre y los valores 2, 3, 4, 5, 6 y 7, cuántos elementos se ven. |
| `state` | Una sola propiedad que existe solo en Figma: la VARIANT state, con default, hover, focus y pressed, para los estados que pone el navegador. Cada componente lleva default y los de esta lista que tenga en «states.intrinsic» de su contrato; si no tiene ninguno, no lleva state. |

## Badge

Contrato: [`contracts/badge.json`](../contracts/badge.json).

| Prop | Propiedad en Figma | Tipo | Valores | Regla | Por qué |
| --- | --- | --- | --- | --- | --- |
| `children` | `children` | TEXT | — | `text` | Es un texto que sale siempre. Lo pinta la capa `label`, que es un texto. |
| `variant` | `variant` | VARIANT | `secondary`, `info`, `success`, `warning`, `error` | `fixed-values` | Tiene unos valores fijos: cada uno es una variante. |
| `size` | `size` | VARIANT | `sm`, `md` | `fixed-values` | Tiene unos valores fijos: cada uno es una variante. |
| `iconStart` | `iconStart`<br>`iconStart.` | INSTANCE_SWAP<br>BOOLEAN | —<br>— | `icon` | Es un icono: la INSTANCE_SWAP elige cuál y, si es opcional, la BOOLEAN lo enseña u oculta. |
| `className` | — | — | — | `not-in-figma` | Es para el código: identifica el elemento o lo coloca en la pantalla, sin cambiar el componente. |

**Capas**, de fuera adentro: `root` · `icon-start` · `label`.

## Button

Contrato: [`contracts/button.json`](../contracts/button.json).

| Prop | Propiedad en Figma | Tipo | Valores | Regla | Por qué |
| --- | --- | --- | --- | --- | --- |
| `children` | `children.`<br>`children` | VARIANT<br>TEXT | `false`, `true`<br>— | excepción del contrato | En el código, un botón con iconStart y sin texto es cuadrado. Una BOOLEAN enseña u oculta el texto, pero no quita el relleno, y el botón mediría 50 × 40 px en vez de 40 × 40: solo una VARIANT puede cambiar el tamaño. Cambia el tipo de children., pero no su nombre, como pide el ADR-002. |
| `variant` | `variant` | VARIANT | `primary`, `secondary`, `ghost`, `error` | `fixed-values` | Tiene unos valores fijos: cada uno es una variante. |
| `size` | `size` | VARIANT | `sm`, `md`, `lg` | `fixed-values` | Tiene unos valores fijos: cada uno es una variante. |
| `iconStart` | `iconStart`<br>`iconStart.` | INSTANCE_SWAP<br>BOOLEAN | —<br>— | `icon` | Es un icono: la INSTANCE_SWAP elige cuál y, si es opcional, la BOOLEAN lo enseña u oculta. |
| `iconEnd` | `iconEnd`<br>`iconEnd.` | INSTANCE_SWAP<br>BOOLEAN | —<br>— | `icon` | Es un icono: la INSTANCE_SWAP elige cuál y, si es opcional, la BOOLEAN lo enseña u oculta. |
| `fullWidth` | `fullWidth` | VARIANT | `false`, `true` | `boolean-appearance` | Es un true/false que cambia cómo se ve (color, tamaño o ancho): cada valor es una variante. |
| `aria-label` | — | — | — | `not-in-figma` | Es un atributo de HTML de accesibilidad: lo dice el lector de pantalla, pero no se ve. |
| `onClick` | — | — | — | `not-in-figma` | Es un evento: dice qué pasa al usar el componente, y eso no se dibuja. |
| `disabled` | `disabled` | VARIANT | `false`, `true` | `boolean-appearance` | Es un true/false que cambia cómo se ve (color, tamaño o ancho): cada valor es una variante. |
| `type` | — | — | — | `not-in-figma` | Es un atributo de HTML, que usa el navegador, y no una opción del design system. |
| `className` | — | — | — | `not-in-figma` | Es para el código: identifica el elemento o lo coloca en la pantalla, sin cambiar el componente. |
| solo en Figma | `state` | VARIANT | `default`, `hover`, `focus`, `pressed` | `state` | Solo existe en Figma: default, en reposo, y los estados que pone el navegador según states.intrinsic del contrato. |

**Capas**, de fuera adentro: `root` · `icon-start` · `label` · `icon-end`.

## Card

Contrato: [`contracts/card.json`](../contracts/card.json).

| Prop | Propiedad en Figma | Tipo | Valores | Regla | Por qué |
| --- | --- | --- | --- | --- | --- |
| `title` | `title.`<br>`title` | BOOLEAN<br>TEXT | —<br>— | `optional-text` | Es un texto que no siempre sale: la BOOLEAN lo enseña u oculta y la TEXT lo cambia. |
| `titleLevel` | `titleLevel` | VARIANT | `2`, `3`, `4`, `5`, `6` | `fixed-values` | Tiene unos valores fijos: cada uno es una variante. |
| `description` | `description.`<br>`description` | BOOLEAN<br>TEXT | —<br>— | `optional-text` | Es un texto que no siempre sale: la BOOLEAN lo enseña u oculta y la TEXT lo cambia. |
| `iconStart` | `iconStart`<br>`iconStart.` | INSTANCE_SWAP<br>BOOLEAN | —<br>— | `icon` | Es un icono: la INSTANCE_SWAP elige cuál y, si es opcional, la BOOLEAN lo enseña u oculta. |
| `image` | `image` | BOOLEAN | — | excepción del contrato | Ninguna regla habla de imágenes, y Figma no tiene un tipo de propiedad para ellas: con una propiedad, solo se puede elegir si se ve o no. |
| `footer` | `footer` | BOOLEAN | — | `slot` | Es un hueco para otro contenido: la BOOLEAN lo enseña u oculta. Lo pinta la capa `footer`, que es un hueco. |
| `variant` | `variant` | VARIANT | `secondary`, `elevated` | `fixed-values` | Tiene unos valores fijos: cada uno es una variante. |
| `children` | `children` | BOOLEAN | — | `slot` | Es un hueco para otro contenido: la BOOLEAN lo enseña u oculta. Lo pinta la capa `content`, que es un hueco. |
| `className` | — | — | — | `not-in-figma` | Es para el código: identifica el elemento o lo coloca en la pantalla, sin cambiar el componente. |

**Capas**, de fuera adentro: `root` · `image` · `body` · `icon-start` · `title` · `description` · `content` · `footer`.

## Dialog

Contrato: [`contracts/dialog.json`](../contracts/dialog.json).

| Prop | Propiedad en Figma | Tipo | Valores | Regla | Por qué |
| --- | --- | --- | --- | --- | --- |
| `open` | `open` | BOOLEAN | — | `boolean-visibility` | Es un true/false que solo enseña u oculta una parte. |
| `onClose` | — | — | — | `not-in-figma` | Es un evento: dice qué pasa al usar el componente, y eso no se dibuja. |
| `title` | `title` | TEXT | — | `text` | Es un texto que sale siempre. |
| `description` | `description.`<br>`description` | BOOLEAN<br>TEXT | —<br>— | `optional-text` | Es un texto que no siempre sale: la BOOLEAN lo enseña u oculta y la TEXT lo cambia. |
| `children` | `children` | BOOLEAN | — | `slot` | Es un hueco para otro contenido: la BOOLEAN lo enseña u oculta. Lo pinta la capa `content`, que es un hueco. |
| `footer` | `footer` | BOOLEAN | — | `slot` | Es un hueco para otro contenido: la BOOLEAN lo enseña u oculta. Lo pinta la capa `footer`, que es un hueco. |

**Capas**, de fuera adentro: `root` · `backdrop` · `header` · `title` · `description` · `close-button` · `content` · `footer`.

## Input

Contrato: [`contracts/input.json`](../contracts/input.json).

| Prop | Propiedad en Figma | Tipo | Valores | Regla | Por qué |
| --- | --- | --- | --- | --- | --- |
| `label` | `label` | TEXT | — | `text` | Es un texto que sale siempre. |
| `hideLabel` | `hideLabel` | VARIANT | `false`, `true` | excepción del contrato | Funciona al revés que una BOOLEAN de Figma. Con hideLabel en true, la etiqueta no se ve; una BOOLEAN, en cambio, enseña su capa cuando es true. Con el mismo nombre, en Figma haría lo contrario que en el código. |
| `hint` | `hint.`<br>`hint` | BOOLEAN<br>TEXT | —<br>— | `optional-text` | Es un texto que no siempre sale: la BOOLEAN lo enseña u oculta y la TEXT lo cambia. |
| `invalid` | `invalid` | VARIANT | `false`, `true` | `boolean-appearance` | Es un true/false que cambia cómo se ve (color, tamaño o ancho): cada valor es una variante. |
| `errorMessage` | `errorMessage.`<br>`errorMessage` | BOOLEAN<br>TEXT | —<br>— | `optional-text` | Es un texto que no siempre sale: la BOOLEAN lo enseña u oculta y la TEXT lo cambia. |
| `iconStart` | `iconStart`<br>`iconStart.` | INSTANCE_SWAP<br>BOOLEAN | —<br>— | `icon` | Es un icono: la INSTANCE_SWAP elige cuál y, si es opcional, la BOOLEAN lo enseña u oculta. |
| `size` | `size` | VARIANT | `sm`, `md`, `lg` | `fixed-values` | Tiene unos valores fijos: cada uno es una variante. |
| `className` | — | — | — | `not-in-figma` | Es para el código: identifica el elemento o lo coloca en la pantalla, sin cambiar el componente. |
| `id` | — | — | — | `not-in-figma` | Es para el código: identifica el elemento o lo coloca en la pantalla, sin cambiar el componente. |
| `type` | — | — | — | `not-in-figma` | Es un atributo de HTML, que usa el navegador, y no una opción del design system. |
| `placeholder` | — | — | — | `not-in-figma` | Es un atributo de HTML, que usa el navegador, y no una opción del design system. |
| `value` | — | — | — | `not-in-figma` | Es un atributo de HTML, que usa el navegador, y no una opción del design system. |
| `defaultValue` | — | — | — | `not-in-figma` | Es un atributo de HTML, que usa el navegador, y no una opción del design system. |
| `onChange` | — | — | — | `not-in-figma` | Es un evento: dice qué pasa al usar el componente, y eso no se dibuja. |
| `disabled` | `disabled` | VARIANT | `false`, `true` | `boolean-appearance` | Es un true/false que cambia cómo se ve (color, tamaño o ancho): cada valor es una variante. |
| solo en Figma | `state` | VARIANT | `default`, `focus` | `state` | Solo existe en Figma: default, en reposo, y los estados que pone el navegador según states.intrinsic del contrato. |

**Capas**, de fuera adentro: `root` · `label` · `icon-start` · `field` · `message` · `error-icon`.

## PageTitle

Contrato: [`contracts/page-title.json`](../contracts/page-title.json).

| Prop | Propiedad en Figma | Tipo | Valores | Regla | Por qué |
| --- | --- | --- | --- | --- | --- |
| `children` | `children` | TEXT | — | `text` | Es un texto que sale siempre. Lo pinta la capa `label`, que es un texto. |
| `className` | — | — | — | `not-in-figma` | Es para el código: identifica el elemento o lo coloca en la pantalla, sin cambiar el componente. |

**Capas**, de fuera adentro: `root` · `label`.

## Switch

Contrato: [`contracts/switch.json`](../contracts/switch.json).

| Prop | Propiedad en Figma | Tipo | Valores | Regla | Por qué |
| --- | --- | --- | --- | --- | --- |
| `label` | `label` | TEXT | — | `text` | Es un texto que sale siempre. |
| `checked` | `checked` | VARIANT | `false`, `true` | excepción del contrato | Cambia cómo se ve el interruptor (color y posición de la bola). La regla boolean-appearance lleva una lista cerrada de props, y checked es nueva: hoy solo la tiene Switch. |
| `onChange` | — | — | — | `not-in-figma` | Es un evento: dice qué pasa al usar el componente, y eso no se dibuja. |
| `disabled` | `disabled` | VARIANT | `false`, `true` | `boolean-appearance` | Es un true/false que cambia cómo se ve (color, tamaño o ancho): cada valor es una variante. |
| `className` | — | — | — | `not-in-figma` | Es para el código: identifica el elemento o lo coloca en la pantalla, sin cambiar el componente. |
| solo en Figma | `state` | VARIANT | `default`, `hover`, `focus` | `state` | Solo existe en Figma: default, en reposo, y los estados que pone el navegador según states.intrinsic del contrato. |

**Capas**, de fuera adentro: `root` · `track` · `thumb` · `label`.

## Textarea

Contrato: [`contracts/textarea.json`](../contracts/textarea.json).

| Prop | Propiedad en Figma | Tipo | Valores | Regla | Por qué |
| --- | --- | --- | --- | --- | --- |
| `label` | `label` | TEXT | — | `text` | Es un texto que sale siempre. |
| `hideLabel` | `hideLabel` | VARIANT | `false`, `true` | excepción del contrato | Funciona al revés que una BOOLEAN de Figma. Con hideLabel en true, la etiqueta no se ve; una BOOLEAN, en cambio, enseña su capa cuando es true. Con el mismo nombre, en Figma haría lo contrario que en el código. |
| `hint` | `hint.`<br>`hint` | BOOLEAN<br>TEXT | —<br>— | `optional-text` | Es un texto que no siempre sale: la BOOLEAN lo enseña u oculta y la TEXT lo cambia. |
| `invalid` | `invalid` | VARIANT | `false`, `true` | `boolean-appearance` | Es un true/false que cambia cómo se ve (color, tamaño o ancho): cada valor es una variante. |
| `errorMessage` | `errorMessage.`<br>`errorMessage` | BOOLEAN<br>TEXT | —<br>— | `optional-text` | Es un texto que no siempre sale: la BOOLEAN lo enseña u oculta y la TEXT lo cambia. |
| `rows` | — | — | — | `not-in-figma` | Es un atributo de HTML, que usa el navegador, y no una opción del design system. |
| `className` | — | — | — | `not-in-figma` | Es para el código: identifica el elemento o lo coloca en la pantalla, sin cambiar el componente. |
| `id` | — | — | — | `not-in-figma` | Es para el código: identifica el elemento o lo coloca en la pantalla, sin cambiar el componente. |
| `placeholder` | — | — | — | `not-in-figma` | Es un atributo de HTML, que usa el navegador, y no una opción del design system. |
| `value` | — | — | — | `not-in-figma` | Es un atributo de HTML, que usa el navegador, y no una opción del design system. |
| `defaultValue` | — | — | — | `not-in-figma` | Es un atributo de HTML, que usa el navegador, y no una opción del design system. |
| `onChange` | — | — | — | `not-in-figma` | Es un evento: dice qué pasa al usar el componente, y eso no se dibuja. |
| `maxLength` | — | — | — | `not-in-figma` | Es un atributo de HTML, que usa el navegador, y no una opción del design system. |
| `disabled` | `disabled` | VARIANT | `false`, `true` | `boolean-appearance` | Es un true/false que cambia cómo se ve (color, tamaño o ancho): cada valor es una variante. |
| solo en Figma | `state` | VARIANT | `default`, `focus` | `state` | Solo existe en Figma: default, en reposo, y los estados que pone el navegador según states.intrinsic del contrato. |

**Capas**, de fuera adentro: `root` · `label` · `field` · `message` · `error-icon`.

## Toast

Contrato: [`contracts/toast.json`](../contracts/toast.json).

| Prop | Propiedad en Figma | Tipo | Valores | Regla | Por qué |
| --- | --- | --- | --- | --- | --- |
| `open` | `open` | BOOLEAN | — | `boolean-visibility` | Es un true/false que solo enseña u oculta una parte. |
| `children` | `children` | TEXT | — | `text` | Es un texto que sale siempre. Lo pinta la capa `message`, que es un texto. |
| `variant` | `variant` | VARIANT | `secondary`, `info`, `success`, `warning`, `error` | `fixed-values` | Tiene unos valores fijos: cada uno es una variante. |
| `iconStart` | `iconStart`<br>`iconStart.` | INSTANCE_SWAP<br>BOOLEAN | —<br>— | `icon` | Es un icono: la INSTANCE_SWAP elige cuál y, si es opcional, la BOOLEAN lo enseña u oculta. |
| `onClose` | `onClose` | BOOLEAN | — | excepción del contrato | Las reglas dejan fuera de Figma los eventos, pero en Toast onClose también decide si sale el botón Cerrar: solo sale si se pasa. Sin esta propiedad, en Figma no se podría enseñar un aviso sin botón Cerrar. |

**Capas**, de fuera adentro: `root` · `panel` · `icon-start` · `message` · `close-button`.
