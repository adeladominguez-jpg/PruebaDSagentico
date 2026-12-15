// Lógica de Textarea: lo que hace cada prop y cada estado de
// contracts/textarea.json. El teclado (Tab, escribir, Enter y el anillo de
// foco) y la accesibilidad los prueba Storybook: la historia Teclado y el panel
// Accessibility.
import { fireEvent, render, screen } from '@testing-library/react'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { Textarea } from '@/components'

describe('Textarea', () => {
  describe('label', () => {
    it('se ve encima del área de texto y es su nombre', () => {
      render(<Textarea label="Notas de la consulta" />)
      const area = screen.getByLabelText('Notas de la consulta')
      expect(area.tagName).toBe('TEXTAREA')
      expect(screen.getByText('Notas de la consulta')).not.toHaveClass('sr-only')
    })
  })

  describe('hideLabel', () => {
    it('oculta la etiqueta a la vista, pero el área de texto sigue teniendo nombre', () => {
      render(<Textarea label="Notas de la consulta" hideLabel />)
      expect(screen.getByText('Notas de la consulta')).toHaveClass('sr-only')
      expect(screen.getByRole('textbox', { name: 'Notas de la consulta' })).toBeInTheDocument()
    })
  })

  describe('hint', () => {
    it('sale debajo y queda enlazada con el área de texto', () => {
      render(<Textarea label="Notas de la consulta" hint="Solo las ves tú." />)
      expect(screen.getByText('Solo las ves tú.')).toBeInTheDocument()
      expect(screen.getByRole('textbox')).toHaveAccessibleDescription('Solo las ves tú.')
    })

    it('sin hint ni error, el área de texto no apunta a ningún mensaje', () => {
      render(<Textarea label="Notas de la consulta" />)
      expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-describedby')
    })
  })

  describe('invalid y errorMessage (estado invalid)', () => {
    it('el área de texto se anuncia como no válida y el error queda enlazado con ella', () => {
      render(<Textarea label="Notas de la consulta" invalid errorMessage="Escribe al menos una línea." />)
      const area = screen.getByRole('textbox')
      expect(area).toHaveAttribute('aria-invalid', 'true')
      expect(area).toHaveAccessibleDescription('Escribe al menos una línea.')
    })

    it('el error sustituye a la ayuda', () => {
      render(
        <Textarea
          label="Notas de la consulta"
          hint="Solo las ves tú."
          invalid
          errorMessage="Escribe al menos una línea."
        />,
      )
      expect(screen.getByText('Escribe al menos una línea.')).toBeInTheDocument()
      expect(screen.queryByText('Solo las ves tú.')).not.toBeInTheDocument()
    })

    it('el error lleva un icono que el lector de pantalla no dice', () => {
      render(<Textarea label="Notas de la consulta" invalid errorMessage="Escribe al menos una línea." />)
      const icono = screen.getByText('Escribe al menos una línea.').querySelector('svg')
      expect(icono).toHaveClass('tabler-icon-alert-circle')
      expect(icono).toHaveAttribute('aria-hidden', 'true')
    })

    it('el borde pasa a rojo', () => {
      render(<Textarea label="Notas de la consulta" invalid errorMessage="Escribe al menos una línea." />)
      const area = screen.getByRole('textbox')
      expect(area).toHaveClass('border-textarea-border-danger')
      expect(area).not.toHaveClass('border-textarea-border-neutral-strong')
    })

    it('sin invalid, el área de texto no se anuncia como no válida', () => {
      render(<Textarea label="Notas de la consulta" />)
      const area = screen.getByRole('textbox')
      expect(area).not.toHaveAttribute('aria-invalid')
      expect(area).toHaveClass('border-textarea-border-neutral-strong')
    })
  })

  describe('rows', () => {
    it('por defecto enseña 4 líneas', () => {
      render(<Textarea label="Notas de la consulta" />)
      expect(screen.getByRole('textbox')).toHaveAttribute('rows', '4')
    })

    it('con rows enseña las líneas que se le pidan', () => {
      render(<Textarea label="Notas de la consulta" rows={8} />)
      expect(screen.getByRole('textbox')).toHaveAttribute('rows', '8')
    })

    it('la persona puede hacerla más alta', () => {
      render(<Textarea label="Notas de la consulta" />)
      expect(screen.getByRole('textbox')).toHaveClass('resize-y')
    })
  })

  describe('className', () => {
    it('va en el bloque completo, no en el área de texto', () => {
      const { container } = render(<Textarea label="Notas de la consulta" className="mt-4" />)
      expect(container.firstElementChild).toHaveClass('mt-4')
      expect(screen.getByRole('textbox')).not.toHaveClass('mt-4')
    })
  })

  describe('id', () => {
    it('con id, el área de texto lo usa y la etiqueta y el mensaje se enlazan con ella', () => {
      render(<Textarea label="Notas de la consulta" id="notas" hint="Solo las ves tú." />)
      const area = screen.getByLabelText('Notas de la consulta')
      expect(area).toHaveAttribute('id', 'notas')
      expect(area).toHaveAttribute('aria-describedby', 'notas-mensaje')
      expect(screen.getByText('Solo las ves tú.')).toHaveAttribute('id', 'notas-mensaje')
    })

    it('sin id, crea uno distinto para cada área de texto', () => {
      render(
        <>
          <Textarea label="Síntomas" />
          <Textarea label="Notas" />
        </>,
      )
      const sintomas = screen.getByLabelText('Síntomas')
      const notas = screen.getByLabelText('Notas')
      expect(sintomas.id).not.toBe('')
      expect(sintomas.id).not.toBe(notas.id)
    })
  })

  describe('placeholder', () => {
    it('sale dentro del área de texto vacía', () => {
      render(<Textarea label="Notas de la consulta" placeholder="Qué te ha dicho el médico" />)
      expect(screen.getByRole('textbox')).toHaveAttribute('placeholder', 'Qué te ha dicho el médico')
    })
  })

  describe('value y onChange', () => {
    it('onChange se llama cada vez que cambia lo escrito', () => {
      const onChange = vi.fn()
      render(<Textarea label="Notas de la consulta" onChange={onChange} />)
      fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Volver en un mes' } })
      expect(onChange).toHaveBeenCalledTimes(1)
      expect(onChange.mock.calls[0][0].target.value).toBe('Volver en un mes')
    })

    it('con value, el área de texto enseña lo que decide la pantalla', () => {
      function Controlada() {
        const [valor, setValor] = useState('Tomar con comida')
        return (
          <Textarea
            label="Notas de la consulta"
            value={valor}
            onChange={(evento) => setValor(evento.target.value.trim())}
          />
        )
      }
      render(<Controlada />)
      const area = screen.getByRole('textbox')
      expect(area).toHaveValue('Tomar con comida')
      fireEvent.change(area, { target: { value: '  Volver en un mes  ' } })
      expect(area).toHaveValue('Volver en un mes')
    })
  })

  describe('defaultValue', () => {
    it('es lo escrito al empezar, y luego se puede cambiar', () => {
      render(<Textarea label="Notas de la consulta" defaultValue="Tomar con comida" />)
      const area = screen.getByRole('textbox')
      expect(area).toHaveValue('Tomar con comida')
      fireEvent.change(area, { target: { value: 'Volver en un mes' } })
      expect(area).toHaveValue('Volver en un mes')
    })
  })

  describe('maxLength', () => {
    it('pone el máximo de letras en el área de texto', () => {
      render(<Textarea label="Notas de la consulta" maxLength={500} />)
      expect(screen.getByRole('textbox')).toHaveAttribute('maxlength', '500')
    })
  })

  describe('disabled (estado)', () => {
    it('no se puede escribir ni cambiar su altura', () => {
      render(<Textarea label="Notas de la consulta" disabled />)
      const area = screen.getByRole('textbox')
      expect(area).toBeDisabled()
      expect(area).toHaveClass('disabled:resize-none')
    })
  })
})
