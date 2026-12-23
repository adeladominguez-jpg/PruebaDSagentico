# Estado de los componentes

Una fila por componente de `src/components/`. Un componente nuevo se crea con la skill `ds-component-creator` (`.claude/skills/ds-component-creator/SKILL.md`), que también añade su fila.

Todos se importan desde el índice `src/components/index.ts`, siempre con el alias `@/components`:

```tsx
import { Button, Card, type ButtonProps } from '@/components'
```

- **Un componente nuevo** suma su línea en el índice, con el tipo de sus props.
- **`@/components/Button` no funciona,** para que todo pase por el índice.

| Componente | Storybook | Solo tokens | Accesibilidad | Contrato | Figma |
| --- | :---: | :---: | :---: | :---: | :---: |
| Badge | ✅ | ✅ | ✅ | ✅ | — |
| Button | ✅ | ✅ | ✅ | ✅ | ✅ |
| Card | ✅ | ✅ | ✅ | ✅ | — |
| Dialog | ✅ | ✅ | ✅ | ✅ | — |
| Input | ✅ | ✅ | ✅ | ✅ | — |
| PageTitle | ✅ | ✅ | ✅ | ✅ | ✅ |
| Switch | ✅ | ✅ | ✅ | ✅ | ✅ |
| Textarea | ✅ | ✅ | ✅ | ✅ | — |
| Toast | ✅ | ✅ | ✅ | ✅ | — |

- **Storybook:** ✅ si el componente tiene historia en Storybook.
- **Solo tokens:** ✅ si todos sus colores, radios, sombras, tamaños de texto, tipografías y tamaños de icono salen de un token, como pide el principio 1 del ADR-001 (`docs/adr/001-alcance.md`). Lo comprueba una búsqueda en el código.
- **Accesibilidad:** ✅ si el componente pasa las cuatro reglas de `docs/accesibilidad.md`, como pide el principio 3 del ADR-001. Así se comprueba cada una:
  - **Contraste:** `npm run contrast` da 0 parejas que no cumplen.
  - **Navegación por teclado:** su historia **Teclado** da «PASS» en la pestaña Interactions.
  - **Nombre accesible:** cada botón y campo de sus historias tiene nombre, y TypeScript no deja escribir uno sin él.
  - **Lectura con lector de pantalla:** sus encabezados van en orden, sus iconos están ocultos junto a un texto que dice lo mismo, y sus imágenes de adorno llevan `alt=""`.

  Además, el panel **Accessibility** de Storybook da 0 fallos en todas sus historias. Hoy se comprueba solo en modo claro, porque el modo oscuro todavía no existe. Cuando exista, hay que volver a comprobar las cuatro reglas en oscuro.
- **Contrato:** ✅ si el componente tiene su contrato en `contracts/` (por ejemplo, `contracts/button.json`), cumple el esquema `contracts/contract.schema.json` y todos los tokens de su campo `tokens` existen en `tokens/tokens.json`. El contrato dice para qué sirve el componente, sus props, estados, partes, tokens y accesibilidad, qué se puede cambiar en una pantalla y sus reglas de uso: cómo se usa bien (`guidelines`) y cómo se escriben sus textos (`content`).
- **Figma:** ✅ si el componente está en Figma, pasado con `components-to-figma` y apuntado en `figma/components.json`.

## Lo que usa la escala de Tailwind

Todos usan solo clases de sus tokens de componente para los colores, los radios, las sombras, los tamaños de texto, los rellenos, las separaciones y los tamaños de icono. Los tamaños de icono salen del grupo `icon-size`, que añade el ADR-002.

Lo que usa la escala de Tailwind porque no tiene token está permitido, porque no es un color, un radio, una sombra, un tamaño de texto ni un tamaño de icono:

- la altura de Button e Input (`h-8`, `h-10`, `h-12`) y la del Button que solo lleva icono (`size-8`, `size-10`, `size-12`);
- el cuadrado del icono de Card (`size-10`);
- el hueco que deja Input a la izquierda cuando lleva icono (`pl-8`, `pl-10`, `pl-11`);
- la pista de Switch (`h-6 w-11`, 24 × 44 px), su bola (`size-4`, 16 px) y lo que se mueve (`translate-x-5`, 20 px);
- el ancho de Dialog (`w-lg`, 512 px) y el ancho máximo de Toast (`max-w-md`, 448 px).
