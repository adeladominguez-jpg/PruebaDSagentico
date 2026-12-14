# Mapa de props

Qué nombre lleva cada prop y cada valor de `variant` en todos los componentes de `src/components/` y en sus contratos de `contracts/`. Cada idea tiene un solo nombre: el que un agente escribiría sin mirar la documentación.

> **Estado: propuesta.** Este mapa cambia el principio 5 del ADR-001. Ese principio pide `danger` en lugar de `error` y tiene su propia lista cerrada de valores de `variant`. Hasta que se acepte el ADR-002, manda el ADR-001.

- **Correcto:** el nombre que se usa.
- **Prohibido:** nombres que no se usan para esa idea, aunque sean habituales en otras librerías.
- **Notas:** qué es y por qué se llama así.

## 1. Vocabulario

| Correcto | Prohibido | Notas |
| --- | --- | --- |
| `variant` | `type`, `kind`, `appearance`, `intent`, `color`, `tone`, `status` | Estilo del componente. Sus valores están en la sección 2. No se llama `type` porque ese nombre ya es un atributo de HTML: en Button dice si envía un formulario. |
| `size` | `scale`, `sizing`, `dimension`; y como valores, `small`, `medium`, `large`, `s`, `m`, `l` o números | Valores `sm`, `md` y `lg`, de pequeño a grande. Un componente puede tener menos, como Badge (`sm` y `md`), pero no otros nombres. En Input sustituye al `size` de HTML (sección 3). |
| `isLoading` | `loading`, `isPending`, `pending`, `busy`, `isBusy`, `showSpinner` | Sí o no: el componente está esperando una respuesta. Lleva `is` porque `loading` ya es un atributo de HTML con otro sentido: en las imágenes dice cuándo se cargan, y Card lo usa así (`loading="lazy"`). Ningún componente lo tiene todavía. |
| `disabled` | `isDisabled`, `inactive`, `enabled` (al revés), `variant="disabled"` | Sí o no: no se puede usar. Es el atributo de HTML, por eso no lleva `is`. Es un prop aparte, no un valor de `variant`. |
| `invalid` | `isInvalid`, `error` (sí o no), `hasError`, `isError`, `status="error"` | Sí o no: el dato escrito no vale. No lleva `is`, igual que `disabled`, porque sigue el nombre de HTML (`aria-invalid`). No es lo mismo que `variant="error"`: `invalid` es el estado de un campo con un dato mal, y `variant="error"` es el estilo de un botón que borra. |
| `errorMessage` | `error` (texto), `errorText`, `helperText`, `validationMessage`, `message` | Texto que dice qué falla y cómo arreglarlo. Va junto a `invalid`: `invalid` marca el error y `errorMessage` lo explica. No se llama `validationMessage` porque ese es el nombre del mensaje que da el propio navegador. |
| `onClick` | `onPress`, `onTap`, `handleClick`, `onAction`, `clickHandler` | Qué pasa al pulsar, con el ratón, el dedo, Enter o Espacio. Es el evento de HTML y recibe lo mismo que en HTML. |
| `onSubmit` | `onSend`, `handleSubmit`, `onFormSubmit`, `submitHandler` | Qué pasa al enviar un formulario. Va en el formulario, no en el botón: el botón que envía lleva `type="submit"`. Un componente que envía algo, como la caja del chat, también usa `onSubmit`, no `onSend`. Ningún componente lo tiene todavía. |
| `onChange` | `onValueChange`, `onChangeText`, `handleChange`, `onUpdate`, `onInputChange` | Qué pasa cada vez que cambia el valor. Es el evento de HTML: recibe lo mismo que en HTML, y lo escrito está en `event.target.value`. |
| `label` | `name`, `title`, `text`, `caption`, `fieldLabel`, o un `placeholder` en su lugar | Etiqueta visible de un campo, que también es su nombre para el lector de pantalla. No se llama `name` ni `title` porque son atributos de HTML con otro sentido. En Button y Badge el texto va en `children`, no en `label`. |
| `children` | `text`, `content`, `body`, `value`, `label` (en Button y Badge) | Lo que va dentro del componente, entre sus etiquetas: el texto de Button y Badge, o el contenido libre de Card. |
| `iconStart` | `iconPosition`, `leftIcon`, `startIcon`, `iconLeft`, `prefixIcon`, `iconBefore`, `icon` | Icono delante del texto. Se pasa el icono de Tabler sin `< />`: `iconStart={IconPlus}`. Se dice *start* y no *left* porque, en los idiomas que se leen de derecha a izquierda, el inicio está a la derecha. Aunque el componente solo tenga un icono, se llama `iconStart` y no `icon`, para que el nombre sea el mismo en todos. Un botón con solo icono también usa `iconStart`, con su `aria-label`. |
| `iconEnd` | `iconPosition`, `rightIcon`, `endIcon`, `iconRight`, `suffixIcon`, `iconAfter`, `trailingIcon` | Icono detrás del texto, como la flecha de «Siguiente». Sigue las mismas reglas que `iconStart`, y un componente puede tener los dos a la vez. |

## 2. Valores de variant

| Correcto | Prohibido | Notas |
| --- | --- | --- |
| `primary` | `default`, `main`, `solid`, `filled`, `contained`, `brand` | La acción principal. Usa los tokens del rol `brand`: fondo `brand`, con `brand.hover` y `brand.pressed`, y texto e icono `brand.inverted`. |
| `secondary` | `outline`, `outlined`, `bordered`, `neutral` | Las demás acciones. Usa los tokens del rol `neutral`: fondo `neutral`, con `neutral.hover` y `neutral.pressed`, borde `neutral.strong` y texto e icono `neutral`. `outlined` sale hoy en Card y `neutral` en Badge, con el mismo aspecto: fondo claro y tokens de `neutral`. |
| `ghost` | `text`, `link`, `tertiary`, `plain`, `subtle`, `transparent` | Acciones de menos peso, sin fondo ni borde. Usa el rol `brand` para el texto y el icono, y el rol `neutral` para el fondo, que solo sale al pasar el ratón (`neutral.hover`) y al pulsar (`neutral.pressed`). |
| `error` | `danger`, `destructive`, `negative`, `critical` | Lo que borra, no tiene vuelta atrás o avisa de un problema. Usa los tokens del rol `danger`, porque `tokens/tokens.json` no tiene un rol `error`. `danger` sale hoy en Button y Badge. |

Badge (`info`, `success` y `warning`) y Card (`elevated`) usan hoy otros valores. No son sinónimos de ninguno de los cuatro, así que no tienen sitio en esta lista. El ADR-002 decide qué pasa con ellos.

## 3. Excepciones

### Atributos de HTML que no se renombran

Si un componente pasa un atributo de HTML a su elemento, lo deja con el nombre que tiene en React: no se traduce ni se cambia.

| Atributo | Para qué |
| --- | --- |
| `type` | En Button, si envía un formulario (`button`, `submit` o `reset`); en Input, qué se escribe (`text`, `email`, `search`…). Por eso el estilo se llama `variant`. |
| `name` | Nombre del dato al enviar un formulario. Por eso la etiqueta se llama `label`. |
| `title` | Texto que sale al dejar el ratón encima. En Card es otra cosa (ver más abajo). |
| `id` | Identificador único del elemento. |
| `className` | Clases para colocar el componente, solo las de colocación del principio 2 del ADR-001. Se escribe como en React, no `class`. |
| `disabled` | No se puede usar. También está en el Vocabulario. |
| `value`, `defaultValue`, `placeholder` | Lo escrito, lo escrito al empezar y el ejemplo que se ve con el campo vacío. |
| `required`, `readOnly`, `autoComplete`, `inputMode`, `min`, `max`, `step`, `maxLength`, `pattern` | Reglas de un campo y el teclado que abre el móvil. |
| `href`, `target`, `rel` | Adónde lleva un enlace y cómo se abre. |
| `src`, `alt` | Una imagen y su texto alternativo. Card los usa dentro de su prop `image`. |
| `htmlFor`, `tabIndex`, `autoFocus`, `form` | Unir una etiqueta con su campo, cambiar el orden del foco, poner el foco al abrir y unir un campo con su formulario. |
| `role`, `aria-*`, `data-*` | Accesibilidad, como `aria-label`, y datos propios. Se escriben con guion, como en HTML. |
| `onFocus`, `onBlur`, `onKeyDown`, `onInput`… | Los demás eventos de HTML, con el mismo nombre y reciben lo mismo. `onClick`, `onChange` y `onSubmit` están en el Vocabulario. |

### Props propios con nombre de HTML

Hoy hay dos casos en los que un prop del design system usa el nombre de un atributo de HTML con otro sentido, porque es el nombre que un agente usaría. En los dos, el componente quita el atributo de HTML para que no choquen.

| Prop | En HTML | En el componente |
| --- | --- | --- |
| `size` en Input | Ancho del campo en letras, como `size={20}`. | Tamaño del design system: `sm`, `md` o `lg`, como en los demás componentes. |
| `title` en Card | Texto que sale al dejar el ratón encima. | Título visible de la tarjeta. |

### Iconos que se pueden quitar, en Figma

En Figma, un icono que se puede quitar lleva dos propiedades:

- `iconStart`, la de cambiar de instancia (*instance swap*), para elegir el icono;
- `iconStart.`, una booleana para enseñarlo o esconderlo. Se llama igual, con un punto al final, para que se vea que van juntas sin repetir el nombre.

Con `iconEnd` es igual: `iconEnd` e `iconEnd.`. En el código solo existe `iconStart`: si no se pasa, no hay icono. La booleana con punto es solo de Figma.
