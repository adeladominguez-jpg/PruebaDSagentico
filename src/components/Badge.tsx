import type { TablerIcon } from '@tabler/icons-react'
import type { ComponentProps } from 'react'

type BadgeVariant = 'neutral' | 'info' | 'success' | 'warning' | 'danger'
type BadgeSize = 'sm' | 'md'

export type BadgeProps = ComponentProps<'span'> & {
  /** Qué comunica la etiqueta. Por defecto, 'neutral'. */
  variant?: BadgeVariant
  /** Tamaño de la etiqueta. Por defecto, 'md'. */
  size?: BadgeSize
  /** Icono de Tabler Icons delante del texto. */
  icon?: TablerIcon
}

// Fondo y texto de cada variante, con sus tokens de componente.
const variantClasses: Record<BadgeVariant, string> = {
  neutral: 'bg-badge-background-neutral-subtle text-badge-text-neutral-subtle',
  info: 'bg-badge-background-info-subtle text-badge-text-info',
  success: 'bg-badge-background-success-subtle text-badge-text-success',
  warning: 'bg-badge-background-warning-subtle text-badge-text-warning',
  danger: 'bg-badge-background-danger-subtle text-badge-text-danger',
}

// Color del icono de cada variante.
const iconClasses: Record<BadgeVariant, string> = {
  neutral: 'text-badge-icon-neutral-subtle',
  info: 'text-badge-icon-info',
  success: 'text-badge-icon-success',
  warning: 'text-badge-icon-warning',
  danger: 'text-badge-icon-danger',
}

const sizeClasses: Record<BadgeSize, string> = {
  sm: 'gap-badge-gap-sm px-badge-padding-x-sm py-badge-padding-y-sm text-badge-font-size-sm leading-badge-line-height-sm',
  md: 'gap-badge-gap-md px-badge-padding-x-md py-badge-padding-y-md text-badge-font-size-md leading-badge-line-height-md',
}

const iconSizes: Record<BadgeSize, number> = {
  sm: 12,
  md: 14,
}

export function Badge({
  variant = 'neutral',
  size = 'md',
  icon: Icon,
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
      {Icon && (
        <Icon
          size={iconSizes[size]}
          aria-hidden="true"
          className={`shrink-0 ${iconClasses[variant]}`}
        />
      )}
      {children}
    </span>
  )
}
