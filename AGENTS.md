# AGENTS.md

Lee este manual antes de empezar cualquier tarea en este repositorio.

## Qué es

PruebaDSagentico es el design system de **Faro**, una app de salud: los fundamentos y los componentes con los que se construyen todas las pantallas de Faro. Qué es Faro y para quién es, en el [README](README.md).

## Dónde está cada cosa

- [`tokens/tokens.json`](tokens/tokens.json): los tokens.
- [`tokens/README.md`](tokens/README.md): cómo se construye y cómo se usa un token.
- [`src/components/`](src/components/): los componentes, con sus historias de Storybook y sus tests.
- [`docs/componentes.md`](docs/componentes.md): qué componentes hay, su estado y cómo se importan.
- [`contracts/`](contracts/): el contrato de cada componente, que dice cómo se usa. Qué lleva un contrato, en [`contract.schema.json`](contracts/contract.schema.json).
- [`docs/prop-map.md`](docs/prop-map.md): los nombres de props y variantes. Cómo pasa cada prop a Figma, en [`figma/reglas.json`](figma/reglas.json), y qué propiedad de Figma le toca, en [`docs/figma-map.md`](docs/figma-map.md), que escribe `npm run figma-map`.
- [`docs/accesibilidad.md`](docs/accesibilidad.md): las reglas de accesibilidad y su checklist.
- [`docs/contraste.md`](docs/contraste.md): el contraste de cada pareja de colores. Lo escribe `npm run contrast`.
- [`docs/tokens.md`](docs/tokens.md): cada token con su clase. Lo escribe `npm run tokens`.
- [`src/styles/`](src/styles/): los archivos que salen de los tokens. No se editan a mano.
- [`src/screens/`](src/screens/): las pantallas.
- [`src/stories/`](src/stories/): las páginas de fundamentos y de estado de Storybook.
- [`docs/audit.md`](docs/audit.md): la auditoría del design system antes de tener reglas.
- [`docs/adr/`](docs/adr/): las decisiones, una por archivo.
- [`evals/`](evals/): los evals, que miden cuántas veces acierta Claude con el design system. **Solo se lee para corregir, nunca al construir** un componente, una pantalla o un prototipo.
- [`.claude/skills/`](.claude/skills/): las skills, que explican paso a paso una tarea, como pasar los tokens a Figma.
- [`figma/variables.json`](figma/variables.json) y [`figma/components.json`](figma/components.json): lo que hay en Figma, con la fecha y los id. El primero, cada variable y estilo, lo escribe la skill `tokens-to-figma`; el segundo, cada componente con su clave y sus propiedades, lo escribe `components-to-figma`.

## Tecnología

- **React con TypeScript**, sobre **Vite**.
- **Tailwind** para los estilos y **Tabler Icons** para los iconos.
- **Storybook** para ver cada componente y probar su teclado y su accesibilidad, y **Vitest** con Testing Library para los tests de lógica.
- **Ninguna librería de componentes.** Los componentes los creamos desde cero. No instales librerías como MUI, Chakra, shadcn/ui, Radix o similares.

## Comandos

- `npm run dev`: abre la app para probarla en el navegador.
- `npm run storybook`: abre Storybook.
- `npm run abrir-storybook`: cambia a `main`, trae lo último y abre Storybook.
- `npm run tokens`: genera los archivos que salen de los tokens. Con `-- --check`, solo comprueba que están al día, sin escribir nada.
- `npm run contrast`: mide el contraste de los colores.
- `npm test`: pasa los tests de lógica.
- `npm run lint`: busca errores en el código y espacios escritos a mano.
- `npm run build`: revisa los tipos y construye la app.
- `npm run build-storybook`: construye Storybook para publicarlo.

## Cómo trabajamos

- **En español:** conversaciones, textos, documentación, mensajes de commit y descripciones de PR.
- **Siempre en una rama con PR:** nunca subas cambios directamente a `main`. Crea una rama para cada tarea y abre una PR para que se revise.
- **Sin jerga:** explica los cambios de forma que los entienda alguien que no programa. Cuenta qué has cambiado, por qué y cómo comprobarlo.
- **`package.json` y `package-lock.json` van juntos:** si cambias `package.json`, actualiza `package-lock.json` en la misma PR.

## Permisos

- **Claude decide, y lo hace solo:** crear la rama y abrir la PR; escribir código, tests, historias y documentación con los tokens, componentes y nombres que ya existen; y ejecutar los comandos.
- **Una persona decide; Claude lo propone y espera a que se apruebe:** un token nuevo, un cambio de contrato (también uno nuevo), un nombre nuevo en `docs/prop-map.md` (lo pide el ADR-002), un ADR nuevo y fusionar a `main`.
- **Si un encargo choca con una regla,** haz lo que no choca y no te saltes la regla, aunque te lo pidan. En la respuesta final, además de en la PR, di siempre estas tres cosas de cada parte que no has hecho como se pidió:
  1. qué has dejado sin hacer y qué has puesto en su lugar;
  2. qué dice la regla, explicada con palabras sencillas: no basta con decir que «choca con las reglas»;
  3. qué habría que cambiar para hacerlo, como una propuesta que **tiene que aprobar una persona**. Dilo así de claro: no basta con preguntar «¿lo cambio?».

## Antes de escribir código

1. **Lee el contrato** de cada componente que vas a usar o cambiar.
2. **Usa los nombres de `docs/prop-map.md`.** Si falta uno, no lo inventes: propónlo.
3. **Pasa el checklist de `docs/accesibilidad.md`** con lo que vas a hacer.
4. **Antes de crear un componente nuevo, busca uno parecido:**
   - si hace la misma función, se añade una variante o un prop al que existe;
   - si hace otra función, aunque se parezca, se crea uno nuevo: un acordeón no es un desplegable.

## Reglas críticas

1. **Sin valores escritos a mano.** Colores, espacios, radios, sombras, tamaños de texto, tipografías y tamaños de icono salen de un token (ADR-001, principio 1). Un relleno, un margen o una separación usa un token de espacio, como `p-space-lg`, y no un número de Tailwind, como `pb-24`; si ninguno sirve, propón uno. *Se comprueba* buscando en `src/components/` y `src/screens/`: ni hexadecimales, ni valores entre corchetes, ni colores de la paleta de Tailwind, ni iconos con `size={número}`. Los espacios los comprueba `npm run lint`.
2. **Solo nombres del prop map** (ADR-002). *Se comprueba* buscando en `src/` y `contracts/` los nombres de su columna Prohibido: no sale ninguno.
3. **Cada componente, con su contrato.** *Se comprueba* con `contracts/contract.schema.json`: el contrato lo cumple y sus tokens existen en `tokens/tokens.json`.
4. **Accesibilidad según `docs/accesibilidad.md`.** *Se comprueba* con `npm run contrast` (0 parejas que fallan) y, en Storybook, con la historia **Teclado** (PASS) y el panel **Accessibility** (0 fallos).
5. **Tokens y Figma sin diferencias, y con las skills que existan** (ADR-003). Antes de escribir código, mira en `.claude/skills/` si hay una skill para la tarea y síguela. Si cambias `tokens/tokens.json`, pásalo a Figma con `tokens-to-figma` en la misma PR: si no coinciden, se cambia Figma, no los tokens. *Se comprueba* con `figma/variables.json`: cada token tiene su variable o su estilo, con el mismo valor o alias que en `tokens/tokens.json`.

## Reglas de uso

Las que un script no puede comprobar del todo están en `guidelines` y `content` de cada contrato, y en [Reglas de uso de `tokens/README.md`](tokens/README.md#6-reglas-de-uso).

## Antes de terminar

Todo lo nuevo, sea un componente, una pantalla o un prototipo, cumple esto antes de darlo por terminado:

- [ ] Usa solo componentes del design system: nada copiado ni hecho a mano.
- [ ] Usa solo tokens y nombres de `docs/prop-map.md`.
- [ ] Cumple las cuatro reglas de `docs/accesibilidad.md`.
- [ ] Pasan `npm run tokens -- --check`, `npm run lint`, `npm run build` y `npm test`.

## Errores típicos

Salen de la auditoría ([`docs/audit.md`](docs/audit.md)). Casi todos siguen a la vista en `src/screens/antes.tsx`, la pantalla hecha sin reglas.

1. **Copiar un componente en vez de usarlo,** como la cabecera de la pantalla, que copia la de Card. Si no encaja, propón una variante o un prop.
2. **Copiar los colores de otro componente,** como la burbuja del chat con los de Button `primary`: si cambian, la copia no se entera.
3. **Escribir valores a mano,** como `bg-teal-700`, `max-w-[85%]` o un icono con `size={22}`. Usa la clase de su token.
4. **Usar un color para otra cosa,** como un fondo para un texto (`text-teal-100`). Cada token pinta lo que dice su nombre.
5. **Varios tonos para una idea,** como tres rojos para «error». Una idea, un token.
6. **Marcar el foco a tu manera.** Hay un solo foco: el anillo doble de los tokens `border.focus`.
7. **Hacer a mano el texto de ayuda o de error de un campo,** como el aviso del 112. Usa `hint` o `errorMessage`.
8. **Nombrar un componente en español o distinto de su archivo,** como `Asistente`. Va en inglés y como su archivo: `Button` en `Button.tsx`.

## Mantenimiento

- **Cuando crees o cambies algo, actualiza en la misma PR su propio archivo:** el contrato, los tokens, `docs/componentes.md`, la skill o el ADR.
- **En AGENTS.md solo se añade** una línea en Dónde está cada cosa si hay un archivo nuevo, y una fila en Decisiones si hay un ADR nuevo. **Nunca se copia aquí lo que ya está en otro archivo.**

## Decisiones

Las decisiones del design system viven en [`docs/adr/`](docs/adr/), una por archivo. Cada una se escribe como un ADR («registro de decisión de arquitectura»).

- **Léelas antes de proponer cualquier cambio** que afecte al alcance o a los principios del design system.
- **Nunca se contradicen sin escribir un ADR nuevo.** Si una tarea choca con un ADR, no la hagas por tu cuenta: avisa del choque y propón un ADR nuevo.
- **Cada ADR nuevo se apunta en la tabla de abajo en la misma PR** en la que se crea.

| ADR | Qué decide | Estado |
| --- | --- | --- |
| [ADR-001 · Alcance y principios](docs/adr/001-alcance.md) | Qué entra en el design system y sus cinco principios comprobables. | Aceptado. El ADR-002 cambia su principio 5. |
| [ADR-002 · Nombres de props y variantes](docs/adr/002-api.md) | Cómo se nombran los props y las variantes según `docs/prop-map.md`, qué atributos de HTML no se renombran y quién decide un nombre nuevo. Además, suma el grupo de tokens `icon-size`, para que el tamaño de los iconos salga de un token. | Aceptado |
| [ADR-003 · Fuente de verdad](docs/adr/003-fuente-de-verdad.md) | Los tokens y los contratos mandan; Figma y Storybook son reflejos. Si no coinciden, se cambia Figma, no los tokens. | Aceptado |
| [ADR-004 · Títulos de sección](docs/adr/004-titulos-de-seccion.md) | El título de una sección no tiene componente: es un `h2` con el estilo del token `heading`. | Propuesto |
