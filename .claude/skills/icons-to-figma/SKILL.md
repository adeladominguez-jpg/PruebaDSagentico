---
name: icons-to-figma
description: Pasa a una página Icons de Figma los iconos de Tabler Icons que usan los componentes de src/components, más los que pida components-to-figma porque salen en una historia o en la lista de iconos de un control de Storybook, y solo esos, como componentes de 24 × 24 px en versión outline. Úsala antes de components-to-figma, y otra vez cuando un componente o components-to-figma necesiten un icono nuevo. Necesita que tokens-to-figma ya se haya ejecutado. No pasa los tokens (tokens-to-figma) ni los componentes (components-to-figma).
---

# icons-to-figma

## Alcance

- **Pasa a Figma los iconos que usan los componentes,** no toda la librería de Tabler Icons.
- **Y los que pida `components-to-figma` porque salen en una historia o en la lista de iconos de un control de Storybook,** aunque el componente no los importe, como `Trash`, de la historia `Error` de Button, o `Check`, de la lista de su control `iconStart`. Así Figma ofrece los mismos iconos que Storybook. Se dibujan igual que los demás.
- **Solo en versión outline, nunca los filled.** Un icono filled se reconoce porque su nombre acaba en `Filled` (`IconAlertCircleFilled`). Si un componente importa uno, no se pasa: apúntalo y avisa.
- **Se usa antes de `components-to-figma`,** que pone estos iconos dentro de los componentes.
- **Requisito: `tokens-to-figma` ya ejecutada.** Los tokens los pasa `tokens-to-figma`, y los componentes, `components-to-figma`.
  - Se conecta a Figma igual que `tokens-to-figma`: con el MCP de Figma o con figma-cli (su paso 1).
  - Si no existe `figma/variables.json`, o le falta `color/icon/neutral`, para: hay que ejecutar antes `tokens-to-figma`.

## Archivos que lee

- **`src/components/*.tsx`:** qué iconos importan de `@tabler/icons-react`.
  - Solo los componentes: no cuentan las historias (`*.stories.tsx`) ni los tests (`*.test.tsx`).
  - Solo los nombres que empiezan por `Icon`. `type TablerIcon` es un tipo, no un icono.
  - Los iconos que llegan a un componente por un prop, como `iconStart` en `Button`, los elige quien lo usa: no cuentan, salvo los que pida `components-to-figma`.
- **`node_modules/@tabler/icons-react`:** el dibujo de cada icono, en `dist/esm/icons/<Nombre>.mjs`.
  - Sus paths están en `__iconNode`: una lista de `["path", { "d": "…" }]`.
  - La línea `createReactComponent("outline", …)` confirma que es la versión outline.
  - Cómo se pinta un icono outline está en `dist/esm/defaultAttributes.mjs`: 24 × 24 px, sin relleno, trazo de 2 px y puntas y esquinas redondeadas.
- **`figma/variables.json`:** el archivo de Figma (`figmaFile`) y el id de la variable `color/icon/neutral`.
- **`figma/components.json`, si existe:** los iconos que ya usan los componentes de Figma en un intercambio de instancia (`INSTANCE_SWAP`): su valor por defecto (`default`) y su lista de iconos (`values`). Son los que pidió `components-to-figma`.

## Pasos

### 1. Mira lo que ya hay y crea solo lo que falta

- **Busca la página `Icons`** en el archivo de Figma. Si no existe, créala.
- **Apunta los iconos que ya tiene:** los componentes de la página, por su nombre.
- **Crea solo los que falten,** sin duplicar ninguno. Así, cuando un componente use un icono nuevo, basta con volver a usar la skill.
- **Si un icono que ya está tiene trazo** (su capa `SVG` tiene trazo y no relleno), es de cuando el trazo no se convertía en forma. Conviértelo en su sitio con el paso 4, sin borrar el componente, para que no se rompan las instancias que lo usan.
  - Después, vuelve a pasar con `components-to-figma` los componentes que lo usan: el color de sus iconos tiene que pasar del trazo al relleno.
- **Si en la página sobra un icono** que ya no usa ningún componente, ni en el código ni en `figma/components.json`, no lo borres: apúntalo y pregunta, porque borrarlo rompe lo que lo use.

### 2. Nombra cada icono como en el código, sin `Icon`

- **El nombre es el del código sin el prefijo `Icon`:** `IconPlus` → `Plus`, `IconAlertCircle` → `AlertCircle`.
- **Nunca** `IconPlus` ni `tabler/Plus`.

### 3. Haz de cada icono un componente de 24 × 24 px

- **Cada icono es un componente nativo de Figma** (`figma.createComponent()`) de 24 × 24 px, sin relleno.
- **Sin variantes:** es un componente suelto, listo para intercambiarse dentro de otros componentes (`INSTANCE_SWAP`).

### 4. Copia el dibujo de Tabler Icons tal cual

- **El dibujo es el de Tabler Icons, sin cambiar nada.**
  1. Escribe un SVG con los atributos de `defaultAttributes.mjs` (`viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="2"`, `stroke-linecap="round"` y `stroke-linejoin="round"`) y un `<path d="…">` por cada path de `__iconNode`.
  2. Llévalo a Figma con `figma.createNodeFromSvg(svg)`.
- **Todos sus paths se juntan en una sola forma:**
  1. Se aplanan con `figma.flatten` en un solo vector, con las puntas y las esquinas redondeadas (`strokeCap` y `strokeJoin` en `ROUND`), como en Tabler. Sin ellas, los puntos como el de `AlertCircle` desaparecen.
  2. Su trazo se convierte en forma con `outlineStroke()` (en Figma, Outline stroke): el contorno del trazo pasa a ser una forma rellena. Por qué, en el paso 5.
  3. La forma va justo donde se veía el trazo: en el `absoluteRenderBounds` del vector, menos la posición del componente.
  4. Se borra el vector con trazo.
- **Una sola capa, que se llama siempre `SVG`,** dentro del componente: la forma, sin trazo. Borra el marco que crea `createNodeFromSvg`.
  - `outlineStroke()` puede dejar la forma suelta en la página, fuera del componente. Métela en él y comprueba que en la página solo quedan los iconos.
- **Su color usa el token semántico `color.icon.neutral`:** el relleno de la forma va enlazado a la variable `color/icon/neutral` (`setBoundVariableForPaint`), no a un color escrito.
- **La forma conserva su tamaño y su posición naturales dentro de los 24 px:**
  - no se estira ni se deforma: en `X`, la forma mide 14 × 14 px y empieza en el punto 5, 5. Es el dibujo, de 12 × 12 px, más 1 px de trazo por cada lado;
  - escala con el componente: sus restricciones van en `SCALE`, en horizontal y en vertical.

### 5. El grosor del trazo va en la forma

- **No se enlaza a ninguna variable:** es parte del dibujo de Tabler. En el código tampoco sale de un token.
- **Así adelgaza con el icono, como en el código.** Tabler dibuja un trazo de 2 px en un icono de 24 px, y con otro tamaño el trazo cambia en la misma proporción: 1,33 px a 16 px, 1,5 px a 18 px y 1,67 px a 20 px. La forma hace lo mismo cuando cambia de tamaño.
- **Por eso no se queda como trazo.** Un trazo no cambia de grosor cuando cambia el tamaño del icono. Como el tamaño de los iconos va enlazado a un `icon-size` (`components-to-figma`, paso 5), el trazo seguiría en 2 px, más grueso que en Storybook.

### 6. Escribe la descripción

- **La descripción de cada icono dice:**
  - que es un icono outline de Tabler Icons;
  - su nombre completo;
  - su trazo en Tabler, a 24 px: 2px.
- **Por ejemplo:** «Icono outline de Tabler Icons · IconPlus · trazo 2px».
- **Sin los componentes que lo usan.**

### 7. Ordénalos en una cuadrícula

- **Los iconos van en una cuadrícula directamente en la página,** sin marcos que los agrupen.
- **Con 24 px entre uno y otro,** a lo ancho y a lo alto.
- **Por orden alfabético, con 8 por fila.** Si has añadido iconos, recoloca todos para que sigan en orden.

### 8. Devuelve la lista nombre → componente

Al terminar, devuelve la lista con cada nombre y su componente, para que `components-to-figma` los use en el intercambio de instancia:

| Nombre | Componente |
| --- | --- |
| `AlertCircle` | El id del componente en Figma (`12:34`) y su clave (`key`) |

## Resultado

- **La página `Icons` en Figma,** con un componente por icono.
- **A la persona que lo pidió:**
  - la lista nombre → componente del paso 8;
  - cuántos iconos se han creado y cuántos ya estaban;
  - los iconos filled que no se han pasado;
  - lo que sobra en la página y espera su respuesta.

## Checklist

Antes de terminar, comprueba:

- [ ] Los nombres van sin prefijo: `Plus`, nunca `IconPlus` ni `tabler/Plus`.
- [ ] Cada icono es un componente de 24 × 24 px.
- [ ] Cada icono tiene una sola capa, `SVG`: una forma con relleno y sin trazo.
- [ ] El dibujo es igual que el de Tabler Icons.
- [ ] Ningún icono está deformado.
- [ ] El relleno está enlazado a la variable `color/icon/neutral`, del token `color.icon.neutral`.
- [ ] En la página no queda nada suelto: solo los componentes de los iconos.
- [ ] La descripción lleva el nombre completo y el trazo.
- [ ] No hay ningún duplicado.
- [ ] Están solo los iconos que usan los componentes, más los que ha pedido `components-to-figma`.
