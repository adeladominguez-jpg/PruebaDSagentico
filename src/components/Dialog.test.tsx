// Lógica de Dialog: lo que hace cada prop y cada estado de contracts/dialog.json.
// Lo que solo hace un navegador de verdad (llevar el foco dentro, Tab, Esc y
// bloquear la pantalla de detrás) y la accesibilidad los prueba Storybook: la
// historia Teclado y el panel Accessibility. Aquí, el navegador simulado abre y
// cierra el <dialog> con el sustituto de src/test/setup.ts.
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Button, Dialog } from '@/components'

const dialogo = () => document.querySelector('dialog')!

// Espera lo justo para que el navegador avise de que el diálogo se ha cerrado.
const esperarAviso = () => new Promise((listo) => setTimeout(listo, 20))

describe('Dialog', () => {
  describe('open (estado)', () => {
    it('con open, el diálogo se abre como modal, encima de todo', () => {
      const showModal = vi.spyOn(HTMLDialogElement.prototype, 'showModal')
      render(<Dialog open onClose={() => {}} title="¿Borrar la cita?" />)
      expect(showModal).toHaveBeenCalledTimes(1)
      expect(dialogo().open).toBe(true)
    })

    it('sin open, el diálogo está cerrado', () => {
      const showModal = vi.spyOn(HTMLDialogElement.prototype, 'showModal')
      render(<Dialog open={false} onClose={() => {}} title="¿Borrar la cita?" />)
      expect(showModal).not.toHaveBeenCalled()
      expect(dialogo().open).toBe(false)
    })

    it('al pasar open de false a true, se abre; y de true a false, se cierra', () => {
      const { rerender } = render(<Dialog open={false} onClose={() => {}} title="¿Borrar la cita?" />)
      rerender(<Dialog open onClose={() => {}} title="¿Borrar la cita?" />)
      expect(dialogo().open).toBe(true)
      rerender(<Dialog open={false} onClose={() => {}} title="¿Borrar la cita?" />)
      expect(dialogo().open).toBe(false)
    })
  })

  describe('onClose', () => {
    it('se llama al pulsar el botón Cerrar', async () => {
      const onClose = vi.fn()
      render(<Dialog open onClose={onClose} title="¿Borrar la cita?" />)
      await userEvent.click(screen.getByRole('button', { name: 'Cerrar' }))
      expect(onClose).toHaveBeenCalledTimes(1)
    })

    it('se llama cuando el navegador cierra el diálogo, como al pulsar Esc', async () => {
      const onClose = vi.fn()
      render(<Dialog open onClose={onClose} title="¿Borrar la cita?" />)
      dialogo().close()
      await waitFor(() => expect(onClose).toHaveBeenCalledTimes(1))
    })

    it('no se llama cuando lo cierra la pantalla, poniendo open en false', async () => {
      const onClose = vi.fn()
      const { rerender } = render(<Dialog open onClose={onClose} title="¿Borrar la cita?" />)
      rerender(<Dialog open={false} onClose={onClose} title="¿Borrar la cita?" />)
      await esperarAviso()
      expect(dialogo().open).toBe(false)
      expect(onClose).not.toHaveBeenCalled()
    })
  })

  describe('title', () => {
    it('sale como encabezado h2 y es el nombre del diálogo', () => {
      render(<Dialog open onClose={() => {}} title="¿Borrar la cita?" />)
      expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('¿Borrar la cita?')
      expect(screen.getByRole('dialog', { name: '¿Borrar la cita?' })).toBe(dialogo())
    })

    it('no es el title de HTML: no sale al dejar el ratón encima', () => {
      render(<Dialog open onClose={() => {}} title="¿Borrar la cita?" />)
      expect(dialogo()).not.toHaveAttribute('title')
    })
  })

  describe('description', () => {
    it('sale debajo del título y queda enlazada con el diálogo', () => {
      render(
        <Dialog open onClose={() => {}} title="¿Borrar la cita?" description="No se puede deshacer." />,
      )
      expect(screen.getByText('No se puede deshacer.')).toBeInTheDocument()
      expect(dialogo()).toHaveAccessibleDescription('No se puede deshacer.')
    })

    it('sin description, el diálogo no apunta a ninguna', () => {
      render(<Dialog open onClose={() => {}} title="¿Borrar la cita?" />)
      expect(dialogo()).not.toHaveAttribute('aria-describedby')
    })
  })

  describe('children', () => {
    it('sale dentro del diálogo, debajo del título', () => {
      render(
        <Dialog open onClose={() => {}} title="Añadir nota">
          <p>Escribe lo que te ha dicho el médico.</p>
        </Dialog>,
      )
      const contenido = within(dialogo()).getByText('Escribe lo que te ha dicho el médico.')
      expect(screen.getByRole('heading').compareDocumentPosition(contenido) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    })
  })

  describe('footer', () => {
    it('sale abajo, dentro del diálogo', () => {
      render(
        <Dialog
          open
          onClose={() => {}}
          title="¿Borrar la cita?"
          footer={
            <>
              <Button variant="secondary">Cancelar</Button>
              <Button variant="error">Borrar cita</Button>
            </>
          }
        />,
      )
      const pie = within(dialogo()).getByRole('button', { name: 'Borrar cita' }).parentElement
      expect(pie).toHaveClass('justify-end')
      expect(within(pie!).getByRole('button', { name: 'Cancelar' })).toBeInTheDocument()
    })

    it('el botón Cerrar está siempre, haya pie o no', () => {
      render(<Dialog open onClose={() => {}} title="¿Borrar la cita?" />)
      expect(within(dialogo()).getByRole('button', { name: 'Cerrar' })).toBeInTheDocument()
    })
  })

  describe('className', () => {
    it('se añade a las clases del diálogo, sin quitar las suyas', () => {
      render(<Dialog open onClose={() => {}} title="¿Borrar la cita?" className="max-w-sm" />)
      expect(dialogo()).toHaveClass('max-w-sm', 'rounded-dialog-radius', 'backdrop:bg-dialog-backdrop-neutral')
    })
  })
})
