// Lógica de Toast: lo que hace cada prop y cada estado de contracts/toast.json.
// El teclado (Tab y Enter en Cerrar) y la accesibilidad los prueba Storybook: la
// historia Teclado y el panel Accessibility.
import { IconBell } from '@tabler/icons-react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Toast } from '@/components'

// El panel del aviso, dentro de la zona: el bloque que lleva el texto.
const panel = (texto: string) => screen.getByText(texto).parentElement!

describe('Toast', () => {
  describe('open (estado)', () => {
    it('sin open, la zona del aviso está en la página, pero vacía', () => {
      render(<Toast open={false}>Cita guardada</Toast>)
      expect(screen.getByRole('status')).toBeEmptyDOMElement()
    })

    it('con open, el aviso sale dentro de la zona', () => {
      render(<Toast open>Cita guardada</Toast>)
      expect(screen.getByRole('status')).toHaveTextContent('Cita guardada')
    })

    it('al abrirlo, sale en la misma zona que ya estaba, para que el lector de pantalla lo diga', () => {
      const { rerender } = render(<Toast open={false}>Cita guardada</Toast>)
      const zona = screen.getByRole('status')
      rerender(<Toast open>Cita guardada</Toast>)
      expect(screen.getByRole('status')).toBe(zona)
      expect(zona).toHaveTextContent('Cita guardada')
    })
  })

  describe('children', () => {
    it('es el texto del aviso', () => {
      render(<Toast open>Cita guardada</Toast>)
      expect(screen.getByText('Cita guardada').tagName).toBe('P')
    })
  })

  describe('variant', () => {
    it('por defecto es secondary: zona status, sin icono y con los colores neutros', () => {
      render(<Toast open>Cita guardada</Toast>)
      expect(screen.getByRole('status')).toBeInTheDocument()
      expect(panel('Cita guardada').querySelector('svg')).not.toBeInTheDocument()
      expect(panel('Cita guardada')).toHaveClass('bg-toast-background-neutral', 'border-toast-border-neutral')
    })

    it.each([
      ['secondary', 'status', 'neutral', 'neutral', null],
      ['info', 'status', 'info-subtle', 'info', 'tabler-icon-info-circle'],
      ['success', 'status', 'success-subtle', 'success', 'tabler-icon-circle-check'],
      ['warning', 'alert', 'warning-subtle', 'warning', 'tabler-icon-alert-triangle'],
      ['error', 'alert', 'danger-subtle', 'danger', 'tabler-icon-alert-circle'],
    ] as const)('%s: zona %s, sus colores y su icono, si lleva', (variant, rol, fondo, color, icono) => {
      render(
        <Toast open variant={variant}>
          Aviso
        </Toast>,
      )
      expect(screen.getByRole(rol)).toHaveTextContent('Aviso')
      expect(panel('Aviso')).toHaveClass(`bg-toast-background-${fondo}`, `border-toast-border-${color}`)
      const svg = panel('Aviso').querySelector('svg')
      if (icono) {
        expect(svg).toHaveClass(icono, `text-toast-icon-${color}`)
        expect(svg).toHaveAttribute('aria-hidden', 'true')
      } else {
        expect(svg).not.toBeInTheDocument()
      }
    })
  })

  describe('iconStart', () => {
    it('cambia el icono de la variante', () => {
      render(
        <Toast open variant="warning" iconStart={IconBell}>
          Tu cita es mañana
        </Toast>,
      )
      const svg = panel('Tu cita es mañana').querySelector('svg')
      expect(svg).toHaveClass('tabler-icon-bell', 'text-toast-icon-warning')
      expect(svg).not.toHaveClass('tabler-icon-alert-triangle')
    })

    it('pone icono a secondary, que no lleva', () => {
      render(
        <Toast open iconStart={IconBell}>
          Tu cita es mañana
        </Toast>,
      )
      expect(panel('Tu cita es mañana').querySelector('svg')).toHaveClass('tabler-icon-bell')
    })
  })

  describe('onClose', () => {
    it('con onClose sale el botón Cerrar, y al pulsarlo se llama', async () => {
      const onClose = vi.fn()
      render(
        <Toast open onClose={onClose}>
          Cita guardada
        </Toast>,
      )
      await userEvent.click(screen.getByRole('button', { name: 'Cerrar' }))
      expect(onClose).toHaveBeenCalledTimes(1)
    })

    it('sin onClose, no hay botón Cerrar', () => {
      render(<Toast open>Cita guardada</Toast>)
      expect(screen.queryByRole('button')).not.toBeInTheDocument()
    })
  })

  describe('className', () => {
    it('va en la zona del aviso, sin quitar sus clases', () => {
      render(
        <Toast open className="bottom-16">
          Cita guardada
        </Toast>,
      )
      expect(screen.getByRole('status')).toHaveClass('bottom-16', 'fixed', 'p-toast-region-padding')
    })
  })
})
