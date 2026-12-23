# Tokens y clases de Tailwind

> **Archivo generado**: no lo edites a mano. Sale de [`tokens/tokens.json`](../tokens/tokens.json) con `npm run tokens`.

Cada token semántico y de componente tiene su clase de Tailwind. Con ella, un componente usa el token sin escribir el valor: `bg-button-background-brand` pinta el fondo con `component.button.background.brand`.

## Cómo se forma el nombre de una clase

Es la utilidad de Tailwind más el nombre del token, sin `semantic.` ni `component.`. En los colores se quita también `color.`, y en los estilos de texto, `typography.`:

| Token | Utilidad | Clase |
| --- | --- | --- |
| `semantic.color.background.brand` | `bg-` (fondo) | `bg-background-brand` |
| `semantic.color.icon.neutral` | `text-` (color de texto e icono) | `text-icon-neutral` |
| `semantic.typography.heading` | `text-` (estilo de texto) | `text-heading` |
| `semantic.typography.heading.font-family` | `font-` (letra) | `font-family-heading` |
| `semantic.space.md` | `p-` (relleno), `gap-` (separación)… | `p-space-md` |
| `semantic.radius.md` | `rounded-` (redondeo) | `rounded-radius-md` |
| `semantic.elevation.md` | `shadow-` (sombra) | `shadow-elevation-md` |
| `semantic.icon-size.md` | `size-` (ancho y alto del icono) | `size-icon-size-md` |
| `component.button.background.brand` | `bg-` | `bg-button-background-brand` |
| `component.button.padding-x.md` | `px-` (relleno a los lados) | `px-button-padding-x-md` |

Los grosores semánticos no repiten la palabra `border`: `semantic.border-width.default` es `border-width-default`.

La clase de la letra lleva `family` (`font-family-heading`), porque `font-heading` ya es la del peso. **Toda la app usa la letra de `semantic.typography.body.font-family`**, así que no hace falta poner esa clase en cada texto: solo en el que tenga que usar otra letra.

El valor base de un grupo, que en `tokens.json` se llama `$root`, se nombra como el grupo: `semantic.color.background.brand` es `semantic.color.background.brand.$root`.

La tabla da la clase de uso más habitual, pero vale cualquier utilidad del mismo tipo:

- **Un color** sirve con cualquier utilidad de color: `bg-`, `text-`, `border-`, `outline-`, `ring-`…
- **Un espacio** sirve con cualquier utilidad de medida: `p-`, `px-`, `m-`, `gap-`, `left-`…
- **Un grosor** sirve para el borde (`border-`, `border-t-`…) y para los dos anillos del foco: el de dentro (`ring-`) y el de fuera (`outline-`).

**Ninguna clase se llama igual que una de Tailwind** y **las escalas de Tailwind no cambian**: `bg-blue-600`, `text-sm` o `p-4` siguen existiendo, con sus valores de siempre. `npm run tokens` lo comprueba cada vez y se para si algo choca.

**Los primitivos** (140) no tienen clase: los componentes no los usan directamente. Tienen su variable CSS en `src/styles/tokens.css`, como `--ds-color-brand-400`.

## Qué genera `npm run tokens`

| Archivo | Qué es |
| --- | --- |
| `src/styles/tokens.css` | Una variable CSS por token, con su valor o con el token al que apunta. |
| `src/styles/theme.css` | El bloque `@theme` de Tailwind, que crea las clases de esta tabla, y la letra de toda la app. |
| `src/styles/token-classes.json` | La misma tabla, en el formato que lee la página **Fundamentos/Semánticos** de Storybook. |
| `docs/tokens.md` | Esta página. |

Ninguno se edita a mano. Después de cambiar `tokens/tokens.json`, ejecuta `npm run tokens`. Para comprobar que están al día sin escribir nada, ejecuta `npm run tokens -- --check`.

## Semánticos (119)

### Color de fondo

| Token | Clase de Tailwind | Variable CSS |
| --- | --- | --- |
| `semantic.color.background.neutral` | `bg-background-neutral` | `--ds-semantic-color-background-neutral` |
| `semantic.color.background.neutral.subtle` | `bg-background-neutral-subtle` | `--ds-semantic-color-background-neutral-subtle` |
| `semantic.color.background.neutral.strong` | `bg-background-neutral-strong` | `--ds-semantic-color-background-neutral-strong` |
| `semantic.color.background.neutral.inverted` | `bg-background-neutral-inverted` | `--ds-semantic-color-background-neutral-inverted` |
| `semantic.color.background.neutral.hover` | `bg-background-neutral-hover` | `--ds-semantic-color-background-neutral-hover` |
| `semantic.color.background.neutral.pressed` | `bg-background-neutral-pressed` | `--ds-semantic-color-background-neutral-pressed` |
| `semantic.color.background.neutral.disabled` | `bg-background-neutral-disabled` | `--ds-semantic-color-background-neutral-disabled` |
| `semantic.color.background.brand` | `bg-background-brand` | `--ds-semantic-color-background-brand` |
| `semantic.color.background.brand.subtle` | `bg-background-brand-subtle` | `--ds-semantic-color-background-brand-subtle` |
| `semantic.color.background.brand.hover` | `bg-background-brand-hover` | `--ds-semantic-color-background-brand-hover` |
| `semantic.color.background.brand.pressed` | `bg-background-brand-pressed` | `--ds-semantic-color-background-brand-pressed` |
| `semantic.color.background.info` | `bg-background-info` | `--ds-semantic-color-background-info` |
| `semantic.color.background.info.subtle` | `bg-background-info-subtle` | `--ds-semantic-color-background-info-subtle` |
| `semantic.color.background.success` | `bg-background-success` | `--ds-semantic-color-background-success` |
| `semantic.color.background.success.subtle` | `bg-background-success-subtle` | `--ds-semantic-color-background-success-subtle` |
| `semantic.color.background.warning` | `bg-background-warning` | `--ds-semantic-color-background-warning` |
| `semantic.color.background.warning.subtle` | `bg-background-warning-subtle` | `--ds-semantic-color-background-warning-subtle` |
| `semantic.color.background.danger` | `bg-background-danger` | `--ds-semantic-color-background-danger` |
| `semantic.color.background.danger.subtle` | `bg-background-danger-subtle` | `--ds-semantic-color-background-danger-subtle` |
| `semantic.color.background.danger.hover` | `bg-background-danger-hover` | `--ds-semantic-color-background-danger-hover` |
| `semantic.color.background.danger.pressed` | `bg-background-danger-pressed` | `--ds-semantic-color-background-danger-pressed` |

### Color de texto

| Token | Clase de Tailwind | Variable CSS |
| --- | --- | --- |
| `semantic.color.text.neutral` | `text-text-neutral` | `--ds-semantic-color-text-neutral` |
| `semantic.color.text.neutral.subtle` | `text-text-neutral-subtle` | `--ds-semantic-color-text-neutral-subtle` |
| `semantic.color.text.neutral.inverted` | `text-text-neutral-inverted` | `--ds-semantic-color-text-neutral-inverted` |
| `semantic.color.text.neutral.disabled` | `text-text-neutral-disabled` | `--ds-semantic-color-text-neutral-disabled` |
| `semantic.color.text.brand` | `text-text-brand` | `--ds-semantic-color-text-brand` |
| `semantic.color.text.brand.inverted` | `text-text-brand-inverted` | `--ds-semantic-color-text-brand-inverted` |
| `semantic.color.text.info` | `text-text-info` | `--ds-semantic-color-text-info` |
| `semantic.color.text.info.inverted` | `text-text-info-inverted` | `--ds-semantic-color-text-info-inverted` |
| `semantic.color.text.success` | `text-text-success` | `--ds-semantic-color-text-success` |
| `semantic.color.text.success.inverted` | `text-text-success-inverted` | `--ds-semantic-color-text-success-inverted` |
| `semantic.color.text.warning` | `text-text-warning` | `--ds-semantic-color-text-warning` |
| `semantic.color.text.warning.inverted` | `text-text-warning-inverted` | `--ds-semantic-color-text-warning-inverted` |
| `semantic.color.text.danger` | `text-text-danger` | `--ds-semantic-color-text-danger` |
| `semantic.color.text.danger.inverted` | `text-text-danger-inverted` | `--ds-semantic-color-text-danger-inverted` |

### Color de icono

| Token | Clase de Tailwind | Variable CSS |
| --- | --- | --- |
| `semantic.color.icon.neutral` | `text-icon-neutral` | `--ds-semantic-color-icon-neutral` |
| `semantic.color.icon.neutral.subtle` | `text-icon-neutral-subtle` | `--ds-semantic-color-icon-neutral-subtle` |
| `semantic.color.icon.neutral.inverted` | `text-icon-neutral-inverted` | `--ds-semantic-color-icon-neutral-inverted` |
| `semantic.color.icon.neutral.disabled` | `text-icon-neutral-disabled` | `--ds-semantic-color-icon-neutral-disabled` |
| `semantic.color.icon.brand` | `text-icon-brand` | `--ds-semantic-color-icon-brand` |
| `semantic.color.icon.brand.inverted` | `text-icon-brand-inverted` | `--ds-semantic-color-icon-brand-inverted` |
| `semantic.color.icon.info` | `text-icon-info` | `--ds-semantic-color-icon-info` |
| `semantic.color.icon.info.inverted` | `text-icon-info-inverted` | `--ds-semantic-color-icon-info-inverted` |
| `semantic.color.icon.success` | `text-icon-success` | `--ds-semantic-color-icon-success` |
| `semantic.color.icon.success.inverted` | `text-icon-success-inverted` | `--ds-semantic-color-icon-success-inverted` |
| `semantic.color.icon.warning` | `text-icon-warning` | `--ds-semantic-color-icon-warning` |
| `semantic.color.icon.warning.inverted` | `text-icon-warning-inverted` | `--ds-semantic-color-icon-warning-inverted` |
| `semantic.color.icon.danger` | `text-icon-danger` | `--ds-semantic-color-icon-danger` |
| `semantic.color.icon.danger.inverted` | `text-icon-danger-inverted` | `--ds-semantic-color-icon-danger-inverted` |

### Color de borde

| Token | Clase de Tailwind | Variable CSS |
| --- | --- | --- |
| `semantic.color.border.neutral` | `border-border-neutral` · `outline-border-neutral` · `ring-border-neutral` | `--ds-semantic-color-border-neutral` |
| `semantic.color.border.neutral.strong` | `border-border-neutral-strong` · `outline-border-neutral-strong` · `ring-border-neutral-strong` | `--ds-semantic-color-border-neutral-strong` |
| `semantic.color.border.brand` | `border-border-brand` · `outline-border-brand` · `ring-border-brand` | `--ds-semantic-color-border-brand` |
| `semantic.color.border.info` | `border-border-info` · `outline-border-info` · `ring-border-info` | `--ds-semantic-color-border-info` |
| `semantic.color.border.success` | `border-border-success` · `outline-border-success` · `ring-border-success` | `--ds-semantic-color-border-success` |
| `semantic.color.border.warning` | `border-border-warning` · `outline-border-warning` · `ring-border-warning` | `--ds-semantic-color-border-warning` |
| `semantic.color.border.danger` | `border-border-danger` · `outline-border-danger` · `ring-border-danger` | `--ds-semantic-color-border-danger` |
| `semantic.color.border.focus` | `border-border-focus` · `outline-border-focus` · `ring-border-focus` | `--ds-semantic-color-border-focus` |
| `semantic.color.border.focus.inverted` | `border-border-focus-inverted` · `outline-border-focus-inverted` · `ring-border-focus-inverted` | `--ds-semantic-color-border-focus-inverted` |

### Color de detrás de un diálogo

| Token | Clase de Tailwind | Variable CSS |
| --- | --- | --- |
| `semantic.color.backdrop.neutral` | `bg-backdrop-neutral` | `--ds-semantic-color-backdrop-neutral` |

### Estilos de texto

| Token | Clase de Tailwind | Variable CSS |
| --- | --- | --- |
| `semantic.typography.display.font-family` | `font-family-display` | `--ds-semantic-typography-display-font-family` |
| `semantic.typography.display.font-size` | `text-display`: pone a la vez el tamaño, el interlineado y el peso del estilo | `--ds-semantic-typography-display-font-size` |
| `semantic.typography.display.line-height` | `leading-display` | `--ds-semantic-typography-display-line-height` |
| `semantic.typography.display.font-weight` | `font-display` | `--ds-semantic-typography-display-font-weight` |
| `semantic.typography.heading.font-family` | `font-family-heading` | `--ds-semantic-typography-heading-font-family` |
| `semantic.typography.heading.font-size` | `text-heading`: pone a la vez el tamaño, el interlineado y el peso del estilo | `--ds-semantic-typography-heading-font-size` |
| `semantic.typography.heading.line-height` | `leading-heading` | `--ds-semantic-typography-heading-line-height` |
| `semantic.typography.heading.font-weight` | `font-heading` | `--ds-semantic-typography-heading-font-weight` |
| `semantic.typography.heading-sm.font-family` | `font-family-heading-sm` | `--ds-semantic-typography-heading-sm-font-family` |
| `semantic.typography.heading-sm.font-size` | `text-heading-sm`: pone a la vez el tamaño, el interlineado y el peso del estilo | `--ds-semantic-typography-heading-sm-font-size` |
| `semantic.typography.heading-sm.line-height` | `leading-heading-sm` | `--ds-semantic-typography-heading-sm-line-height` |
| `semantic.typography.heading-sm.font-weight` | `font-heading-sm` | `--ds-semantic-typography-heading-sm-font-weight` |
| `semantic.typography.title.font-family` | `font-family-title` | `--ds-semantic-typography-title-font-family` |
| `semantic.typography.title.font-size` | `text-title`: pone a la vez el tamaño, el interlineado y el peso del estilo | `--ds-semantic-typography-title-font-size` |
| `semantic.typography.title.line-height` | `leading-title` | `--ds-semantic-typography-title-line-height` |
| `semantic.typography.title.font-weight` | `font-title` | `--ds-semantic-typography-title-font-weight` |
| `semantic.typography.body.font-family` | `font-family-body` | `--ds-semantic-typography-body-font-family` |
| `semantic.typography.body.font-size` | `text-body`: pone a la vez el tamaño, el interlineado y el peso del estilo | `--ds-semantic-typography-body-font-size` |
| `semantic.typography.body.line-height` | `leading-body` | `--ds-semantic-typography-body-line-height` |
| `semantic.typography.body.font-weight` | `font-body` | `--ds-semantic-typography-body-font-weight` |
| `semantic.typography.label.font-family` | `font-family-label` | `--ds-semantic-typography-label-font-family` |
| `semantic.typography.label.font-size` | `text-label`: pone a la vez el tamaño, el interlineado y el peso del estilo | `--ds-semantic-typography-label-font-size` |
| `semantic.typography.label.line-height` | `leading-label` | `--ds-semantic-typography-label-line-height` |
| `semantic.typography.label.font-weight` | `font-label` | `--ds-semantic-typography-label-font-weight` |
| `semantic.typography.label-lg.font-family` | `font-family-label-lg` | `--ds-semantic-typography-label-lg-font-family` |
| `semantic.typography.label-lg.font-size` | `text-label-lg`: pone a la vez el tamaño, el interlineado y el peso del estilo | `--ds-semantic-typography-label-lg-font-size` |
| `semantic.typography.label-lg.line-height` | `leading-label-lg` | `--ds-semantic-typography-label-lg-line-height` |
| `semantic.typography.label-lg.font-weight` | `font-label-lg` | `--ds-semantic-typography-label-lg-font-weight` |
| `semantic.typography.caption.font-family` | `font-family-caption` | `--ds-semantic-typography-caption-font-family` |
| `semantic.typography.caption.font-size` | `text-caption`: pone a la vez el tamaño, el interlineado y el peso del estilo | `--ds-semantic-typography-caption-font-size` |
| `semantic.typography.caption.line-height` | `leading-caption` | `--ds-semantic-typography-caption-line-height` |
| `semantic.typography.caption.font-weight` | `font-caption` | `--ds-semantic-typography-caption-font-weight` |

### Espaciado

| Token | Clase de Tailwind | Variable CSS |
| --- | --- | --- |
| `semantic.space.none` | `p-space-none` · `gap-space-none` | `--ds-semantic-space-none` |
| `semantic.space.2xs` | `p-space-2xs` · `gap-space-2xs` | `--ds-semantic-space-2xs` |
| `semantic.space.xs` | `p-space-xs` · `gap-space-xs` | `--ds-semantic-space-xs` |
| `semantic.space.sm` | `p-space-sm` · `gap-space-sm` | `--ds-semantic-space-sm` |
| `semantic.space.md` | `p-space-md` · `gap-space-md` | `--ds-semantic-space-md` |
| `semantic.space.lg` | `p-space-lg` · `gap-space-lg` | `--ds-semantic-space-lg` |
| `semantic.space.xl` | `p-space-xl` · `gap-space-xl` | `--ds-semantic-space-xl` |
| `semantic.space.2xl` | `p-space-2xl` · `gap-space-2xl` | `--ds-semantic-space-2xl` |
| `semantic.space.3xl` | `p-space-3xl` · `gap-space-3xl` | `--ds-semantic-space-3xl` |
| `semantic.space.4xl` | `p-space-4xl` · `gap-space-4xl` | `--ds-semantic-space-4xl` |
| `semantic.space.5xl` | `p-space-5xl` · `gap-space-5xl` | `--ds-semantic-space-5xl` |

### Radio

| Token | Clase de Tailwind | Variable CSS |
| --- | --- | --- |
| `semantic.radius.none` | `rounded-radius-none` | `--ds-semantic-radius-none` |
| `semantic.radius.sm` | `rounded-radius-sm` | `--ds-semantic-radius-sm` |
| `semantic.radius.md` | `rounded-radius-md` | `--ds-semantic-radius-md` |
| `semantic.radius.lg` | `rounded-radius-lg` | `--ds-semantic-radius-lg` |
| `semantic.radius.xl` | `rounded-radius-xl` | `--ds-semantic-radius-xl` |
| `semantic.radius.full` | `rounded-radius-full` | `--ds-semantic-radius-full` |

### Grosor de borde

| Token | Clase de Tailwind | Variable CSS |
| --- | --- | --- |
| `semantic.border-width.default` | `border-width-default` · `outline-width-default` · `ring-width-default` | `--ds-semantic-border-width-default` |
| `semantic.border-width.strong` | `border-width-strong` · `outline-width-strong` · `ring-width-strong` | `--ds-semantic-border-width-strong` |
| `semantic.border-width.focus` | `border-width-focus` · `outline-width-focus` · `ring-width-focus` | `--ds-semantic-border-width-focus` |

### Elevación

| Token | Clase de Tailwind | Variable CSS |
| --- | --- | --- |
| `semantic.elevation.sm` | `shadow-elevation-sm` | `--ds-semantic-elevation-sm` |
| `semantic.elevation.md` | `shadow-elevation-md` | `--ds-semantic-elevation-md` |
| `semantic.elevation.lg` | `shadow-elevation-lg` | `--ds-semantic-elevation-lg` |

### Tamaño de icono

| Token | Clase de Tailwind | Variable CSS |
| --- | --- | --- |
| `semantic.icon-size.xs` | `size-icon-size-xs` | `--ds-semantic-icon-size-xs` |
| `semantic.icon-size.sm` | `size-icon-size-sm` | `--ds-semantic-icon-size-sm` |
| `semantic.icon-size.md` | `size-icon-size-md` | `--ds-semantic-icon-size-md` |
| `semantic.icon-size.lg` | `size-icon-size-lg` | `--ds-semantic-icon-size-lg` |
| `semantic.icon-size.xl` | `size-icon-size-xl` | `--ds-semantic-icon-size-xl` |

## Componentes (228)

### Button (43)

| Token | Clase de Tailwind | Variable CSS |
| --- | --- | --- |
| `component.button.background.brand` | `bg-button-background-brand` | `--ds-component-button-background-brand` |
| `component.button.background.brand.hover` | `bg-button-background-brand-hover` | `--ds-component-button-background-brand-hover` |
| `component.button.background.brand.pressed` | `bg-button-background-brand-pressed` | `--ds-component-button-background-brand-pressed` |
| `component.button.background.neutral` | `bg-button-background-neutral` | `--ds-component-button-background-neutral` |
| `component.button.background.neutral.hover` | `bg-button-background-neutral-hover` | `--ds-component-button-background-neutral-hover` |
| `component.button.background.neutral.pressed` | `bg-button-background-neutral-pressed` | `--ds-component-button-background-neutral-pressed` |
| `component.button.background.neutral.disabled` | `bg-button-background-neutral-disabled` | `--ds-component-button-background-neutral-disabled` |
| `component.button.background.danger` | `bg-button-background-danger` | `--ds-component-button-background-danger` |
| `component.button.background.danger.hover` | `bg-button-background-danger-hover` | `--ds-component-button-background-danger-hover` |
| `component.button.background.danger.pressed` | `bg-button-background-danger-pressed` | `--ds-component-button-background-danger-pressed` |
| `component.button.text.brand` | `text-button-text-brand` | `--ds-component-button-text-brand` |
| `component.button.text.brand.inverted` | `text-button-text-brand-inverted` | `--ds-component-button-text-brand-inverted` |
| `component.button.text.neutral` | `text-button-text-neutral` | `--ds-component-button-text-neutral` |
| `component.button.text.neutral.disabled` | `text-button-text-neutral-disabled` | `--ds-component-button-text-neutral-disabled` |
| `component.button.text.danger.inverted` | `text-button-text-danger-inverted` | `--ds-component-button-text-danger-inverted` |
| `component.button.icon.brand` | `text-button-icon-brand` | `--ds-component-button-icon-brand` |
| `component.button.icon.brand.inverted` | `text-button-icon-brand-inverted` | `--ds-component-button-icon-brand-inverted` |
| `component.button.icon.neutral` | `text-button-icon-neutral` | `--ds-component-button-icon-neutral` |
| `component.button.icon.neutral.disabled` | `text-button-icon-neutral-disabled` | `--ds-component-button-icon-neutral-disabled` |
| `component.button.icon.danger.inverted` | `text-button-icon-danger-inverted` | `--ds-component-button-icon-danger-inverted` |
| `component.button.border.neutral.strong` | `border-button-border-neutral-strong` · `outline-button-border-neutral-strong` · `ring-button-border-neutral-strong` | `--ds-component-button-border-neutral-strong` |
| `component.button.border.focus` | `border-button-border-focus` · `outline-button-border-focus` · `ring-button-border-focus` | `--ds-component-button-border-focus` |
| `component.button.border.focus.inverted` | `border-button-border-focus-inverted` · `outline-button-border-focus-inverted` · `ring-button-border-focus-inverted` | `--ds-component-button-border-focus-inverted` |
| `component.button.font-size.sm` | `text-button-font-size-sm` | `--ds-component-button-font-size-sm` |
| `component.button.font-size.md` | `text-button-font-size-md` | `--ds-component-button-font-size-md` |
| `component.button.font-size.lg` | `text-button-font-size-lg` | `--ds-component-button-font-size-lg` |
| `component.button.line-height.sm` | `leading-button-line-height-sm` | `--ds-component-button-line-height-sm` |
| `component.button.line-height.md` | `leading-button-line-height-md` | `--ds-component-button-line-height-md` |
| `component.button.line-height.lg` | `leading-button-line-height-lg` | `--ds-component-button-line-height-lg` |
| `component.button.font-weight` | `font-button-font-weight` | `--ds-component-button-font-weight` |
| `component.button.padding-x.sm` | `px-button-padding-x-sm` | `--ds-component-button-padding-x-sm` |
| `component.button.padding-x.md` | `px-button-padding-x-md` | `--ds-component-button-padding-x-md` |
| `component.button.padding-x.lg` | `px-button-padding-x-lg` | `--ds-component-button-padding-x-lg` |
| `component.button.gap.sm` | `gap-button-gap-sm` | `--ds-component-button-gap-sm` |
| `component.button.gap.md` | `gap-button-gap-md` | `--ds-component-button-gap-md` |
| `component.button.gap.lg` | `gap-button-gap-lg` | `--ds-component-button-gap-lg` |
| `component.button.radius` | `rounded-button-radius` | `--ds-component-button-radius` |
| `component.button.border-width.default` | `border-button-border-width-default` · `outline-button-border-width-default` · `ring-button-border-width-default` | `--ds-component-button-border-width-default` |
| `component.button.border-width.focus` | `border-button-border-width-focus` · `outline-button-border-width-focus` · `ring-button-border-width-focus` | `--ds-component-button-border-width-focus` |
| `component.button.focus-offset` | `outline-offset-button-focus-offset` | `--ds-component-button-focus-offset` |
| `component.button.icon-size.sm` | `size-button-icon-size-sm` | `--ds-component-button-icon-size-sm` |
| `component.button.icon-size.md` | `size-button-icon-size-md` | `--ds-component-button-icon-size-md` |
| `component.button.icon-size.lg` | `size-button-icon-size-lg` | `--ds-component-button-icon-size-lg` |

### Input (34)

| Token | Clase de Tailwind | Variable CSS |
| --- | --- | --- |
| `component.input.background.neutral` | `bg-input-background-neutral` | `--ds-component-input-background-neutral` |
| `component.input.background.neutral.disabled` | `bg-input-background-neutral-disabled` | `--ds-component-input-background-neutral-disabled` |
| `component.input.text.neutral` | `text-input-text-neutral` | `--ds-component-input-text-neutral` |
| `component.input.text.neutral.subtle` | `text-input-text-neutral-subtle` | `--ds-component-input-text-neutral-subtle` |
| `component.input.text.neutral.disabled` | `text-input-text-neutral-disabled` | `--ds-component-input-text-neutral-disabled` |
| `component.input.text.danger` | `text-input-text-danger` | `--ds-component-input-text-danger` |
| `component.input.icon.neutral.subtle` | `text-input-icon-neutral-subtle` | `--ds-component-input-icon-neutral-subtle` |
| `component.input.icon.danger` | `text-input-icon-danger` | `--ds-component-input-icon-danger` |
| `component.input.border.neutral.strong` | `border-input-border-neutral-strong` · `outline-input-border-neutral-strong` · `ring-input-border-neutral-strong` | `--ds-component-input-border-neutral-strong` |
| `component.input.border.focus` | `border-input-border-focus` · `outline-input-border-focus` · `ring-input-border-focus` | `--ds-component-input-border-focus` |
| `component.input.border.focus.inverted` | `border-input-border-focus-inverted` · `outline-input-border-focus-inverted` · `ring-input-border-focus-inverted` | `--ds-component-input-border-focus-inverted` |
| `component.input.border.danger` | `border-input-border-danger` · `outline-input-border-danger` · `ring-input-border-danger` | `--ds-component-input-border-danger` |
| `component.input.font-size.label` | `text-input-font-size-label` | `--ds-component-input-font-size-label` |
| `component.input.font-size.value` | `text-input-font-size-value` | `--ds-component-input-font-size-value` |
| `component.input.font-size.message` | `text-input-font-size-message` | `--ds-component-input-font-size-message` |
| `component.input.line-height.label` | `leading-input-line-height-label` | `--ds-component-input-line-height-label` |
| `component.input.line-height.value` | `leading-input-line-height-value` | `--ds-component-input-line-height-value` |
| `component.input.line-height.message` | `leading-input-line-height-message` | `--ds-component-input-line-height-message` |
| `component.input.font-weight.label` | `font-input-font-weight-label` | `--ds-component-input-font-weight-label` |
| `component.input.font-weight.value` | `font-input-font-weight-value` | `--ds-component-input-font-weight-value` |
| `component.input.font-weight.message` | `font-input-font-weight-message` | `--ds-component-input-font-weight-message` |
| `component.input.padding-x.sm` | `px-input-padding-x-sm` | `--ds-component-input-padding-x-sm` |
| `component.input.padding-x.md` | `px-input-padding-x-md` | `--ds-component-input-padding-x-md` |
| `component.input.padding-x.lg` | `px-input-padding-x-lg` | `--ds-component-input-padding-x-lg` |
| `component.input.gap` | `gap-input-gap` | `--ds-component-input-gap` |
| `component.input.message-gap` | `gap-input-message-gap` | `--ds-component-input-message-gap` |
| `component.input.radius` | `rounded-input-radius` | `--ds-component-input-radius` |
| `component.input.border-width.default` | `border-input-border-width-default` · `outline-input-border-width-default` · `ring-input-border-width-default` | `--ds-component-input-border-width-default` |
| `component.input.border-width.focus` | `border-input-border-width-focus` · `outline-input-border-width-focus` · `ring-input-border-width-focus` | `--ds-component-input-border-width-focus` |
| `component.input.focus-offset` | `outline-offset-input-focus-offset` | `--ds-component-input-focus-offset` |
| `component.input.icon-size.sm` | `size-input-icon-size-sm` | `--ds-component-input-icon-size-sm` |
| `component.input.icon-size.md` | `size-input-icon-size-md` | `--ds-component-input-icon-size-md` |
| `component.input.icon-size.lg` | `size-input-icon-size-lg` | `--ds-component-input-icon-size-lg` |
| `component.input.icon-size.message` | `size-input-icon-size-message` | `--ds-component-input-icon-size-message` |

### Card (24)

| Token | Clase de Tailwind | Variable CSS |
| --- | --- | --- |
| `component.card.background.neutral` | `bg-card-background-neutral` | `--ds-component-card-background-neutral` |
| `component.card.background.neutral.subtle` | `bg-card-background-neutral-subtle` | `--ds-component-card-background-neutral-subtle` |
| `component.card.background.brand.subtle` | `bg-card-background-brand-subtle` | `--ds-component-card-background-brand-subtle` |
| `component.card.text.neutral` | `text-card-text-neutral` | `--ds-component-card-text-neutral` |
| `component.card.text.neutral.subtle` | `text-card-text-neutral-subtle` | `--ds-component-card-text-neutral-subtle` |
| `component.card.icon.brand` | `text-card-icon-brand` | `--ds-component-card-icon-brand` |
| `component.card.border.neutral` | `border-card-border-neutral` · `outline-card-border-neutral` · `ring-card-border-neutral` | `--ds-component-card-border-neutral` |
| `component.card.font-size.title` | `text-card-font-size-title` | `--ds-component-card-font-size-title` |
| `component.card.font-size.description` | `text-card-font-size-description` | `--ds-component-card-font-size-description` |
| `component.card.line-height.title` | `leading-card-line-height-title` | `--ds-component-card-line-height-title` |
| `component.card.line-height.description` | `leading-card-line-height-description` | `--ds-component-card-line-height-description` |
| `component.card.font-weight.title` | `font-card-font-weight-title` | `--ds-component-card-font-weight-title` |
| `component.card.font-weight.description` | `font-card-font-weight-description` | `--ds-component-card-font-weight-description` |
| `component.card.padding` | `p-card-padding` | `--ds-component-card-padding` |
| `component.card.gap` | `gap-card-gap` | `--ds-component-card-gap` |
| `component.card.header-gap` | `gap-card-header-gap` | `--ds-component-card-header-gap` |
| `component.card.text-gap` | `gap-card-text-gap` | `--ds-component-card-text-gap` |
| `component.card.footer-gap` | `gap-card-footer-gap` | `--ds-component-card-footer-gap` |
| `component.card.footer-padding-top` | `pt-card-footer-padding-top` | `--ds-component-card-footer-padding-top` |
| `component.card.radius` | `rounded-card-radius` | `--ds-component-card-radius` |
| `component.card.icon-radius` | `rounded-card-icon-radius` | `--ds-component-card-icon-radius` |
| `component.card.border-width` | `border-card-border-width` · `outline-card-border-width` · `ring-card-border-width` | `--ds-component-card-border-width` |
| `component.card.shadow` | `shadow-card-shadow` | `--ds-component-card-shadow` |
| `component.card.icon-size` | `size-card-icon-size` | `--ds-component-card-icon-size` |

### Badge (29)

| Token | Clase de Tailwind | Variable CSS |
| --- | --- | --- |
| `component.badge.background.neutral.subtle` | `bg-badge-background-neutral-subtle` | `--ds-component-badge-background-neutral-subtle` |
| `component.badge.background.info.subtle` | `bg-badge-background-info-subtle` | `--ds-component-badge-background-info-subtle` |
| `component.badge.background.success.subtle` | `bg-badge-background-success-subtle` | `--ds-component-badge-background-success-subtle` |
| `component.badge.background.warning.subtle` | `bg-badge-background-warning-subtle` | `--ds-component-badge-background-warning-subtle` |
| `component.badge.background.danger.subtle` | `bg-badge-background-danger-subtle` | `--ds-component-badge-background-danger-subtle` |
| `component.badge.text.neutral.subtle` | `text-badge-text-neutral-subtle` | `--ds-component-badge-text-neutral-subtle` |
| `component.badge.text.info` | `text-badge-text-info` | `--ds-component-badge-text-info` |
| `component.badge.text.success` | `text-badge-text-success` | `--ds-component-badge-text-success` |
| `component.badge.text.warning` | `text-badge-text-warning` | `--ds-component-badge-text-warning` |
| `component.badge.text.danger` | `text-badge-text-danger` | `--ds-component-badge-text-danger` |
| `component.badge.icon.neutral.subtle` | `text-badge-icon-neutral-subtle` | `--ds-component-badge-icon-neutral-subtle` |
| `component.badge.icon.info` | `text-badge-icon-info` | `--ds-component-badge-icon-info` |
| `component.badge.icon.success` | `text-badge-icon-success` | `--ds-component-badge-icon-success` |
| `component.badge.icon.warning` | `text-badge-icon-warning` | `--ds-component-badge-icon-warning` |
| `component.badge.icon.danger` | `text-badge-icon-danger` | `--ds-component-badge-icon-danger` |
| `component.badge.font-size.sm` | `text-badge-font-size-sm` | `--ds-component-badge-font-size-sm` |
| `component.badge.font-size.md` | `text-badge-font-size-md` | `--ds-component-badge-font-size-md` |
| `component.badge.line-height.sm` | `leading-badge-line-height-sm` | `--ds-component-badge-line-height-sm` |
| `component.badge.line-height.md` | `leading-badge-line-height-md` | `--ds-component-badge-line-height-md` |
| `component.badge.font-weight` | `font-badge-font-weight` | `--ds-component-badge-font-weight` |
| `component.badge.padding-x.sm` | `px-badge-padding-x-sm` | `--ds-component-badge-padding-x-sm` |
| `component.badge.padding-x.md` | `px-badge-padding-x-md` | `--ds-component-badge-padding-x-md` |
| `component.badge.padding-y.sm` | `py-badge-padding-y-sm` | `--ds-component-badge-padding-y-sm` |
| `component.badge.padding-y.md` | `py-badge-padding-y-md` | `--ds-component-badge-padding-y-md` |
| `component.badge.gap.sm` | `gap-badge-gap-sm` | `--ds-component-badge-gap-sm` |
| `component.badge.gap.md` | `gap-badge-gap-md` | `--ds-component-badge-gap-md` |
| `component.badge.radius` | `rounded-badge-radius` | `--ds-component-badge-radius` |
| `component.badge.icon-size.sm` | `size-badge-icon-size-sm` | `--ds-component-badge-icon-size-sm` |
| `component.badge.icon-size.md` | `size-badge-icon-size-md` | `--ds-component-badge-icon-size-md` |

### Textarea (29)

| Token | Clase de Tailwind | Variable CSS |
| --- | --- | --- |
| `component.textarea.background.neutral` | `bg-textarea-background-neutral` | `--ds-component-textarea-background-neutral` |
| `component.textarea.background.neutral.disabled` | `bg-textarea-background-neutral-disabled` | `--ds-component-textarea-background-neutral-disabled` |
| `component.textarea.text.neutral` | `text-textarea-text-neutral` | `--ds-component-textarea-text-neutral` |
| `component.textarea.text.neutral.subtle` | `text-textarea-text-neutral-subtle` | `--ds-component-textarea-text-neutral-subtle` |
| `component.textarea.text.neutral.disabled` | `text-textarea-text-neutral-disabled` | `--ds-component-textarea-text-neutral-disabled` |
| `component.textarea.text.danger` | `text-textarea-text-danger` | `--ds-component-textarea-text-danger` |
| `component.textarea.icon.danger` | `text-textarea-icon-danger` | `--ds-component-textarea-icon-danger` |
| `component.textarea.border.neutral.strong` | `border-textarea-border-neutral-strong` · `outline-textarea-border-neutral-strong` · `ring-textarea-border-neutral-strong` | `--ds-component-textarea-border-neutral-strong` |
| `component.textarea.border.focus` | `border-textarea-border-focus` · `outline-textarea-border-focus` · `ring-textarea-border-focus` | `--ds-component-textarea-border-focus` |
| `component.textarea.border.focus.inverted` | `border-textarea-border-focus-inverted` · `outline-textarea-border-focus-inverted` · `ring-textarea-border-focus-inverted` | `--ds-component-textarea-border-focus-inverted` |
| `component.textarea.border.danger` | `border-textarea-border-danger` · `outline-textarea-border-danger` · `ring-textarea-border-danger` | `--ds-component-textarea-border-danger` |
| `component.textarea.font-size.label` | `text-textarea-font-size-label` | `--ds-component-textarea-font-size-label` |
| `component.textarea.font-size.value` | `text-textarea-font-size-value` | `--ds-component-textarea-font-size-value` |
| `component.textarea.font-size.message` | `text-textarea-font-size-message` | `--ds-component-textarea-font-size-message` |
| `component.textarea.line-height.label` | `leading-textarea-line-height-label` | `--ds-component-textarea-line-height-label` |
| `component.textarea.line-height.value` | `leading-textarea-line-height-value` | `--ds-component-textarea-line-height-value` |
| `component.textarea.line-height.message` | `leading-textarea-line-height-message` | `--ds-component-textarea-line-height-message` |
| `component.textarea.font-weight.label` | `font-textarea-font-weight-label` | `--ds-component-textarea-font-weight-label` |
| `component.textarea.font-weight.value` | `font-textarea-font-weight-value` | `--ds-component-textarea-font-weight-value` |
| `component.textarea.font-weight.message` | `font-textarea-font-weight-message` | `--ds-component-textarea-font-weight-message` |
| `component.textarea.padding-x` | `px-textarea-padding-x` | `--ds-component-textarea-padding-x` |
| `component.textarea.padding-y` | `py-textarea-padding-y` | `--ds-component-textarea-padding-y` |
| `component.textarea.gap` | `gap-textarea-gap` | `--ds-component-textarea-gap` |
| `component.textarea.message-gap` | `gap-textarea-message-gap` | `--ds-component-textarea-message-gap` |
| `component.textarea.radius` | `rounded-textarea-radius` | `--ds-component-textarea-radius` |
| `component.textarea.border-width.default` | `border-textarea-border-width-default` · `outline-textarea-border-width-default` · `ring-textarea-border-width-default` | `--ds-component-textarea-border-width-default` |
| `component.textarea.border-width.focus` | `border-textarea-border-width-focus` · `outline-textarea-border-width-focus` · `ring-textarea-border-width-focus` | `--ds-component-textarea-border-width-focus` |
| `component.textarea.focus-offset` | `outline-offset-textarea-focus-offset` | `--ds-component-textarea-focus-offset` |
| `component.textarea.icon-size` | `size-textarea-icon-size` | `--ds-component-textarea-icon-size` |

### Dialog (17)

| Token | Clase de Tailwind | Variable CSS |
| --- | --- | --- |
| `component.dialog.background.neutral` | `bg-dialog-background-neutral` | `--ds-component-dialog-background-neutral` |
| `component.dialog.backdrop.neutral` | `bg-dialog-backdrop-neutral` | `--ds-component-dialog-backdrop-neutral` |
| `component.dialog.text.neutral` | `text-dialog-text-neutral` | `--ds-component-dialog-text-neutral` |
| `component.dialog.text.neutral.subtle` | `text-dialog-text-neutral-subtle` | `--ds-component-dialog-text-neutral-subtle` |
| `component.dialog.font-size.title` | `text-dialog-font-size-title` | `--ds-component-dialog-font-size-title` |
| `component.dialog.font-size.description` | `text-dialog-font-size-description` | `--ds-component-dialog-font-size-description` |
| `component.dialog.line-height.title` | `leading-dialog-line-height-title` | `--ds-component-dialog-line-height-title` |
| `component.dialog.line-height.description` | `leading-dialog-line-height-description` | `--ds-component-dialog-line-height-description` |
| `component.dialog.font-weight.title` | `font-dialog-font-weight-title` | `--ds-component-dialog-font-weight-title` |
| `component.dialog.font-weight.description` | `font-dialog-font-weight-description` | `--ds-component-dialog-font-weight-description` |
| `component.dialog.padding` | `p-dialog-padding` | `--ds-component-dialog-padding` |
| `component.dialog.gap` | `gap-dialog-gap` | `--ds-component-dialog-gap` |
| `component.dialog.header-gap` | `gap-dialog-header-gap` | `--ds-component-dialog-header-gap` |
| `component.dialog.text-gap` | `gap-dialog-text-gap` | `--ds-component-dialog-text-gap` |
| `component.dialog.footer-gap` | `gap-dialog-footer-gap` | `--ds-component-dialog-footer-gap` |
| `component.dialog.radius` | `rounded-dialog-radius` | `--ds-component-dialog-radius` |
| `component.dialog.shadow` | `shadow-dialog-shadow` | `--ds-component-dialog-shadow` |

### Toast (27)

| Token | Clase de Tailwind | Variable CSS |
| --- | --- | --- |
| `component.toast.background.neutral` | `bg-toast-background-neutral` | `--ds-component-toast-background-neutral` |
| `component.toast.background.info.subtle` | `bg-toast-background-info-subtle` | `--ds-component-toast-background-info-subtle` |
| `component.toast.background.success.subtle` | `bg-toast-background-success-subtle` | `--ds-component-toast-background-success-subtle` |
| `component.toast.background.warning.subtle` | `bg-toast-background-warning-subtle` | `--ds-component-toast-background-warning-subtle` |
| `component.toast.background.danger.subtle` | `bg-toast-background-danger-subtle` | `--ds-component-toast-background-danger-subtle` |
| `component.toast.text.neutral` | `text-toast-text-neutral` | `--ds-component-toast-text-neutral` |
| `component.toast.icon.neutral` | `text-toast-icon-neutral` | `--ds-component-toast-icon-neutral` |
| `component.toast.icon.info` | `text-toast-icon-info` | `--ds-component-toast-icon-info` |
| `component.toast.icon.success` | `text-toast-icon-success` | `--ds-component-toast-icon-success` |
| `component.toast.icon.warning` | `text-toast-icon-warning` | `--ds-component-toast-icon-warning` |
| `component.toast.icon.danger` | `text-toast-icon-danger` | `--ds-component-toast-icon-danger` |
| `component.toast.border.neutral` | `border-toast-border-neutral` · `outline-toast-border-neutral` · `ring-toast-border-neutral` | `--ds-component-toast-border-neutral` |
| `component.toast.border.info` | `border-toast-border-info` · `outline-toast-border-info` · `ring-toast-border-info` | `--ds-component-toast-border-info` |
| `component.toast.border.success` | `border-toast-border-success` · `outline-toast-border-success` · `ring-toast-border-success` | `--ds-component-toast-border-success` |
| `component.toast.border.warning` | `border-toast-border-warning` · `outline-toast-border-warning` · `ring-toast-border-warning` | `--ds-component-toast-border-warning` |
| `component.toast.border.danger` | `border-toast-border-danger` · `outline-toast-border-danger` · `ring-toast-border-danger` | `--ds-component-toast-border-danger` |
| `component.toast.font-size` | `text-toast-font-size` | `--ds-component-toast-font-size` |
| `component.toast.line-height` | `leading-toast-line-height` | `--ds-component-toast-line-height` |
| `component.toast.font-weight` | `font-toast-font-weight` | `--ds-component-toast-font-weight` |
| `component.toast.padding-x` | `px-toast-padding-x` | `--ds-component-toast-padding-x` |
| `component.toast.padding-y` | `py-toast-padding-y` | `--ds-component-toast-padding-y` |
| `component.toast.gap` | `gap-toast-gap` | `--ds-component-toast-gap` |
| `component.toast.region-padding` | `p-toast-region-padding` | `--ds-component-toast-region-padding` |
| `component.toast.radius` | `rounded-toast-radius` | `--ds-component-toast-radius` |
| `component.toast.border-width` | `border-toast-border-width` · `outline-toast-border-width` · `ring-toast-border-width` | `--ds-component-toast-border-width` |
| `component.toast.shadow` | `shadow-toast-shadow` | `--ds-component-toast-shadow` |
| `component.toast.icon-size` | `size-toast-icon-size` | `--ds-component-toast-icon-size` |

### Switch (21)

| Token | Clase de Tailwind | Variable CSS |
| --- | --- | --- |
| `component.switch.background.neutral` | `bg-switch-background-neutral` | `--ds-component-switch-background-neutral` |
| `component.switch.background.neutral.inverted` | `bg-switch-background-neutral-inverted` | `--ds-component-switch-background-neutral-inverted` |
| `component.switch.background.neutral.hover` | `bg-switch-background-neutral-hover` | `--ds-component-switch-background-neutral-hover` |
| `component.switch.background.neutral.disabled` | `bg-switch-background-neutral-disabled` | `--ds-component-switch-background-neutral-disabled` |
| `component.switch.background.brand` | `bg-switch-background-brand` | `--ds-component-switch-background-brand` |
| `component.switch.background.brand.hover` | `bg-switch-background-brand-hover` | `--ds-component-switch-background-brand-hover` |
| `component.switch.text.neutral` | `text-switch-text-neutral` | `--ds-component-switch-text-neutral` |
| `component.switch.text.neutral.disabled` | `text-switch-text-neutral-disabled` | `--ds-component-switch-text-neutral-disabled` |
| `component.switch.border.neutral.strong` | `border-switch-border-neutral-strong` · `outline-switch-border-neutral-strong` · `ring-switch-border-neutral-strong` | `--ds-component-switch-border-neutral-strong` |
| `component.switch.border.brand` | `border-switch-border-brand` · `outline-switch-border-brand` · `ring-switch-border-brand` | `--ds-component-switch-border-brand` |
| `component.switch.border.focus` | `border-switch-border-focus` · `outline-switch-border-focus` · `ring-switch-border-focus` | `--ds-component-switch-border-focus` |
| `component.switch.border.focus.inverted` | `border-switch-border-focus-inverted` · `outline-switch-border-focus-inverted` · `ring-switch-border-focus-inverted` | `--ds-component-switch-border-focus-inverted` |
| `component.switch.font-size` | `text-switch-font-size` | `--ds-component-switch-font-size` |
| `component.switch.line-height` | `leading-switch-line-height` | `--ds-component-switch-line-height` |
| `component.switch.font-weight` | `font-switch-font-weight` | `--ds-component-switch-font-weight` |
| `component.switch.padding` | `p-switch-padding` | `--ds-component-switch-padding` |
| `component.switch.gap` | `gap-switch-gap` | `--ds-component-switch-gap` |
| `component.switch.radius` | `rounded-switch-radius` | `--ds-component-switch-radius` |
| `component.switch.border-width.default` | `border-switch-border-width-default` · `outline-switch-border-width-default` · `ring-switch-border-width-default` | `--ds-component-switch-border-width-default` |
| `component.switch.border-width.focus` | `border-switch-border-width-focus` · `outline-switch-border-width-focus` · `ring-switch-border-width-focus` | `--ds-component-switch-border-width-focus` |
| `component.switch.focus-offset` | `outline-offset-switch-focus-offset` | `--ds-component-switch-focus-offset` |

### Page-title (4)

| Token | Clase de Tailwind | Variable CSS |
| --- | --- | --- |
| `component.page-title.text.neutral` | `text-page-title-text-neutral` | `--ds-component-page-title-text-neutral` |
| `component.page-title.font-size` | `text-page-title-font-size` | `--ds-component-page-title-font-size` |
| `component.page-title.line-height` | `leading-page-title-line-height` | `--ds-component-page-title-line-height` |
| `component.page-title.font-weight` | `font-page-title-font-weight` | `--ds-component-page-title-font-weight` |
