---
name: icons-to-figma
description: Pasa a una página Icons de Figma los iconos de Tabler Icons que usan los componentes de src/components, más los que pida components-to-figma porque salen en una historia, y solo esos, como componentes de 24 × 24 px en versión outline. Úsala antes de components-to-figma, y otra vez cuando un componente o components-to-figma necesiten un icono nuevo. Necesita que tokens-to-figma ya se haya ejecutado. No pasa los tokens (tokens-to-figma) ni los componentes (components-to-figma).
---

# icons-to-figma

## Alcance

- **Pasa a Figma los iconos que usan los componentes,** no toda la librería de Tabler Icons.
- **Y los que pida `components-to-figma` porque salen en una historia,** aunque el componente no los importe, como `Trash` en la historia `Error` de Button. Se dibujan igual que los demás.
- **Solo en versión outline, nunca los filled.** Un icono filled se reconoce porque su nombre acaba en `Filled` (`IconAlertCircleFilled`). Si un componente importa uno, no se pasa: apúntalo y avisa.
- **Se usa antes de `components-to-figma`,** que pone estos iconos dentro de los componentes.
- **Requisito: `tokens-to-figma` ya ejecutada.** Los tokens los pasa `tokens-to-figma`, y los componentes, `components-to-figma`.
  - Se conecta a Figma igual que `tokens-to-figma`: con el MCP de Figma o con figma-cli (su paso 1).
  - Si no existe `figma/variables.json`, o le faltan `color/icon/neutral` o `border-width/strong`, para: hay que ejecutar antes `tokens-to-figma`.

## Archivos que lee

- **`src/components/*.tsx`:** qué iconos importan de `@tabler/icons-react`.
  - Solo los componentes: no cuentan las historias (`*.stories.tsx`) ni los tests (`*.test.tsx`).
  - Solo los nombres que empiezan por `Icon`. `type TablerIcon` es un tipo, no un icono.
  - Los iconos que llegan a un componente por un prop, como `iconStart` en `Button`, los elige quien lo usa: no cuentan, salvo los que pida `components-to-figma`.
- **`node_modules/@tabler/icons-react`:** el dibujo de cada icono, en `dist/esm/icons/<Nombre>.mjs`.
  - Sus paths están en `__iconNode`: una lista de `["path", { "d": "…" }]`.
  - La línea `createReactComponent("outline", …)` confirma que es la versión outline.
  - Cómo se pinta un icono outline está en `dist/esm/defaultAttributes.mjs`: 24 × 24 px, sin relleno, trazo de 2 px y puntas y esquinas redondeadas.
- **`figma/variables.json`:** el archivo de Figma (`figmaFile`) y el id de las variables `color/icon/neutral` y `border-width/strong`.
- **`figma/components.json`, si existe:** los iconos que ya usan los componentes de Figma como valor por defecto de un intercambio de instancia (`INSTANCE_SWAP`). Son los que pidió `components-to-figma`.

## Pasos

### 1. Mira lo que ya hay y crea solo lo que falta

- **Busca la página `Icons`** en el archivo de Figma. Si no existe, créala.
- **Apunta los iconos que ya tiene:** los componentes de la página, por su nombre.
- **Crea solo los que falten,** sin duplicar ninguno. Así, cuando un componente use un icono nuevo, basta con volver a usar la skill.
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
- **Todos sus paths se juntan en un único trazo vectorizado:**
  - se aplanan con `figma.flatten` en un solo vector;
  - el trazo sigue siendo trazo: no se convierte en relleno (Outline stroke), porque entonces su grosor no se podría enlazar (paso 5);
  - sin relleno, con las puntas y las esquinas redondeadas (`strokeCap` y `strokeJoin` en `ROUND`), como en Tabler. Sin ellas, los puntos como el de `AlertCircle` desaparecen.
- **Una sola capa, que se llama siempre `SVG`,** dentro del componente. Borra el marco que crea `createNodeFromSvg`.
- **Su color usa el token semántico `color.icon.neutral`:** el trazo va enlazado a la variable `color/icon/neutral` (`setBoundVariableForPaint`), no a un color escrito.
- **El vector conserva su tamaño y su posición naturales dentro de los 24 px:**
  - no se estira ni se deforma: en `X`, el vector mide 12 × 12 px y empieza en el punto 6, 6;
  - escala con el componente: sus restricciones van en `SCALE`, en horizontal y en vertical.

### 5. Enlaza el grosor del trazo

- **El grosor del trazo** (`strokeWeight`) va enlazado a la variable `border-width/strong` (`setBoundVariable`), no a un número escrito.

### 6. Escribe la descripción

- **La descripción de cada icono dice:**
  - que es un icono outline de Tabler Icons;
  - su nombre completo;
  - su trazo, que es el valor de `border-width/strong`: hoy, 2px.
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
- [ ] Cada icono tiene una sola capa, `SVG`, con un único trazo vectorizado.
- [ ] El dibujo es igual que el de Tabler Icons.
- [ ] Ningún icono está deformado.
- [ ] El grosor del trazo está enlazado a la variable `border-width/strong` y el color, al token `color.icon.neutral`.
- [ ] La descripción lleva el nombre completo y el trazo.
- [ ] No hay ningún duplicado.
- [ ] Están solo los iconos que usan los componentes, más los que ha pedido `components-to-figma`.
