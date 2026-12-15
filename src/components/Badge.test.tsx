// Lógica de Badge: lo que hace cada prop de contracts/badge.json (no tiene
// estados). La accesibilidad la prueba Storybook: la historia Teclado y el panel
// Accessibility.
import { IconClock } from '@tabler/icons-react'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Badge } from '@/components'

describe('Badge', () => {
  describe('children', () => {
    it('el texto se ve', () => {
      render(<Badge>Caducado</Badge>)
      expect(screen.getByText('Caducado')).toBeInTheDocument()
    })
  })

  describe('variant', () => {
    it('por defecto es secondary', () => {
      render(<Badge>Pendiente</Badge>)
      expect(screen.getByText('Pendiente')).toHaveClass('bg-badge-background-neutral-subtle', 'text-badge-text-neutral-subtle')
    })

    it.each([
      ['secondary', 'neutral-subtle', 'neutral-subtle'],
      ['info', 'info-subtle', 'info'],
      ['success', 'success-subtle', 'success'],
      ['warning', 'warning-subtle', 'warning'],
      ['error', 'danger-subtle', 'danger'],
    ] as const)('%s pone su fondo, su texto y el color de su icono', (variant, fondo, color) => {
      const { container } = render(
        <Badge variant={variant} iconStart={IconClock}>
          Estado
        </Badge>,
      )
      expect(screen.getByText('Estado')).toHaveClass(`bg-badge-background-${fondo}`, `text-badge-text-${color}`)
      expect(container.querySelector('svg')).toHaveClass(`text-badge-icon-${color}`)
    })
  })

  describe('size', () => {
    it('por defecto es md', () => {
      render(<Badge>Pendiente</Badge>)
      expect(screen.getByText('Pendiente')).toHaveClass('text-badge-font-size-md', 'px-badge-padding-x-md')
    })

    it.each(['sm', 'md'] as const)('%s cambia la letra, el relleno y el tamaño del icono', (size) => {
      const { container } = render(
        <Badge size={size} iconStart={IconClock}>
          Pendiente
        </Badge>,
      )
      expect(screen.getByText('Pendiente')).toHaveClass(`text-badge-font-size-${size}`, `px-badge-padding-x-${size}`)
      expect(container.querySelector('svg')).toHaveClass(`size-badge-icon-size-${size}`)
    })
  })

  describe('iconStart', () => {
    it('va delante del texto y el lector de pantalla no lo dice', () => {
      render(<Badge iconStart={IconClock}>Pendiente</Badge>)
      const icono = screen.getByText('Pendiente').firstElementChild
      expect(icono).toHaveClass('tabler-icon-clock')
      expect(icono).toHaveAttribute('aria-hidden', 'true')
    })

    it('sin iconStart, no hay icono', () => {
      const { container } = render(<Badge>Pendiente</Badge>)
      expect(container.querySelector('svg')).not.toBeInTheDocument()
    })
  })

  describe('className', () => {
    it('se añade a las clases de la etiqueta, sin quitar las suyas', () => {
      render(<Badge className="ml-2">Pendiente</Badge>)
      expect(screen.getByText('Pendiente')).toHaveClass('ml-2', 'rounded-badge-radius')
    })
  })
})
