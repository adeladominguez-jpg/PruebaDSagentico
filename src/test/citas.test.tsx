// Lógica de la pantalla de citas (src/screens/citas.tsx). No está junto a la
// pantalla porque la app pone en su menú cada archivo .tsx de src/screens/.
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Appointments from '../screens/citas'

const dialogo = () => document.querySelector('dialog')!
const tarjetas = () => screen.queryAllByRole('heading', { level: 2 }).map((titulo) => titulo.textContent)
const botonesCancelar = () => screen.getAllByRole('button', { name: 'Cancelar cita' })

describe('Pantalla de citas', () => {
  it('enseña un h1 y cada cita con un h2 y su botón', () => {
    render(<Appointments />)
    expect(screen.getByRole('heading', { level: 1, name: 'Mis citas' })).toBeInTheDocument()
    expect(tarjetas()).toEqual(['Medicina general', 'Análisis de sangre', 'Dermatología'])
    expect(botonesCancelar()).toHaveLength(3)
  })

  it('antes de cancelar pide confirmación, y dice qué cita es', async () => {
    render(<Appointments />)
    await userEvent.click(botonesCancelar()[1])
    expect(dialogo().open).toBe(true)
    expect(dialogo()).toHaveAccessibleDescription(/Análisis de sangre: 19 de enero/)
  })

  it.each(['Mantener cita', 'Cerrar'])('con «%s», la cita se queda', async (nombre) => {
    render(<Appointments />)
    await userEvent.click(botonesCancelar()[0])
    await userEvent.click(within(dialogo()).getByRole('button', { name: nombre }))
    expect(dialogo().open).toBe(false)
    expect(tarjetas()).toHaveLength(3)
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
  })

  it('al confirmar con el teclado, quita solo esa cita, lo avisa y lleva el foco a la primera que queda', async () => {
    render(<Appointments />)
    botonesCancelar()[0].focus()
    await userEvent.keyboard('{Enter}')
    within(dialogo()).getByRole('button', { name: 'Cancelar cita' }).focus()
    await userEvent.keyboard('{Enter}')
    expect(dialogo().open).toBe(false)
    expect(tarjetas()).toEqual(['Análisis de sangre', 'Dermatología'])
    expect(screen.getByRole('status')).toHaveTextContent('Cita cancelada')
    expect(botonesCancelar()[0]).toHaveFocus()
  })

  it('sin citas, lo dice', async () => {
    render(<Appointments />)
    for (let quedan = 3; quedan > 0; quedan--) {
      await userEvent.click(botonesCancelar()[0])
      await userEvent.click(within(dialogo()).getByRole('button', { name: 'Cancelar cita' }))
    }
    expect(screen.getByText('No tienes ninguna cita pendiente.')).toBeInTheDocument()
  })
})
