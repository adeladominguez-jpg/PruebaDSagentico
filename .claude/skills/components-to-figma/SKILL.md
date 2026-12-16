---
name: components-to-figma
description: Pasa un componente de src/components a Figma, en su propia página, con las propiedades de docs/figma-map.md, el aspecto y el contenido de su historia principal de Storybook, y sus variantes en una cuadrícula con etiquetas. Úsala cuando haya que crear o poner al día un componente en Figma. Necesita tokens-to-figma e icons-to-figma ya ejecutadas, y en Figma los componentes que lleva dentro. No crea el contrato (ds-component-creator) ni pasa los tokens (tokens-to-figma) ni los iconos (icons-to-figma).
---

# components-to-figma

## Alcance

- **Pinta en Figma un componente** de `src/components/`, uno cada vez.
- **Sus propiedades las decide `docs/figma-map.md`:** los nombres, los tipos, los valores y el orden.
- **Cómo se ve lo decide su historia principal de Storybook:** el contenido, los iconos y qué está visible por defecto.
  - La historia principal es la primera que exporta su archivo de historias, como `Principal` en `Button.stories.tsx`.
- **La skill no cambia ninguna de las dos cosas.** Si el mapa o la historia no sirven, para y pregunta.
- **Requisitos:**
  - `tokens-to-figma` e `icons-to-figma`, ya ejecutadas.
  - En Figma, los componentes que lleva dentro (`composedOf` de su contrato).
  - Se conecta a Figma igual que `tokens-to-figma`, con el MCP de Figma o con figma-cli (su paso 1). El archivo de Figma es el que dice `figmaFile` en `figma/variables.json`.
- **No cubre crear el contrato:** eso lo hace `ds-component-creator`.

## Archivos que lee

- **`docs/figma-map.md`:** las propiedades del componente. Ejecuta antes `npm run figma-map`, para leerlo al día.
- **`contracts/<componente>.json`:** su contrato.
  - Sus partes (`anatomy`), que dan los nombres de las capas.
  - Sus estados (`states`).
  - Los componentes que lleva dentro (`composedOf`).
  - Sus tokens (`tokens`).
- **`src/components/<Componente>.stories.tsx`:** sus historias. Las `args` de la historia principal, sumadas a las del `meta` del archivo, dan los valores por defecto y el contenido de ejemplo.
- **`src/components/<Componente>.tsx`:** qué token lleva cada parte en cada variante y en cada estado.
- **`figma/variables.json`:** el id de cada variable y de cada estilo.
- **`figma/components.json`:** los componentes que ya están en Figma, con su clave. Si no existe, es que todavía no hay ninguno.

## Antes de dibujar

1. **Comprueba los componentes de dentro.** Si el contrato tiene `composedOf`, mira en `figma/components.json` que esos componentes ya están en Figma.
   - Si falta alguno, para y di cuál hay que pasar antes.
   - Nunca se dibuja a mano un componente que ya existe.
2. **Haz una captura de la historia principal.**
   - Abre Storybook con `npm run storybook`.
   - La historia se ve sola en `http://localhost:6006/iframe.html?id=<id>&viewMode=story`. El id junta su `title` y el nombre de la historia, en minúsculas y con guiones: `componentes-button--principal`.
   - Esa captura es el modelo: el componente en Figma tiene que verse igual.

## Pasos

### 1. Todo en inglés

- **Todo lo que se crea en Figma se nombra en inglés:** páginas, marcos, capas, propiedades, valores y etiquetas.
- **Solo el contenido de ejemplo va en el idioma de la historia:** los textos que salen de las historias, como «Guardar».

### 2. Las propiedades, como dice el mapa

- **Exactamente como en `docs/figma-map.md`:** sus nombres, sus tipos, sus valores y su orden. Ni una más ni una menos.
- **Cada propiedad se llama como una prop del código,** con su punto al final si lo lleva, como `iconStart.` (ADR-002).
  - La única que no sale de una prop es `state`.
  - Si el mapa trae otra, para y no la crees: choca con el ADR-002. Avisa del choque y propón un ADR nuevo.
- **El valor por defecto de cada propiedad y el contenido de ejemplo salen de las `args` de la historia principal:** los textos, los iconos y lo que va en `children` o en `footer`.
  - Nunca se inventan.
  - Una prop que no está en las `args` toma el valor por defecto de su contrato (`default`).
  - Si una variante necesita otro texto, sale de su propia historia, como «Cancelar» en `secondary`, de la historia `Secundario`.
  - Si la historia principal no lleva algo que está oculto por defecto, como un icono o un texto de ayuda, sale de la primera historia que lo lleve. Si no lo lleva ninguna, para y pregunta.
- **Cada INSTANCE_SWAP ofrece los mismos iconos que su control de Storybook,** en el mismo orden: son sus valores preferidos (`preferredValues`).
  - En Button, `iconStart` e `iconEnd` ofrecen `Plus`, `Check`, `ArrowRight`, `Trash` y `X`.
  - La opción «Ninguno» del control es su BOOLEAN con punto, como `iconStart.`: no va en la lista.
  - Si el control no tiene lista, ofrece los iconos que salen en sus historias.
  - Si falta alguno en la página `Icons`, pídelo a `icons-to-figma`.
- **Lo que lleva dentro otro componente es una instancia de ese componente,** como un botón de cerrar o los botones de un `footer`.
  - Sus propiedades van puestas como en el código. Por ejemplo, el botón Cerrar de Dialog es un `Button` en `ghost` y `sm`, con el icono `X`.

### 3. Las capas

- **Se llaman como las partes de `anatomy` del contrato, en inglés y en camelCase,** como las props:
  - `label` → `label`;
  - `icon-start` → `iconStart`;
  - `close-button` → `closeButton`.
- **La parte `root` es el propio componente:** no lleva una capa `root` dentro.
- **Los iconos son instancias de los componentes de la página `Icons`.** Si falta uno, dilo y añádelo con `icons-to-figma`, aunque solo lo use una historia.
- **Con auto layout,** como en el código: la dirección, la separación y el relleno.

### 4. Los textos, con su estilo

- **Cada texto usa el estilo de texto de Figma al que apuntan sus tokens.**
  - Por ejemplo, `button.font-size.md`, `button.line-height.md` y `button.font-weight` son alias de `semantic.typography.label`, así que el texto usa `typography/label`.
- **Si no hay un estilo,** porque sus tokens apuntan a estilos distintos:
  1. Para y dilo antes de seguir: falta un estilo de texto.
  2. La persona elige si se crea o si se queda sin estilo.
  3. Si se queda sin estilo, enlaza las variables sueltas: la letra, el tamaño, el interlineado y el peso.

### 5. Nada de valores sueltos

- **Los colores, los espacios, los radios, las sombras y el grosor del borde van enlazados a variables,** nunca escritos a mano.
  - Son las variables de la colección `Component` de su contrato, como `button/background/brand` o `button/padding-x/md`. Su id está en `figma/variables.json`.
  - Las sombras usan su estilo de `elevation`: lo dice `notVariables` en `figma/variables.json`.
  - El ancho y el alto de los iconos van enlazados a la variable `icon-size` del componente.
  - El color de cada icono va en el relleno de su capa `SVG`, enlazado a la variable `icon` del componente, como `button/icon/brand/inverted`. El trazo de los iconos es una forma rellena (`icons-to-figma`, paso 4): no hay trazo que pintar.
- **Las medidas del componente no tienen tokens:** su alto, su ancho o el cuadrado de un icono.
  - Van con el número que tienen en el código.
  - Cuáles son lo dice «Lo que usa la escala de Tailwind», en `docs/componentes.md`.

### 6. Su propia página

- **Cada componente va en su propia página,** que se llama como el componente: `Button`.
- **Si ya existe, se pone al día en su sitio, sin duplicarlo.** Así no se rompen las instancias que lo usan dentro de otros componentes.
- **No borres nada sin preguntar.**

## Las variantes, en una cuadrícula

La misma cuadrícula sirve para cualquier componente.

### El marco

- **Todo va dentro de un único marco,** que se llama como el componente.
  - Blanco (`color/background/neutral`), con las esquinas redondeadas (`radius`) y margen por dentro (`space`).
  - Con auto layout vertical.
- **Dentro, de arriba abajo:**
  1. **`Title`:** el nombre del componente, como título grande en negrita (`typography/heading`, en `color/text/neutral`). Sin descripción.
  2. **`Divider`:** una línea fina gris de lado a lado (`color/border/neutral`, de `border-width/default`).
  3. **`Grid`:** la cuadrícula.
- **Nada queda fuera del marco.**
- **Si el componente no tiene variantes** (ninguna VARIANT en el mapa), es un solo componente dentro del marco, sin cuadrícula.

### El component set es la cuadrícula

- **Las variantes van dentro del component set,** ordenadas en filas y columnas, una en cada casilla.
  - El component set tiene una variante por casilla, y solo esas.
- **Las etiquetas, los corchetes y las líneas van fuera del component set, pero dentro del marco,** en `Grid`. Figma solo deja componentes dentro de un component set.
- **Solo las VARIANT crean filas y columnas.** Las BOOLEAN, las TEXT y las INSTANCE_SWAP no.

### Filas y columnas, por niveles

Las filas y las columnas se agrupan de la misma forma, en niveles, uno por propiedad.

Una **booleana de estado** es una VARIANT de `false` y `true` cuya prop es un estado del contrato (`states.authored`), como `disabled`, `isLoading` o `invalid`.

- **Filas:** las dos primeras VARIANT del mapa, en su orden, sin contar `state` ni las booleanas de estado.
  - La primera es el grupo de fuera, y la segunda, el de dentro.
  - Por ejemplo, en Button, `children.` agrupa a `true` y `false`, y dentro de cada uno van `primary`, `secondary`, `ghost` y `error`.
- **Columnas:** las demás VARIANT del mapa, en su orden, cada una un nivel de grupo, como `size` y `fullWidth`.
  - Las booleanas que no son estados, como `children.` o `fullWidth`, son un nivel de grupo.
- **El último nivel de columnas:**
  - primero, una columna por cada valor de `state`, con las booleanas de estado en `false`;
  - después, una columna por cada booleana de estado: esa en `true`, las demás en `false` y `state` en su valor por defecto.
- **En cada nivel, primero va el valor por defecto,** y después los demás, en el orden del mapa. Por eso, en Button, `children.: true` va antes que `children.: false`, y `md` antes que `sm`.
  - Figma usa como variante por defecto la de arriba a la izquierda: es la que sale al poner el componente en un diseño. Tiene que llevar los valores por defecto (paso 2).
  - Solo cambia el sitio de cada variante en la cuadrícula: los valores de cada propiedad siguen en el orden del mapa.
- **Todos los grupos de un mismo nivel tienen las mismas columnas.**

Por ejemplo, Button:

- **Filas:** 8. Primero, `children.: true`, y después, `children.: false`. Dentro de cada una, `primary`, `secondary`, `ghost` y `error`.
- **Columnas:** 30, de `md`, `sm` y `lg`. Dentro de cada una, `fullWidth: false` y `fullWidth: true`, y dentro de estas, `default`, `hover`, `focus`, `pressed` y `disabled: true`.
- **Arriba a la izquierda:** `children.: true`, `primary`, `md`, `fullWidth: false`, `disabled: false` y `default`, los valores por defecto.

### Las etiquetas

- **Son capas `Label`, pequeñas y en lila** (`typography/caption`), centradas con su fila, su columna o su grupo.
- **Cada etiqueta lleva solo el valor:** «primary», «sm», «md», «hover».
  - El nombre de la propiedad no aparece nunca solo, ni como título de un nivel ni de una fila o columna.
- **Si los valores son `false` y `true`, la etiqueta lleva el nombre de la propiedad, dos puntos y el valor,** porque solos no se entienden: «fullWidth: false», «disabled: true», «isLoading: true».

### Los corchetes

- **Cada grupo tiene una línea lila en forma de corchete** (capa `Bracket`) que abarca todo lo que contiene:
  - en las columnas, horizontal y encima;
  - en las filas, vertical y a la izquierda.
- **Su etiqueta va centrada junto al corchete.**
- **Un grupo es un valor que tiene otro nivel dentro,** como `children.: true`, que tiene `primary`, `secondary`, `ghost` y `error`. Las filas y las columnas del último nivel solo llevan su etiqueta.

### Las casillas

- **Cada variante va centrada en su casilla.**
- **Las casillas de una misma columna tienen el mismo ancho, y las de una misma fila, el mismo alto.**
- **Las de `fullWidth: true` son más anchas,** con el ancho que tiene el componente en su historia.
- **Una línea discontinua lila** (capa `Separator`) separa cada casilla, en horizontal y en vertical.

### El lila

- **Es `#9747FF`,** el que usa Figma para los componentes.
- **Es el único color que no sale de una variable:**
  - el design system no tiene lila;
  - y no es del componente, sino de su cuadrícula.

## Al acabar

1. **Compara cada variante principal con su historia.**
   - Las variantes principales son los valores de `variant`, como `primary`, `secondary`, `ghost` y `error` en Button. Si el componente no tiene `variant`, son los de la primera VARIANT del mapa.
   - Haz una captura de cada una y ponla al lado de la captura de la historia que la enseña.
   - Si no se parecen (el contenido, el tamaño, el color, el texto, qué se ve y qué no), arréglalo antes de seguir.
2. **Comprueba la cuadrícula con una captura:**
   - el título y la línea están dentro del marco;
   - no hay casillas vacías ni variantes fuera de su sitio;
   - cada grupo tiene su corchete.
3. **Comprueba los nombres y la variante por defecto:**
   - no hay dos variantes con el mismo nombre;
   - la variante de arriba a la izquierda lleva los valores por defecto;
   - una instancia de prueba sale con esos valores y cambia como su historia al tocar cada VARIANT. Bórrala al acabar.
4. **Compara las propiedades con el panel Controls de Storybook.**
   - Abre la historia principal en Storybook y mira la lista del panel Controls: cada fila es una prop del código. Las obligatorias llevan un asterisco, como `label*`, que no cuenta en el nombre.
   - Cada propiedad de Figma, salvo `state`, tiene su fila con el mismo nombre, sin el punto del final: `iconStart.` va con `iconStart`.
   - Si una no la tiene, no sale del código: para, porque choca con el ADR-002, y avisa antes de seguir.
   - Cada propiedad ofrece lo mismo que su control:
     - una VARIANT, los mismos valores que sus opciones;
     - una INSTANCE_SWAP, los mismos iconos que su lista y en el mismo orden, sin «Ninguno»;
     - una TEXT, un texto que se escribe. Si Storybook pide editarlo como JSON («Edit … as JSON»), avisa: su historia necesita `control: 'text'`.
   - Cada fila está también en el mapa, con su propiedad o con «—». Si falta una, avisa: el contrato no tiene esa prop.

## Lo que no resuelve el mapa

- **Si algo no está resuelto en el mapa y cambia cómo se ve el componente, para y pregunta.**
- **Lo que no cambia cómo se ve lo decides tú,** como el orden de una etiqueta o un margen de la cuadrícula.
  - Apúntalo en la PR, en una lista «Decisiones que he tomado».

## Resultado

- **En Figma:** el componente, en su página y dentro de su marco.
- **`figma/variables.json`, al día:** si se ha creado algo, como un estilo de texto que faltaba, con su id y la fecha en `syncedAt`.
- **`figma/components.json`:** cada componente que hay en Figma, con:
  - su clave;
  - su archivo de código;
  - y sus propiedades tal como han quedado en Figma, en su orden, cada una con su nombre, su tipo, sus valores (en una INSTANCE_SWAP, los iconos que ofrece) y su valor por defecto.

  ```json
  {
    "syncedAt": "2026-12-16T10:30:00Z",
    "figmaFile": "clave del archivo de Figma",
    "components": {
      "Button": {
        "key": "clave del component set",
        "id": "12:34",
        "file": "src/components/Button.tsx",
        "properties": [
          { "name": "children.", "type": "VARIANT", "values": ["false", "true"], "default": "true" },
          { "name": "children", "type": "TEXT", "default": "Guardar" },
          { "name": "variant", "type": "VARIANT", "values": ["primary", "secondary", "ghost", "error"], "default": "primary" },
          { "name": "iconStart", "type": "INSTANCE_SWAP", "values": ["Plus", "Check", "ArrowRight", "Trash", "X"], "default": "Trash" },
          { "name": "iconStart.", "type": "BOOLEAN", "default": false }
        ]
      }
    }
  }
  ```

- **`docs/componentes.md`:** ✅ en su fila de la columna Figma.
  - Si la columna no existe todavía, añádela, con su explicación debajo de la tabla, como las demás: «✅ si el componente está en Figma, pasado con `components-to-figma` y apuntado en `figma/components.json`».
- **Todo va en una rama con su PR,** con la lista «Decisiones que he tomado».
  - Si `figma/components.json` es nuevo, esa PR añade su línea en Dónde está cada cosa de `AGENTS.md`.

## Checklist

Antes de terminar, comprueba:

- [ ] Se ve igual que su historia de Storybook.
- [ ] Todos los nombres en Figma están en inglés.
- [ ] Cada propiedad es igual que en el mapa, con el valor por defecto de la historia principal.
- [ ] Cada propiedad, salvo `state`, tiene su fila en el panel Controls de la historia principal, con el mismo nombre sin el punto del final, y ofrece lo mismo que su control: los mismos valores, los mismos iconos o un texto.
- [ ] No hay dos variantes con el mismo nombre, y la de arriba a la izquierda lleva los valores por defecto.
- [ ] Ningún texto ni contenido es inventado.
- [ ] Los componentes de dentro son instancias.
- [ ] Los textos llevan su estilo de texto.
- [ ] No hay ningún valor suelto.
- [ ] El color de cada icono va en el relleno de su capa `SVG`.
- [ ] Las capas llevan los nombres de `anatomy`, en inglés.
- [ ] La cuadrícula está dentro de un marco con el título y la línea, sin descripción.
- [ ] Las filas y las columnas están agrupadas por niveles, y cada grupo tiene su corchete y su etiqueta lila.
- [ ] Ningún nombre de propiedad va suelto: solo el valor, salvo en las de `false` y `true`, que llevan «nombre: valor».
- [ ] Hay una línea discontinua lila entre cada casilla.
- [ ] `figma/components.json` y la columna Figma de `docs/componentes.md` están al día, en una rama con su PR.
