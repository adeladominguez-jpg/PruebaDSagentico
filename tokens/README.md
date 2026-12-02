# Cómo se construye un token

Este manual explica cómo se construye cualquier token del design system de Faro, para que todos sigan la misma estructura. Los tokens viven en un solo archivo, [`tokens.json`](tokens.json), en formato **DTCG**, como dice el [ADR-001](../docs/adr/001-alcance.md).

Un **token** es un valor con nombre propio: un color, una medida, una tipografía… Los componentes nunca escriben valores a mano: usan tokens (ADR-001, principio 1).

## 1. Los tres niveles

Cada token pertenece a uno de estos tres niveles, y **cada nivel solo apunta al de abajo**, con un alias. Un alias es un token que, en lugar de un valor, dice «uso el valor de este otro token».

```
component  →  semantic  →  primitive  →  valor
button.background.primary.default.default
           →  color.background.brand.strong.default
                       →  color.brand.700
                                  →  #3a8046
```

| Nivel | Qué es | Su valor | Ejemplo |
| --- | --- | --- | --- |
| **primitive** | Los valores en bruto, sin significado. Salen de Tailwind, más la escala de la marca. | Un valor de verdad: `"#3a8046"`, `"16px"`… **Nunca** un alias. | `color.brand.700` |
| **semantic** | Para qué sirve el valor: el fondo de marca, el texto de peligro… Es lo que cambia entre el modo claro y el oscuro. | **Siempre** un alias a un primitivo. | `color.background.brand.strong.default` |
| **component** | El valor que usa una pieza concreta de un componente. | **Siempre** un alias a un semántico. | `button.background.primary.default.default` |

Reglas:

- **Un primitivo** nunca es un alias.
- **Un semántico** apunta siempre a un primitivo. Nunca lleva un valor escrito a mano, ni apunta a otro semántico o a un componente.
- **Un token de componente** apunta siempre a un semántico. Nunca a un primitivo, ni a un valor escrito a mano.
- **Los componentes** del código usan tokens de componente o semánticos, nunca primitivos.

### Cómo se reconoce el nivel de un token

Por cómo empieza su nombre:

| Si empieza por… | Es… |
| --- | --- |
| `color.` y una familia (`gray`, `blue`, `red`, `orange`, `green`, `brand`), o por `spacing`, `radius`, `border-width`, `font-family`, `font-size`, `font-weight`, `line-height`, `shadow` o `breakpoint` | **primitive** |
| `color.` y un elemento (`background`, `text`, `border`, `icon`) | **semantic** |
| El nombre de un componente de `src/components/` (`button`, `input`, `card`, `badge`) | **component** |

Por eso, dentro de `color`, una familia de primitivos nunca puede llamarse como un elemento, ni al revés.

## 2. Cómo se nombran los tokens de color

Los tokens semánticos de color se nombran con esta fórmula, **siempre con sus cinco partes**:

```
[category].[element].[role].[modifier].[state]
```

| Parte | Qué dice | Valores |
| --- | --- | --- |
| `category` | Qué tipo de token es | `color` |
| `element` | Qué pinta | `background` (fondo), `text` (texto), `border` (borde) e `icon` (icono) |
| `role` | Qué comunica | `neutral`, `brand`, `info`, `success`, `warning` y `danger` |
| `modifier` | Cuánta fuerza tiene | `default`, `subtle` (más suave), `strong` (más intenso) e `inverse` (para usar sobre un fondo oscuro o de color) |
| `state` | En qué momento se usa | `default`, `hover` (con el ratón encima), `pressed` (al pulsar), `focus` (con el foco del teclado) y `disabled` (desactivado) |

Ejemplos:

| Token | Para qué |
| --- | --- |
| `color.background.neutral.default.default` | Fondo normal de la página |
| `color.background.brand.strong.default` | Fondo de marca intenso, como el de un botón principal |
| `color.background.brand.strong.hover` | El mismo fondo con el ratón encima |
| `color.text.neutral.inverse.default` | Texto sobre un fondo oscuro o de color |
| `color.border.danger.default.default` | Borde de un campo con error |

- **Siempre cinco partes.** Si no hay modificador o estado, se escribe `default`. Así ningún nombre es a la vez un token y un grupo, algo que el formato DTCG no permite. Por ejemplo, no puede existir `color.background.brand` con valor y, a la vez, `color.background.brand.hover` debajo.
- **Las listas de valores son cerradas.** Para usar un valor nuevo (por ejemplo, otro `role`), antes se añade a la tabla de arriba.
- **Los tokens de color de un componente** usan la misma fórmula, pero con el nombre del componente en lugar de `category` y, en `role`, la variante del componente:
  - `button.background.primary.default.default`: fondo del botón principal;
  - `badge.text.danger.default.default`: texto de la etiqueta de peligro.

Como en todo el design system, los nombres van en inglés (ADR-001, principio 5), en minúsculas y con guiones entre palabras (`border-width`).

## 3. El formato DTCG

DTCG es el formato estándar para guardar tokens en un archivo JSON que entienden Figma y otras herramientas.

```json
{
  "color": {
    "$type": "color",
    "brand": {
      "700": {
        "$value": "#3a8046",
        "$description": "Verde de la marca, oscuro. Con texto blanco encima da 4,82:1."
      }
    },
    "background": {
      "brand": {
        "strong": {
          "default": {
            "$value": "{color.brand.700}",
            "$description": "Fondo de marca intenso, para la acción principal. Lleva texto blanco encima."
          }
        }
      }
    }
  },
  "button": {
    "background": {
      "$type": "color",
      "primary": {
        "default": {
          "default": {
            "$value": "{color.background.brand.strong.default}",
            "$description": "Fondo del botón principal."
          }
        }
      }
    }
  }
}
```

- **Cada token lleva `$value` y `$description`.**
  - `$value` es el valor, o el alias.
  - `$description` dice, en español, para qué sirve. Es lo que leen las personas y los agentes para elegir el token correcto, así que no basta con repetir el nombre.
- **El `$type` va en su grupo, no en cada token.** Todos los tokens de dentro lo heredan.
  - Va en el grupo más cercano en el que todos los tokens son del mismo tipo: por ejemplo, `color` para todos los colores, o `button.background` dentro de `button`, porque un componente mezcla colores y medidas.
  - Tipos que usamos: `color`, `dimension` (medidas), `fontFamily` y `fontWeight`.
- **Los alias se escriben entre llaves, con la ruta completa del token separada por puntos:** `{color.brand.700}`.
  - El token al que apunta tiene que existir y ser del mismo tipo.
  - Un alias apunta a un token, nunca a un grupo.
- **Cómo se escriben los valores de los primitivos:**

  | Tipo | Formato | Ejemplo |
  | --- | --- | --- |
  | Color | Texto en hexadecimal | `"#4a5565"` |
  | Color con transparencia | Hexadecimal con 8 cifras | `"#00000040"` (negro al 25 %) |
  | Medida | Número y unidad, en `px` o `rem` | `"16px"`, `"1.5rem"` |
  | Familia tipográfica | Lista de fuentes, de la preferida a las de respaldo | `["Space Grotesk", "Arial", "sans-serif"]` |
  | Peso de texto | Número | `600` |

- **Los nombres** no pueden empezar por `$` ni llevar puntos ni llaves. Los números van entre comillas, como cualquier nombre: `"400"`, `"050"`.

## 4. Antes de añadir un token

1. **Busca si ya existe** uno con la misma idea. Una idea, un solo nombre (ADR-001, principio 5).
2. **Elige su nivel:**
   - ¿es un valor en bruto? → primitive;
   - ¿dice para qué sirve? → semantic;
   - ¿es de una pieza de un componente? → component.
3. **Pon su nombre** con las reglas de su nivel: la fórmula de cinco partes si es de color.
4. **Escribe su valor:**
   - un valor de verdad si es primitivo;
   - un alias al nivel de abajo si es semántico o de componente.
5. **Escribe su `$description`,** en español.
6. **Comprueba que su grupo tiene `$type`.**
7. **Si es un color semántico,** comprueba el contraste con su fondo o su texto: AA de WCAG 2.2, como dice el principio 3 del ADR-001.

## Cómo se comprueba

Revisando `tokens.json`:

- **Todos los tokens** tienen `$value` y `$description`, y todos los grupos que contienen tokens tienen `$type`.
- **Los primitivos** no tienen ningún alias.
- **Los semánticos y los de componente** tienen siempre un alias, nunca un valor escrito a mano. El alias apunta a un token que existe, del mismo tipo y del nivel de abajo.
- **Los tokens semánticos de color** tienen exactamente cinco partes, y cada parte sale de su lista cerrada.

## Pendiente

- **Las descripciones de los primitivos actuales.** Hoy la descripción está en cada grupo y no en cada token. Se completará cuando se toque `tokens.json`.
- **El modo claro y el oscuro.** Cada token semántico de color necesita un valor para cada modo (ADR-001, principio 4). Antes de crear el primero hay que decidir cómo se escriben los dos modos en `tokens.json`.
- **Los grupos de componente.** El principio 5 del ADR-001 cierra la lista de grupos de `tokens.json`. Antes de crear el primer token de componente hay que añadir su grupo (`button`, `input`…) a esa lista.
- **Los semánticos que no son de color.** Esta fórmula es solo para los colores. Los semánticos de espaciado, radios o texto se nombrarán cuando hagan falta. Mientras tanto, la regla de niveles se aplica igual: un token de componente nunca apunta a un primitivo.
