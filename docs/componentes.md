# Estado de los componentes

Una fila por componente de `src/components/`.

| Componente | Storybook | Solo tokens |
| --- | :---: | :---: |
| Badge | ✅ | ❌ |
| Button | ✅ | ❌ |
| Card | ✅ | ❌ |
| Input | ✅ | ❌ |

- **Storybook:** ✅ si el componente tiene historia en Storybook.
- **Solo tokens:** ✅ si todos sus colores, radios, sombras, tamaños de texto, tipografías y tamaños de icono salen de un token, como pide el principio 1 del ADR-001 (`docs/adr/001-alcance.md`). Lo comprueba una búsqueda en el código.

## Qué falta para el ✅ en «Solo tokens»

Los cuatro ya usan solo clases de sus tokens de componente para los colores, los radios, las sombras, los tamaños de texto, los rellenos y las separaciones. A los cuatro les falta lo mismo:

- **El tamaño de los iconos está escrito como número:** Badge, 12 y 14 px; Button e Input, 16, 18 y 20 px; Card, 20 px. Todavía no hay tokens de tamaño de icono.

Para tenerlos hay que añadir un grupo nuevo de tokens semánticos, y la lista de grupos del principio 5 del ADR-001 está cerrada: antes hay que decidir cómo se llama y añadirlo a esa lista.

Lo que usa la escala de Tailwind porque no tiene token sí está permitido, porque no es un color, un radio, una sombra, un tamaño de texto ni un tamaño de icono:

- la altura de Button e Input (`h-8`, `h-10`, `h-12`) y la del Button que solo lleva icono (`size-8`, `size-10`, `size-12`);
- el cuadrado del icono de Card (`size-10`);
- el hueco que deja Input a la izquierda cuando lleva icono (`pl-8`, `pl-10`, `pl-11`).
