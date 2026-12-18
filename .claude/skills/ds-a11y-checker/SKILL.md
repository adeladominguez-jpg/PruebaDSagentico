---
name: ds-a11y-checker
description: Revisa la accesibilidad de un componente de src/components o de una pantalla de src/screens con las cuatro reglas de docs/accesibilidad.md (contraste, navegación por teclado y foco visible, nombre accesible, y lectura con lector de pantalla, que pide encabezados en orden y texto alternativo), da un informe por regla y arregla lo que falle. Úsala al crear o cambiar un componente o una pantalla, antes de poner ✅ en la columna Accesibilidad de docs/componentes.md, y cuando alguien pida revisar la accesibilidad. Solo mira esas cuatro reglas. Un token, un cambio de contrato o un nombre nuevos no los crea, sino que los propone y espera a que una persona los apruebe.
---

# ds-a11y-checker

## Alcance

- **Revisa un componente de `src/components/` o una pantalla de `src/screens/`, uno cada vez.**
  - En un componente, mira todas sus historias de Storybook.
  - En una pantalla, mira lo que hay dentro de `main` en la app. El menú de arriba es el índice de la app (`src/App.tsx`) y no cuenta.
- **Con las cuatro reglas de `docs/accesibilidad.md`, y solo con ellas:**

  | Regla | Qué mira |
  | --- | --- |
  | 1. Contraste | El texto, 4,5:1 con su fondo; los iconos que informan, los bordes de los campos y el anillo de foco, 3:1. |
  | 2. Navegación por teclado | Tab, Mayúsculas + Tab, Enter, Espacio y Esc hacen lo mismo que el ratón, en el orden de lectura y con el anillo doble a la vista. |
  | 3. Nombre accesible | Cada botón, enlace y campo tiene un nombre que dice qué hace. |
  | 4. Lectura con lector de pantalla | Los encabezados van en orden, lo que informa tiene texto alternativo y lo decorativo está oculto. |

  - Lo que `docs/accesibilidad.md` deja fuera, en su tabla Lo que no se cubre, no se revisa.
  - Si ves algo de eso, o algo que rompe otra regla de `AGENTS.md`, como un color escrito a mano, apúntalo aparte en el informe, sin arreglarlo.
- **Da un informe por regla:** si cumple, con qué se ha comprobado, qué fallaba y qué se ha arreglado. El formato está en Resultado.
- **Arregla lo que falle con lo que ya existe:** los tokens, los componentes y los nombres de `docs/prop-map.md`.
  - Un token nuevo, un cambio de contrato, un nombre nuevo o un ADR los decide una persona (Permisos, en `AGENTS.md`).
  - Esos los propone, y espera a que se aprueben.
- **Por ahora, solo en modo claro.** Los tokens todavía no tienen modo oscuro. Cuando lo tengan, con un modo `dark` en `tokens/tokens.json`, cada regla se revisa también en oscuro.
- **`src/screens/antes.tsx` se revisa, pero no se arregla:**
  - es la pantalla hecha sin reglas, que guarda a la vista los errores típicos de `AGENTS.md`;
  - solo se cambia si la persona lo pide.
- **Lo que solo puede hacer una persona queda apuntado en el informe:** escuchar el componente o la pantalla con un lector de pantalla, como VoiceOver. El árbol de accesibilidad del paso 1 se acerca a lo que diría el lector, pero no lo sustituye.

## Archivos que lee

- **`docs/accesibilidad.md`:** las cuatro reglas, con sus ejemplos y su checklist. Manda: si esta skill dice otra cosa, vale lo que diga ese archivo, y la skill se pone al día.
- **El código:** `src/components/<Componente>.tsx` o `src/screens/<pantalla>.tsx`. Dice qué etiquetas de HTML usa, qué clases de color, qué iconos y qué encabezados.
- **Sus historias, `src/components/<Componente>.stories.tsx`:**
  - la historia `Teclado`, y lo que recorre;
  - también sus tests, `<Componente>.test.tsx`, por si prueban una tecla.
- **`src/stories/teclado.ts`:** lo que comprueba la historia `Teclado`.
  - `recorrerConTab` recorre con Tab y con Mayúsculas + Tab, en el orden de lectura, y mira que el foco no se quede atrapado.
  - `comprobarAnillo` mira el anillo doble: entero, desde el primer momento y con 9:1 entre sus dos anillos.
- **`contracts/<componente>.json`:** su parte `a11y`, que es lo que el componente promete. El informe lo compara con lo que pasa de verdad. Tiene:
  - el rol que anuncia el lector de pantalla (`role`);
  - las teclas (`keyboard`);
  - las notas (`notes`), con sus contrastes más bajos y el resultado de Storybook.
- **`docs/tokens.md`:** el token que hay detrás de cada clase, como `text-button-text-brand-inverted` → `component.button.text.brand.inverted`.
- **`tokens/tokens.json`:** el token semántico al que apunta cada token de componente, como `{semantic.color.text.brand.inverted}`.
- **`tokens/contrast-pairs.json` y `docs/contraste.md`:** qué parejas de colores se miden, y cuánto contraste da cada una.
- **`docs/componentes.md`:** la columna Accesibilidad de cada componente.
- **`docs/prop-map.md`:** los nombres que puede usar un arreglo.

## Pasos

### 1. Prepara

1. **Apunta qué revisas y en qué versión:** el componente o la pantalla, la rama y su último commit (`git log -1 --oneline`).
2. **Ábrelo:**
   - **Un componente:** con `npm run storybook`.
     - Cada historia se ve sola en `http://localhost:6006/iframe.html?id=<id>&viewMode=story`.
     - El id junta su `title` y el nombre de la historia, en minúsculas y con guiones: `componentes-button--teclado`.
     - La lista de sus historias está en `http://localhost:6006/index.json`: las entradas de tipo `story` con su `title`, como `Componentes/Button`.
   - **Una pantalla:** con `npm run dev`, que al arrancar escribe la dirección de la app. La pantalla está en esa dirección, con `#/` y el nombre del archivo sin `.tsx` al final: `http://localhost:3000/#/antes`.
3. **Manéjalo con un navegador que se controle desde fuera, como Playwright.** Así lees los resultados sin mirar la pantalla, y las teclas son pulsaciones de verdad.
   - Si no tienes ninguno, pide a la persona que mire en Storybook las pestañas Interactions y Accessibility de cada historia.
   - Lo que no hayas podido comprobar tú, apúntalo en el informe.
4. **Lee el resultado de cada historia del componente.** Storybook lo manda por su canal (`window.__STORYBOOK_ADDONS_CHANNEL__`) en dos avisos:
   - **`playFunctionThrewException`:** ha fallado un paso de la prueba de la historia, el que la pestaña Interactions pinta en rojo.
     - Trae el mensaje del paso, como `Tab no ha llegado a «Guardar cita»`.
     - Si no llega, la prueba da PASS.
   - **`storyFinished`:** la historia ha terminado.
     - En su lista `reporters`, el de tipo `a11y` es el panel Accessibility.
     - Su `status` es `passed` o `failed`.
     - En `result.violations` va cada fallo, con su regla (`id`, como `button-name`) y los elementos que la incumplen.
   - **Mira los dos avisos.** El `status` de `storyFinished` dice `error` si falla el panel, pero no si falla un paso de la prueba.
   - **Escúchalos desde que se abre la página,** antes de que termine la historia. En Playwright:

     ```js
     // Antes de abrir la historia: guarda los dos avisos de Storybook.
     await page.addInitScript(() => {
       window.resultado = { fallos: [] }
       const espera = setInterval(() => {
         const canal = window.__STORYBOOK_ADDONS_CHANNEL__
         if (!canal) return
         clearInterval(espera)
         canal.on('playFunctionThrewException', (error) => window.resultado.fallos.push(error.message))
         canal.on('storyFinished', (fin) => (window.resultado.fin = fin))
       }, 5)
     })
     await page.goto('http://localhost:6006/iframe.html?id=componentes-button--teclado&viewMode=story')
     await page.waitForFunction(() => window.resultado.fin)
     ```

5. **Saca el árbol de accesibilidad** de cada historia o, en una pantalla, de `main`.
   - Es lo que anuncia un lector de pantalla: el rol, el nombre y el nivel de cada encabezado, como `button "Cerrar"` o `heading "Mis análisis" [level=1]`.
   - En Playwright, se saca con `ariaSnapshot()`.
   - Lo usan las reglas 3 y 4.

### 2. Regla 1: contraste

1. **Ejecuta `npm run contrast`.**
   - Tiene que dar 0 parejas que no cumplen.
   - Si no dice «Sin cambios», es que `docs/contraste.md` no estaba al día: ese cambio va también en la PR.
2. **Comprueba que el componente usa parejas que se miden.** `npm run contrast` mide los tokens, no el componente: no sabe qué color va sobre qué fondo. Hazlo con cada texto, cada icono que informa y cada borde de un campo, en cada variante y en cada estado (también hover, pressed y error):
   1. Busca su clase de color, y la del fondo que tiene detrás.
   2. Con `docs/tokens.md`, saca el token de cada clase.
   3. Con `tokens/tokens.json`, saca el token semántico al que apunta. Por ejemplo: `text-button-text-brand-inverted` → `component.button.text.brand.inverted` → `semantic.color.text.brand.inverted`.
   4. Busca la pareja en `docs/contraste.md`, en la tabla de su regla. Allí los tokens van sin `semantic.` delante, como `color.text.brand.inverted`; cada fila es un color, y cada columna, un fondo. La pareja tiene que estar, y con ✅.

   Ten en cuenta:

   - **Si el fondo es transparente,** como en la variante `ghost` de Button, cuenta el fondo de lo que hay debajo. Vale la regla de los fondos claros.
   - **Lo desactivado y lo decorativo no cuentan,** como la línea del pie de una tarjeta. Los tokens que no necesitan contraste están en `exempt`, en `tokens/contrast-pairs.json`.
   - **Si la pareja no está en `docs/contraste.md`,** es un fallo aunque se vea bien.
     - Quiere decir que el color va sobre un fondo que su regla no mide, como un texto normal sobre un fondo fuerte.
     - Cada token pinta lo que dice su nombre (error típico 4 de `AGENTS.md`).
   - **Si un color no sale de un token,** sino de un valor escrito a mano, como en `antes.tsx`, no está en `docs/contraste.md`.
     - Mídelo en el navegador: el color del elemento y el del primer fondo que tenga detrás (`getComputedStyle`), con la fórmula de WCAG 2.2 de `scripts/contrast.mjs`.
     - Apunta aparte el valor escrito a mano: rompe la regla crítica 1 de `AGENTS.md`.
3. **El anillo de foco se comprueba en la regla 2:** la historia `Teclado` mide los 9:1 entre sus dos anillos.
4. **El panel Accessibility también mide el contraste del texto en cada historia,** con su regla `color-contrast`. Tiene que dar 0 fallos de esa regla.

**Cumple si:**

- `npm run contrast` da 0 parejas que no cumplen;
- cada texto, icono y borde usa una pareja de `docs/contraste.md` con ✅;
- el panel no da fallos de `color-contrast`.

En el informe, apunta el contraste más bajo del texto y el de los iconos y bordes, con su pareja, como en las notas del contrato: «el texto, desde 4,76:1 (variante `error`, mínimo 4,5:1)».

### 3. Regla 2: navegación por teclado

**En un componente:**

1. **La historia `Teclado` da PASS:** no llega ningún `playFunctionThrewException`.
   - Si llega, su mensaje dice qué paso falla y por qué.
   - Por ejemplo, «Falta el anillo blanco de fuera» o «Una caja de alrededor corta el anillo de foco».
2. **La historia lo recorre todo.** Compárala con el código y con las otras historias:
   - cada parte que se puede usar está en la lista de `recorrerConTab`, en el orden de lectura;
   - también cada forma distinta de esa parte: en Button, cada variante y el botón con solo icono;
   - lo desactivado no está, porque Tab se lo salta.
3. **Cada tecla del contrato (`a11y.keyboard`) se prueba en algún sitio:** en la historia `Teclado`, en otra historia o en su test.
   - Y al revés: si el componente responde a una tecla que el contrato no dice, apúntalo.
4. **Si el contrato dice Esc (`Escape`), pruébalo con una pulsación de verdad.**
   - Las pruebas de las historias no pueden cerrar un `<dialog>` con Esc: el navegador solo lo hace con una tecla de verdad, como explica `Dialog.stories.tsx`.
   - Desde fuera sí se puede:
     1. abre lo que se abre encima;
     2. pulsa Esc (en Playwright, `page.keyboard.press('Escape')`);
     3. comprueba que se cierra, y que el foco vuelve a lo que lo abrió.
5. **Si no tiene historia `Teclado`, créala** con `recorrerConTab`, como las demás: con `tags: ['!autodocs']`, y con la lista de sus partes en el orden en que se leen.

**En una pantalla,** que no tiene historia `Teclado`, recórrela con Tab en la app, con pulsaciones de verdad, desde lo primero que hay en `main`:

1. **Apunta cada parada:** qué es, su nombre y dónde está.
2. **Tab llega a todo:** a cada botón, enlace y campo que se ve en la pantalla, menos a lo desactivado.
   - Busca también en el código lo que se pulsa con el ratón pero no con el teclado, como un `div` con `onClick`: Tab se lo salta.
3. **En orden:** cada parada está a la derecha de la anterior, en la misma fila, o más abajo.
4. **Con el anillo doble:** en cada parada, mira lo mismo que `comprobarAnillo`:
   - la sombra del color de `--ds-semantic-color-border-focus`;
   - el contorno blanco de `--ds-semantic-color-border-focus-inverted`;
   - que no lo corte una caja de la pantalla que esconde lo que se sale de ella (`overflow`).
5. **Sin trampas:** después de la última parada, Tab sale de la pantalla, y Mayúsculas + Tab hace el camino al revés.
6. **Enter, Espacio y Esc:** pruébalos en lo que los use, como en un componente.

**Cumple si:**

- la historia `Teclado` da PASS o, en una pantalla, el recorrido cumple los puntos de arriba;
- cada tecla del contrato funciona.

### 4. Regla 3: nombre accesible

1. **El panel Accessibility da 0 fallos en todas las historias del componente,** no solo en `Teclado`.
   - Con `a11y: { test: 'error' }`, en `.storybook/preview.ts`, cualquier problema cuenta como fallo.
   - En una pantalla, usa axe, el programa que el panel usa por dentro:
     1. carga `node_modules/axe-core/axe.min.js` en la página;
     2. ejecuta `axe.run(document, { rules: { region: { enabled: false } } })`.

     Así se revisa con las mismas reglas que el panel, que apaga `region`.
2. **Lee el árbol de accesibilidad,** porque el panel no lo ve todo (regla 3 de `docs/accesibilidad.md`):
   - **Cada control lleva su nombre entre comillas,** sea un `button`, un `link`, un `textbox` u otro: `button "Cerrar"`. Uno sin comillas no tiene nombre.
   - **Ningún campo saca su nombre del `placeholder`.**
     - El panel lo da por bueno, aunque el `placeholder` desaparece al escribir.
     - Comprueba que cada campo tiene su etiqueta con texto: su `label`, aunque esté oculta con `hideLabel`.
   - **El nombre dice qué hace, no cómo es:** «Cerrar», no «X» ni «Botón gris».
3. **Compáralo con el contrato:**
   - el rol del árbol es el de `a11y.role`;
   - se cumple lo que dicen sus `a11y.notes`, como cuándo es obligatorio `aria-label`.

**Cumple si:**

- el panel, o axe, da 0 fallos;
- cada control tiene un nombre que dice qué hace.

### 5. Regla 4: lectura con lector de pantalla

1. **Los encabezados van en orden.** Haz la lista de los encabezados de cada historia, o de la pantalla, con su nivel.
   - **En una pantalla:**
     - hay un `h1` con su título;
     - ningún nivel se salta: después de `h1` va `h2`, y después de `h2`, `h3`;
     - cada Card con título tiene el `titleLevel` que le toca por su lugar.
   - **En un componente:**
     - sus historias no se saltan niveles;
     - si lleva encabezados, el contrato dice cómo se elige su nivel.
   - El panel avisa si se salta un nivel (`heading-order`), pero no sabe si cada título tiene el nivel que le toca.
2. **Lo que informa tiene texto alternativo:**
   - **Cada imagen que informa tiene un `alt` que cuenta lo que enseña,** no lo que es: «El colesterol bajó…», no «gráfica». El panel avisa de una imagen sin `alt` (`image-alt`), pero no sabe si cuenta lo que enseña: léelos.
   - **Cada icono con significado que va solo** tiene su texto alternativo, como el `aria-label` de su botón.
3. **Lo decorativo está oculto:**
   - **Cada imagen decorativa lleva `alt=""`.**
   - **Cada icono que va junto a un texto que dice lo mismo lleva `aria-hidden="true"`.** Los iconos de Tabler Icons son un `svg`: comprueba en la página que cada `svg` lleva `aria-hidden="true"` o un nombre.
4. **Repasa el árbol de accesibilidad:**
   - no nombra nada decorativo ni repite nada;
   - la lista de encabezados se entiende como un índice.

**Cumple si:**

- los encabezados van en orden;
- cada imagen e icono con significado tiene un texto alternativo que cuenta lo que enseña;
- lo decorativo está oculto.

### 6. Arregla lo que falle

- **En una rama con su PR,** como todo cambio (`AGENTS.md`). Si la revisión es parte de otra tarea, como crear un componente, va en la PR de esa tarea.
- **Antes de tocar nada, lee el contrato y `docs/prop-map.md`.** Lo pide Antes de escribir código, en `AGENTS.md`.
- **Lo que se arregla con lo que ya existe lo arreglas tú:** el código, las historias, los tests y la documentación. Estos son los arreglos de `docs/accesibilidad.md`:

  | Lo que falla | El arreglo |
  | --- | --- |
  | Un `div` con `onClick` | Un `Button` |
  | Un botón con solo un icono, sin nombre | Un `aria-label` que dice qué hace |
  | Un campo sin etiqueta | Su `label`, con `hideLabel` si no tiene que verse |
  | Un nivel de encabezado que se salta | El nivel que le toca. En Card, con `titleLevel`. |
  | Un icono junto a un texto que dice lo mismo | `aria-hidden="true"` |
  | Una imagen sin texto alternativo | Un `alt` que cuenta lo que enseña, o `alt=""` si solo adorna |
  | Un color sobre un fondo que su regla no mide | El token que toca sobre ese fondo, como el `inverted` de su rol sobre un fondo fuerte |
  | El anillo de foco falta o se corta | Las clases de los tokens `border.focus`, `border.focus.inverted`, `border-width.focus` y `focus-offset` del componente, y sitio para el anillo en la caja que lo corta |

- **Lo que necesita algo nuevo lo decide una persona:** propónlo y espera a que se apruebe (Permisos, en `AGENTS.md`). Es algo nuevo:
  - **un token nuevo, o cambiar el valor de uno,** por ejemplo si ninguna pareja que existe da el contraste. Si se aprueba, ejecuta `npm run tokens`, `npm run contrast` y `tokens-to-figma`, en la misma PR (ADR-003);
  - **un cambio de contrato,** también de su parte `a11y`: una tecla nueva, o unas notas que ya no dicen la verdad;
  - **un nombre nuevo en `docs/prop-map.md`,** como un prop nuevo;
  - **un ADR nuevo.**
- **Que no vuelva a pasar:**
  - si la historia `Teclado` no probaba lo que fallaba, añádelo a la historia;
  - si se puede comprobar con un test, como que un icono lleva `aria-hidden`, añade el test.
- **Si el arreglo cambia cómo se ve un componente que ya está en Figma,** porque está en `figma/components.json`, vuelve a pasarlo con `components-to-figma`.
- **En `antes.tsx`, no cambies nada sin preguntar** (Alcance).

### 7. Vuelve a revisar y apunta el resultado

1. **Después de arreglar, vuelve a pasar las cuatro reglas,** no solo la que fallaba. Un arreglo puede romper otra regla, como un cambio de color que baja el contraste de otra pareja.
2. **Comprueba lo de Antes de terminar, en `AGENTS.md`:** pasan `npm run tokens -- --check`, `npm run build` y `npm test`. Pasa también `npm run lint`.
3. **Si es un componente, pon al día `docs/componentes.md`:** en su columna Accesibilidad va ✅ solo si cumple las cuatro reglas. Si alguna sigue fallando, va ❌ hasta que se arregle.
4. **Si las notas del contrato ya no dicen la verdad,** como su contraste más bajo o cuántas historias tiene, propón el cambio: es un cambio de contrato.
5. **Cierra Storybook y la app,** si los abriste tú.

## Resultado

A la persona que lo pidió, y en la descripción de la PR si hay arreglos, va un informe con una parte por regla.

Cada regla lleva uno de estos resultados:

- **✅ cumple;**
- **✅ cumple después de arreglarlo,** y qué se ha arreglado;
- **❌ no cumple,** y qué falta: una decisión que espera aprobación, o un arreglo que no se ha podido hacer;
- **⚠️ sin comprobar,** y por qué, y quién lo comprueba.

Por ejemplo, el de Button:

```markdown
## Accesibilidad de Button

Revisado en `main` (`ee059be`), en modo claro, en sus 11 historias de Storybook.

### 1. Contraste: ✅ cumple
- `npm run contrast`: 230 parejas, y 0 no cumplen.
- Cada texto, icono y borde usa una pareja de `docs/contraste.md` con ✅.
- El texto, desde 4,76:1 (variante `error`, mínimo 4,5:1).
- Los iconos y el borde, desde 3,89:1 (icono de `ghost` al pulsarlo, mínimo 3:1).

### 2. Navegación por teclado: ✅ cumple
- La historia Teclado da PASS: Tab y Mayúsculas + Tab recorren sus 5 botones en orden, y se saltan el desactivado.
- En cada botón se ve el anillo doble, con 9,03:1 entre los dos anillos.
- Enter y Espacio lo pulsan, como un clic.

### 3. Nombre accesible: ✅ cumple
- El panel Accessibility da 0 fallos en las 11 historias.
- Cada botón tiene nombre; el de solo icono, con `aria-label="Cerrar"`.

### 4. Lectura con lector de pantalla: ✅ cumple
- No lleva encabezados ni imágenes.
- Sus iconos llevan `aria-hidden="true"`.

### Arreglado
Nada.

### Espera tu aprobación
Nada.

### Para una persona
Escuchar las historias con un lector de pantalla. En el Mac, VoiceOver se enciende y se apaga con Cmd + F5.

### Fuera de las cuatro reglas
Nada.
```

Si hay arreglos, en el repositorio:

- **los archivos arreglados,** en una rama con su PR;
- **la columna Accesibilidad de `docs/componentes.md`,** al día.

## Checklist

Antes de terminar, comprueba:

- [ ] Has revisado las cuatro reglas, y cada una tiene su resultado en el informe, con lo que se ha comprobado.
- [ ] `npm run contrast` da 0 parejas que no cumplen.
- [ ] Cada texto, icono y borde usa una pareja de `docs/contraste.md` con ✅.
- [ ] El recorrido con Tab cumple:
  - en un componente, la historia `Teclado` da PASS y lo recorre todo, en orden;
  - en una pantalla, Tab llega a todo, en orden, con el anillo doble y sin trampas.
- [ ] Cada tecla del contrato funciona. Esc, probado con una pulsación de verdad.
- [ ] El panel Accessibility da 0 fallos en todas las historias del componente. En una pantalla, axe da 0 fallos.
- [ ] Cada botón, enlace y campo tiene un nombre que dice qué hace, y ningún campo lo saca de su `placeholder`.
- [ ] Los encabezados van en orden.
- [ ] Cada imagen e icono con significado tiene su texto alternativo.
- [ ] Lo decorativo está oculto.
- [ ] Los arreglos usan solo tokens, componentes y nombres que ya existen.
- [ ] Lo nuevo está propuesto y espera aprobación.
- [ ] Después de arreglar, has vuelto a pasar las cuatro reglas.
- [ ] Pasan `npm run tokens -- --check`, `npm run build`, `npm test` y `npm run lint`.
- [ ] Si es un componente, su columna Accesibilidad de `docs/componentes.md` dice lo que ha salido.
- [ ] El informe dice qué queda para una persona, y qué has visto fuera de las cuatro reglas.
- [ ] `src/screens/antes.tsx` no ha cambiado, salvo que la persona lo pidiera.
- [ ] Storybook y la app están cerrados, si los abriste tú.
