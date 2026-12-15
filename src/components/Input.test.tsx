// Lógica de Input: lo que hace cada prop y cada estado de contracts/input.json.
// El teclado (Tab, escribir y el anillo de foco) y la accesibilidad los prueba
// Storybook: la historia Teclado y el panel Accessibility.
import { IconSearch } from '@tabler/icons-react'
import { fireEvent, render, screen } from '@testing-library/react'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { Input } from '@/components'

describe('Input', () => {
  describe('label', () => {
    it('se ve encima del campo y es su nombre', () => {
      render(<Input label="Correo electrónico" />)
      const campo = screen.getByLabelText('Correo electrónico')
      expect(campo.tagName).toBe('INPUT')
      expect(screen.getByText('Correo electrónico')).not.toHaveClass('sr-only')
    })
  })

  describe('hideLabel', () => {
    it('oculta la etiqueta a la vista, pero el campo sigue teniendo nombre', () => {
      render(<Input label="Escribe un mensaje" hideLabel />)
      expect(screen.getByText('Escribe un mensaje')).toHaveClass('sr-only')
      expect(screen.getByRole('textbox', { name: 'Escribe un mensaje' })).toBeInTheDocument()
    })
  })

  describe('hint', () => {
    it('sale debajo del campo y queda enlazado con él', () => {
      render(<Input label="Correo electrónico" hint="Te enviaremos ahí el recordatorio." />)
      expect(screen.getByText('Te enviaremos ahí el recordatorio.')).toBeInTheDocument()
      expect(screen.getByRole('textbox')).toHaveAccessibleDescription('Te enviaremos ahí el recordatorio.')
    })

    it('sin hint ni error, el campo no apunta a ningún mensaje', () => {
      render(<Input label="Correo electrónico" />)
      expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-describedby')
    })
  })

  describe('invalid y errorMessage (estado invalid)', () => {
    it('el campo se anuncia como no válido y el error queda enlazado con él', () => {
      render(<Input label="Correo electrónico" invalid errorMessage="Falta la @." />)
      const campo = screen.getByRole('textbox')
      expect(campo).toHaveAttribute('aria-invalid', 'true')
      expect(campo).toHaveAccessibleDescription('Falta la @.')
    })

    it('el error sustituye a la ayuda', () => {
      render(
        <Input label="Correo electrónico" hint="Te enviaremos ahí el recordatorio." invalid errorMessage="Falta la @." />,
      )
      expect(screen.getByText('Falta la @.')).toBeInTheDocument()
      expect(screen.queryByText('Te enviaremos ahí el recordatorio.')).not.toBeInTheDocument()
    })

    it('el error lleva un icono que el lector de pantalla no dice', () => {
      render(<Input label="Correo electrónico" invalid errorMessage="Falta la @." />)
      const icono = screen.getByText('Falta la @.').querySelector('svg')
      expect(icono).toHaveClass('tabler-icon-alert-circle')
      expect(icono).toHaveAttribute('aria-hidden', 'true')
    })

    it('el borde pasa a rojo', () => {
      render(<Input label="Correo electrónico" invalid errorMessage="Falta la @." />)
      const campo = screen.getByRole('textbox')
      expect(campo).toHaveClass('border-input-border-danger')
      expect(campo).not.toHaveClass('border-input-border-neutral-strong')
    })

    it('sin invalid, el campo no se anuncia como no válido', () => {
      render(<Input label="Correo electrónico" />)
      const campo = screen.getByRole('textbox')
      expect(campo).not.toHaveAttribute('aria-invalid')
      expect(campo).toHaveClass('border-input-border-neutral-strong')
    })
  })

  describe('iconStart', () => {
    it('pone el icono dentro del campo, deja sitio al texto y el lector de pantalla no lo dice', () => {
      const { container } = render(<Input label="Buscar" iconStart={IconSearch} />)
      const icono = container.querySelector('svg')
      expect(icono).toHaveClass('tabler-icon-search')
      expect(icono).toHaveAttribute('aria-hidden', 'true')
      expect(screen.getByRole('textbox')).toHaveClass('pl-10')
    })

    it('sin icono, el texto empieza con el relleno normal', () => {
      render(<Input label="Buscar" />)
      expect(screen.getByRole('textbox')).toHaveClass('pl-input-padding-x-md')
    })
  })

  describe('size', () => {
    it('por defecto es md: 40 px de alto', () => {
      render(<Input label="Buscar" />)
      expect(screen.getByRole('textbox')).toHaveClass('h-10')
    })

    it.each([
      ['sm', 'h-8', 'size-input-icon-size-sm'],
      ['md', 'h-10', 'size-input-icon-size-md'],
      ['lg', 'h-12', 'size-input-icon-size-lg'],
    ] as const)('%s cambia el alto del campo y el tamaño del icono', (size, alto, icono) => {
      const { container } = render(<Input label="Buscar" size={size} iconStart={IconSearch} />)
      expect(screen.getByRole('textbox')).toHaveClass(alto)
      expect(container.querySelector('svg')).toHaveClass(icono)
    })
  })

  describe('className', () => {
    it('va en el bloque completo, no en el campo', () => {
      const { container } = render(<Input label="Buscar" className="mt-4" />)
      expect(container.firstElementChild).toHaveClass('mt-4')
      expect(screen.getByRole('textbox')).not.toHaveClass('mt-4')
    })
  })

  describe('id', () => {
    it('con id, el campo lo usa y la etiqueta y el mensaje se enlazan con él', () => {
      render(<Input label="Correo electrónico" id="correo" hint="Te enviaremos ahí el recordatorio." />)
      const campo = screen.getByLabelText('Correo electrónico')
      expect(campo).toHaveAttribute('id', 'correo')
      expect(campo).toHaveAttribute('aria-describedby', 'correo-mensaje')
      expect(screen.getByText('Te enviaremos ahí el recordatorio.')).toHaveAttribute('id', 'correo-mensaje')
    })

    it('sin id, crea uno distinto para cada campo', () => {
      render(
        <>
          <Input label="Nombre" />
          <Input label="Apellidos" />
        </>,
      )
      const nombre = screen.getByLabelText('Nombre')
      const apellidos = screen.getByLabelText('Apellidos')
      expect(nombre.id).not.toBe('')
      expect(nombre.id).not.toBe(apellidos.id)
    })
  })

  describe('type', () => {
    it('por defecto es un campo de texto', () => {
      render(<Input label="Nombre" />)
      expect(screen.getByRole('textbox')).toHaveProperty('type', 'text')
    })

    it('con type="email" es un campo de correo', () => {
      render(<Input label="Correo electrónico" type="email" />)
      expect(screen.getByRole('textbox')).toHaveAttribute('type', 'email')
    })
  })

  describe('placeholder', () => {
    it('sale dentro del campo vacío', () => {
      render(<Input label="Buscar" placeholder="Ibuprofeno" />)
      expect(screen.getByRole('textbox')).toHaveAttribute('placeholder', 'Ibuprofeno')
    })
  })

  describe('value y onChange', () => {
    it('onChange se llama cada vez que cambia lo escrito', () => {
      const onChange = vi.fn()
      render(<Input label="Nombre" onChange={onChange} />)
      fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Ana' } })
      expect(onChange).toHaveBeenCalledTimes(1)
      expect(onChange.mock.calls[0][0].target.value).toBe('Ana')
    })

    it('con value, el campo enseña lo que decide la pantalla', () => {
      function Controlado() {
        const [valor, setValor] = useState('Ana')
        return <Input label="Nombre" value={valor} onChange={(evento) => setValor(evento.target.value.toUpperCase())} />
      }
      render(<Controlado />)
      const campo = screen.getByRole('textbox')
      expect(campo).toHaveValue('Ana')
      fireEvent.change(campo, { target: { value: 'ana lópez' } })
      expect(campo).toHaveValue('ANA LÓPEZ')
    })
  })

  describe('defaultValue', () => {
    it('es lo escrito al empezar, y luego se puede cambiar', () => {
      render(<Input label="Nombre" defaultValue="Ana" />)
      const campo = screen.getByRole('textbox')
      expect(campo).toHaveValue('Ana')
      fireEvent.change(campo, { target: { value: 'Ana López' } })
      expect(campo).toHaveValue('Ana López')
    })
  })

  describe('disabled (estado)', () => {
    it('no se puede escribir', () => {
      render(<Input label="Nombre" disabled />)
      expect(screen.getByRole('textbox')).toBeDisabled()
    })
  })
})
