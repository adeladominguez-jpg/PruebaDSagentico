import {
  IconAlertCircle,
  IconAlertTriangle,
  IconCircleCheck,
  IconInfoCircle,
  IconX,
  type TablerIcon,
} from '@tabler/icons-react'
import type { ComponentProps, ReactNode } from 'react'
import { Button } from '@/components'

type ToastVariant = 'secondary' | 'info' | 'success' | 'warning' | 'error'

export type ToastProps = Omit<ComponentProps<'div'>, 'children' | 'role'> & {
  /**
   * Si es true, el aviso se ve. Pon el Toast siempre en la pantalla y ábrelo
   * con open: así el lector de pantalla lo dice al aparecer.
   */
  open: boolean
  /**
   * Texto del aviso, corto y que se entienda solo: «Cita guardada». Es lo que
   * dice el lector de pantalla.
   */
  children: Exclude<ReactNode, null | undefined | boolean>
  /** Qué comunica el aviso. Por defecto, 'secondary'. */
  variant?: ToastVariant
  /**
   * Icono de Tabler Icons delante del texto. info, success, warning y error
   * ya llevan el suyo; con este prop se cambia.
   */
  iconStart?: TablerIcon
  /**
   * Qué pasa al pulsar el botón Cerrar. Si no se pasa, no hay botón. La
   * pantalla tiene que poner open en false.
   */
  onClose?: () => void
}

// Fondo y borde de cada variante, con sus tokens de componente. La variante
// secondary usa los tokens del rol neutral, y error los del rol danger
// (docs/prop-map.md). El texto es el mismo en todas.
const variantClasses: Record<ToastVariant, string> = {
  secondary: 'bg-toast-background-neutral border-toast-border-neutral',
  info: 'bg-toast-background-info-subtle border-toast-border-info',
  success: 'bg-toast-background-success-subtle border-toast-border-success',
  warning: 'bg-toast-background-warning-subtle border-toast-border-warning',
  error: 'bg-toast-background-danger-subtle border-toast-border-danger',
}

const iconClasses: Record<ToastVariant, string> = {
  secondary: 'text-toast-icon-neutral',
  info: 'text-toast-icon-info',
  success: 'text-toast-icon-success',
  warning: 'text-toast-icon-warning',
  error: 'text-toast-icon-danger',
}

// Icono de cada variante, para que no se distingan solo por el color.
const defaultIcons: Record<ToastVariant, TablerIcon | undefined> = {
  secondary: undefined,
  info: IconInfoCircle,
  success: IconCircleCheck,
  warning: IconAlertTriangle,
  error: IconAlertCircle,
}

export function Toast({
  open,
  children,
  variant = 'secondary',
  iconStart,
  onClose,
  className,
  ...props
}: ToastProps) {
  const Icon = iconStart ?? defaultIcons[variant]
  // Los avisos de error y de cuidado se dicen en cuanto salen, cortando lo que
  // esté diciendo el lector de pantalla (alert). Los demás esperan a que
  // termine (status).
  const role = variant === 'error' || variant === 'warning' ? 'alert' : 'status'

  return (
    // Esta zona está siempre en la página, aunque el aviso esté cerrado: el
    // lector de pantalla solo dice lo que aparece dentro de una zona que ya
    // existía. Va abajo, de lado a lado, y no tapa los clics cuando está vacía.
    <div
      {...props}
      role={role}
      className={[
        'pointer-events-none fixed inset-x-0 bottom-0 flex justify-center p-toast-region-padding',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {open && (
        <div
          className={[
            'pointer-events-auto flex w-full max-w-md items-center gap-toast-gap rounded-toast-radius border-toast-border-width px-toast-padding-x py-toast-padding-y shadow-toast-shadow',
            'text-toast-font-size leading-toast-line-height font-toast-font-weight text-toast-text-neutral',
            variantClasses[variant],
          ].join(' ')}
        >
          {Icon && <Icon aria-hidden="true" className={`size-toast-icon-size shrink-0 ${iconClasses[variant]}`} />}
          <p className="min-w-0 flex-1">{children}</p>
          {onClose && <Button variant="ghost" size="sm" iconStart={IconX} aria-label="Cerrar" onClick={onClose} />}
        </div>
      )}
    </div>
  )
}
