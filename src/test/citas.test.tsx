// Lógica de la pantalla de citas. Vive aquí, y no junto a la pantalla, porque
// cada archivo .tsx de src/screens/ sale en el menú de la app.
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Appointments from '../screens/citas'

const dialogo = () => document.querySelector('dialog')!
const enDialogo = (name: string) => within(dialogo()).getByRole('button', { name })
const botonesDeCitas = () => screen.queryAllByRole('button', { name: /^Cancelar cita: / })
const abrir = () =>
  userEvent.click(screen.getByRole('button', { name: 'Cancelar cita: Medicina general, 12 de enero' }))

describe('Pantalla de citas', () => {
  it('cada cita tiene su botón, y su nombre dice cuál cancela', () => {
    render(<Appointments />)
    expect(screen.getByRole('heading', { level: 1, name: 'Mis citas' })).toBeInTheDocument()
    expect(botonesDeCitas()).toHaveLength(3)
  })

  it('al pulsarlo pide confirmar, sin cancelar todavía', async () => {
    render(<Appointments />)
    await abrir()
    expect(dialogo().open).toBe(true)
    expect(dialogo()).toHaveAccessibleDescription(/Medicina general del 12 de enero a las 10:30/)
    expect(screen.getByRole('heading', { name: 'Medicina general' })).toBeInTheDocument()
  })

  it.each(['Mantener cita', 'Cerrar'])('con «%s», la cita se queda', async (name) => {
    render(<Appointments />)
    await abrir()
    await userEvent.click(enDialogo(name))
    expect(dialogo().open).toBe(false)
    expect(botonesDeCitas()).toHaveLength(3)
  })

  it('al confirmar, la cita desaparece, sale el aviso y el foco va al título', async () => {
    render(<Appointments />)
    await abrir()
    await userEvent.click(enDialogo('Cancelar cita'))
    expect(dialogo().open).toBe(false)
    expect(screen.queryByRole('heading', { name: 'Medicina general' })).not.toBeInTheDocument()
    expect(botonesDeCitas()).toHaveLength(2)
    expect(screen.getByRole('status')).toHaveTextContent('Cita cancelada: Medicina general, 12 de enero')
    await waitFor(() => expect(screen.getByRole('heading', { level: 1 })).toHaveFocus())
  })

  it('sin citas, lo dice', async () => {
    render(<Appointments />)
    while (botonesDeCitas().length > 0) {
      await userEvent.click(botonesDeCitas()[0])
      await userEvent.click(enDialogo('Cancelar cita'))
    }
    expect(screen.getByRole('heading', { level: 2, name: 'Sin citas próximas' })).toBeInTheDocument()
  })
})
