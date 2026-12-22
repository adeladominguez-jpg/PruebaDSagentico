# Mapa de props

Qué nombre lleva cada prop y cada valor de `variant` en todos los componentes de `src/components/` y en sus contratos de `contracts/`. Cada idea tiene un solo nombre: el que un agente escribiría sin mirar la documentación.

> **Es la regla del [ADR-002](adr/002-api.md),** que está aceptado. Ese ADR dice cómo se elige un nombre nuevo y quién lo decide.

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
| `checked` | `isChecked`, `on`, `isOn`, `isActive`, `selected`, `isSelected`, `toggled` | Sí o no: la opción está activada, como en Switch. Es el atributo de HTML de una casilla, por eso no lleva `is`. Lo controla la pantalla y va con `onChange`. |
| `invalid` | `isInvalid`, `error` (sí o no), `hasError`, `isError`, `status="error"` | Sí o no: el dato escrito no vale. No lleva `is`, igual que `disabled`, porque sigue el nombre de HTML (`aria-invalid`). No es lo mismo que `variant="error"`: `invalid` es el estado de un campo con un dato mal, y `variant="error"` es el estilo de un botón que borra. |
| `errorMessage` | `error` (texto), `errorText`, `helperText`, `validationMessage`, `message` | Texto que dice qué falla y cómo arreglarlo. Va junto a `invalid`: `invalid` marca el error y `errorMessage` lo explica. No se llama `validationMessage` porque ese es el nombre del mensaje que da el propio navegador. |
| `onClick` | `onPress`, `onTap`, `handleClick`, `onAction`, `clickHandler` | Qué pasa al pulsar, con el ratón, el dedo, Enter o Espacio. Es el evento de HTML y recibe lo mismo que en HTML. |
| `onSubmit` | `onSend`, `handleSubmit`, `onFormSubmit`, `submitHandler` | Qué pasa al enviar un formulario. Va en el formulario, no en el botón: el botón que envía lleva `type="submit"`. Un componente que envía algo, como la caja del chat, también usa `onSubmit`, no `onSend`. Ningún componente lo tiene todavía. |
| `onChange` | `onValueChange`, `onChangeText`, `handleChange`, `onUpdate`, `onInputChange` | Qué pasa cada vez que cambia el valor. Es el evento de HTML: recibe lo mismo que en HTML, y lo escrito está en `event.target.value` o, en Switch, si está activado, en `event.target.checked`. |
| `label` | `name`, `title`, `text`, `caption`, `fieldLabel`, o un `placeholder` en su lugar | Etiqueta visible de un campo, que también es su nombre para el lector de pantalla. No se llama `name` ni `title` porque son atributos de HTML con otro sentido. En Button y Badge el texto va en `children`, no en `label`. |
| `hideLabel` | `labelHidden`, `isLabelHidden`, `srOnlyLabel`, `visuallyHiddenLabel`, `showLabel` (al revés) | Sí o no: la etiqueta de un campo no se ve, pero el lector de pantalla la sigue diciendo. En Input y Textarea. |
| `hint` | `helperText`, `helpText`, `description`, `caption`, `note`, `message` | Texto de ayuda debajo de un campo, como en Input y Textarea. Si el campo es `invalid`, se ve `errorMessage` en su lugar. No se llama `description` porque ese es el texto de debajo de un título. |
| `title` | `heading`, `header`, `headline`, `caption`, `label` | Título visible de un componente, como Card y Dialog. Es un atributo de HTML con otro sentido (el texto que sale al dejar el ratón encima), y el componente lo quita: ver la sección 3. |
| `description` | `subtitle`, `subheading`, `body`, `text`, `caption`, `hint` | Texto corto debajo del `title`, en Card y Dialog. En Dialog, el lector de pantalla lo dice al abrirlo. |
| `footer` | `actions`, `buttons`, `bottom`, `footerContent` | Lo que va abajo del componente, casi siempre botones, en Card y Dialog. |
| `open` | `isOpen`, `opened`, `visible`, `isVisible`, `show` | Sí o no: el componente se ve, como Dialog y Toast. Es el atributo de HTML de `<dialog>`, por eso no lleva `is`. Lo controla la pantalla y va con `onClose`. |
| `onClose` | `onDismiss`, `onOpenChange`, `onHide`, `onRequestClose`, `handleClose` | Qué pasa cuando la persona cierra el componente, con Esc o con el botón Cerrar. Es el evento `close` de `<dialog>`. La pantalla pone `open` en `false`. |
| `children` | `text`, `content`, `body`, `value`, `message`, `label` (en Button y Badge) | Lo que va dentro del componente, entre sus etiquetas: el texto de Button, Badge y Toast, o el contenido libre de Card y Dialog. |
| `iconStart` | `iconPosition`, `leftIcon`, `startIcon`, `iconLeft`, `prefixIcon`, `iconBefore`, `icon`, `iconOnly` | Icono delante del texto. Se pasa el icono de Tabler sin `< />`: `iconStart={IconPlus}`. Se dice *start* y no *left* porque, en los idiomas que se leen de derecha a izquierda, el inicio está a la derecha. Aunque el componente solo tenga un icono, se llama `iconStart` y no `icon`, para que el nombre sea el mismo en todos. Un botón con solo icono también usa `iconStart`, con su `aria-label` y sin texto: no hay un prop `iconOnly`, ni en el código ni en Figma. |
| `iconEnd` | `iconPosition`, `rightIcon`, `endIcon`, `iconRight`, `suffixIcon`, `iconAfter`, `trailingIcon` | Icono detrás del texto, como la flecha de «Siguiente». Sigue las mismas reglas que `iconStart`, y un componente puede tener los dos a la vez. |

## 2. Valores de variant

| Correcto | Prohibido | Notas |
| --- | --- | --- |
| `primary` | `default`, `main`, `solid`, `filled`, `contained`, `brand` | La acción principal. Usa los tokens del rol `brand`: fondo `brand`, con `brand.hover` y `brand.pressed`, y texto e icono `brand.inverted`. |
| `secondary` | `outline`, `outlined`, `bordered`, `neutral` | Las demás acciones. Usa los tokens del rol `neutral`: fondo `neutral`, con `neutral.hover` y `neutral.pressed`, borde `neutral.strong` y texto e icono `neutral`. Card y Badge la llamaban `outlined` y `neutral`: tienen el mismo aspecto, fondo claro y tokens de `neutral`. |
| `ghost` | `text`, `link`, `tertiary`, `plain`, `subtle`, `transparent` | Acciones de menos peso, sin fondo ni borde. Usa el rol `brand` para el texto y el icono, y el rol `neutral` para el fondo, que solo sale al pasar el ratón (`neutral.hover`) y al pulsar (`neutral.pressed`). |
| `error` | `danger`, `destructive`, `negative`, `critical` | Lo que borra, no tiene vuelta atrás o avisa de un problema. Usa los tokens del rol `danger`, porque `tokens/tokens.json` no tiene un rol `error`. Button y Badge la llamaban `danger`. |
| `info` | `information`, `informative`, `notice`, `note`, `help` | Información útil que no pide hacer nada. Usa los tokens del rol `info`. En Badge y Toast. |
| `success` | `positive`, `ok`, `done`, `valid`, `complete`, `confirmation` | Algo ha ido bien. Usa los tokens del rol `success`. En Badge y Toast. |
| `warning` | `warn`, `caution`, `attention`, `alert`, `pending` | Algo pide atención antes de que sea un problema. Usa los tokens del rol `warning`. En Badge y Toast. No se llama `alert` porque ese es el rol de ARIA que hace que el lector de pantalla lo diga en cuanto sale. |

Card usa además `elevated`, que no es sinónimo de ninguno de estos valores. El ADR-002 lo conserva mientras se decide su nombre.

## 3. Excepciones

### Atributos de HTML que no se renombran

Si un componente pasa un atributo de HTML a su elemento, lo deja con el nombre que tiene en React: no se traduce ni se cambia.

| Atributo | Para qué |
| --- | --- |
| `type` | En Button, si envía un formulario (`button`, `submit` o `reset`); en Input, qué se escribe (`text`, `email`, `search`…). Por eso el estilo se llama `variant`. |
| `name` | Nombre del dato al enviar un formulario. Por eso la etiqueta se llama `label`. |
| `title` | Texto que sale al dejar el ratón encima. En Card y Dialog es otra cosa (ver más abajo). |
| `id` | Identificador único del elemento. |
| `className` | Clases para colocar el componente, solo las de colocación del principio 2 del ADR-001. Se escribe como en React, no `class`. |
| `disabled` | No se puede usar. También está en el Vocabulario. |
| `checked` | La opción está activada. También está en el Vocabulario. |
| `value`, `defaultValue`, `placeholder` | Lo escrito, lo escrito al empezar y el ejemplo que se ve con el campo vacío. |
| `required`, `readOnly`, `autoComplete`, `inputMode`, `min`, `max`, `step`, `maxLength`, `pattern`, `rows` | Reglas de un campo, el teclado que abre el móvil y las líneas que se ven de un Textarea. |
| `href`, `target`, `rel` | Adónde lleva un enlace y cómo se abre. |
| `src`, `alt` | Una imagen y su texto alternativo. Card los usa dentro de su prop `image`. |
| `htmlFor`, `tabIndex`, `autoFocus`, `form` | Unir una etiqueta con su campo, cambiar el orden del foco, poner el foco al abrir y unir un campo con su formulario. |
| `role`, `aria-*`, `data-*` | Accesibilidad, como `aria-label`, y datos propios. Se escriben con guion, como en HTML. |
| `onFocus`, `onBlur`, `onKeyDown`, `onInput`… | Los demás eventos de HTML, con el mismo nombre y reciben lo mismo. `onClick`, `onChange` y `onSubmit` están en el Vocabulario. |

### Props propios con nombre de HTML

Hay dos casos en los que un prop del design system usa el nombre de un atributo de HTML con otro sentido, porque es el nombre que un agente usaría. En los dos, el componente quita el atributo de HTML para que no choquen.

| Prop | En HTML | En el componente |
| --- | --- | --- |
| `size` en Input | Ancho del campo en letras, como `size={20}`. | Tamaño del design system: `sm`, `md` o `lg`, como en los demás componentes. |
| `title`, en todos los componentes con título visible, como Card y Dialog | Texto que sale al dejar el ratón encima. | Título visible del componente. |

### Iconos que se pueden quitar, en Figma

En Figma, un icono que se puede quitar lleva dos propiedades:

- `iconStart`, la de cambiar de instancia (*instance swap*), para elegir el icono;
- `iconStart.`, una booleana para enseñarlo o esconderlo. Se llama igual, con un punto al final, para que se vea que van juntas sin repetir el nombre.

Con `iconEnd` es igual: `iconEnd` e `iconEnd.`. En el código solo existe `iconStart`: si no se pasa, no hay icono. La booleana con punto es solo de Figma.
