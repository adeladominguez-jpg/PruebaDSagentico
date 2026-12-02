# Glosario

Nombres propios del design system, en español y sin tildes ni eñe, como piden el [ADR-001](adr/001-alcance.md) (principio 5) y el [ADR-002](adr/002-tokens.md).

- **Un nombre por idea:** cada nombre tiene una sola idea.
- **«No usar»:** esa columna recoge las palabras que no se usan para esa idea.
- **Lo que viene de fuera no cuenta:** las clases de Tailwind, las opciones de HTML y React y los nombres de los iconos de Tabler se escriben como vienen.

De momento recoge los nombres de los tokens. Los de los componentes se añadirán cuando se renombren al español.

## Tokens

| Nombre | Qué es | No usar |
| --- | --- | --- |
| `primitivo` | Token con un valor en bruto, sin significado. Por ejemplo, `gris-500`. | primitive, base, core |
| `color` | Grupo de los colores. | colour |
| `gris` | Escala de grises de 50 a 950: la familia `mauve` de Tailwind. | gray, grey |
| `azul` | Escala de azules de 50 a 950. | blue |
| `rojo` | Escala de rojos de 50 a 950. | red |
| `naranja` | Escala de naranjas de 50 a 950. | orange |
| `verde` | Escala de verdes de 50 a 950. | green |
| `marca` | Escala del color de la marca de 50 a 950. `marca-400` es `#79DF88`. | brand |
| `espaciado` | Medidas para separar y rellenar. `100` son 4 px. | spacing, space |
| `radio` | Cuánto se redondean las esquinas. Misma escala que el espaciado. | radius |
| `completo` | Radio que redondea del todo. | full |
| `grosor-borde` | Grosor de los bordes. `1` es 1 px. | border-width, stroke-width |
| `familia-tipografica` | Familia de letra. | font-family, typeface |
| `sans` | Familia de letra principal: Space Grotesk. | — |
| `mono` | Familia de letra de ancho fijo, para código. | — |
| `tamano-texto` | Tamaño de letra, en tallas: `xs`, `sm`, `base`, `lg`, `xl` y de `2xl` a `5xl`. | font-size, text-size, tamaño-texto |
| `peso-texto` | Grosor del trazo de la letra: `400`, `500`, `600` y `700`. | font-weight |
| `interlineado` | Altura de cada línea de texto. Misma escala que el espaciado. | line-height |
| `sombra` | Grupo de las piezas para montar una sombra. | shadow |
| `desplazamiento` | Cuánto se separa la sombra hacia abajo. `100` es 1 px. | offset |
| `desenfoque` | Cuánto se difumina la sombra. `100` es 1 px. | blur |
| `punto-corte` | Ancho de pantalla a partir del que cambia el diseño. | breakpoint |
