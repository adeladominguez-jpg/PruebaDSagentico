import type { ChangeEventHandler, ComponentProps } from 'react'

// Lo que pone siempre el componente (type, role y aria-checked) no se puede
// cambiar, y defaultChecked no hace falta: checked lo controla la pantalla.
type SwitchInputProps = Omit<
  ComponentProps<'input'>,
  'type' | 'role' | 'size' | 'children' | 'defaultChecked' | 'aria-checked'
>

export type SwitchProps = SwitchInputProps & {
  /**
   * Texto al lado del interruptor: dice qué opción se activa. Es también su
   * nombre, el que dice el lector de pantalla, así que nunca va vacío. Al
   * pulsarlo también se cambia.
   */
  label: string
  /**
   * Si es true, la opción está activada. Lo controla la pantalla: lo cambia
   * dentro de onChange.
   */
  checked: boolean
  /**
   * Qué pasa cuando la persona lo cambia, con un clic o con Espacio. El valor
   * nuevo está en event.target.checked, y la pantalla tiene que ponerlo en
   * checked.
   */
  onChange: ChangeEventHandler<HTMLInputElement>
  /** Si es true, no se puede cambiar y Tab se lo salta. */
  disabled?: boolean
  /**
   * Clases para el bloque completo (interruptor y texto), para colocarlo en la
   * pantalla.
   */
  className?: string
}

// El fondo y el borde de la pista. El hover sale al pasar el ratón por
// cualquier parte del bloque, también por el texto, porque todo se pulsa.
const uncheckedTrackClasses =
  'border-switch-border-neutral-strong bg-switch-background-neutral enabled:group-hover:bg-switch-background-neutral-hover'
const checkedTrackClasses =
  'border-switch-border-brand bg-switch-background-brand enabled:group-hover:bg-switch-background-brand-hover'

export function Switch({
  label,
  checked,
  onChange,
  disabled = false,
  className,
  ...props
}: SwitchProps) {
  const trackClasses = [
    'peer block h-6 w-11 cursor-pointer appearance-none rounded-switch-radius border-switch-border-width-default transition-colors',
    // Foco del teclado: anillo doble, como en Button. El de color (ring) va
    // pegado a la pista y el blanco (outline) justo por fuera. El blanco se pone
    // siempre, para que salga blanco desde el primer momento (lo explica Button).
    'focus-visible:ring-switch-border-width-focus focus-visible:ring-switch-border-focus',
    'outline-switch-border-focus-inverted focus-visible:outline-switch-border-width-focus focus-visible:outline-offset-switch-focus-offset',
    'disabled:cursor-not-allowed disabled:border-switch-border-neutral-strong disabled:bg-switch-background-neutral-disabled',
    checked ? checkedTrackClasses : uncheckedTrackClasses,
  ].join(' ')

  const thumbClasses = [
    'pointer-events-none absolute top-switch-padding left-switch-padding size-4 rounded-switch-radius bg-switch-background-neutral-inverted transition-transform',
    'peer-disabled:border-switch-border-width-default peer-disabled:border-switch-border-neutral-strong peer-disabled:bg-switch-background-neutral',
    // A la derecha si está activado: se mueve lo que le queda de pista.
    checked && 'translate-x-5',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <label
      className={[
        'group inline-flex cursor-pointer items-start gap-switch-gap has-disabled:cursor-not-allowed',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span className="relative shrink-0">
        <input
          {...props}
          type="checkbox"
          role="switch"
          checked={checked}
          onChange={onChange}
          disabled={disabled}
          className={trackClasses}
        />
        <span aria-hidden="true" className={thumbClasses} />
      </span>
      <span className="text-switch-font-size leading-switch-line-height font-switch-font-weight text-switch-text-neutral group-has-disabled:text-switch-text-neutral-disabled">
        {label}
      </span>
    </label>
  )
}
