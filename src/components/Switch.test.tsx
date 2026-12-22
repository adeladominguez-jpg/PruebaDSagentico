// Lógica de Switch: lo que hace cada prop y cada estado de contracts/switch.json.
// El teclado (Tab, Espacio y el anillo de foco) y la accesibilidad los prueba
// Storybook: la historia Teclado y el panel Accessibility.
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { Switch } from '@/components'

const texto = 'Recordatorios de la medicación'
const nada = () => {}
const pista = () => screen.getByRole('switch', { name: texto })
const bola = () => pista().nextElementSibling

describe('Switch', () => {
  describe('label', () => {
    it('se ve al lado y es su nombre', () => {
      render(<Switch label={texto} checked={false} onChange={nada} />)
      expect(screen.getByText(texto)).toHaveClass('text-switch-text-neutral')
      expect(pista()).toBeInTheDocument()
    })
  })

  describe('checked (estado checked)', () => {
    it('en false, la bola está a la izquierda y el fondo es neutro', () => {
      render(<Switch label={texto} checked={false} onChange={nada} />)
      expect(pista()).not.toBeChecked()
      expect(pista()).toHaveClass('bg-switch-background-neutral', 'border-switch-border-neutral-strong')
      expect(bola()).not.toHaveClass('translate-x-5')
    })

    it('en true, la bola pasa a la derecha y el fondo, al de la marca', () => {
      render(<Switch label={texto} checked onChange={nada} />)
      expect(pista()).toBeChecked()
      expect(pista()).toHaveClass('bg-switch-background-brand', 'border-switch-border-brand')
      expect(pista()).not.toHaveClass('bg-switch-background-neutral')
      expect(bola()).toHaveClass('translate-x-5')
    })

    it('la bola está oculta al lector de pantalla', () => {
      render(<Switch label={texto} checked onChange={nada} />)
      expect(bola()).toHaveAttribute('aria-hidden', 'true')
    })

    it('lo controla la pantalla: si no lo cambia, se queda como estaba', async () => {
      render(<Switch label={texto} checked={false} onChange={nada} />)
      await userEvent.click(pista())
      expect(pista()).not.toBeChecked()
    })
  })

  describe('onChange', () => {
    it.each([
      ['el interruptor', pista],
      ['su texto', () => screen.getByText(texto)],
    ])('al pulsar %s, recibe el valor nuevo una sola vez', async (_, parte) => {
      const onChange = vi.fn((event: { target: { checked: boolean } }) => event.target.checked)
      render(<Switch label={texto} checked={false} onChange={onChange} />)
      await userEvent.click(parte())
      expect(onChange).toHaveBeenCalledTimes(1)
      expect(onChange).toHaveReturnedWith(true)
    })

    it('se activa y se desactiva con el ratón y con Espacio', async () => {
      function Pantalla() {
        const [checked, setChecked] = useState(false)
        return <Switch label={texto} checked={checked} onChange={(event) => setChecked(event.target.checked)} />
      }
      render(<Pantalla />)
      await userEvent.click(pista())
      expect(pista()).toBeChecked()
      await userEvent.keyboard(' ')
      expect(pista()).not.toBeChecked()
    })

    it('Enter no lo cambia', async () => {
      const onChange = vi.fn()
      render(<Switch label={texto} checked={false} onChange={onChange} />)
      pista().focus()
      await userEvent.keyboard('{Enter}')
      expect(onChange).not.toHaveBeenCalled()
    })
  })

  describe('disabled (estado disabled)', () => {
    it('por defecto se puede cambiar', () => {
      render(<Switch label={texto} checked={false} onChange={nada} />)
      expect(pista()).toBeEnabled()
    })

    it('no se puede cambiar ni con el interruptor ni con su texto', async () => {
      const onChange = vi.fn()
      render(<Switch label={texto} checked={false} onChange={onChange} disabled />)
      expect(pista()).toBeDisabled()
      await userEvent.click(pista())
      await userEvent.click(screen.getByText(texto))
      expect(onChange).not.toHaveBeenCalled()
    })

    it('pone la pista, la bola y el texto en gris', () => {
      render(<Switch label={texto} checked onChange={nada} disabled />)
      expect(pista()).toHaveClass(
        'disabled:bg-switch-background-neutral-disabled',
        'disabled:border-switch-border-neutral-strong',
      )
      expect(bola()).toHaveClass('peer-disabled:bg-switch-background-neutral')
      expect(screen.getByText(texto)).toHaveClass('group-has-disabled:text-switch-text-neutral-disabled')
    })
  })

  describe('hover y focus', () => {
    it.each([
      [false, 'enabled:group-hover:bg-switch-background-neutral-hover'],
      [true, 'enabled:group-hover:bg-switch-background-brand-hover'],
    ])('con checked en %s, el hover es %s', (checked, clase) => {
      render(<Switch label={texto} checked={checked} onChange={nada} />)
      expect(pista()).toHaveClass(clase)
    })

    it('el foco lleva los dos anillos', () => {
      render(<Switch label={texto} checked={false} onChange={nada} />)
      expect(pista()).toHaveClass(
        'focus-visible:ring-switch-border-focus',
        'outline-switch-border-focus-inverted',
      )
    })
  })

  describe('className y atributos de HTML', () => {
    it('className se suma al bloque completo sin quitar las suyas', () => {
      render(<Switch label={texto} checked={false} onChange={nada} className="mt-4" />)
      expect(pista().closest('label')).toHaveClass('mt-4', 'inline-flex', 'gap-switch-gap')
      expect(pista()).not.toHaveClass('mt-4')
    })

    it('los demás atributos llegan al interruptor', () => {
      render(<Switch label={texto} checked={false} onChange={nada} id="recordatorios" />)
      expect(pista()).toHaveAttribute('id', 'recordatorios')
    })
  })
})
