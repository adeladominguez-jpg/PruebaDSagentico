---
name: ds-component-creator
description: Crea un componente nuevo del design system de Faro de principio a fin, en una rama con su PR. Escribe primero su contrato, después propone sus tokens y enseña una vista previa en Storybook, y para en cada uno hasta que una persona lo apruebe. Luego construye el componente con sus historias y su test, lo exporta en el índice, pasa ds-a11y-checker, lo lleva a Figma con components-to-figma y pone al día docs/componentes.md. Úsala cuando haga falta un componente que no está en contracts/ ni en src/components/index.ts. Si ya hay uno que hace la misma función, no es un componente nuevo sino una variante o un prop del que existe, y esta skill no lo cubre.
---

# ds-component-creator

## Alcance

- **Crea un componente nuevo de `src/components/`, uno cada vez, de principio a fin:** su contrato, sus tokens, una vista previa, el componente con sus historias y su test, su línea en el índice, su revisión de accesibilidad, su página en Figma y su fila en `docs/componentes.md`.
- **Solo si es nuevo de verdad.** Si ya hay uno que hace la misma función, aunque se vea distinto, no se crea otro: se añade una variante o un prop al que existe, como pide Antes de escribir código, en `AGENTS.md`. Eso es un cambio de su contrato, y esta skill no lo cubre.
- **Para tres veces, y no sigue hasta que una persona diga que sí:**

  | Parada | Qué enseña |
  | --- | --- |
  | Paso 2 | El contrato, con los nombres nuevos de `docs/prop-map.md` que necesite. |
  | Paso 3 | Los tokens nuevos. |
  | Paso 4 | La vista previa en Storybook, con su captura en la PR. |

  - Son cosas que decide una persona (Permisos, en `AGENTS.md`).
  - Si la persona pide cambios, los hace y vuelve a enseñarlo. Si un cambio toca algo que ya estaba aprobado, como un token al ver la vista previa, eso se vuelve a aprobar.
  - También espera a que la persona apruebe las notas de accesibilidad que el paso 8 añade al contrato, porque son un cambio del contrato.
- **Todo va en una rama con su PR.** La PR se abre como borrador en el paso 2 y se marca lista para revisar en el paso 10. Fusionarla a `main` lo decide una persona.
- **Las otras skills hacen su parte, y esta las sigue:** `ds-a11y-checker` revisa la accesibilidad, y `tokens-to-figma`, `icons-to-figma` y `components-to-figma` lo pasan a Figma.
- **No cubre:**
  - cambiar un componente que ya existe;
  - una pantalla de `src/screens/`;
  - el modo oscuro, que todavía no existe en los tokens.

## Archivos que lee

- **`contracts/` y su esquema, `contracts/contract.schema.json`:** qué campos lleva un contrato. La descripción de cada campo dice qué va en él, y los contratos que ya existen son el ejemplo, como `contracts/badge.json`.
- **`docs/prop-map.md`:** el nombre de cada prop y de cada valor de `variant`, y los que están prohibidos. Su sección 3 dice qué atributos de HTML conservan su nombre.
- **`tokens/tokens.json`:** los tokens. El grupo `component` tiene uno por componente, y cada token suyo es un alias a un semántico.
- **`tokens/README.md`:** cómo se construye un token, en sus secciones 1 a 4 (sus niveles, cómo se nombra, cómo se escribe y qué comprobar antes de añadirlo), y sus reglas de uso, en la sección 6.

Y, en el paso que los usa:

- **`src/components/index.ts`:** los componentes que ya existen (paso 1).
- **`docs/adr/002-api.md`:** cómo se propone un nombre nuevo (paso 2).
- **`docs/accesibilidad.md`:** su checklist, que se pasa con lo que se va a hacer antes de escribir el código (paso 2).
- **`docs/tokens.md`:** la clase de cada token (pasos 4 y 5).
- **Un componente parecido que ya existe,** con su código, sus historias y su test: es el modelo de cómo se escribe cada cosa (pasos 5 y 6). Badge es el más corto.
- **`src/stories/teclado.ts`:** la prueba de la historia `Teclado` (paso 6).
- **`docs/componentes.md`:** la tabla con el estado de los componentes (paso 10).

## Pasos

### 1. Comprueba que no existe

1. **Elige su nombre:** en inglés, con la primera letra en mayúscula e igual que su archivo, como `Tooltip` en `src/components/Tooltip.tsx` (error típico 8 de `AGENTS.md`).
   - Su contrato y su grupo de tokens llevan el mismo nombre, en minúsculas y con guiones entre palabras: `contracts/tooltip.json` y `component.tooltip`.
2. **Mira que no está** en `contracts/` ni en el índice:

   ```bash
   ls contracts/
   grep -n "Tooltip" src/components/index.ts
   ```

   Si ya está, para: no es un componente nuevo.
3. **Busca uno que haga lo mismo.** Lee el `purpose` y el `neverUseFor` de cada contrato, que dicen para qué sirve cada componente y para qué no.
   - **Si uno hace la misma función,** aunque se vea distinto, para y propón a la persona una variante o un prop de ese componente.
   - **Si hace otra función,** aunque se parezca, sigue: un acordeón no es un desplegable.
4. **Crea una rama desde `main` al día,** como pide `AGENTS.md`.

### 2. Escribe el contrato y para

1. **Escribe `contracts/<nombre>.json`** con todos los campos que pide el esquema, en el mismo orden que los demás contratos.
   - **`"$schema"` es la primera propiedad,** en la primera línea después de la llave, como en los demás:

     ```json
     {
       "$schema": "./contract.schema.json",
       "name": "Tooltip",
       "file": "src/components/Tooltip.tsx",
       "import": "import { Tooltip } from '@/components'",
     ```

   - Qué va en cada campo lo dice su descripción en el esquema. Lo que más cuesta:

     | Campo | Cómo se escribe |
     | --- | --- |
     | `props` | Cada prop, con su nombre de la columna Correcto de `docs/prop-map.md`, y los valores de `variant` y `size`, de su lista. Los atributos de HTML conservan su nombre y solo se apuntan si importan para usarlo bien. Si una prop es obligatoria (`required`), su `default` es `null`. |
     | `states` | En `intrinsic`, los que llegan solos, como `hover`, `pressed` y `focus`. En `authored`, los que se piden con un prop, como `disabled`. Cada uno dice qué cambia y con qué token. |
     | `anatomy` | Las partes, de fuera adentro y en el orden en que se leen, con su etiqueta de HTML en `element`. Si una prop es un `ReactNode`, la parte que la pinta la nombra entre paréntesis, como `texto (children)`, o se llama como ella, con guiones entre palabras. Así `npm run figma-map` sabe si es un texto o un hueco. |
     | `tokens` | Los tokens de componente que va a usar, con su ruta completa y sin `$root`, como `component.tooltip.background.neutral.inverted`. Todavía no existen: los propone el paso 3. |
     | `a11y` | Su rol, sus teclas y sus notas. Antes de escribirlo, pasa el checklist de `docs/accesibilidad.md` con lo que vas a hacer. Lo que se mide después, como su contraste más bajo o el resultado de Storybook, llega en el paso 8. |
     | `composedOf` | Solo si lleva dentro otro componente del design system, como el Button de cerrar de Dialog. Se usa ese componente: nunca se copia (error típico 1 de `AGENTS.md`). |
     | `exceptions` | Solo si no cumple del todo una regla, con el motivo. |
     | `guidelines` | Cómo se usa bien (`do`), cómo no (`dont`) y cómo se combina con otros componentes (`combinations`). Para qué no sirve va en `neverUseFor`. |
     | `content` | Una entrada por cada parte de `anatomy` que lleva texto, con sus reglas y ejemplos de cómo sí y cómo no. |

2. **Si falta un nombre en `docs/prop-map.md`, no lo inventes.** Añade su fila en esta misma PR, con Correcto, Prohibido y Notas, elegida como dice el ADR-002: el nombre que un agente escribiría sin leer la documentación. La persona la decide junto con el contrato.
3. **Compruébalo:**
   - **Con el esquema y con los tokens,** con el script de abajo. Tiene que decir «Esquema: lo cumple» y «$schema: va primero». Ahora es normal que falten sus tokens: llegan en el paso 3.
   - **Con `npm run figma-map`,** que comprueba que cada prop tiene su propiedad de Figma en `figma/reglas.json`.
     - Si una no encaja en ninguna regla, se para y dice cuál. Ponla como excepción en el contrato (`exceptions`, con `prop`, `figma` y su motivo), que también aprueba la persona.
     - Escribe `docs/figma-map.md`, que va en la misma PR.
   - **Con la columna Prohibido de `docs/prop-map.md`:** ningún nombre del contrato sale de ella (regla crítica 2 de `AGENTS.md`).
4. **Sube el contrato a la rama y abre la PR como borrador,** con un título como «Crea el componente Tooltip». En la descripción, sin jerga: para qué sirve, sus props, sus estados y sus partes, y los nombres nuevos que propone.
5. **Para.** Enséñale a la persona el contrato y el enlace a la PR, y pregúntale si lo aprueba. No sigas sin un sí.

**El script que comprueba el contrato.** Se ejecuta desde la raíz del repositorio y dice si el contrato cumple el esquema, si `$schema` va primero y si existen sus tokens. Necesita `jsonschema`; si no lo tienes, instálalo con `python3 -m pip install jsonschema`.

```bash
python3 - contracts/tooltip.json <<'EOF'
import json, sys
from jsonschema import Draft202012Validator

esquema = json.load(open("contracts/contract.schema.json"))
contrato = json.load(open(sys.argv[1]))
tokens = json.load(open("tokens/tokens.json"))

# 1. El esquema
errores = sorted(Draft202012Validator(esquema).iter_errors(contrato), key=lambda e: list(e.path))
for error in errores:
    print("  ", "/".join(map(str, error.path)) or "(todo)", "→", error.message)
print("Esquema: lo cumple" if not errores else f"Esquema: {len(errores)} fallos")

# 2. "$schema", la primera propiedad
print("$schema: va primero" if next(iter(contrato)) == "$schema" else "$schema: no va primero")

# 3. Sus tokens existen en tokens/tokens.json
def existe(ruta):
    nodo = tokens
    for clave in ruta.split("."):
        if not isinstance(nodo, dict) or clave not in nodo:
            return False
        nodo = nodo[clave]
    return "$value" in nodo or "$value" in nodo.get("$root", {})

faltan = [ruta for ruta in contrato.get("tokens", []) if not existe(ruta)]
print("Tokens: existen todos" if not faltan else f"Tokens: faltan {len(faltan)}: " + ", ".join(faltan))
EOF
```

### 3. Propón los tokens nuevos y para

1. **Un componente nuevo siempre necesita tokens nuevos:** su propio grupo, `component.<nombre>`, porque los tokens de un componente solo los usa ese componente (Reglas de uso de `tokens/README.md`). Aunque otro ya tenga el mismo color, el nuevo tiene sus propios tokens, que apuntan al mismo semántico.
2. **Escríbelos con la estructura de `tokens/tokens.json` y las normas de `tokens/README.md`:**
   - el grupo, al final de `component`, con su `$description`: «Tokens de Tooltip.»;
   - el `$type` en cada grupo de propiedad: `color`, `dimension`, `fontWeight` o `shadow`;
   - los colores, con la fórmula `[componente].[element].[role].[modifier].[state]` y el rol del semántico al que apuntan, no la variante: `secondary` usa `neutral`, y `error`, `danger`;
   - lo demás, con `[componente].[propiedad]`, y la talla o la parte al final si cambia con ellas, como `component.tooltip.padding-x.md`. Las propiedades salen de la lista Propiedades que usamos;
   - el valor, siempre un alias a un semántico, como `{semantic.color.background.neutral.inverted}`: nunca un primitivo ni un valor escrito a mano;
   - `$root` para el valor base de un rol que tiene variantes;
   - una `$description` en español que diga dónde se usa: en qué parte, variante, talla o estado;
   - un token por cada parte que tiene color, espaciado, borde, radio, tipografía, sombra o tamaño de icono, y por cada variante, talla o estado que cambia algo.
3. **Un token semántico nuevo, solo si no sirve ninguno de los que hay:** una idea, un token. Sigue la sección 4 de `tokens/README.md`. Si es un fondo, va también en su grupo de `tokens/contrast-pairs.json`.
4. **Enséñale a la persona:**
   - el bloque de JSON, tal como entrará en `tokens/tokens.json`;
   - una tabla con cada token, el semántico al que apunta y para qué sirve;
   - cada texto, icono o borde con su fondo y su contraste, que está en `docs/contraste.md`. Todos tienen que cumplir.
5. **Para.** No sigas hasta que la persona los apruebe.
6. **Con su sí:**
   - añádelos a `tokens/tokens.json`;
   - ejecuta `npm run tokens`, que escribe `src/styles/tokens.css`, `src/styles/theme.css`, `src/styles/token-classes.json` y `docs/tokens.md`. Si dice que no sabe qué clase darle a un token, su propiedad es nueva: añade su regla en `scripts/build-tokens.mjs`, como dice la sección 4 de `tokens/README.md`;
   - ejecuta `npm run contrast`: tiene que dar 0 parejas que no cumplen. Lee lo que escribe, porque termina sin error aunque alguna falle;
   - vuelve a pasar el script del paso 2: ahora tiene que decir «Tokens: existen todos»;
   - sube todo a la rama. Como cambia `tokens/tokens.json`, esta PR tiene que pasar los tokens a Figma (regla crítica 5 de `AGENTS.md`): lo hace el paso 9.

### 4. Enseña una vista previa y para

1. **Escribe una historia provisional** en `src/stories/vista-previa/<Nombre>.stories.tsx`, con el título `Vista previa/<Nombre>`.
   - **Se monta con la anatomía del contrato:** las mismas partes, con sus etiquetas de HTML, y las clases de sus tokens del paso 3, que están en `docs/tokens.md`. Todavía no es el componente: no tiene props ni lógica.
   - **Sin valores escritos a mano,** igual que el componente.
   - **Si lleva dentro otro componente** (`composedOf`), usa el de verdad, desde `@/components`.
   - **Con todos sus estados a la vista,** cada uno con su nombre debajo: cada variante, cada talla y cada estado de `authored` y de `intrinsic`. Los de `intrinsic` se congelan poniendo las clases de su estado sin el prefijo: la de `hover` sin `hover:` delante, y las del anillo de foco sin `focus-visible:`.
   - **Con textos de verdad:** los ejemplos de `content` del contrato, nunca «Lorem ipsum».
2. **Haz una captura.**
   - Abre Storybook con `npm run storybook`. La historia se ve sola en `http://localhost:6006/iframe.html?id=<id>&viewMode=story`. Su id junta el título y el nombre de la historia, en minúsculas y con guiones: `vista-previa-tooltip--estados` para la historia `Estados`.
   - Captúrala con Playwright, a doble resolución para que se lea bien. Guarda este script fuera del repositorio, como `captura.mjs`, y ejecútalo con `node` desde la raíz del repositorio:

     ```js
     import { createRequire } from 'node:module'

     const { chromium } = createRequire(import.meta.url)('playwright')
     const navegador = await chromium.launch()
     const pagina = await navegador.newPage({ deviceScaleFactor: 2 })
     await pagina.goto('http://localhost:6006/iframe.html?id=vista-previa-tooltip--estados&viewMode=story')
     const historia = pagina.locator('#storybook-root')
     // Espera a que la historia esté dibujada.
     await historia.locator('> *').first().waitFor()
     // La captura se ajusta a la historia, con margen para que no se corte el anillo de foco.
     await pagina.addStyleTag({ content: '#storybook-root { width: fit-content; padding: 16px; }' })
     await historia.screenshot({ path: 'src/stories/vista-previa/Tooltip.png' })
     await navegador.close()
     ```

3. **Ponla en la PR.** Sube la historia y la captura a la rama, y añade la captura a la descripción de la PR con la dirección de su commit. El dueño y el repositorio salen de `git remote get-url origin`:

   ```markdown
   ![Vista previa de Tooltip](https://raw.githubusercontent.com/<dueño>/<repositorio>/<commit>/src/stories/vista-previa/Tooltip.png)
   ```

   - Con el commit en la dirección, la imagen se sigue viendo después de que el paso 6 borre el archivo.
   - Se ve porque el repositorio es público. Si deja de serlo, la captura no se verá en la PR.
   - Enséñala también en la conversación.
4. **Para.** Pregunta a la persona si le da el visto bueno.
   - Si pide cambiar un token, el cambio se aprueba como en el paso 3.
   - Si pide cambiar la vista previa, cámbiala, haz otra captura y vuelve a preguntar.

### 5. Construye el componente

1. **Escribe `src/components/<Nombre>.tsx`** con la anatomía del contrato y las mismas clases de la vista previa, ahora con sus props y su lógica.
   - **Sus colores, radios, sombras, textos, espacios y tamaños de icono, solo con las clases de sus tokens de componente,** que están en `docs/tokens.md`: ni las de otro componente ni las semánticas.
   - **Las clases de Tailwind que no llevan un valor de diseño,** como `inline-flex`, `items-center` o `whitespace-nowrap`, se usan como en los demás componentes.
   - **La escala de Tailwind, solo para lo que no tiene token,** como la altura o el ancho. Lo permite el principio 1 del ADR-001, y se apunta en el paso 10.
   - **Solo nombres de `docs/prop-map.md`,** y los atributos de HTML con el suyo.
2. **Escríbelo como los demás componentes:**
   - `export type <Nombre>Props`, que parte de las props de su elemento de HTML, como `ComponentProps<'span'>`, con un comentario en español en cada prop: Storybook lo enseña en su página de documentación;
   - `export function <Nombre>`, con los valores por defecto del contrato;
   - las clases de cada variante y de cada talla, en un objeto cada una, como `variantClasses` y `sizeClasses`;
   - `className`, sumado al final sin quitar las suyas, y el resto de props, en su elemento principal;
   - los componentes que lleva dentro, desde `@/components`, como Dialog con Button;
   - los iconos, de Tabler Icons, con `aria-hidden="true"` si el texto ya dice lo mismo, y con la clase de su token `icon-size` para el tamaño, como `size-tooltip-icon-size-md`, nunca `size={16}`;
   - los estados, con el prefijo de cada uno: `hover:`, `active:` para `pressed` y `disabled:`;
   - el foco, con el anillo doble de sus tokens `border.focus`, como Button (error típico 6 de `AGENTS.md`).
3. **Busca valores escritos a mano** (regla crítica 1 de `AGENTS.md`): colores en hexadecimal, valores entre corchetes, colores de la paleta de Tailwind e iconos con `size={número}`. No tiene que salir nada:

   ```bash
   grep -nE "#[0-9a-fA-F]{3,8}\b|-\[|size=\{[0-9]|(^|[[:space:]\"'\`:])(bg|text|border|ring|outline|fill|stroke|shadow|divide|placeholder|accent|caret|decoration|from|via|to)-(slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|black|white)\b" src/components/Tooltip.tsx
   ```

### 6. Escribe sus historias y su test

1. **Borra la vista previa:** `src/stories/vista-previa/<Nombre>.stories.tsx` y su captura. La PR conserva la imagen, porque su dirección lleva el commit.
2. **Escribe `src/components/<Nombre>.stories.tsx`:**
   - **El `meta`,** con `title: 'Componentes/<Nombre>'`, `component`, `tags: ['autodocs']`, los `args` por defecto del contrato con un contenido de ejemplo de verdad, y estos controles:
     - `variant` y `size`, `inline-radio` con sus valores;
     - cada icono, `select` con su lista de iconos (`mapping`), con «Ninguno» el primero;
     - cada texto, como `children`, `control: 'text'`, para que se escriba tal cual y no como JSON.
   - **La primera historia es la principal,** con los valores por defecto, como `Principal` en Button o `Secundaria` en Badge: `components-to-figma` la usa de modelo.
   - **Una historia por estado:** una por cada variante y por cada estado de `authored`, como `Desactivado`, y una `Tamaños` con todas sus tallas juntas.
     - Los nombres, en español. Si llevan tilde, con su `name`: `name: 'Tamaños'`.
     - Los de `intrinsic` no se pueden congelar en una historia de verdad: el hover y el pressed los enseñó la vista previa, y los prueba el test. El foco lo prueba la historia `Teclado`.
   - **La historia `Teclado`,** con `tags: ['!autodocs']` y un `play` que llama a `recorrerConTab` de `src/stories/teclado.ts` con las partes que se pueden usar, en el orden en que se leen, o con `[]` si no se puede usar nada. Las demás teclas del contrato, como Enter, Espacio o Esc, se prueban en ese mismo `play`, como en Button y Dialog.
3. **Escribe `src/components/<Nombre>.test.tsx`,** su test de lógica:
   - un `describe` por cada prop y cada estado del contrato;
   - el valor por defecto de cada prop, y las clases de cada variante, talla y estado, también las de `hover:` y `active:`;
   - que cada evento se llama, como `onClick`, con `userEvent`;
   - que `className` se suma sin quitar las suyas.
   - La accesibilidad no se prueba aquí: la prueba Storybook.
4. **Las historias y el test importan el componente desde `@/components`,** así que funcionan cuando está en el índice: se ejecutan en el paso 7.

### 7. Expórtalo en el índice

1. **Añade su línea a `src/components/index.ts`,** en orden alfabético y con el tipo de sus props:

   ```ts
   export { Tooltip, type TooltipProps } from './Tooltip'
   ```

2. **Ejecuta `npm run build`, `npm test` y `npm run lint`.** Arregla lo que falle antes de seguir.

### 8. Pasa ds-a11y-checker

1. **Sigue `.claude/skills/ds-a11y-checker/SKILL.md`** con el componente: revisa las cuatro reglas de `docs/accesibilidad.md`, da un informe por regla y arregla lo que falle.
2. **Pon el informe en la PR.**
3. **Propón las notas de `a11y` con lo medido,** como en los demás contratos: su contraste más bajo y el resultado de Storybook. Es un cambio del contrato: espera a que la persona lo apruebe antes de escribirlo.

### 9. Llévalo a Figma

En este orden, siguiendo cada skill:

1. **`npm run figma-map`,** para leer `docs/figma-map.md` al día.
2. **`tokens-to-figma`,** que pasa los tokens nuevos: esta PR cambia `tokens/tokens.json` (regla crítica 5 de `AGENTS.md`).
3. **`icons-to-figma`,** si sus historias usan iconos que todavía no están en Figma.
4. **`components-to-figma`,** con el componente. Antes tienen que estar en Figma los componentes que lleva dentro (`composedOf`).

Quedan al día `figma/variables.json` y `figma/components.json`.

**Si no hay conexión con Figma,** dilo en la PR y a la persona: la PR no está terminada hasta que Figma tenga los tokens nuevos, como pide la regla crítica 5.

### 10. Pon al día docs/componentes.md

1. **Añade su fila a la tabla,** en orden alfabético, con ✅ en lo que se ha comprobado y «—» en lo que falta:

   | Columna | ✅ si… |
   | --- | --- |
   | Storybook | tiene sus historias (paso 6). |
   | Solo tokens | la búsqueda de valores escritos a mano no encuentra nada (paso 5). |
   | Accesibilidad | `ds-a11y-checker` da ✅ en las cuatro reglas (paso 8). |
   | Contrato | el script del paso 2 dice que cumple el esquema y que existen todos sus tokens. |
   | Figma | `components-to-figma` lo ha pasado (paso 9). |

2. **Si usa la escala de Tailwind** para algo que no tiene token, como su altura o su ancho, apúntalo en Lo que usa la escala de Tailwind.
3. **Pasa las comprobaciones de Antes de terminar, en `AGENTS.md`:** `npm run tokens -- --check`, `npm run build` y `npm test`, y además `npm run lint` y `npm run contrast`.
4. **Pon al día la descripción de la PR y márcala lista para revisar.** Cierra Storybook si lo abriste tú.

## Resultado

- **Una PR lista para revisar,** con:
  - para qué sirve el componente, sin jerga, y cómo comprobarlo en Storybook;
  - la captura de la vista previa;
  - lo que ha aprobado la persona: el contrato, los tokens y la vista previa;
  - el informe de `ds-a11y-checker`;
  - una lista «Decisiones que he tomado», con lo que no cambia cómo se ve ni cómo se usa, como el orden de las historias.
- **Archivos nuevos:**
  - `contracts/<nombre>.json`;
  - `src/components/<Nombre>.tsx`, `<Nombre>.stories.tsx` y `<Nombre>.test.tsx`.
- **Archivos al día:**
  - `tokens/tokens.json`, y lo que sale de él con `npm run tokens`: los archivos de `src/styles/` y `docs/tokens.md`;
  - `docs/contraste.md`, y `tokens/contrast-pairs.json` si hay un fondo semántico nuevo;
  - `docs/prop-map.md`, si hay un nombre nuevo;
  - `docs/figma-map.md`;
  - `src/components/index.ts`;
  - `figma/variables.json` y `figma/components.json`;
  - `docs/componentes.md`.
- **Lo que ya no está:** la vista previa provisional, ni su historia ni su captura.

## Checklist

Antes de terminar, comprueba:

- [ ] No existía, ni en `contracts/` ni en `src/components/index.ts`, y ningún componente hace la misma función.
- [ ] El contrato empieza por `"$schema": "./contract.schema.json"`, cumple el esquema, tiene `guidelines` y `content`, y una persona lo ha aprobado.
- [ ] Cada prop tiene su nombre en `docs/prop-map.md`, y los nombres nuevos los ha aprobado una persona en esta PR.
- [ ] `npm run figma-map` termina sin error, y `docs/figma-map.md` está al día.
- [ ] Los tokens nuevos siguen `tokens/README.md`, y una persona los ha aprobado.
- [ ] Existen todos los tokens del contrato, y `npm run contrast` da 0 parejas que no cumplen.
- [ ] La vista previa enseñaba todos sus estados, su captura está en la PR y una persona le ha dado el visto bueno.
- [ ] La vista previa provisional ya no está en la rama.
- [ ] El componente usa solo las clases de sus tokens de componente y nombres de `docs/prop-map.md`, y la búsqueda de valores escritos a mano no encuentra nada.
- [ ] Tiene una historia por estado, la principal la primera, y la historia `Teclado`.
- [ ] Su test prueba cada prop y cada estado del contrato.
- [ ] Está en `src/components/index.ts`, en orden alfabético.
- [ ] `ds-a11y-checker` da ✅ en las cuatro reglas, y las notas nuevas del contrato están aprobadas.
- [ ] Está en Figma con sus tokens, o la PR dice qué falta y por qué.
- [ ] Su fila de `docs/componentes.md` dice lo que se ha comprobado.
- [ ] Pasan `npm run tokens -- --check`, `npm run build`, `npm test` y `npm run lint`.
- [ ] Storybook está cerrado, si lo abriste tú.
- [ ] La PR está lista para revisar, y la fusiona una persona.
