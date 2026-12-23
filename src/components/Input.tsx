import { IconAlertCircle, type TablerIcon } from '@tabler/icons-react'
import { useId, type ComponentProps } from 'react'

type InputSize = 'sm' | 'md' | 'lg'

type InputBaseProps = Omit<ComponentProps<'input'>, 'size'> & {
  /**
   * Etiqueta: dice qué hay que escribir. Es también el nombre del campo, el
   * que dice el lector de pantalla, así que nunca va vacía. Se ve encima del
   * campo, salvo con hideLabel.
   */
  label: string
  /**
   * Si es true, la etiqueta no se ve, pero el lector de pantalla la sigue
   * diciendo. Úsalo solo cuando lo que rodea al campo ya dice para qué es,
   * como en el campo para escribir en un chat. Por defecto, false.
   */
  hideLabel?: boolean
  /** Texto de ayuda debajo del campo. */
  hint?: string
  /**
   * Si es true, el dato escrito no vale: el borde se pone rojo, el lector de
   * pantalla anuncia el campo como no válido y errorMessage sale debajo en
   * lugar de la ayuda. Con invalid, errorMessage es obligatorio.
   */
  invalid?: boolean
  /**
   * Qué falla y cómo arreglarlo. Solo se pone con invalid, y entonces es
   * obligatorio.
   */
  errorMessage?: string
  /** Icono de Tabler Icons dentro del campo, delante del texto. */
  iconStart?: TablerIcon
  /** Tamaño del campo. Por defecto, 'md'. */
  size?: InputSize
  /** Clases para el bloque completo (etiqueta, campo y mensaje). */
  className?: string
}

// Un campo con error dice siempre con texto qué falla, no solo con el borde
// rojo. Hay dos formas de campo, y TypeScript no deja escribir invalid sin
// errorMessage, ni errorMessage sin invalid.
type InputValidProps = { invalid?: false; errorMessage?: never }
type InputInvalidProps = { invalid: true; errorMessage: string }

export type InputProps = InputBaseProps & (InputValidProps | InputInvalidProps)

// Altura y relleno de la derecha de cada tamaño.
const sizeClasses: Record<InputSize, string> = {
  sm: 'h-8 pr-input-padding-x-sm',
  md: 'h-10 pr-input-padding-x-md',
  lg: 'h-12 pr-input-padding-x-lg',
}

// Espacio a la izquierda del texto: más grande si hay icono, para no taparlo.
const paddingLeftClasses: Record<InputSize, string> = {
  sm: 'pl-input-padding-x-sm',
  md: 'pl-input-padding-x-md',
  lg: 'pl-input-padding-x-lg',
}

// Deja sitio al icono: el relleno, el icono y unos 8 px de separación. Aún no
// hay token para esta medida, así que usa la escala de Tailwind.
/* eslint-disable no-restricted-syntax -- Esta medida todavía no tiene token (docs/componentes.md). */
const paddingLeftWithIconClasses: Record<InputSize, string> = {
  sm: 'pl-8',
  md: 'pl-10',
  lg: 'pl-11',
}
/* eslint-enable no-restricted-syntax */

// El icono empieza donde empezaría el texto sin icono.
const iconStartPlacementClasses: Record<InputSize, string> = {
  sm: 'left-input-padding-x-sm',
  md: 'left-input-padding-x-md',
  lg: 'left-input-padding-x-lg',
}

// Tamaño del icono de cada talla: 16, 18 y 20 px.
const iconSizeClasses: Record<InputSize, string> = {
  sm: 'size-input-icon-size-sm',
  md: 'size-input-icon-size-md',
  lg: 'size-input-icon-size-lg',
}

export function Input({
  label,
  hideLabel = false,
  hint,
  invalid = false,
  errorMessage,
  iconStart: IconStart,
  size = 'md',
  id,
  className,
  ...props
}: InputProps) {
  const autoId = useId()
  const inputId = id ?? autoId
  const messageId = `${inputId}-mensaje`
  const message = invalid ? errorMessage : hint

  const inputClasses = [
    'w-full rounded-input-radius border-input-border-width-default bg-input-background-neutral transition-colors',
    'text-input-font-size-value leading-input-line-height-value font-input-font-weight-value text-input-text-neutral',
    'placeholder:text-input-text-neutral-subtle',
    // Foco del teclado: anillo doble, como en Button. El de color (ring) va
    // pegado al campo y el blanco (outline) justo por fuera. El blanco se pone
    // siempre, para que salga blanco desde el primer momento (lo explica Button).
    'focus-visible:ring-input-border-width-focus focus-visible:ring-input-border-focus',
    'outline-input-border-focus-inverted focus-visible:outline-input-border-width-focus focus-visible:outline-offset-input-focus-offset',
    'disabled:cursor-not-allowed disabled:bg-input-background-neutral-disabled disabled:text-input-text-neutral-disabled',
    invalid
      ? 'border-input-border-danger'
      : 'border-input-border-neutral-strong',
    sizeClasses[size],
    IconStart ? paddingLeftWithIconClasses[size] : paddingLeftClasses[size],
  ].join(' ')

  return (
    <div className={['flex flex-col gap-input-gap', className].filter(Boolean).join(' ')}>
      <label
        htmlFor={inputId}
        className={
          // sr-only oculta la etiqueta a la vista sin quitársela al lector de
          // pantalla, y no ocupa sitio.
          hideLabel
            ? 'sr-only'
            : 'text-input-font-size-label leading-input-line-height-label font-input-font-weight-label text-input-text-neutral'
        }
      >
        {label}
      </label>
      <div className="relative">
        {IconStart && (
          <IconStart
            aria-hidden="true"
            className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-input-icon-neutral-subtle ${iconSizeClasses[size]} ${iconStartPlacementClasses[size]}`}
          />
        )}
        <input
          {...props}
          id={inputId}
          aria-invalid={invalid ? true : undefined}
          aria-describedby={message ? messageId : undefined}
          className={inputClasses}
        />
      </div>
      {message && (
        <p
          id={messageId}
          className={[
            'text-input-font-size-message leading-input-line-height-message font-input-font-weight-message',
            invalid
              ? 'flex items-center gap-input-message-gap text-input-text-danger'
              : 'text-input-text-neutral-subtle',
          ].join(' ')}
        >
          {invalid && (
            <IconAlertCircle
              aria-hidden="true"
              className="size-input-icon-size-message shrink-0 text-input-icon-danger"
            />
          )}
          {message}
        </p>
      )}
    </div>
  )
}
