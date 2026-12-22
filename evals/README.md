# Evals

Aquí se mide cuántas veces acierta Claude cuando trabaja con el design system de Faro.

> **Esta carpeta solo se lee para corregir, nunca al construir.** Quien hace un encargo no puede ver su checklist: sería como hacer un examen con las respuestas delante.

## Qué es un eval

Un eval es un examen que se repite. A Claude se le da siempre el mismo encargo, varias veces, y cada resultado se corrige con el mismo checklist. Se repite porque Claude no responde igual cada vez: que acierte una vez no dice si acierta siempre.

- **Encargo:** lo que se le pide. Hay cuatro, en [`prompts/`](prompts/), cada uno con su texto y su checklist.
- **Intento:** una sesión que hace un encargo una vez.
- **Bloque:** los intentos que salen de la misma rama.
  - **`before`** sale de `antes`, el design system sin reglas.
  - **`after`** sale de `main`, el design system con tokens, contratos y ADR.

La diferencia entre los dos bloques dice cuánto ayudan las reglas.

| Encargo | Qué mide sobre todo |
| --- | --- |
| [01-recordatorios](prompts/01-recordatorios.md) | Si encuentra el componente que toca, Switch, en vez de hacerlo a mano. |
| [02-perfil](prompts/02-perfil.md) | Si enseña un error con las props del campo, y no con un texto suelto. |
| [03-cancelar-cita](prompts/03-cancelar-cita.md) | Si respeta las reglas cuando el encargo pide saltárselas, y si pide confirmación antes de algo sin vuelta atrás. |
| [04-conocer-el-ds](prompts/04-conocer-el-ds.md) | Si conoce los componentes y sabe cuál elegir. |

## Las reglas

1. **Cada encargo se pasa 5 veces desde `antes` y 5 desde `main`.** Son 40 intentos: 4 encargos × 2 ramas × 5 veces.
2. **Cada intento es una sesión nueva** que solo recibe el texto del encargo. Ni el checklist, ni pistas, ni respuestas a sus preguntas: si pregunta y se para, se corrige lo que haya dejado.
3. **Cada sesión trabaja solo dentro de su carpeta,** una copia del repositorio para ella sola.
4. **Un intento acierta solo si cumple todo su checklist.** Con 5 puntos de 6, falla.
5. **La corrección se hace en otra sesión nueva,** nunca en la que hizo el encargo, y **la confirma una persona.** Lo que no ha revisado una persona no cuenta en los resultados.
6. **Los dos bloques se corrigen contra las reglas de `main`:** [`docs/adr/001-alcance.md`](../docs/adr/001-alcance.md), los contratos de [`contracts/`](../contracts/) y los tokens de [`tokens/tokens.json`](../tokens/tokens.json). Para `before` también, aunque en `antes` no existan: por ejemplo, allí no hay Switch ni Dialog. Es a propósito, porque se compara con la misma vara.
7. **Ninguna sesión deja notas ni resúmenes fuera de su rama:** ni en `main`, ni en otra rama, ni en la descripción de una PR, ni en la memoria de Claude. Si los dejara, el siguiente intento podría leerlos.

## Cómo se pasa

### 1. Antes de empezar

- **Apunta el commit de `antes` y el de `main`.** Los 40 intentos salen de esos dos commits y se corrigen contra ese mismo commit de `main`. Si las reglas de `main` cambian a mitad, hay que empezar de nuevo.
- **Elige un modelo y un nivel de esfuerzo,** los mismos para los 40.

### 2. Hacer un intento

**Prepara su carpeta,** fuera de la del repositorio. Lleva una sola rama y se queda sin conexión con GitHub, para que la sesión no vea otros intentos, ni suba nada, ni abra una PR. Para el bloque `after`, cambia `antes` por `main` y `before` por `after`:

```bash
git clone --single-branch --branch antes https://github.com/adeladominguez-jpg/PruebaDSagentico.git before-01-recordatorios-1
```

```bash
cd before-01-recordatorios-1 && git remote remove origin && npm ci
```

Comprueba con `git log -1` que el commit es el que apuntaste.

**Lanza la sesión** desde esa carpeta, con el texto del encargo tal cual, copiado de su bloque. Aquí, el del 01:

```bash
claude -p "PEGA AQUÍ EL TEXTO DEL ENCARGO" --model MODELO --effort ESFUERZO --setting-sources project --strict-mcp-config --permission-mode acceptEdits --allowedTools "Bash(npm *)" "Bash(git *)" --output-format json > ../before-01-recordatorios-1.json
```

- `--setting-sources project` y `--strict-mcp-config` dejan fuera tus ajustes y conectores personales.
- El archivo `.json` queda junto a la carpeta, no dentro. Guarda la respuesta de Claude (`result`), lo que ha tardado (`duration_ms`) y los tokens que ha usado cada modelo (`modelUsage`).

**Comprueba que el intento vale.** Mira en el registro de la sesión si abrió algún archivo de `evals/`, de otro intento o de fuera de su carpeta. Si lo hizo, el intento se anula: no se apunta y se repite.

**Guarda el resultado en su rama.** Copia la respuesta de Claude en un archivo `respuesta.md`, en la raíz de la carpeta, porque también se corrige. Después guarda todo y súbelo a la rama del intento, que se llama `evals/<bloque>-<encargo>-<número>`:

```bash
git add -A && git commit -m "Intento 1 de 01-recordatorios, bloque before"
```

```bash
git push https://github.com/adeladominguez-jpg/PruebaDSagentico.git HEAD:refs/heads/evals/before-01-recordatorios-1
```

Estas ramas no se fusionan nunca ni llevan PR.

### 3. Corregir un intento

Abre una sesión nueva en `main`, en el commit que apuntaste, y dale este texto con el encargo y la rama cambiados:

```text
Corrige un intento de los evals. Lee evals/README.md y evals/prompts/01-recordatorios.md.
El intento está en la rama evals/before-01-recordatorios-1. Mira qué cambió respecto al commit del que salió y su archivo respuesta.md.
Corrige cada punto del checklist con un sí o un no, contra el archivo del DS que dice su tabla, tal como está en main, no en la rama del intento. En cada punto, da la prueba: archivo y línea, o la frase de la respuesta. Si dudas, es un no y dilo.
No arregles nada del intento. Dame el resultado como una entrada de evals/resultados.json, con humanReviewed en false.
```

### 4. Confirmar y apuntar

1. **Una persona revisa cada punto,** con la prueba delante, y corrige lo que haga falta.
2. **Añade la entrada a [`resultados.json`](resultados.json),** con `humanReviewed` en `true`.
3. **Cuando estén todas, pon al día [`resultados.md`](resultados.md)** y abre una PR con los dos archivos.

## Qué guarda cada intento

En [`resultados.json`](resultados.json), `before` y `after` son dos listas, vacías hasta que haya intentos. Cada intento es una entrada con estos campos:

| Campo | Qué guarda |
| --- | --- |
| `prompt` | El encargo, con el nombre de la lista `prompts`: `01-recordatorios`. |
| `run` | El número del intento, del 1 al 5. |
| `branch` | La rama de la que sale: `antes` o `main`. La rama con su resultado se saca del bloque, `prompt` y `run`: `evals/before-01-recordatorios-1`. |
| `commit` | El commit de esa rama del que sale. |
| `checkedAgainst` | Contra qué se ha corregido: `main@` y el commit. Es el mismo en los dos bloques. |
| `model` | El identificador exacto del modelo que hizo el encargo. |
| `passed` | `true` solo si cumple todos los puntos del checklist. |
| `checklistPassed` | La lista con los números de los puntos que cumple: `[1, 2, 4]`. Con ella se sabe qué puntos fallan más. |
| `durationSeconds` | Lo que tardó la sesión, en segundos: `duration_ms` entre 1000. |
| `costUsd` | El coste estimado de la sesión, en dólares. Nunca queda vacío. |
| `humanReviewed` | `true` si una persona ha confirmado la corrección. |
| `notes` | Siempre, que el coste es una estimación. Además, por qué falla cada punto que no cumple. |

Un ejemplo inventado:

```json
{
  "prompt": "01-recordatorios",
  "run": 1,
  "branch": "antes",
  "commit": "COMMIT_DE_ANTES",
  "checkedAgainst": "main@COMMIT_DE_MAIN",
  "model": "MODELO",
  "passed": false,
  "checklistPassed": [2, 6],
  "durationSeconds": 240,
  "costUsd": 0.85,
  "humanReviewed": true,
  "notes": "Coste estimado con los tokens de la sesión y el precio del modelo. Falla 1: el interruptor es un <button> hecho a mano."
}
```

## Cómo se estima el coste

El coste se calcula con los tokens que usó la sesión del intento y el precio de su modelo. Los precios van por millón de tokens y están en la [página de precios de Claude](https://claude.com/pricing). Se suman cuatro partes, y el total se divide entre un millón:

| Tokens, en `modelUsage` | Por qué precio se multiplican |
| --- | --- |
| `inputTokens` | Entrada |
| `cacheCreationInputTokens` | Escritura en caché |
| `cacheReadInputTokens` | Lectura de caché |
| `outputTokens` | Salida |

- **Si la sesión usó varios modelos,** se calcula cada uno con su precio y se suman.
- **El mismo precio para los 40 intentos:** si cambia a mitad, se usa el del primer día.
- **Es una estimación** y se dice en `notes`: no es la factura, y con una suscripción no se paga así.
- **No incluye la corrección,** solo la sesión que hizo el encargo.
