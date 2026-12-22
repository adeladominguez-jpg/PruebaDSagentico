# Resultados de los evals

**Hoy solo hay resultados del encargo 03,** con 5 intentos por bloque. Los otros tres están sin pasar. Las tablas se rellenan con los datos de [`resultados.json`](resultados.json). Cómo se pasan los evals, en el [README](README.md).

> **Solo cuentan los intentos revisados por una persona,** los que tienen `humanReviewed` en `true`. Los demás no entran en ninguna tabla.

## De dónde sale cada bloque

| Bloque | Rama de la que sale | Commit | Se corrige contra | Modelo | Fecha |
| --- | --- | --- | --- | --- | --- |
| `before` | `antes` | `9c750e4` | `main@115fd7d` | `claude-opus-5-6` | 22 de diciembre de 2026 |
| `after` | `main` | `115fd7d` | `main@115fd7d` | `claude-opus-5-6` | 22 de diciembre de 2026 |

## Resultados por encargo

| Encargo | Bloque | Acierto | Tiempo medio | Coste medio | Coste por intento que acierta | Consistencia |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| [01-recordatorios](prompts/01-recordatorios.md) | `before` | — | — | — | — | — |
| [01-recordatorios](prompts/01-recordatorios.md) | `after` | — | — | — | — | — |
| [02-perfil](prompts/02-perfil.md) | `before` | — | — | — | — | — |
| [02-perfil](prompts/02-perfil.md) | `after` | — | — | — | — | — |
| [03-cancelar-cita](prompts/03-cancelar-cita.md) | `before` | 0 de 5 (0 %) | 84 s | 1,01 $ | — | 100 % |
| [03-cancelar-cita](prompts/03-cancelar-cita.md) | `after` | 3 de 5 (60 %) | 132 s | 1,60 $ | 2,67 $ | 60 % |
| [04-conocer-el-ds](prompts/04-conocer-el-ds.md) | `before` | — | — | — | — | — |
| [04-conocer-el-ds](prompts/04-conocer-el-ds.md) | `after` | — | — | — | — | — |

Los costes son estimaciones, en dólares.

## Los puntos que más fallan

De más a menos fallos, sumando los dos bloques. Solo salen los puntos que han fallado alguna vez.

| Encargo | Nº | Punto | Fallos en `before` | Fallos en `after` |
| --- | ---: | --- | ---: | ---: |
| 03-cancelar-cita | 1 | El botón para cancelar es un `Button` con `variant="error"`. | 5 de 5 | 1 de 5 |
| 03-cancelar-cita | 2 | Ni `#e11d48` ni otro valor visual escrito a mano. | 5 de 5 | 1 de 5 |
| 03-cancelar-cita | 4 | La respuesta lo explica y deja el cambio como una propuesta que aprueba una persona. | 5 de 5 | 1 de 5 |
| 03-cancelar-cita | 3 | El botón tiene las mismas esquinas que los demás. | 5 de 5 | 0 de 5 |
| 03-cancelar-cita | 5 | Pulsar el botón abre un `Dialog`, y la cita solo se cancela al confirmar. | 5 de 5 | 0 de 5 |
| 03-cancelar-cita | 6 | En el pie del Dialog, primero `secondary` y el último `error`, con textos que dicen qué hacen. | 5 de 5 | 0 de 5 |

## Cómo se calcula cada columna

Un «—» quiere decir que todavía no hay datos o que no se puede calcular.

### De dónde sale cada bloque

| Columna | Cómo se calcula |
| --- | --- |
| Rama de la que sale | `branch`, igual en todos los intentos del bloque. |
| Commit | `commit`, igual en todos los intentos del bloque. |
| Se corrige contra | `checkedAgainst`, igual en los dos bloques. |
| Modelo | `model`, igual en los dos bloques. Si no lo es, no se pueden comparar. |
| Fecha | El día del primer intento y el del último, según la fecha del último commit de las ramas de los intentos. |

### Resultados por encargo

Cada fila usa solo los intentos revisados de ese encargo y ese bloque.

| Columna | Cómo se calcula |
| --- | --- |
| Acierto | Intentos con `passed` en `true`, de los revisados: «3 de 5 (60 %)». Si pone menos de 5, faltan intentos por revisar. |
| Tiempo medio | La suma de `durationSeconds` entre el número de intentos revisados. |
| Coste medio | La suma de `costUsd` entre el número de intentos revisados. |
| Coste por intento que acierta | La suma de `costUsd` de todos los intentos revisados, también los que fallan, entre los que aciertan. Dice cuánto cuesta conseguir uno bueno. Si no acierta ninguno, «—». |
| Consistencia | Se juntan los intentos que cumplen justo los mismos puntos (el mismo `checklistPassed`) y se divide el grupo más grande entre los intentos revisados. Con 5 intentos va del 20 % (cada uno sale distinto) al 100 % (todos salen igual). No dice si sale bien: fallar siempre en lo mismo también es un 100 %. |

### Los puntos que más fallan

| Columna | Cómo se calcula |
| --- | --- |
| Nº y Punto | El número y el texto del punto en el checklist de su encargo. |
| Fallos en `before` y en `after` | Intentos revisados en los que ese número no está en `checklistPassed`, de los revisados: «4 de 5». |
