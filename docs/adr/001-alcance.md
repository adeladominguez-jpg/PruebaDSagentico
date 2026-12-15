# ADR-001 · Alcance y principios

- **Creado por:** Adela
- **Fecha:** 18 de noviembre de 2026

Un ADR («registro de decisión de arquitectura») apunta una decisión importante del proyecto: por qué se tomó, qué se decidió y qué cambia a partir de ahora.

## Estado

**Aceptado** el 2 de diciembre de 2026, después de revisar que cada uno de sus cinco principios se puede comprobar. Se propuso el 18 de noviembre de 2026.

Es la primera decisión del design system. Las siguientes la tendrán como punto de partida.

**Cambiado en parte por el [ADR-002](002-api.md)** el 14 de diciembre de 2026. Ese ADR cambia el principio 5:

- su ejemplo, «`danger` en todos», pasa a ser `error` en todos;
- la lista cerrada de valores de `variant` y `size` pasa a ser la de `docs/prop-map.md`;
- la lista de grupos de tokens semánticos suma `icon-size`.

**Cambiado en parte por el [ADR-003](003-componentes.md)** el 15 de diciembre de 2026. Ese ADR hace que el alcance y los principios valgan para todos los componentes, los de hoy y los que vengan:

- la lista «Entra en la primera versión» no es cerrada: un componente nuevo entra cuando una pantalla lo necesita;
- el principio 2 prohíbe en las pantallas todos los elementos de la columna «Sustituye a» de `docs/componentes.md`, no solo `<button>` e `<input>`;
- el principio 5 pide un grupo de tokens de componente por cada componente de `src/components/`, no solo `button`, `input`, `card` y `badge`.

El texto de abajo se deja como se aceptó. Para el alcance y el principio 2, manda el ADR-003. Para el principio 5, mandan el ADR-002 y el ADR-003.

## Contexto

PruebaDSagentico es el design system de **Faro**, una app de salud. En Faro, cada persona consulta su medicación, sus análisis y sus citas, habla con un asistente de IA sobre cómo se siente y sigue sus objetivos en un **panel de datos y métricas**. Faro tiene **una marca** y es una app **web hecha con React**. Sus componentes son **propios, hechos desde cero**; los estilos se ponen con **Tailwind** y los iconos son de **Tabler Icons**.

Hasta ahora el design system ha crecido sin reglas. La auditoría (`docs/audit.md`) muestra lo que eso ha provocado:

- **No hay valores con nombre propio.** Los cuatro componentes (Button, Input, Card y Badge) usan colores, medidas y radios de Tailwind escritos a mano: 24 líneas con colores en los componentes y 14 más en la pantalla del asistente. El color principal, `teal-700`, aparece en 12 sitios.
- **Hay incoherencias.** Hay tres rojos distintos para «error», dos grises de borde, tres grises de texto secundario y dos formas de marcar el foco con el teclado. Además, el favicon usa un verde azulado algo distinto al de los botones.
- **Los nombres son difíciles de adivinar** y mezclan idiomas: `ghost`, `danger` frente a `error`, `iconPosition="start"`, `author: 'persona'`…
- **Prueba sin reglas.** Al hacer la pantalla del asistente sin reglas, se copiaron 5 piezas a mano en lugar de usar componentes, aparecieron valores fuera de la escala de Tailwind y se inventaron nombres nuevos.

La foto del design system antes de esta decisión está guardada en la rama `antes`, para compararla en los evals de la clase 15.

## Decisión

### Alcance

> **Cambiado por el [ADR-003](003-componentes.md).** La lista «Entra en la primera versión» dice lo que tenía que tener la primera versión, no los únicos componentes que puede haber. Lo de abajo es el texto original.

**Qué es el design system:** el conjunto de valores con nombre propio (los *tokens*), componentes y reglas con que se construyen todas las pantallas web de Faro.

- **Tecnología:** React con TypeScript sobre Vite, componentes propios hechos desde cero, Tailwind para los estilos y Tabler Icons para los iconos. No se usan librerías de componentes.
- **Tokens:** se definen en `tokens/tokens.json`, en el formato estándar DTCG, y de ahí pasan al tema de Tailwind para que se usen como clases normales (por ejemplo, un token de color `primary` se usa como `bg-primary`). Los primitivos siguen las escalas de Tailwind: color, espaciado, radios, tipografía, bordes, sombras y breakpoints. Encima, la capa `semantic` dice para qué sirve cada valor. Cómo se construye cada token está en `tokens/README.md`.
- **Marca:**
  - El color principal es `#79DF88` (`color.brand.400` en `tokens/tokens.json`), con su escala de 50 a 950.
  - El gris es el `gray` de Tailwind.
  - La tipografía es **Space Grotesk** (`font-family.sans`), con la del sistema de respaldo. Se sirve desde el propio proyecto, sin pedirla a servidores externos.
- **Entra en la primera versión:**
  - los tokens;
  - los componentes base: botón, campo de texto, tarjeta y etiqueta;
  - los **gráficos del panel de datos y métricas**;
  - las **piezas del asistente**: burbuja de mensaje y avatar;
  - el **modo oscuro**;
  - que todo funcione igual de bien **en el móvil y en el ordenador**.
- **No entra:**
  - las apps nativas para iPhone o Android;
  - la lógica de la app: datos, cuentas y el agente de IA;
  - los textos de cada pantalla.
- **Accesibilidad:** el nivel de referencia es el **AA de las pautas WCAG 2.2**. El principio 3 dice qué cuatro reglas se comprueban en cada componente, y `docs/accesibilidad.md` las explica y recoge lo que queda fuera.
- **Idioma:** los nombres propios del design system van en **inglés**, como en las clases: tokens, componentes, opciones (props) y valores de variante. Los textos que se ven en la app, la documentación, los commits y las PR van en español.
  - Los archivos de pantallas y páginas de Storybook pueden llamarse en español, como `src/screens/antes.tsx` o `src/stories/Primitivos.mdx`.

### Principios

Cada principio dice qué se mira y qué resultado tiene que salir, para que la respuesta sea «sí» o «no» y no dependa de opiniones. Se comprueba de dos formas: **revisando el código**, buscando en los archivos, o **mirándolo en Storybook**.

**1. Todo valor visual sale de un token.**
Los componentes y las pantallas no escriben colores, radios, sombras, tamaños de texto, tipografías ni tamaños de icono: usan siempre un token. Los tokens se definen en un solo sitio: `tokens/tokens.json`. El bloque `@theme` de `src/styles/theme.css` se genera a partir de ese archivo con `npm run tokens` y nunca se edita a mano. Los espaciados usan los tokens de espacio; las medidas que todavía no tienen token, como la altura de los componentes, usan la escala de Tailwind, en pasos de 4 px.
*Cómo se comprueba, revisando el código:* en `src/components/` y `src/screens/`:
- toda clase de color, radio, sombra, tamaño de texto o tipografía usa una clase creada por `src/styles/theme.css`. Las únicas excepciones son `rounded-none` y `rounded-full`, que no son medidas sino «sin redondeo» y «redondo del todo»;
- no hay colores en hexadecimal;
- no hay valores entre corchetes, como `max-w-[85%]`;
- no hay tamaños de icono escritos como número, como `size={22}`.

**2. Las pantallas solo colocan componentes.**

> **Cambiado por el [ADR-003](003-componentes.md).** Las pantallas no usan ningún elemento HTML de la columna «Sustituye a» de `docs/componentes.md`, no solo `<button>` e `<input>`. Lo de abajo es el texto original.

Una pantalla decide dónde va cada componente, pero no le da estilo. Si a una pantalla le falta una pieza, no se copia a mano: se crea el componente en `src/components/`, con su historia en Storybook.
*Cómo se comprueba, revisando el código:* en `src/screens/`:
- solo hay clases de esta lista cerrada de colocación, también con prefijos de ancho de pantalla como `sm:` o `md:`:
  - `flex` y `grid` y sus ajustes (`flex-col`, `flex-1`, `shrink-0`, `grid-cols-*`);
  - alineaciones (`items-*`, `justify-*`);
  - separaciones (`gap-*`, `p-*`, `m-*`);
  - tamaños (`w-*`, `h-*`, `min-*`, `max-*`, `size-*`);
  - desbordamiento (`overflow-*`);
  - posición (`relative`, `absolute`, `sticky`, `inset-*`);
  - mostrar u ocultar (`hidden`, `block`);
- no aparece ningún elemento HTML que ya tenga componente: hoy, `<button>` e `<input>`.

**3. Cada componente cumple las cuatro reglas de accesibilidad.**
La accesibilidad engloba muchos criterios, y este design system cubre cuatro, sacados del AA de WCAG 2.2. Cada regla está explicada en `docs/accesibilidad.md`, con un ejemplo correcto, uno incorrecto y su checklist:
- **Contraste (criterios 1.4.3 y 1.4.11):** el texto tiene al menos 4,5:1 con su fondo; los iconos que informan, los bordes de los campos y el anillo de foco, al menos 3:1. No cuenta lo desactivado ni lo decorativo.
- **Navegación por teclado (2.1.1, 2.4.3 y 2.4.7):** todo lo que se usa con el ratón se usa con Tab, Enter, Espacio o Esc, en un orden lógico y con el foco visible: un anillo doble, uno de color y otro blanco por fuera, para que pase 3:1 sobre cualquier fondo.
- **Nombre accesible (4.1.2):** cada componente interactivo tiene un nombre que lee un lector de pantalla: su texto, su `label` o un `aria-label`.
- **Lectura con lector de pantalla (1.3.1 y 1.1.1):** los encabezados van en orden (`h1`, `h2`, `h3`) y cada icono o imagen con significado tiene texto alternativo; los decorativos se ocultan.

El resto de criterios, como la zona táctil mínima, quedan fuera de este principio. La lista, con qué es cada uno, está al final de `docs/accesibilidad.md`.

*Cómo se comprueba, mirándolo en Storybook:* en cada historia, en modo claro y en modo oscuro:
- el panel de accesibilidad muestra 0 problemas. Ese panel revisa el contraste del texto, los nombres y los textos alternativos;
- el contraste de los iconos, los bordes de los campos y el anillo de foco se mide a mano con el selector de color del navegador, y da 3:1 o más;
- al recorrer la historia con el tabulador se llega a todo, en orden, y el anillo doble se ve siempre. Enter, Espacio y Esc hacen lo mismo que el ratón;
- con un lector de pantalla, cada elemento interactivo dice su nombre, los encabezados van en orden y no se nombra nada decorativo.

**4. Funciona en claro y en oscuro, y en móvil y en ordenador.**
Cada token de color con significado (fondo, texto, borde…) tiene un valor para el modo claro y otro para el oscuro. Los primitivos de `tokens/tokens.json` son valores fijos y no cambian con el modo: lo que cambia es a qué primitivo apunta cada token con significado. Los componentes nunca eligen colores según el modo: el cambio viene de los tokens.
*Cómo se comprueba:*
- **Revisando el código:**
  - cada token de color con significado tiene un valor para cada modo;
  - en `src/components/` y `src/screens/` hay 0 clases `dark:`.
- **Mirándolo en Storybook:** cada historia se revisa en cuatro combinaciones (claro y oscuro, a 390 px y a 1280 px de ancho). En las cuatro:
  - no hay desplazamiento lateral;
  - ningún texto queda cortado ni tapado;
  - se cumple el contraste del principio 3.

**5. Un nombre por idea, en inglés.**

> **Cambiado por el [ADR-002](002-api.md).** Los nombres de props y los valores de `variant` siguen `docs/prop-map.md` (`error`, no `danger`), y los grupos semánticos suman `icon-size`. Con el [ADR-003](003-componentes.md), el grupo `component` tiene uno por cada componente de `src/components/`. Lo de abajo es el texto original.

Los nombres propios del design system (tokens, componentes, opciones y valores de variante) van en inglés, como en las clases. Una misma idea se llama igual en todos los componentes: por ejemplo, `danger` en todos, y no `danger` en uno y `error` en otro.
*Cómo se comprueba, revisando el código:*
- los grupos de `tokens/tokens.json` son solo estos:
  - los de los primitivos: `color`, `spacing`, `radius`, `border-width`, `font-family`, `font-size`, `font-weight`, `line-height`, `shadow` y `breakpoint`;
  - `semantic`, que dentro tiene `color`, `typography`, `space`, `radius`, `border-width` y `elevation`;
  - `component`, que dentro tiene un grupo por componente: `button`, `input`, `card` y `badge`;
- en `src/components/`, los valores de `variant` y `size` salen de esta lista cerrada: `primary`, `secondary`, `ghost`, `danger`, `neutral`, `info`, `success`, `warning`, `outlined`, `elevated`, `sm`, `md` y `lg`. Para usar uno nuevo, antes se añade a esta lista;
- en `src/components/` y `src/screens/` no hay nombres propios en español.

### Cómo se comprueba cada principio

| Principio | Cómo se comprueba | Se cumple si… |
| --- | --- | --- |
| 1. Todo valor visual sale de un token | Revisando el código | En `src/components/` y `src/screens/` todos los colores, radios, sombras, tamaños de texto y tipografías son clases de `src/styles/theme.css`. No hay hexadecimales, ni valores entre corchetes, ni tamaños de icono escritos como número. |
| 2. Las pantallas solo colocan componentes | Revisando el código | En `src/screens/` solo hay clases de la lista cerrada de colocación, y ningún `<button>` ni `<input>`. |
| 3. Cada componente cumple las cuatro reglas de accesibilidad | Mirándolo en Storybook | En cada historia, en claro y en oscuro: el panel de accesibilidad da 0 problemas; los iconos, los bordes de los campos y el anillo de foco miden 3:1 o más; todo se usa con el teclado, en orden y con el anillo doble visible; y con un lector de pantalla cada elemento interactivo dice su nombre, los encabezados van en orden y no se nombra nada decorativo. |
| 4. Funciona en claro y en oscuro, y en móvil y en ordenador | Revisando el código y mirándolo en Storybook | En el código, cada token de color con significado tiene dos valores y no hay clases `dark:`. En Storybook, en las cuatro combinaciones no hay desplazamiento lateral ni texto cortado, y se cumple el contraste. |
| 5. Un nombre por idea, en inglés | Revisando el código | Los grupos de `tokens/tokens.json` y los valores de `variant` y `size` salen de sus listas cerradas, y no hay nombres propios en español. |

**Qué hace falta para poder hacer estas comprobaciones.** Hoy el código todavía no cumple los principios: ese es el trabajo que recogen las Consecuencias. Además, algunas comprobaciones necesitan algo que aún no existe:

- **Principios 1 y 4:** los tokens en `tokens/tokens.json` y el bloque `@theme` de `src/styles/theme.css` generado a partir de ese archivo.
- **Principios 3 y 4:** añadir a Storybook el panel de accesibilidad (`@storybook/addon-a11y`) y un selector de modo claro y oscuro (`@storybook/addon-themes`). El cambio de ancho de pantalla ya viene incluido.

## Consecuencias

**Lo que ganamos**

- **Cambiar el color de la marca** será cambiar un token, en lugar de buscarlo en 12 sitios.
- **Desaparecen las incoherencias:** habrá un solo rojo de peligro, un solo gris de borde y una sola forma de marcar el foco.
- **El modo oscuro sale de los tokens,** sin rehacer cada componente.
- **Un agente puede seguir las reglas y comprobar que las cumple** con búsquedas y revisiones automáticas, sin tener que adivinar nombres.

**El trabajo que hay que hacer**

- **Crear los tokens con significado** en `tokens/tokens.json`, cada color con su valor claro y oscuro (los primitivos ya están), y **generar a partir de ese archivo el bloque `@theme`** de `src/styles/theme.css`.
- **Tener en cuenta el contraste de la marca:** `#79DF88` es un verde claro. Con texto blanco encima da 1,65:1. Para texto blanco hace falta `brand.700` o un tono más oscuro (4,82:1), y sobre `brand.400` el texto tiene que ser oscuro (12,2:1 con `gray.950`).
- **Rehacer los cuatro componentes** para que usen los tokens.
- **Corregir lo que hoy no cumple las cuatro reglas de accesibilidad.** Por ejemplo, el borde de los campos (`slate-300` sobre blanco) da 1,5:1 y necesita 3:1. Además, Input tiene que permitir ocultar su etiqueta a la vista sin quitársela a los lectores de pantalla, como pide un chat.
- **Cambiar el foco de Button e Input al anillo doble.** Hoy Button tiene un solo anillo de color e Input engrosa su borde. Para que el anillo doble pase 3:1 sobre cualquier fondo, el de color tiene que tener al menos 9:1 con el blanco, y el de ahora (`brand.700`) da 4,82:1.
- **Añadir a Storybook el panel de accesibilidad y un selector de modo claro y oscuro.**
- **Crear los componentes nuevos:** los gráficos del panel, la burbuja de mensaje y el avatar. Después, rehacer la pantalla del asistente con ellos. Habrá que decidir en otro ADR si los gráficos se dibujan desde cero o con una librería que solo dibuje y use nuestros tokens.
- **Cargar Space Grotesk en la app** cuando se conecten los tokens. Hoy solo se carga en la página de primitivos de Storybook.
- **Igualar el color del favicon** con el token de marca.
- **Añadir estos principios a `AGENTS.md`,** para que cualquier agente los lea antes de cada tarea.

**Lo que no cambia**

- Los textos que se ven en la app, la documentación, los commits y las PR siguen en español.
- La rama `antes` no se toca: es la referencia para comparar en los evals de la clase 15.
