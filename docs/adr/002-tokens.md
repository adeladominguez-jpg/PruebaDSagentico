# ADR-002 · Tokens: fuente, nombres y marca

- **Decidido por:** Adela
- **Redactado con:** Claude
- **Fecha:** 2 de diciembre de 2026

## Estado

**Propuesto.** Cambia tres partes del [ADR-001](001-alcance.md):

- dónde se definen los tokens (principio 1);
- a qué tokens se aplica el modo oscuro (principio 4);
- la marca.

El resto del ADR-001 sigue igual.

## Contexto

El ADR-001 decía que los tokens se definirían en el bloque `@theme` de `src/index.css`, y que la marca sería el verde azulado `teal-700` con la tipografía del sistema.

Ahora creamos los tokens en un archivo propio, `tokens/tokens.json`, en el **formato DTCG**: el formato estándar para tokens de diseño del grupo de la comunidad W3C (Design Tokens Community Group), en su versión 2025.10. Tenerlos en ese formato permite que otras herramientas, de diseño o de código, lean los mismos valores.

Empezamos por la capa de **primitivos**: los valores en bruto, sin significado, sacados de Tailwind.

Al prepararlos aparecieron tres choques con el ADR-001, que se decidieron así:

1. **Nombres:** el ADR-001 pide nombres en español. Se mantiene el español.
2. **Dónde viven los tokens:** el ADR-001 los ponía en `src/index.css`. Ahora manda `tokens/tokens.json`.
3. **Marca:** hay marca nueva, con color `#79DF88`, gris `#EBE9EB` y tipografía Space Grotesk.

## Decisión

### 1. Fuente única: `tokens/tokens.json`

- Todos los tokens se definen aquí y solo aquí, en formato DTCG 2025.10. Cada grupo lleva su `$type`.
- El bloque `@theme` de `src/index.css` se generará a partir de este archivo cuando conectemos los tokens a Tailwind, y nunca se editará a mano.
- Esto sustituye, en el principio 1 del ADR-001, la frase «Los tokens se definen en un solo sitio: el bloque `@theme` de `src/index.css`». La comprobación del principio 1 no cambia, porque los nombres que lleguen a `src/index.css` saldrán de `tokens.json`.

### 2. Capas

- De momento solo existe la capa de **primitivos**: valores en bruto, sin significado, como `gris-500` o `espaciado-400`.
- Cómo los usarán los componentes se decidirá en otro ADR. Por ejemplo, con otra capa de tokens con significado, como «fondo», «texto» o «peligro».
- **El principio 4 del ADR-001 (claro y oscuro) se aplica a los tokens de color con significado, no a los primitivos.** Un primitivo es un valor fijo, como `marca-400`, y no cambia con el modo. Lo que cambia con el modo es a qué primitivo apunta cada token con significado.

### 3. Nombres

- **En español y sin tildes ni eñe:** `tamano-texto`, `familia-tipografica`. Así se resuelve la duda que dejó abierta el ADR-001.
- **Se mantienen tal cual:**
  - las tallas de texto (`xs`, `sm`, `base`, `lg`, `xl` y de `2xl` a `5xl`);
  - las familias `sans` y `mono`;
  - las palabras del formato DTCG (`$type`, `$value`, `dimension`…), que vienen del estándar.
- Todos los nombres están en el glosario, [`docs/glosario.md`](../glosario.md).

| Grupo | Nombres | Valores |
| --- | --- | --- |
| `color` | `gris`, `azul`, `rojo`, `naranja`, `verde` y `marca`, cada uno de `50` a `950` | En OKLCH, como Tailwind, con su equivalente en hexadecimal |
| `espaciado` | `0`, `050`, `100`, `150`, `200`, `300`, `400`, `500`, `600`, `800`, `1000`, `1200`, `1600`, `2000` y `2400` | En rem: `100` son 4 px (0,25 rem) |
| `radio` | `0`, `050`, `100`, `150`, `200`, `300`, `400`, `600` y `completo` | La misma escala que el espaciado. `completo` redondea del todo |
| `grosor-borde` | `0`, `1`, `2`, `4` y `8` | En px: `1` es 1 px |
| `familia-tipografica` | `sans` y `mono` | `sans` es Space Grotesk, con las del sistema de respaldo. `mono` es la de Tailwind |
| `tamano-texto` | `xs`, `sm`, `base`, `lg`, `xl`, `2xl`, `3xl`, `4xl` y `5xl` | Los de Tailwind, en rem |
| `peso-texto` | `400`, `500`, `600` y `700` | — |
| `interlineado` | `400`, `500`, `600`, `700`, `800`, `900`, `1000` y `1200` | La misma escala que el espaciado, en rem |
| `sombra` | `desplazamiento` (`0`, `100`, `200`, `400`, `800`), `desenfoque` (`100`, `200`, `400`, `800`, `1600`) y `color` (`5`, `10`, `25`) | Desplazamiento y desenfoque en px (`100` es 1 px). El color es negro al 5, 10 o 25 % |
| `punto-corte` | `100`, `200`, `300`, `400` y `500` | 640, 768, 1024, 1280 y 1536 px: `sm`, `md`, `lg`, `xl` y `2xl` en Tailwind |

No hay tokens de animación.

### 4. Colores

- **Gris:** la familia `mauve` de Tailwind, tal cual. `#EBE9EB` tiene exactamente su tono (325,6°) y una claridad entre `mauve-100` y `mauve-200`.
- **Azul, rojo, naranja y verde:** `blue`, `red`, `orange` y `green` de Tailwind, tal cual. Los valores en OKLCH están copiados de Tailwind. El hexadecimal es el color que pinta el navegador en pantallas normales, y coincide con el que publica Tailwind.
- **Marca:** es lo único que no viene de Tailwind.
  - `#79DF88` es exactamente `marca-400`.
  - El resto de la escala sigue la curva de claridad e intensidad del verde de Tailwind, con el tono de la marca, para que se comporte como las demás escalas.

### 5. Marca

Sustituye a la marca del ADR-001:

| | ADR-001 | Ahora |
| --- | --- | --- |
| Color | `teal-700` (`#00786f`) | `#79DF88` (`marca-400`) |
| Tipografía | La del sistema | **Space Grotesk**, con la del sistema de respaldo |

- **Space Grotesk se sirve desde el propio proyecto,** con el paquete `@fontsource/space-grotesk` (licencia libre OFL), sin pedirla a servidores externos. En una app de salud, así no se avisa a nadie de quién abre la app.

## Consecuencias

**Lo que ganamos**

- Todos los valores están en un único archivo, en un formato estándar.
- La página **Fundamentos/Primitivos** de Storybook se pinta leyendo ese archivo: lo que se ve es lo que hay.

**El trabajo que hay que hacer**

- **Generar el bloque `@theme`** a partir de `tokens.json` y conectarlo a Tailwind. Hasta entonces, los componentes siguen como estaban.
- **Decidir en otro ADR la capa con significado** (fondo, texto, borde, peligro…), con un valor para el modo claro y otro para el oscuro.
- **Tener en cuenta el contraste de la marca.**
  - `#79DF88` es un verde claro: con texto blanco encima da 1,65:1.
  - Para texto blanco sobre verde hace falta `marca-700` o un tono más oscuro (`marca-700` da 4,82:1).
  - Sobre `marca-400`, el texto tiene que ser oscuro: `gris-950` da 12:1.
- **Cargar Space Grotesk en la app** cuando se conecten los tokens. Hoy solo se carga en la página de primitivos de Storybook.
- **Actualizar lo que todavía usa la marca antigua:** los componentes (`teal-700`), el favicon y las cifras de contraste de `teal-700` del ADR-001.

**Lo que no cambia**

- El resto del ADR-001: alcance, accesibilidad, idioma y principios 2, 3 y 5.
- Los componentes: esta decisión todavía no los toca.
