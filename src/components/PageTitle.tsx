import type { ComponentProps, ReactNode } from 'react'

export type PageTitleProps = Omit<ComponentProps<'h1'>, 'children'> & {
  /**
   * Texto del título, como «Citas». Es obligatorio: un encabezado vacío no le
   * dice nada al lector de pantalla.
   */
  children: Exclude<ReactNode, null | undefined | boolean>
}

// Título de la pantalla. Siempre es un h1, y hay uno solo por pantalla. No
// tiene márgenes propios: la separación la pone la pantalla.
export function PageTitle({ className, children, ...props }: PageTitleProps) {
  const classes = [
    'font-page-title-font-weight text-page-title-font-size leading-page-title-line-height text-page-title-text-neutral',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <h1 className={classes} {...props}>
      {children}
    </h1>
  )
}
