---
name: tokens-to-figma
description: Pasa todos los tokens del design system de Faro a Figma (variables, estilos de texto, estilos de sombra y una página Fundamentos) con el conector de Figma que esté conectado, el MCP de Figma o figma-cli. Úsala cuando haya que crear o poner al día los tokens en Figma, por ejemplo después de cambiar tokens/tokens.json. No pasa los iconos (icons-to-figma) ni los componentes (components-to-figma).
---

# tokens-to-figma

## Alcance

- **Pasa los tokens a Figma:** las variables, los estilos de texto, los estilos de sombra y la página Fundamentos.
- **No pasa los iconos:** eso lo hace `icons-to-figma`.
- **No pasa los componentes:** eso lo hace `components-to-figma`.
- **No pasa los breakpoints** (`breakpoint`).
- **Va en un solo sentido, del código a Figma.** `tokens/tokens.json` manda: si Figma tiene otro valor, se cambia el de Figma.

## Archivos que lee

- **`tokens/*.json`:** los tokens, en formato DTCG.
  - Hoy están todos en `tokens.json`.
  - `contrast-pairs.json` no lleva tokens: son las parejas de `npm run contrast`, y no se pasa.
- **`tokens/README.md`:** los tres niveles, cómo se nombra cada token y qué es `$root`.
- **`src/styles/tokens.css`:** el nombre CSS de cada token (`--ds-…`), que es el que va en la sintaxis de código de cada variable.

## Pasos

### 1. Prepara

1. **Comprueba que los archivos están al día** con `npm run tokens -- --check`. Si da error, para: `tokens.css` no coincide con `tokens.json`, y eso se arregla antes, en su propia PR.
2. **Elige el conector:**
   - **MCP de Figma** (las herramientas `mcp__Figma__*`):
     - carga la skill `figma-use` antes de la primera llamada a `use_figma`;
     - abre la sesión del archivo con `create_session`;
     - ejecuta cada paso con `use_figma`.
   - **figma-cli:**
     - comprueba con `figma-cli status` que está conectado al archivo y, si no, conéctalo con `figma-cli connect`;
     - ejecuta cada paso con `figma-cli eval --file <script>.js`.
   - **Si no hay ninguno conectado,** para y dilo.

   Los dos ejecutan el mismo código de Figma (la Plugin API), así que los pasos son iguales con cualquiera de los dos.
3. **Elige el archivo de Figma.** Es el que dice `figmaFile` en `figma/variables.json`. Si ese archivo no existe todavía, pide el enlace del archivo de Figma.
4. **Mira lo que ya hay en el archivo.** Si una colección, una variable o un estilo ya existe con su nombre, se pone al día; no se duplica. Si en Figma sobra una variable o un estilo que ya no está en los tokens, no lo borres: apúntalo y pregunta, porque borrarlo rompe lo que lo use.

Trabaja por partes (una colección o un grupo cada vez) y comprueba cada parte antes de seguir.

### 2. Crea las colecciones

Tres colecciones, una por nivel de `tokens/README.md`:

| Colección | Qué tokens lleva | Modos |
| --- | --- | --- |
| `Primitives` | Los de la raíz de `tokens.json`, menos `breakpoint` | Uno: `value` |
| `Semantic` | Los del grupo `semantic` | Uno: `light`. El oscuro será un segundo modo, `dark`, cuando exista en `tokens.json`. |
| `Component` | Los del grupo `component` | Uno: `value` |

### 3. Nombra cada variable como en el código, en carpetas

- **El nombre es la ruta del token, con `/` entre partes**, sin el nombre del grupo que ya da la colección:
  - `color.gray.50` → `color/gray/50` en `Primitives`;
  - `semantic.color.background.brand.hover` → `color/background/brand/hover` en `Semantic`;
  - `component.button.padding-x.md` → `button/padding-x/md` en `Component`.
- **`$root` no forma parte del nombre,** igual que en `tokens.css`: `semantic.color.background.brand.$root` es `color/background/brand`.
- **Si Figma no deja que una variable se llame igual que una carpeta,** como `color/background/brand` junto a `color/background/brand/hover`, todos los `$root` se llaman `default` dentro de su carpeta: `color/background/brand/default`. Su sintaxis de código no cambia.

### 4. Escribe los valores

- **`Primitives`:** el valor del token, convertido a lo que pide Figma:

  | En `tokens.json` | En Figma |
  | --- | --- |
  | `color`: `#79df88` | `COLOR`, con rojo, verde y azul de 0 a 1. Si el hexadecimal tiene 8 cifras, las dos últimas son la transparencia: `#00000080` es negro al 50 %. |
  | `dimension` en px: `16px` | `FLOAT`: `16` |
  | `dimension` en rem: `1.5rem` | `FLOAT` en píxeles, porque Figma solo enlaza la letra en píxeles: 1rem son 16px, así que `1.5rem` es `24`. Pasa en `font-size` y `line-height`. |
  | `fontWeight`: `500` | `FLOAT`: `500`. Los pesos son 400, 500, 600 y 700. |
  | `fontFamily`: una lista | `STRING`, con el nombre de la primera familia de la lista que Figma tenga, como `Space Grotesk` en `font-family/sans`. Los nombres genéricos del sistema, como `ui-monospace` o `sans-serif`, no cuentan. |

- **`Semantic`:** siempre un alias de su variable de `Primitives` (`VARIABLE_ALIAS`), nunca un valor escrito.
- **`Component`:** siempre un alias de su variable de `Semantic`, nunca de `Primitives` ni un valor escrito.
- **Las sombras no son variables,** porque juntan varias piezas:
  - sus piezas (`shadow/offset`, `shadow/blur` y `shadow/color`) sí son variables de `Primitives`;
  - cada `semantic.elevation` es un estilo de sombra (paso 7);
  - las sombras de `component` (`card.shadow`, `dialog.shadow` y `toast.shadow`) no se crean, porque apuntan a un estilo de `elevation`. Se apuntan así en `figma/variables.json`.
- **La descripción de cada variable** es la `$description` de su token. En los primitivos, la de su grupo, que es donde está hoy (lo dice el apartado Pendiente de `tokens/README.md`).

### 5. Ofrece cada variable solo donde tiene sentido

Cada variable lleva sus `scopes`: dicen en qué selectores de Figma aparece. Nunca se deja `ALL_SCOPES`, que es el valor que pone Figma si no se dice nada. La tabla vale para `Semantic` y para `Component`: manda la parte del nombre que dice qué pinta o qué mide.

| Variable | Dónde se ofrece |
| --- | --- |
| Todas las de `Primitives` | En ningún sitio (`[]`): solo sirven de alias. |
| `background` | Rellenos de marcos y formas: `FRAME_FILL` y `SHAPE_FILL`. |
| `text` | Color del texto: `TEXT_FILL`. |
| `icon` | Solo el relleno de las formas: `SHAPE_FILL`. En Figma, el trazo de cada icono de Tabler es una forma rellena (`icons-to-figma`, paso 4), y su color va en el relleno. |
| `border` | Trazo: `STROKE_COLOR`. |
| `backdrop` | Relleno de marcos: `FRAME_FILL`. |
| `font-family`, `font-size`, `line-height` y `font-weight` | `FONT_FAMILY`, `FONT_SIZE`, `LINE_HEIGHT` y `FONT_WEIGHT`. |
| `space`, `padding`, `padding-x`, `padding-y`, `footer-padding-top`, `region-padding`, `gap`, `header-gap`, `text-gap`, `footer-gap`, `message-gap` y `focus-offset` | Separaciones y rellenos: `GAP`. |
| `radius` e `icon-radius` | Esquinas: `CORNER_RADIUS`. |
| `border-width` | Grosor del trazo: `STROKE_FLOAT`. |
| `icon-size` | Ancho y alto: `WIDTH_HEIGHT`. |

Si aparece un grupo o una propiedad que no está en la tabla, para y pregunta dónde se ofrece. No pongas `ALL_SCOPES`.

### 6. Guarda en cada variable su nombre del código

- **Cada variable lleva su sintaxis de código de Figma para la web** (`setVariableCodeSyntax('WEB', …)`) con su variable de `src/styles/tokens.css`, escrita como en CSS:
  - `color/background/brand` → `var(--ds-semantic-color-background-brand)`;
  - `color/gray/50` → `var(--ds-color-gray-50)`;
  - `button/background/brand` → `var(--ds-component-button-background-brand)`.
- **No la deduzcas del nombre de Figma: búscala en `tokens.css`.** Si un token no tiene su variable en `tokens.css`, para: el archivo no está al día.

Así, quien inspecciona la variable en Figma ve el mismo nombre que en el código.

### 7. Crea los estilos de texto y de sombra

- **Un estilo de texto por cada estilo de `semantic.typography`,** con su nombre: hoy, `typography/display`, `typography/heading`, `typography/heading-sm`, `typography/title`, `typography/body`, `typography/label`, `typography/label-lg` y `typography/caption`.
  - **Sus cuatro propiedades van enlazadas a sus variables de `Semantic`** (`setBoundVariable`): `fontFamily`, `fontSize`, `fontWeight` y `lineHeight`.
  - **Cada variable con el tipo que pide Figma:**
    - `font-family`, texto con el nombre de la familia;
    - `font-weight`, un número;
    - `font-size` y `line-height`, en píxeles (paso 4).
  - **Carga la letra antes** (`loadFontAsync`), con cada peso que se usa.
  - **En la descripción del estilo,** sus cuatro variables de `tokens.css`.
- **Un estilo de sombra por cada `semantic.elevation`,** con su nombre: hoy, `elevation/sm`, `elevation/md` y `elevation/lg`.
  - Es una sombra exterior (`DROP_SHADOW`) con sus piezas enlazadas a las variables de `Primitives` (`setBoundVariableForEffect`):
    - `color`, a `shadow/color`;
    - `offsetX`, `offsetY` y `spread`, a `shadow/offset`;
    - `radius` (el desenfoque), a `shadow/blur`.
  - En la descripción, su variable de `tokens.css`, como `var(--ds-semantic-elevation-sm)`.

### 8. Crea la página Fundamentos

Una página `Fundamentos` que enseña los tokens de forma visual, con una sección por grupo:

| Sección | Qué enseña |
| --- | --- |
| Color · Primitives | Cada escala en una fila (`gray`, `brand`…), más los colores sueltos (`white`, `black-alpha`). |
| Color · Semantic | Por `element`: fondos, textos, iconos, bordes y `backdrop`, cada uno con el primitivo al que apunta. |
| Tipografía | Una frase de ejemplo con cada estilo de texto, con su tamaño, interlineado y peso en píxeles. |
| Espacio | Una barra por cada `space`, de su ancho. |
| Radios | Un cuadrado por cada `radius`. |
| Bordes | Una línea por cada `border-width`. |
| Tamaños de icono | Un cuadrado por cada `icon-size`. |
| Sombras | Una tarjeta con cada estilo de `elevation`. |
| Component | Una tabla por componente, con cada variable, su valor y la variable de `Semantic` a la que apunta. |

- **Cada muestra va enlazada a su variable o a su estilo,** no a un valor escrito, para que cambie sola cuando cambie el token.
- **Cada muestra lleva debajo su nombre en Figma y su nombre del código,** como `color/background/brand` y `var(--ds-semantic-color-background-brand)`.
- **La propia página usa solo el design system:** los textos van con sus estilos de texto (`typography/label`, `typography/caption`…) y los colores, con las variables de `Semantic`.
- **Al terminar, mírala en una captura** y comprueba que nada se corta ni se monta encima de otra cosa.

### 9. Escribe `figma/variables.json`

Apunta lo que hay en Figma después de pasar los tokens, para la próxima vez:

```json
{
  "syncedAt": "2026-12-15T10:30:00Z",
  "figmaFile": "clave del archivo de Figma",
  "connector": "figma-mcp",
  "collections": {
    "Semantic": {
      "id": "VariableCollectionId:…",
      "modes": { "light": "…" },
      "variables": {
        "color/background/brand": {
          "id": "VariableID:…",
          "token": "semantic.color.background.brand.$root",
          "type": "COLOR",
          "aliasOf": "color.brand.400",
          "codeSyntax": "var(--ds-semantic-color-background-brand)",
          "scopes": ["FRAME_FILL", "SHAPE_FILL"]
        }
      }
    }
  },
  "textStyles": { "typography/body": { "id": "S:…", "token": "semantic.typography.body" } },
  "effectStyles": { "elevation/sm": { "id": "S:…", "token": "semantic.elevation.sm" } },
  "notVariables": { "component.card.shadow": "elevation/sm" }
}
```

- **`syncedAt`:** la fecha y la hora en que terminó, en formato ISO 8601 y en UTC.
- **`connector`:** `figma-mcp` o `figma-cli`.
- **Cada variable lleva** su token, su tipo, su valor (`value`, solo en `Primitives`) o el token del que es alias (`aliasOf`), su sintaxis de código y sus `scopes`.
- **`figma/variables.json` es un archivo del repositorio:** va en una rama con su PR, como todo cambio (`AGENTS.md`).

## Resultado

En Figma:

- **Las colecciones `Primitives`, `Semantic` y `Component`,** con una variable por token, menos los breakpoints y las sombras.
- **Los estilos de texto** (`typography/…`) y **los de sombra** (`elevation/…`), enlazados a las variables.
- **La página `Fundamentos`.**

En el repositorio:

- **`figma/variables.json`,** con la fecha en `syncedAt`.

A la persona que lo pidió:

- cuántas variables y estilos se han creado y cuántos se han puesto al día;
- lo que no se ha pasado y por qué;
- lo que sobra en Figma y espera su respuesta.

## Checklist

Antes de terminar, comprueba:

- [ ] `npm run tokens -- --check` estaba al día antes de empezar.
- [ ] Hay tres colecciones, `Primitives`, `Semantic` y `Component`, con los modos del paso 2.
- [ ] Cada colección tiene una variable por token de su nivel, menos `breakpoint` y los de tipo `shadow`. Ni sobra ni falta ninguna.
- [ ] Ningún nombre lleva `$root`, `semantic.` ni `component.`, y todos usan `/` entre carpetas.
- [ ] Todas las de `Semantic` son alias de `Primitives`, y todas las de `Component`, alias de `Semantic`. Ninguna tiene un valor escrito.
- [ ] Cada variable da el mismo valor que en el código: los colores, iguales; los rem, multiplicados por 16.
- [ ] Ninguna variable tiene `ALL_SCOPES`.
- [ ] Las de `Primitives` no se ofrecen en ningún sitio, y las de `icon` solo en el relleno de las formas.
- [ ] Cada variable tiene su sintaxis de código web, igual a su variable de `tokens.css`, escrita como `var(--ds-…)`.
- [ ] Hay un estilo de texto por cada estilo de `semantic.typography`, con sus cuatro propiedades enlazadas:
  - `font-family`, como texto;
  - `font-weight`, como número;
  - `font-size` y `line-height`, en píxeles.
- [ ] Hay un estilo de sombra por cada `semantic.elevation`, con sus piezas enlazadas a `shadow/…`.
- [ ] En la página `Fundamentos`:
  - cada muestra está enlazada a su variable o a su estilo, sin valores escritos;
  - la captura se ve bien.
- [ ] No se ha borrado nada de Figma sin preguntar.
- [ ] `figma/variables.json` está escrito, con `syncedAt` de hoy y una entrada por variable y por estilo, y va en una rama con su PR.
- [ ] Si `figma/variables.json` es nuevo, esa PR añade su línea en Dónde está cada cosa de `AGENTS.md`.
