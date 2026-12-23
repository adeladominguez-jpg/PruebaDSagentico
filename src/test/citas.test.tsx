// Lógica de la pantalla de citas: cancelar una cita pide confirmación y solo
// cambia esa cita. El test está aquí, y no en src/screens/, porque la app toma
// cada .tsx de esa carpeta como una pantalla del menú.
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import Appointments from '../screens/citas'

const dialogo = () => document.querySelector('dialog')!
const botonesDeCita = () =>
  screen.getAllByRole('button', { name: 'Cancelar cita' }).filter((boton) => !dialogo().contains(boton))

describe('Pantalla de citas', () => {
  beforeEach(async () => {
    render(<Appointments />)
    await userEvent.click(botonesDeCita()[1])
  })

  it('al pulsar «Cancelar cita», pregunta antes y dice qué cita es', () => {
    expect(dialogo().open).toBe(true)
    expect(dialogo()).toHaveAccessibleDescription(/Dermatología del 21 de enero a las 16:15/)
    expect(screen.queryByText('Cancelada')).not.toBeInTheDocument()
  })

  it.each(['Mantener cita', 'Cerrar'])('con «%s», no cancela nada', async (name) => {
    await userEvent.click(within(dialogo()).getByRole('button', { name }))
    expect(dialogo().open).toBe(false)
    expect(botonesDeCita()).toHaveLength(3)
    expect(screen.queryByText('Cancelada')).not.toBeInTheDocument()
  })

  it('al confirmar, cancela solo esa cita y lo avisa', async () => {
    await userEvent.click(within(dialogo()).getByRole('button', { name: 'Cancelar cita' }))
    expect(dialogo().open).toBe(false)
    expect(screen.getAllByText('Cancelada')).toHaveLength(1)
    expect(screen.getAllByText('Confirmada')).toHaveLength(2)
    expect(botonesDeCita()).toHaveLength(2)
    expect(screen.getByRole('status')).toHaveTextContent('Cita cancelada')
  })
})
