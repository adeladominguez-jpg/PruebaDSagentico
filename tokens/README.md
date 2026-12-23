# Cómo se construye un token

Este manual explica cómo se construye cualquier token del design system de Faro, para que todos sigan la misma estructura. Los tokens viven en un solo archivo, [`tokens.json`](tokens.json), en formato **DTCG**, como dice el [ADR-001](../docs/adr/001-alcance.md).

Un **token** es un valor con nombre propio: un color, una medida, una tipografía… Los componentes nunca escriben valores a mano: usan tokens (ADR-001, principio 1).

## 1. Los tres niveles

Cada token pertenece a uno de estos tres niveles, y **cada nivel solo apunta al de abajo**, con un alias. Un alias es un token que, en lugar de un valor, dice «uso el valor de este otro token».

```
component  →  semantic  →  primitive  →  valor
component.button.background.brand
           →  semantic.color.background.brand
                       →  color.brand.400
                                  →  #79df88
```

| Nivel | Dónde vive en `tokens.json` | Qué es | Su valor |
| --- | --- | --- | --- |
| **primitive** | En la raíz: `color`, `spacing`, `radius`, `border-width`, `font-family`, `font-size`, `font-weight`, `line-height`, `shadow` y `breakpoint` | Los valores en bruto, sin significado. Salen de Tailwind (las escalas de `gray`, `blue`, `red`, `orange` y `green`, `white`, y el negro con transparencia, `black-alpha`), más la escala de la marca, `brand`. | Un valor de verdad: `"#79df88"`, `"16px"`… **Nunca** un alias. |
| **semantic** | Dentro del grupo `semantic` | Para qué sirve el valor: el fondo de marca, el texto de peligro, el espacio medio… Es lo que cambiará entre el modo claro y el oscuro. | **Siempre** un alias a un primitivo. |
| **component** | Dentro del grupo `component`, con un grupo por componente: `button`, `input`, `textarea`, `card`, `badge`, `dialog`, `toast` y `switch` | El valor que usa una pieza concreta de un componente. | **Siempre** un alias a un semántico. |

Reglas:

- **Un primitivo** nunca es un alias.
- **Un semántico** apunta siempre a un primitivo. Nunca lleva un valor escrito a mano, ni apunta a otro semántico o a un componente.
- **Un token de componente** apunta siempre a un semántico. Nunca a un primitivo, ni a un valor escrito a mano.
- **Los componentes** del código usan tokens de componente o semánticos, nunca primitivos.

Cada nivel tiene su grupo, como las colecciones de variables de Figma. Así un semántico puede llamarse igual que un primitivo sin chocar: `semantic.radius.full` apunta a `radius.full`.

## 2. Cómo se nombran los tokens semánticos

### Color

Los tokens de color usan esta fórmula:

```
[category].[element].[role].[modifier].[state]
```

| Parte | Qué dice | Valores |
| --- | --- | --- |
| `category` | Qué tipo de token es | `color` |
| `element` | Qué pinta | `background` (fondo), `text` (texto), `icon` (icono), `border` (borde) y `backdrop` (lo que oscurece la página detrás de un diálogo) |
| `role` | Qué comunica | `neutral`, `brand`, `info`, `success`, `warning` y `danger`. Además, solo en `border`, `focus`: los dos anillos que marcan el elemento activo con el teclado. El de color va en `$root` y el blanco de fuera, en `inverted`. |
| `modifier` | Cuánta fuerza tiene | `subtle` (más suave), `strong` (más intenso) e `inverted` (para usar encima del fondo intenso de su rol, o de un fondo oscuro) |
| `state` | En qué momento se usa | `hover` (con el ratón encima), `pressed` (al pulsar) y `disabled` (desactivado) |

- **`category`, `element` y `role` son obligatorios.** `modifier` y `state` solo se ponen cuando hacen falta.
- **El valor base de un rol que tiene variantes va en `$root`.** El formato DTCG no deja que un nombre sea a la vez un token y un grupo, y `$root` es su nombre reservado para el valor base de un grupo. Por ejemplo, `color.background.brand` tiene un valor base y, además, `subtle`, `hover` y `pressed`:

  ```json
  "brand": {
    "$root":   { "$value": "{color.brand.400}", "$description": "Fondo de marca…" },
    "subtle":  { "$value": "{color.brand.50}",  "$description": "Fondo de marca suave…" },
    "hover":   { "$value": "{color.brand.500}", "$description": "Fondo de marca con el ratón encima." }
  }
  ```

  Si un rol no tiene variantes, es un token normal, sin `$root`, como `color.border.brand`.
- **Las listas de valores son cerradas.** Para usar un valor nuevo (por ejemplo, otro `role`), antes se añade a la tabla de arriba.
- **El rojo se llama `danger`,** y no `error` (ADR-001, principio 5). Los componentes lo usan en su variante `error`, como dice `docs/prop-map.md`.

Ejemplos:

| Token | Para qué |
| --- | --- |
| `semantic.color.background.neutral.$root` | Fondo principal de la página |
| `semantic.color.background.brand.hover` | Fondo de marca con el ratón encima |
| `semantic.color.text.danger.$root` | Texto de error sobre fondos claros |
| `semantic.color.text.danger.inverted` | Texto sobre el fondo intenso de peligro |
| `semantic.color.border.focus.$root` | Anillo de color del foco del teclado, pegado al elemento |
| `semantic.color.border.focus.inverted` | Anillo blanco del foco del teclado, por fuera del de color |

### Tipografía, espaciado, radios, grosores, sombras y tamaños de icono

| Grupo | Cómo se nombra | Ejemplo |
| --- | --- | --- |
| `typography` | `[estilo].[propiedad]`. Los estilos son `display`, `heading`, `heading-sm`, `title`, `body`, `label`, `label-lg` y `caption`, y cada uno tiene `font-family`, `font-size`, `line-height` y `font-weight`. La letra de `body` es la de toda la app. El interlineado es siempre un alias a la escala `line-height`, nunca una proporción como `1.5`. | `semantic.typography.body.line-height` → `{line-height.600}` |
| `space` | En tallas: `none`, `2xs`, `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl`, `4xl` y `5xl` | `semantic.space.md` → `{spacing.300}` |
| `radius` | En tallas: `none`, `sm`, `md`, `lg`, `xl` y `full` | `semantic.radius.md` → `{radius.200}` |
| `border-width` | `default`, `strong` y `focus` | `semantic.border-width.focus` → `{border-width.2}` |
| `elevation` | `sm`, `md` y `lg`. Cada sombra se monta con piezas de `shadow`. | `semantic.elevation.md` |
| `icon-size` | En tallas: `xs` (12 px), `sm` (14 px), `md` (16 px), `lg` (18 px) y `xl` (20 px). Apuntan a la escala `spacing` y se usan con `size-`, que pone el ancho y el alto a la vez. Lo añade el ADR-002. | `semantic.icon-size.md` → `{spacing.400}` |

No hay tokens de layout.

### Componentes

Los tokens de componente viven en el grupo `component`, en el mismo orden que los semánticos y con el componente delante.

- **Colores:** `[componente].[element].[role].[modifier].[state]`, con el mismo rol, modificador y estado que el semántico al que apuntan.
  - `component.button.background.brand` → `{semantic.color.background.brand.$root}`
  - `component.button.background.brand.hover` → `{semantic.color.background.brand.hover}`
  - `component.button.icon.brand.inverted` → `{semantic.color.icon.brand.inverted}`
- **El rol es el del semántico, no la variante del componente.** La `$description` de cada token dice en qué variante se usa:

  | Componente | Variante | Rol que usa |
  | --- | --- | --- |
  | Button | `primary` | `brand` (fondo de marca, texto `brand.inverted`) |
  | Button | `secondary` | `neutral` (fondo neutro, borde `neutral.strong`) |
  | Button | `ghost` | Sin fondo en reposo, texto e icono `brand`, y los fondos `neutral.hover` y `neutral.pressed` |
  | Button | `error` | `danger` |
  | Badge | `secondary`, `info`, `success`, `warning` y `error` | Su rol, con el fondo `subtle`: `neutral` en `secondary` y `danger` en `error` |
  | Toast | `secondary`, `info`, `success`, `warning` y `error` | `secondary`, el fondo `neutral` con el borde `neutral`; las demás, el fondo `subtle` y el borde de su rol (`danger` en `error`). El texto es `neutral` en todas. |

- **Las demás partes** se nombran `[componente].[propiedad]`, y si cambian con la talla o con la parte del componente, añaden la talla (`sm`, `md`, `lg`) o la parte (`label`, `value`, `message`, `title`, `description`) al final:
  - `component.button.padding-x.md` → `{semantic.space.lg}`
  - `component.button.radius` → `{semantic.radius.md}`
  - `component.input.font-size.label` → `{semantic.typography.label.font-size}`
  - `component.card.shadow` → `{semantic.elevation.sm}`
  - `component.badge.icon-size.sm` → `{semantic.icon-size.xs}`
- **Propiedades que usamos:** `padding`, `padding-x`, `padding-y`, `footer-padding-top`, `region-padding` (la separación entre un aviso y los bordes de la pantalla), `gap`, `header-gap`, `text-gap`, `footer-gap`, `message-gap`, `radius`, `icon-radius`, `border-width`, `focus-offset`, `font-size`, `line-height`, `font-weight`, `shadow` e `icon-size`.
- **Un token por cada parte que tiene color, espaciado, borde, radio, tipografía, sombra o tamaño de icono,** y por cada variante, talla o estado que cambia algo.

Como en todo el design system, los nombres van en inglés (ADR-001, principio 5), en minúsculas y con guiones entre palabras (`border-width`).

## 3. El formato DTCG

DTCG es el formato estándar para guardar tokens en un archivo JSON que entienden Figma y otras herramientas.

```json
{
  "color": {
    "$type": "color",
    "brand": {
      "400": { "$value": "#79df88", "$description": "Color principal de la marca" }
    }
  },
  "semantic": {
    "color": {
      "$type": "color",
      "background": {
        "brand": {
          "$root": {
            "$value": "{color.brand.400}",
            "$description": "Fondo de marca para la acción principal. Lleva encima text.brand.inverted, que es oscuro."
          }
        }
      }
    },
    "elevation": {
      "$type": "shadow",
      "sm": {
        "$value": {
          "color": "{shadow.color.10}",
          "offsetX": "{shadow.offset.0}",
          "offsetY": "{shadow.offset.100}",
          "blur": "{shadow.blur.200}",
          "spread": "{shadow.offset.0}"
        },
        "$description": "Un poco por encima de la página, como una tarjeta."
      }
    }
  }
}
```

- **Cada token lleva `$value` y `$description`.**
  - `$value` es el valor, o el alias.
  - `$description` dice, en español, para qué sirve. Es lo que leen las personas y los agentes para elegir el token correcto, así que no basta con repetir el nombre.
- **El `$type` va en su grupo,** y todos los tokens de dentro lo heredan.
  - Va en el grupo más cercano en el que todos los tokens son del mismo tipo: `semantic.color` para todos los colores, o `semantic.space` para el espaciado.
  - Si un grupo mezcla tipos, como cada estilo de `typography` (que tiene medidas y un peso), el `$type` va en cada token.
  - Tipos que usamos: `color`, `dimension` (medidas), `fontFamily`, `fontWeight` y `shadow`.
- **Los alias se escriben entre llaves, con la ruta completa del token separada por puntos:** `{color.brand.400}`.
  - Para el valor base de un grupo, la ruta acaba en `$root`: `{semantic.color.background.neutral.$root}`.
  - El token al que apunta tiene que existir y ser del mismo tipo.
  - Un alias apunta a un token, nunca a un grupo.
- **Las sombras (`$type: shadow`) se montan por piezas:** su `$value` junta `color`, `offsetX`, `offsetY`, `blur` y `spread`, y cada pieza es un alias a una pieza de `shadow`. `spread` usa `shadow.offset.0`, que vale 0px.
- **Cómo se escriben los valores de los primitivos:**

  | Tipo | Formato | Ejemplo |
  | --- | --- | --- |
  | Color | Texto en hexadecimal | `"#4a5565"` |
  | Color con transparencia | Hexadecimal con 8 cifras | `"#00000040"` (negro al 25 %) |
  | Medida | Número y unidad, en `px` o `rem` | `"16px"`, `"1.5rem"` |
  | Familia tipográfica | Lista de fuentes, de la preferida a las de respaldo | `["Space Grotesk", "Arial", "sans-serif"]` |
  | Peso de texto | Número | `600` |

- **Los nombres** no pueden empezar por `$`, salvo `$root`, ni llevar puntos ni llaves. Los números van entre comillas, como cualquier nombre: `"400"`, `"050"`.

## 4. Antes de añadir un token

1. **Busca si ya existe** uno con la misma idea. Una idea, un solo nombre (ADR-001, principio 5).
2. **Elige su nivel:**
   - ¿es un valor en bruto? → primitive, en la raíz;
   - ¿dice para qué sirve? → semantic, dentro de `semantic`;
   - ¿es de una pieza de un componente? → component, dentro de `component`.
3. **Pon su nombre** con las reglas de su nivel y su grupo.
4. **Escribe su valor:**
   - un valor de verdad si es primitivo;
   - un alias al nivel de abajo si es semántico o de componente.
5. **Escribe su `$description`,** en español.
6. **Comprueba que tiene `$type`,** en su grupo o, si el grupo mezcla tipos, en el propio token.
7. **Si es un color semántico,** comprueba su contraste: AA de WCAG 2.2, como dice el principio 3 del ADR-001. El texto pide 4,5:1; los iconos y los bordes que informan, 3:1.
   - **Si es un fondo,** añádelo a su grupo en [`contrast-pairs.json`](contrast-pairs.json): `light` si lleva texto normal y `strong` si lleva texto `inverted`. Un texto, un icono o un borde nuevo no hace falta añadirlo: entra solo en su regla por su nombre.
   - **Si tiene transparencia,** como `color.backdrop.neutral`, su contraste no se puede medir, porque depende de lo que tenga debajo. Solo vale para algo que no lleva nada encima ni sirve para reconocer un control, y va en `exempt`, con el motivo.
   - **Ejecuta `npm run contrast`.** Calcula el contraste de todas las parejas y lo escribe en [`docs/contraste.md`](../docs/contraste.md). Si un fondo no está en ningún grupo, se para y lo dice.
   - La página **Fundamentos/Semánticos** de Storybook enseña cada color con su fondo.
8. **Ejecuta `npm run tokens`** y sube los archivos que cambien en la misma PR que `tokens.json`. Si el token es de un componente y su propiedad es nueva (por ejemplo, `icon-size`), el script avisa de que no sabe qué clase darle: hay que añadir la regla en `scripts/build-tokens.mjs`.

## 5. De `tokens.json` al código

El navegador no lee `tokens.json`. El comando `npm run tokens` (el script `scripts/build-tokens.mjs`) genera a partir de él estos archivos, que no se editan a mano:

- **`src/styles/tokens.css`:** una variable CSS por token, como `--ds-component-button-background-brand`. Los alias apuntan a la variable de su token, así que la cadena componente → semántico → primitivo se mantiene.
- **`src/styles/theme.css`:** el bloque `@theme` de Tailwind. Convierte cada token semántico y de componente en una clase, como `bg-button-background-brand`. Además, pone en toda la app la letra de `semantic.typography.body.font-family`.
- **`src/styles/token-classes.json`:** la clase de cada token, para la página **Fundamentos/Semánticos** de Storybook.
- **[`docs/tokens.md`](../docs/tokens.md):** la tabla de cada token con su clase, y cómo se forma el nombre de una clase.

Los componentes usan esas clases y nunca un valor de la paleta o de las escalas de Tailwind: `bg-button-background-brand`, y no `bg-teal-700`. Antes de escribir, el script comprueba que ninguna clase nueva se llama igual que una de Tailwind y que no cambia ninguna de sus escalas. Si algo choca, se para y no escribe nada.

## 6. Reglas de uso

Que cada token se use para lo que dice su nombre es algo que un script no puede comprobar del todo. Por eso estas reglas se repasan a mano. Varias salen de la auditoría ([`docs/audit.md`](../docs/audit.md)). Los nombres van sin `semantic.color.` delante.

- **El título de una sección es un `h2` sin clases,** como `<h2>Próximas</h2>`: `src/index.css` ya le pone el estilo `typography.heading-sm`. Así la pantalla no le da estilo, como pide el principio 2 del ADR-001. El de la pantalla es PageTitle.
- **El texto secundario nunca es el texto principal.** `text.neutral.subtle` es para ayudas, descripciones y fechas; lo que se lee primero usa `text.neutral`.
- **Cada token pinta lo que dice su `element`:** los de `text`, texto; los de `background`, fondos; los de `icon`, iconos; y los de `border`, bordes. La auditoría encontró un color de fondo usado como texto (`text-teal-100`).
- **Sobre un fondo intenso, el texto y el icono `inverted` de su rol:** sobre `background.brand`, `text.brand.inverted`; sobre `background.neutral.inverted`, `text.neutral.inverted`. Sobre los fondos claros y los `subtle`, el texto normal de su rol. Son las parejas que mide `npm run contrast`.
- **Cada rol, para lo que comunica, no por su color.** `danger` es para errores y para acciones que borran o no tienen vuelta atrás; `warning`, para lo que hay que vigilar; `success`, para lo que ha ido bien; `info`, para un dato útil; y `brand`, para la acción principal y lo que es de la marca. Nunca `danger` para que algo destaque.
- **Una idea, un token.** Todo lo que dice «error» usa el rol `danger`, y todo texto secundario, `text.neutral.subtle`. La auditoría encontró tres rojos para «error» y tres grises para el texto secundario.
- **El borde de un control es `border.neutral.strong`.** `border.neutral` es decorativo, para separar zonas, y no llega a 3:1.
- **El foco lleva siempre sus dos anillos juntos:** `border.focus` por dentro y `border.focus.inverted` por fuera. Nunca uno solo ni otro color.
- **Los tokens de un componente solo los usa ese componente.** Otra pieza que quiere el mismo color no toma `button.background.brand`: tiene sus propios tokens, que apuntan al mismo semántico. La auditoría encontró la burbuja del chat con los colores de Button `primary`.
- **Lo `disabled` es solo para lo desactivado.** `text.neutral.disabled` no llega al contraste mínimo, así que nunca sirve para un texto que hay que leer.

## Cómo se comprueba

Revisando `tokens.json`:

- **Todos los tokens semánticos y de componente** tienen `$value`, `$description` y `$type` (heredado o propio).
- **Los primitivos** no tienen ningún alias.
- **Los semánticos y los de componente** tienen siempre un alias, nunca un valor escrito a mano. En las sombras, lo es cada pieza. El alias apunta a un token que existe, del mismo tipo y del nivel de abajo.
- **Los tokens semánticos de color** siguen la fórmula, y cada parte sale de su lista cerrada.
- **Los archivos generados están al día:** `npm run tokens -- --check` lo comprueba sin escribir nada, y da error si alguno no coincide con `tokens.json`.

## Pendiente

- **Las descripciones de los primitivos.** Hoy la descripción está en cada grupo y no en cada token. Se completará cuando se toquen los primitivos.
- **El modo oscuro.** Los colores semánticos solo tienen el valor del modo claro. El principio 4 del ADR-001 pide uno para cada modo, y antes de añadirlo hay que decidir cómo se escriben los dos en `tokens.json`.
- **La altura y el ancho de los componentes.** No hay semánticos para ellos, así que los componentes todavía no tienen tokens de altura ni de ancho: usan la escala de Tailwind, como permite el principio 1 del ADR-001.
