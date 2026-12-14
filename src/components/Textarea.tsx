import { IconAlertCircle } from '@tabler/icons-react'
import { useId, type ComponentProps } from 'react'

type TextareaBaseProps = ComponentProps<'textarea'> & {
  /**
   * Etiqueta: dice qué hay que escribir. Es también el nombre del área de
   * texto, el que dice el lector de pantalla, así que nunca va vacía. Se ve
   * encima, salvo con hideLabel.
   */
  label: string
  /**
   * Si es true, la etiqueta no se ve, pero el lector de pantalla la sigue
   * diciendo. Úsalo solo cuando lo que rodea al área de texto ya dice para qué
   * es. Por defecto, false.
   */
  hideLabel?: boolean
  /** Texto de ayuda debajo del área de texto. */
  hint?: string
  /**
   * Si es true, lo escrito no vale: el borde se pone rojo, el lector de
   * pantalla la anuncia como no válida y errorMessage sale debajo en lugar de
   * la ayuda. Con invalid, errorMessage es obligatorio.
   */
  invalid?: boolean
  /**
   * Qué falla y cómo arreglarlo. Solo se pone con invalid, y entonces es
   * obligatorio.
   */
  errorMessage?: string
  /** Líneas que se ven sin desplazarse. Por defecto, 4. */
  rows?: number
  /** Clases para el bloque completo (etiqueta, área de texto y mensaje). */
  className?: string
}

// Igual que en Input: un área de texto con error dice siempre con texto qué
// falla, no solo con el borde rojo. TypeScript no deja escribir invalid sin
// errorMessage, ni errorMessage sin invalid.
type TextareaValidProps = { invalid?: false; errorMessage?: never }
type TextareaInvalidProps = { invalid: true; errorMessage: string }

export type TextareaProps = TextareaBaseProps & (TextareaValidProps | TextareaInvalidProps)

export function Textarea({
  label,
  hideLabel = false,
  hint,
  invalid = false,
  errorMessage,
  rows = 4,
  id,
  className,
  ...props
}: TextareaProps) {
  const autoId = useId()
  const textareaId = id ?? autoId
  const messageId = `${textareaId}-mensaje`
  const message = invalid ? errorMessage : hint

  const textareaClasses = [
    'block w-full resize-y rounded-textarea-radius border-textarea-border-width-default bg-textarea-background-neutral px-textarea-padding-x py-textarea-padding-y transition-colors',
    'text-textarea-font-size-value leading-textarea-line-height-value font-textarea-font-weight-value text-textarea-text-neutral',
    'placeholder:text-textarea-text-neutral-subtle',
    // Foco del teclado: anillo doble, como en Input. El de color (ring) va
    // pegado al área de texto y el blanco (outline) justo por fuera. El blanco
    // se pone siempre, para que salga blanco desde el primer momento.
    'focus-visible:ring-textarea-border-width-focus focus-visible:ring-textarea-border-focus',
    'outline-textarea-border-focus-inverted focus-visible:outline-textarea-border-width-focus focus-visible:outline-offset-textarea-focus-offset',
    'disabled:cursor-not-allowed disabled:resize-none disabled:bg-textarea-background-neutral-disabled disabled:text-textarea-text-neutral-disabled',
    invalid ? 'border-textarea-border-danger' : 'border-textarea-border-neutral-strong',
  ].join(' ')

  return (
    <div className={['flex flex-col gap-textarea-gap', className].filter(Boolean).join(' ')}>
      <label
        htmlFor={textareaId}
        className={
          // sr-only oculta la etiqueta a la vista sin quitársela al lector de
          // pantalla, y no ocupa sitio.
          hideLabel
            ? 'sr-only'
            : 'text-textarea-font-size-label leading-textarea-line-height-label font-textarea-font-weight-label text-textarea-text-neutral'
        }
      >
        {label}
      </label>
      <textarea
        {...props}
        id={textareaId}
        rows={rows}
        aria-invalid={invalid ? true : undefined}
        aria-describedby={message ? messageId : undefined}
        className={textareaClasses}
      />
      {message && (
        <p
          id={messageId}
          className={[
            'text-textarea-font-size-message leading-textarea-line-height-message font-textarea-font-weight-message',
            invalid
              ? 'flex items-center gap-textarea-message-gap text-textarea-text-danger'
              : 'text-textarea-text-neutral-subtle',
          ].join(' ')}
        >
          {invalid && (
            <IconAlertCircle
              aria-hidden="true"
              className="size-textarea-icon-size shrink-0 text-textarea-icon-danger"
            />
          )}
          {message}
        </p>
      )}
    </div>
  )
}
