import type { TablerIcon } from '@tabler/icons-react'
import type { ComponentProps, ReactNode } from 'react'

type CardVariant = 'secondary' | 'elevated'
type CardTitleLevel = 2 | 3 | 4 | 5 | 6

type CardImage = {
  /** Dirección de la imagen. */
  src: string
  /**
   * Qué muestra la imagen, para quien no la ve. Déjalo vacío ("") solo si
   * la imagen es decorativa y no aporta información.
   */
  alt: string
}

export type CardProps = Omit<ComponentProps<'div'>, 'title'> & {
  /**
   * Imagen en la parte de arriba, de borde a borde y en formato apaisado
   * (16:9). El hueco se reserva aunque la imagen tarde en cargar.
   */
  image?: CardImage
  /** Título de la tarjeta. */
  title?: string
  /**
   * Nivel del título como encabezado: 2 es h2, 3 es h3… Elige el que le toca
   * por su lugar en la pantalla, para que los encabezados vayan en orden: si
   * la tarjeta va justo debajo del h1, usa 2. No cambia cómo se ve.
   * Por defecto, 3.
   */
  titleLevel?: CardTitleLevel
  /** Texto corto debajo del título. */
  description?: string
  /** Icono de Tabler Icons delante del título. */
  iconStart?: TablerIcon
  /** Contenido de la parte de abajo, separado por una línea; por ejemplo, botones. */
  footer?: ReactNode
  /**
   * Estilo de la tarjeta: secondary, con borde, o elevated, con sombra. Por
   * defecto, 'secondary'.
   */
  variant?: CardVariant
}

const variantClasses: Record<CardVariant, string> = {
  secondary: 'border-card-border-width border-card-border-neutral',
  elevated: 'shadow-card-shadow',
}

export function Card({
  image,
  title,
  titleLevel = 3,
  description,
  iconStart: IconStart,
  footer,
  variant = 'secondary',
  className,
  children,
  ...props
}: CardProps) {
  const hasHeader = Boolean(title || description || IconStart)
  const hasChildren = children !== undefined && children !== null
  const hasContent = hasHeader || hasChildren || Boolean(footer)
  const Title = `h${titleLevel}` as const

  const classes = [
    'flex flex-col rounded-card-radius bg-card-background-neutral text-card-text-neutral',
    // Recorta las esquinas de la imagen para que sigan el redondeo de la tarjeta.
    image && 'overflow-hidden',
    variantClasses[variant],
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes} {...props}>
      {image && (
        <div className="aspect-video bg-card-background-neutral-subtle">
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            className="size-full object-cover"
          />
        </div>
      )}
      {(hasContent || !image) && (
        <div className="flex flex-col gap-card-gap p-card-padding">
          {hasHeader && (
            <div className="flex items-start gap-card-header-gap">
              {IconStart && (
                <span className="flex size-10 shrink-0 items-center justify-center rounded-card-icon-radius bg-card-background-brand-subtle text-card-icon-brand">
                  <IconStart aria-hidden="true" className="size-card-icon-size" />
                </span>
              )}
              <div className="flex min-w-0 flex-col gap-card-text-gap">
                {title && (
                  <Title className="text-card-font-size-title leading-card-line-height-title font-card-font-weight-title">
                    {title}
                  </Title>
                )}
                {description && (
                  <p className="text-card-font-size-description leading-card-line-height-description font-card-font-weight-description text-card-text-neutral-subtle">
                    {description}
                  </p>
                )}
              </div>
            </div>
          )}
          {hasChildren && <div>{children}</div>}
          {footer && (
            <div className="flex flex-wrap items-center gap-card-footer-gap border-t-card-border-width border-card-border-neutral pt-card-footer-padding-top">
              {footer}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
