import { IconX } from '@tabler/icons-react'
import { useEffect, useId, useRef, type ComponentProps, type ReactNode } from 'react'
import { Button } from '@/components'

export type DialogProps = Omit<ComponentProps<'dialog'>, 'open' | 'onClose' | 'title' | 'children'> & {
  /**
   * Si es true, el diálogo está abierto. Lo controla la pantalla: lo pone en
   * true para abrirlo y en false, dentro de onClose, para cerrarlo.
   */
  open: boolean
  /**
   * Qué pasa cuando la persona cierra el diálogo: con Esc o con el botón
   * Cerrar. La pantalla tiene que poner open en false.
   */
  onClose: () => void
  /**
   * Título del diálogo. Es también su nombre, el que dice el lector de
   * pantalla al abrirlo. Di qué se va a hacer: «¿Borrar la cita?».
   */
  title: string
  /**
   * Texto corto debajo del título. El lector de pantalla lo dice al abrir el
   * diálogo, después del título.
   */
  description?: string
  /** Contenido del diálogo, debajo del título: un formulario, una lista… */
  children?: ReactNode
  /**
   * Botones de abajo, a la derecha, como «Cancelar» y «Borrar». La acción
   * principal va la última.
   */
  footer?: ReactNode
}

export function Dialog({ open, onClose, title, description, children, footer, className, ...props }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const descriptionId = useId()

  // Abre y cierra el <dialog> nativo con showModal() y close(). showModal() lo
  // pone encima de todo, deja la página de detrás sin usar, lleva el foco
  // dentro y hace que Esc lo cierre. Al cerrarse, el navegador devuelve el
  // foco a donde estaba antes de abrirlo.
  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  const classes = [
    // El navegador centra el diálogo con margin: auto, y el reset de Tailwind
    // lo quita: m-auto lo devuelve. El navegador también limita su ancho a la
    // pantalla, menos un margen: en el móvil no llega a los bordes.
    'm-auto w-lg rounded-dialog-radius bg-dialog-background-neutral p-dialog-padding text-dialog-text-neutral shadow-dialog-shadow',
    'backdrop:bg-dialog-backdrop-neutral',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <dialog
      {...props}
      ref={ref}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      // El navegador cierra el diálogo solo con Esc. Entonces se avisa a la
      // pantalla para que ponga open en false. Si lo ha cerrado la pantalla,
      // open ya es false y no hace falta avisar.
      onClose={() => {
        if (open) onClose()
      }}
      className={classes}
    >
      <div className="flex flex-col gap-dialog-gap">
        <div className="flex items-start justify-between gap-dialog-header-gap">
          <div className="flex min-w-0 flex-col gap-dialog-text-gap">
            <h2
              id={titleId}
              className="text-dialog-font-size-title leading-dialog-line-height-title font-dialog-font-weight-title"
            >
              {title}
            </h2>
            {description && (
              <p
                id={descriptionId}
                className="text-dialog-font-size-description leading-dialog-line-height-description font-dialog-font-weight-description text-dialog-text-neutral-subtle"
              >
                {description}
              </p>
            )}
          </div>
          <Button variant="ghost" size="sm" iconStart={IconX} aria-label="Cerrar" onClick={onClose} />
        </div>
        {children !== undefined && children !== null && <div>{children}</div>}
        {footer && <div className="flex flex-wrap justify-end gap-dialog-footer-gap">{footer}</div>}
      </div>
    </dialog>
  )
}
