# Contraste

> **Archivo generado**: no lo edites a mano. Sale de [`tokens/contrast-pairs.json`](../tokens/contrast-pairs.json) y [`tokens/tokens.json`](../tokens/tokens.json) con `npm run contrast`.

El contraste de cada color semántico sobre los fondos en los que puede ir. Las parejas no se escriben una a una: salen de unas pocas reglas por grupos. Así, un color nuevo de texto, icono o borde entra solo en su regla por su nombre, y un fondo nuevo solo hay que añadirlo a su grupo.

**Resumen:** 330 parejas. 282 cumplen ✅ y 48 no cumplen ❌.

El contraste se calcula con la fórmula de WCAG 2.2 y se escribe con dos decimales, sin redondear hacia arriba: 4,499 sale como 4,49 y no llega a 4,5.

## Cómo se forman las parejas

### Reglas

Cada regla junta unos colores, por el principio de su nombre, con un grupo de fondos.

| Regla | Colores | Sobre | Tipo | Mínimo | Parejas |
| --- | --- | --- | --- | --- | ---: |
| 1. Texto sobre fondos claros | `color.text` que no terminan en `inverted` | Fondos claros (`light`) | `text`: texto | 4,5:1 | 70 |
| 2. Texto inverted sobre fondos fuertes | `color.text` que terminan en `inverted` | Fondos fuertes (`strong`) | `text`: texto | 4,5:1 | 60 |
| 3. Bordes sobre fondos claros | `color.border` que no terminan en `inverted` | Fondos claros (`light`) | `ui`: interfaz (iconos y bordes) | 3:1 | 70 |
| 4. Iconos, como el texto | `color.icon` que no terminan en `inverted` | Fondos claros (`light`) | `ui`: interfaz (iconos y bordes) | 3:1 | 70 |
| 4. Iconos, como el texto | `color.icon` que terminan en `inverted` | Fondos fuertes (`strong`) | `ui`: interfaz (iconos y bordes) | 3:1 | 60 |

### Grupos de fondos

**Fondos claros (`light`).** Llevan encima texto, iconos y bordes normales, los que no terminan en inverted.

- `color.background.neutral` (#ffffff)
- `color.background.neutral.subtle` (#f3f4f6)
- `color.background.neutral.strong` (#e5e7eb)
- `color.background.neutral.hover` (#f3f4f6)
- `color.background.neutral.pressed` (#e5e7eb)
- `color.background.brand.subtle` (#f4fcf4)
- `color.background.info.subtle` (#eff6ff)
- `color.background.success.subtle` (#f0fdf4)
- `color.background.warning.subtle` (#fff7ed)
- `color.background.danger.subtle` (#fef2f2)

**Fondos fuertes (`strong`).** Llevan encima texto e iconos inverted.

- `color.background.brand` (#79df88)
- `color.background.brand.hover` (#5bc86e)
- `color.background.brand.pressed` (#47a558)
- `color.background.info` (#155dfc)
- `color.background.success` (#008236)
- `color.background.warning` (#ff8904)
- `color.background.danger` (#e7000b)
- `color.background.danger.hover` (#c10007)
- `color.background.danger.pressed` (#9f0712)
- `color.background.neutral.inverted` (#101828)

### Sin contraste

Estos tokens no entran en ninguna regla, porque no necesitan contraste.

| Tokens | Por qué |
| --- | --- |
| `*.disabled`: `color.background.neutral.disabled`, `color.text.neutral.disabled`, `color.icon.neutral.disabled` | Lo desactivado no necesita contraste (criterios 1.4.3 y 1.4.11 de WCAG 2.2). Vale para el texto, los iconos y el fondo desactivados. |
| `color.border.neutral` | Borde decorativo: separa zonas, como la línea del pie de una tarjeta, y no sirve para reconocer un control (criterio 1.4.11). |

## Parejas que no cumplen (48)

| Regla | Color | Fondo | Contraste | Mínimo |
| --- | --- | --- | ---: | ---: |
| 2 | `color.text.neutral.inverted` (#ffffff) | `color.background.brand` (#79df88) | 1,65:1 | 4,5:1 |
| 2 | `color.text.neutral.inverted` (#ffffff) | `color.background.brand.hover` (#5bc86e) | 2,11:1 | 4,5:1 |
| 2 | `color.text.neutral.inverted` (#ffffff) | `color.background.brand.pressed` (#47a558) | 3,09:1 | 4,5:1 |
| 2 | `color.text.neutral.inverted` (#ffffff) | `color.background.warning` (#ff8904) | 2,37:1 | 4,5:1 |
| 2 | `color.text.brand.inverted` (#030712) | `color.background.info` (#155dfc) | 3,83:1 | 4,5:1 |
| 2 | `color.text.brand.inverted` (#030712) | `color.background.success` (#008236) | 4,07:1 | 4,5:1 |
| 2 | `color.text.brand.inverted` (#030712) | `color.background.danger` (#e7000b) | 4,22:1 | 4,5:1 |
| 2 | `color.text.brand.inverted` (#030712) | `color.background.danger.hover` (#c10007) | 3,13:1 | 4,5:1 |
| 2 | `color.text.brand.inverted` (#030712) | `color.background.danger.pressed` (#9f0712) | 2,40:1 | 4,5:1 |
| 2 | `color.text.brand.inverted` (#030712) | `color.background.neutral.inverted` (#101828) | 1,13:1 | 4,5:1 |
| 2 | `color.text.info.inverted` (#ffffff) | `color.background.brand` (#79df88) | 1,65:1 | 4,5:1 |
| 2 | `color.text.info.inverted` (#ffffff) | `color.background.brand.hover` (#5bc86e) | 2,11:1 | 4,5:1 |
| 2 | `color.text.info.inverted` (#ffffff) | `color.background.brand.pressed` (#47a558) | 3,09:1 | 4,5:1 |
| 2 | `color.text.info.inverted` (#ffffff) | `color.background.warning` (#ff8904) | 2,37:1 | 4,5:1 |
| 2 | `color.text.success.inverted` (#ffffff) | `color.background.brand` (#79df88) | 1,65:1 | 4,5:1 |
| 2 | `color.text.success.inverted` (#ffffff) | `color.background.brand.hover` (#5bc86e) | 2,11:1 | 4,5:1 |
| 2 | `color.text.success.inverted` (#ffffff) | `color.background.brand.pressed` (#47a558) | 3,09:1 | 4,5:1 |
| 2 | `color.text.success.inverted` (#ffffff) | `color.background.warning` (#ff8904) | 2,37:1 | 4,5:1 |
| 2 | `color.text.warning.inverted` (#030712) | `color.background.info` (#155dfc) | 3,83:1 | 4,5:1 |
| 2 | `color.text.warning.inverted` (#030712) | `color.background.success` (#008236) | 4,07:1 | 4,5:1 |
| 2 | `color.text.warning.inverted` (#030712) | `color.background.danger` (#e7000b) | 4,22:1 | 4,5:1 |
| 2 | `color.text.warning.inverted` (#030712) | `color.background.danger.hover` (#c10007) | 3,13:1 | 4,5:1 |
| 2 | `color.text.warning.inverted` (#030712) | `color.background.danger.pressed` (#9f0712) | 2,40:1 | 4,5:1 |
| 2 | `color.text.warning.inverted` (#030712) | `color.background.neutral.inverted` (#101828) | 1,13:1 | 4,5:1 |
| 2 | `color.text.danger.inverted` (#ffffff) | `color.background.brand` (#79df88) | 1,65:1 | 4,5:1 |
| 2 | `color.text.danger.inverted` (#ffffff) | `color.background.brand.hover` (#5bc86e) | 2,11:1 | 4,5:1 |
| 2 | `color.text.danger.inverted` (#ffffff) | `color.background.brand.pressed` (#47a558) | 3,09:1 | 4,5:1 |
| 2 | `color.text.danger.inverted` (#ffffff) | `color.background.warning` (#ff8904) | 2,37:1 | 4,5:1 |
| 3 | `color.border.warning` (#f54900) | `color.background.neutral.strong` (#e5e7eb) | 2,90:1 | 3:1 |
| 3 | `color.border.warning` (#f54900) | `color.background.neutral.pressed` (#e5e7eb) | 2,90:1 | 3:1 |
| 4 | `color.icon.warning` (#f54900) | `color.background.neutral.strong` (#e5e7eb) | 2,90:1 | 3:1 |
| 4 | `color.icon.warning` (#f54900) | `color.background.neutral.pressed` (#e5e7eb) | 2,90:1 | 3:1 |
| 4 | `color.icon.neutral.inverted` (#ffffff) | `color.background.brand` (#79df88) | 1,65:1 | 3:1 |
| 4 | `color.icon.neutral.inverted` (#ffffff) | `color.background.brand.hover` (#5bc86e) | 2,11:1 | 3:1 |
| 4 | `color.icon.neutral.inverted` (#ffffff) | `color.background.warning` (#ff8904) | 2,37:1 | 3:1 |
| 4 | `color.icon.brand.inverted` (#030712) | `color.background.danger.pressed` (#9f0712) | 2,40:1 | 3:1 |
| 4 | `color.icon.brand.inverted` (#030712) | `color.background.neutral.inverted` (#101828) | 1,13:1 | 3:1 |
| 4 | `color.icon.info.inverted` (#ffffff) | `color.background.brand` (#79df88) | 1,65:1 | 3:1 |
| 4 | `color.icon.info.inverted` (#ffffff) | `color.background.brand.hover` (#5bc86e) | 2,11:1 | 3:1 |
| 4 | `color.icon.info.inverted` (#ffffff) | `color.background.warning` (#ff8904) | 2,37:1 | 3:1 |
| 4 | `color.icon.success.inverted` (#ffffff) | `color.background.brand` (#79df88) | 1,65:1 | 3:1 |
| 4 | `color.icon.success.inverted` (#ffffff) | `color.background.brand.hover` (#5bc86e) | 2,11:1 | 3:1 |
| 4 | `color.icon.success.inverted` (#ffffff) | `color.background.warning` (#ff8904) | 2,37:1 | 3:1 |
| 4 | `color.icon.warning.inverted` (#030712) | `color.background.danger.pressed` (#9f0712) | 2,40:1 | 3:1 |
| 4 | `color.icon.warning.inverted` (#030712) | `color.background.neutral.inverted` (#101828) | 1,13:1 | 3:1 |
| 4 | `color.icon.danger.inverted` (#ffffff) | `color.background.brand` (#79df88) | 1,65:1 | 3:1 |
| 4 | `color.icon.danger.inverted` (#ffffff) | `color.background.brand.hover` (#5bc86e) | 2,11:1 | 3:1 |
| 4 | `color.icon.danger.inverted` (#ffffff) | `color.background.warning` (#ff8904) | 2,37:1 | 3:1 |

## Todas las parejas

Cada fila es un color, y cada columna, un fondo (sin `color.background.` delante). ✅ cumple y ❌ no llega al mínimo.

### 1. Texto sobre fondos claros

`color.text` que no terminan en `inverted`, sobre los fondos del grupo `light`. Tipo `text`, mínimo 4,5:1.

| Color | `neutral` | `neutral.subtle` | `neutral.strong` | `neutral.hover` | `neutral.pressed` | `brand.subtle` | `info.subtle` | `success.subtle` | `warning.subtle` | `danger.subtle` |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `color.text.neutral` | 17,74 ✅ | 16,12 ✅ | 14,33 ✅ | 16,12 ✅ | 14,33 ✅ | 16,96 ✅ | 16,30 ✅ | 16,95 ✅ | 16,71 ✅ | 16,22 ✅ |
| `color.text.neutral.subtle` | 7,55 ✅ | 6,86 ✅ | 6,10 ✅ | 6,86 ✅ | 6,10 ✅ | 7,22 ✅ | 6,94 ✅ | 7,22 ✅ | 7,11 ✅ | 6,90 ✅ |
| `color.text.brand` | 6,95 ✅ | 6,32 ✅ | 5,62 ✅ | 6,32 ✅ | 5,62 ✅ | 6,65 ✅ | 6,39 ✅ | 6,64 ✅ | 6,55 ✅ | 6,36 ✅ |
| `color.text.info` | 6,83 ✅ | 6,20 ✅ | 5,51 ✅ | 6,20 ✅ | 5,51 ✅ | 6,53 ✅ | 6,27 ✅ | 6,52 ✅ | 6,43 ✅ | 6,24 ✅ |
| `color.text.success` | 7,13 ✅ | 6,48 ✅ | 5,76 ✅ | 6,48 ✅ | 5,76 ✅ | 6,81 ✅ | 6,55 ✅ | 6,81 ✅ | 6,71 ✅ | 6,51 ✅ |
| `color.text.warning` | 7,36 ✅ | 6,69 ✅ | 5,95 ✅ | 6,69 ✅ | 5,95 ✅ | 7,04 ✅ | 6,77 ✅ | 7,04 ✅ | 6,94 ✅ | 6,73 ✅ |
| `color.text.danger` | 6,42 ✅ | 5,83 ✅ | 5,18 ✅ | 5,83 ✅ | 5,18 ✅ | 6,13 ✅ | 5,90 ✅ | 6,13 ✅ | 6,04 ✅ | 5,86 ✅ |

### 2. Texto inverted sobre fondos fuertes

`color.text` que terminan en `inverted`, sobre los fondos del grupo `strong`. Tipo `text`, mínimo 4,5:1.

| Color | `brand` | `brand.hover` | `brand.pressed` | `info` | `success` | `warning` | `danger` | `danger.hover` | `danger.pressed` | `neutral.inverted` |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `color.text.neutral.inverted` | 1,65 ❌ | 2,11 ❌ | 3,09 ❌ | 5,24 ✅ | 4,94 ✅ | 2,37 ❌ | 4,76 ✅ | 6,42 ✅ | 8,35 ✅ | 17,74 ✅ |
| `color.text.brand.inverted` | 12,19 ✅ | 9,52 ✅ | 6,51 ✅ | 3,83 ❌ | 4,07 ❌ | 8,46 ✅ | 4,22 ❌ | 3,13 ❌ | 2,40 ❌ | 1,13 ❌ |
| `color.text.info.inverted` | 1,65 ❌ | 2,11 ❌ | 3,09 ❌ | 5,24 ✅ | 4,94 ✅ | 2,37 ❌ | 4,76 ✅ | 6,42 ✅ | 8,35 ✅ | 17,74 ✅ |
| `color.text.success.inverted` | 1,65 ❌ | 2,11 ❌ | 3,09 ❌ | 5,24 ✅ | 4,94 ✅ | 2,37 ❌ | 4,76 ✅ | 6,42 ✅ | 8,35 ✅ | 17,74 ✅ |
| `color.text.warning.inverted` | 12,19 ✅ | 9,52 ✅ | 6,51 ✅ | 3,83 ❌ | 4,07 ❌ | 8,46 ✅ | 4,22 ❌ | 3,13 ❌ | 2,40 ❌ | 1,13 ❌ |
| `color.text.danger.inverted` | 1,65 ❌ | 2,11 ❌ | 3,09 ❌ | 5,24 ✅ | 4,94 ✅ | 2,37 ❌ | 4,76 ✅ | 6,42 ✅ | 8,35 ✅ | 17,74 ✅ |

### 3. Bordes sobre fondos claros

`color.border` que no terminan en `inverted`, sobre los fondos del grupo `light`. Tipo `ui`, mínimo 3:1.

| Color | `neutral` | `neutral.subtle` | `neutral.strong` | `neutral.hover` | `neutral.pressed` | `brand.subtle` | `info.subtle` | `success.subtle` | `warning.subtle` | `danger.subtle` |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `color.border.neutral.strong` | 4,83 ✅ | 4,39 ✅ | 3,90 ✅ | 4,39 ✅ | 3,90 ✅ | 4,62 ✅ | 4,44 ✅ | 4,62 ✅ | 4,55 ✅ | 4,42 ✅ |
| `color.border.brand` | 4,82 ✅ | 4,38 ✅ | 3,89 ✅ | 4,38 ✅ | 3,89 ✅ | 4,60 ✅ | 4,42 ✅ | 4,60 ✅ | 4,54 ✅ | 4,40 ✅ |
| `color.border.info` | 5,24 ✅ | 4,76 ✅ | 4,23 ✅ | 4,76 ✅ | 4,23 ✅ | 5,01 ✅ | 4,82 ✅ | 5,01 ✅ | 4,94 ✅ | 4,79 ✅ |
| `color.border.success` | 4,94 ✅ | 4,49 ✅ | 3,99 ✅ | 4,49 ✅ | 3,99 ✅ | 4,72 ✅ | 4,54 ✅ | 4,72 ✅ | 4,65 ✅ | 4,52 ✅ |
| `color.border.warning` | 3,59 ✅ | 3,26 ✅ | 2,90 ❌ | 3,26 ✅ | 2,90 ❌ | 3,44 ✅ | 3,30 ✅ | 3,43 ✅ | 3,38 ✅ | 3,28 ✅ |
| `color.border.danger` | 4,76 ✅ | 4,33 ✅ | 3,85 ✅ | 4,33 ✅ | 3,85 ✅ | 4,56 ✅ | 4,38 ✅ | 4,55 ✅ | 4,49 ✅ | 4,36 ✅ |
| `color.border.focus` | 9,03 ✅ | 8,21 ✅ | 7,29 ✅ | 8,21 ✅ | 7,29 ✅ | 8,63 ✅ | 8,30 ✅ | 8,63 ✅ | 8,51 ✅ | 8,26 ✅ |

### 4. Iconos, como el texto: normales, sobre fondos claros

`color.icon` que no terminan en `inverted`, sobre los fondos del grupo `light`. Tipo `ui`, mínimo 3:1.

| Color | `neutral` | `neutral.subtle` | `neutral.strong` | `neutral.hover` | `neutral.pressed` | `brand.subtle` | `info.subtle` | `success.subtle` | `warning.subtle` | `danger.subtle` |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `color.icon.neutral` | 10,30 ✅ | 9,36 ✅ | 8,32 ✅ | 9,36 ✅ | 8,32 ✅ | 9,85 ✅ | 9,46 ✅ | 9,84 ✅ | 9,70 ✅ | 9,42 ✅ |
| `color.icon.neutral.subtle` | 4,83 ✅ | 4,39 ✅ | 3,90 ✅ | 4,39 ✅ | 3,90 ✅ | 4,62 ✅ | 4,44 ✅ | 4,62 ✅ | 4,55 ✅ | 4,42 ✅ |
| `color.icon.brand` | 4,82 ✅ | 4,38 ✅ | 3,89 ✅ | 4,38 ✅ | 3,89 ✅ | 4,60 ✅ | 4,42 ✅ | 4,60 ✅ | 4,54 ✅ | 4,40 ✅ |
| `color.icon.info` | 5,24 ✅ | 4,76 ✅ | 4,23 ✅ | 4,76 ✅ | 4,23 ✅ | 5,01 ✅ | 4,82 ✅ | 5,01 ✅ | 4,94 ✅ | 4,79 ✅ |
| `color.icon.success` | 4,94 ✅ | 4,49 ✅ | 3,99 ✅ | 4,49 ✅ | 3,99 ✅ | 4,72 ✅ | 4,54 ✅ | 4,72 ✅ | 4,65 ✅ | 4,52 ✅ |
| `color.icon.warning` | 3,59 ✅ | 3,26 ✅ | 2,90 ❌ | 3,26 ✅ | 2,90 ❌ | 3,44 ✅ | 3,30 ✅ | 3,43 ✅ | 3,38 ✅ | 3,28 ✅ |
| `color.icon.danger` | 4,76 ✅ | 4,33 ✅ | 3,85 ✅ | 4,33 ✅ | 3,85 ✅ | 4,56 ✅ | 4,38 ✅ | 4,55 ✅ | 4,49 ✅ | 4,36 ✅ |

### 4. Iconos, como el texto: inverted, sobre fondos fuertes

`color.icon` que terminan en `inverted`, sobre los fondos del grupo `strong`. Tipo `ui`, mínimo 3:1.

| Color | `brand` | `brand.hover` | `brand.pressed` | `info` | `success` | `warning` | `danger` | `danger.hover` | `danger.pressed` | `neutral.inverted` |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `color.icon.neutral.inverted` | 1,65 ❌ | 2,11 ❌ | 3,09 ✅ | 5,24 ✅ | 4,94 ✅ | 2,37 ❌ | 4,76 ✅ | 6,42 ✅ | 8,35 ✅ | 17,74 ✅ |
| `color.icon.brand.inverted` | 12,19 ✅ | 9,52 ✅ | 6,51 ✅ | 3,83 ✅ | 4,07 ✅ | 8,46 ✅ | 4,22 ✅ | 3,13 ✅ | 2,40 ❌ | 1,13 ❌ |
| `color.icon.info.inverted` | 1,65 ❌ | 2,11 ❌ | 3,09 ✅ | 5,24 ✅ | 4,94 ✅ | 2,37 ❌ | 4,76 ✅ | 6,42 ✅ | 8,35 ✅ | 17,74 ✅ |
| `color.icon.success.inverted` | 1,65 ❌ | 2,11 ❌ | 3,09 ✅ | 5,24 ✅ | 4,94 ✅ | 2,37 ❌ | 4,76 ✅ | 6,42 ✅ | 8,35 ✅ | 17,74 ✅ |
| `color.icon.warning.inverted` | 12,19 ✅ | 9,52 ✅ | 6,51 ✅ | 3,83 ✅ | 4,07 ✅ | 8,46 ✅ | 4,22 ✅ | 3,13 ✅ | 2,40 ❌ | 1,13 ❌ |
| `color.icon.danger.inverted` | 1,65 ❌ | 2,11 ❌ | 3,09 ✅ | 5,24 ✅ | 4,94 ✅ | 2,37 ❌ | 4,76 ✅ | 6,42 ✅ | 8,35 ✅ | 17,74 ✅ |
