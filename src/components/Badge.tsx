import type { TablerIcon } from '@tabler/icons-react'
import type { ComponentProps, ReactNode } from 'react'

type BadgeVariant = 'secondary' | 'info' | 'success' | 'warning' | 'error'
type BadgeSize = 'sm' | 'md'

export type BadgeProps = Omit<ComponentProps<'span'>, 'children'> & {
  /**
   * Texto de la etiqueta. Es obligatorio: el icono está oculto para el lector
   * de pantalla, así que el texto es lo único que oye. Que diga lo que
   * significa por sí solo: «Caducado», no solo «3».
   */
  children: Exclude<ReactNode, null | undefined | boolean>
  /** Qué comunica la etiqueta. Por defecto, 'secondary'. */
  variant?: BadgeVariant
  /** Tamaño de la etiqueta. Por defecto, 'md'. */
  size?: BadgeSize
  /**
   * Icono de Tabler Icons delante del texto. Es decorativo: el lector de
   * pantalla no lo dice, porque el texto ya lo cuenta.
   */
  iconStart?: TablerIcon
}

// Fondo y texto de cada variante, con sus tokens de componente. La variante
// secondary usa los tokens del rol neutral, y error los del rol danger
// (docs/prop-map.md).
const variantClasses: Record<BadgeVariant, string> = {
  secondary: 'bg-badge-background-neutral-subtle text-badge-text-neutral-subtle',
  info: 'bg-badge-background-info-subtle text-badge-text-info',
  success: 'bg-badge-background-success-subtle text-badge-text-success',
  warning: 'bg-badge-background-warning-subtle text-badge-text-warning',
  error: 'bg-badge-background-danger-subtle text-badge-text-danger',
}

// Color del icono de cada variante.
const iconClasses: Record<BadgeVariant, string> = {
  secondary: 'text-badge-icon-neutral-subtle',
  info: 'text-badge-icon-info',
  success: 'text-badge-icon-success',
  warning: 'text-badge-icon-warning',
  error: 'text-badge-icon-danger',
}

const sizeClasses: Record<BadgeSize, string> = {
  sm: 'gap-badge-gap-sm px-badge-padding-x-sm py-badge-padding-y-sm text-badge-font-size-sm leading-badge-line-height-sm',
  md: 'gap-badge-gap-md px-badge-padding-x-md py-badge-padding-y-md text-badge-font-size-md leading-badge-line-height-md',
}

// Tamaño del icono de cada talla: 12 y 14 px.
const iconSizeClasses: Record<BadgeSize, string> = {
  sm: 'size-badge-icon-size-sm',
  md: 'size-badge-icon-size-md',
}

export function Badge({
  variant = 'secondary',
  size = 'md',
  iconStart: IconStart,
  className,
  children,
  ...props
}: BadgeProps) {
  const classes = [
    'inline-flex items-center rounded-badge-radius font-badge-font-weight whitespace-nowrap',
    variantClasses[variant],
    sizeClasses[size],
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <span className={classes} {...props}>
      {IconStart && (
        <IconStart
          aria-hidden="true"
          className={`shrink-0 ${iconSizeClasses[size]} ${iconClasses[variant]}`}
        />
      )}
      {children}
    </span>
  )
}
