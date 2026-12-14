import type { TablerIcon } from '@tabler/icons-react'
import type { ComponentProps, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'error'
type ButtonSize = 'sm' | 'md' | 'lg'

type ButtonBaseProps = Omit<ComponentProps<'button'>, 'children' | 'aria-label'> & {
  /**
   * Nombre del botón cuando solo lleva icono: el lector de pantalla lo dice
   * al llegar. Di qué hace, no cómo es: «Cerrar», no «X». Si el botón lleva
   * texto, no hace falta.
   */
  'aria-label'?: string
  /** Estilo del botón. Por defecto, 'primary'. */
  variant?: ButtonVariant
  /** Tamaño del botón. Por defecto, 'md'. */
  size?: ButtonSize
  /**
   * Icono de Tabler Icons delante del texto, por ejemplo IconPlus. Si el
   * botón no lleva texto, es obligatorio, y también aria-label.
   */
  iconStart?: TablerIcon
  /** Icono de Tabler Icons detrás del texto, por ejemplo IconArrowRight. */
  iconEnd?: TablerIcon
  /** Si es true, el botón ocupa todo el ancho disponible. */
  fullWidth?: boolean
}

// Todo botón tiene nombre, el que dice el lector de pantalla (regla 3 de
// docs/accesibilidad.md). Hay dos formas de botón, y TypeScript no deja
// escribir un botón sin nombre:
// - con texto: el texto es su nombre;
// - solo con icono (iconStart): el nombre va en aria-label, que es obligatorio.
type ButtonWithTextProps = ButtonBaseProps & {
  /**
   * Texto del botón. Es también su nombre: di qué hace, como «Guardar cita».
   * Si no lleva texto, pon iconStart y aria-label.
   */
  children: Exclude<ReactNode, null | undefined | boolean>
}

type ButtonIconOnlyProps = ButtonBaseProps & {
  children?: never
  iconStart: TablerIcon
  iconEnd?: never
  'aria-label': string
}

export type ButtonProps = ButtonWithTextProps | ButtonIconOnlyProps

// Fondo, texto y borde de cada variante, con sus tokens de componente. La
// variante error usa los tokens del rol danger (docs/prop-map.md).
const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-button-background-brand text-button-text-brand-inverted enabled:hover:bg-button-background-brand-hover enabled:active:bg-button-background-brand-pressed',
  secondary:
    'border-button-border-width-default border-button-border-neutral-strong bg-button-background-neutral text-button-text-neutral enabled:hover:bg-button-background-neutral-hover enabled:active:bg-button-background-neutral-pressed',
  ghost:
    'text-button-text-brand enabled:hover:bg-button-background-neutral-hover enabled:active:bg-button-background-neutral-pressed',
  error:
    'bg-button-background-danger text-button-text-danger-inverted enabled:hover:bg-button-background-danger-hover enabled:active:bg-button-background-danger-pressed',
}

// Color del icono de cada variante. Con el botón desactivado, el icono también
// se apaga.
const iconClasses: Record<ButtonVariant, string> = {
  primary: 'text-button-icon-brand-inverted',
  secondary: 'text-button-icon-neutral',
  ghost: 'text-button-icon-brand',
  error: 'text-button-icon-danger-inverted',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-8 gap-button-gap-sm px-button-padding-x-sm text-button-font-size-sm leading-button-line-height-sm',
  md: 'h-10 gap-button-gap-md px-button-padding-x-md text-button-font-size-md leading-button-line-height-md',
  lg: 'h-12 gap-button-gap-lg px-button-padding-x-lg text-button-font-size-lg leading-button-line-height-lg',
}

// Botón cuadrado, para cuando solo lleva icono.
const iconOnlySizeClasses: Record<ButtonSize, string> = {
  sm: 'size-8',
  md: 'size-10',
  lg: 'size-12',
}

// Tamaño del icono de cada talla: 16, 18 y 20 px.
const iconSizeClasses: Record<ButtonSize, string> = {
  sm: 'size-button-icon-size-sm',
  md: 'size-button-icon-size-md',
  lg: 'size-button-icon-size-lg',
}

export function Button({
  variant = 'primary',
  size = 'md',
  iconStart: IconStart,
  iconEnd: IconEnd,
  fullWidth = false,
  type = 'button',
  className,
  children,
  ...props
}: ButtonProps) {
  const iconOnly =
    IconStart !== undefined && IconEnd === undefined && (children === undefined || children === null)

  const classes = [
    'group inline-flex shrink-0 cursor-pointer items-center justify-center rounded-button-radius font-button-font-weight whitespace-nowrap transition-colors',
    // Foco del teclado: anillo doble. El de color (ring) va pegado al botón y
    // el blanco (outline) justo por fuera, separado lo que mide el de color.
    // El color blanco se pone siempre, no solo con el foco: así no entra en la
    // transición de colores (transition-colors) y el anillo sale blanco desde
    // el primer momento. Sin foco no se ve, porque no hay contorno.
    'focus-visible:ring-button-border-width-focus focus-visible:ring-button-border-focus',
    'outline-button-border-focus-inverted focus-visible:outline-button-border-width-focus focus-visible:outline-offset-button-focus-offset',
    'disabled:cursor-not-allowed disabled:bg-button-background-neutral-disabled disabled:text-button-text-neutral-disabled',
    variantClasses[variant],
    iconOnly ? iconOnlySizeClasses[size] : sizeClasses[size],
    fullWidth && 'w-full',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const iconProps = {
    'aria-hidden': true,
    className: `shrink-0 ${iconSizeClasses[size]} ${iconClasses[variant]} group-disabled:text-button-icon-neutral-disabled`,
  }

  return (
    <button type={type} className={classes} {...props}>
      {IconStart && <IconStart {...iconProps} />}
      {children}
      {IconEnd && <IconEnd {...iconProps} />}
    </button>
  )
}
