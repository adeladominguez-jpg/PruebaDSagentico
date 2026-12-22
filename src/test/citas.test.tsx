// Lógica de la pantalla de citas. Está aquí y no junto a la pantalla porque
// src/App.tsx pone en el menú todos los archivos .tsx de src/screens/.
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Appointments from '../screens/citas'

const dialogo = () => document.querySelector('dialog')!
const botonesCancelar = () =>
  within(screen.queryByRole('list') ?? document.createElement('ul')).queryAllByRole('button', {
    name: 'Cancelar cita',
  })

describe('Pantalla de citas', () => {
  it('pulsar «Cancelar cita» pide confirmación y dice qué cita es, sin cancelarla', async () => {
    render(<Appointments />)
    await userEvent.click(botonesCancelar()[1])
    expect(dialogo().open).toBe(true)
    expect(dialogo()).toHaveAccessibleDescription(/^Dentista, 21 de enero/)
    expect(botonesCancelar()).toHaveLength(3)
  })

  it('«Mantener cita» cierra el diálogo y deja todas las citas', async () => {
    render(<Appointments />)
    await userEvent.click(botonesCancelar()[0])
    await userEvent.click(within(dialogo()).getByRole('button', { name: 'Mantener cita' }))
    expect(dialogo().open).toBe(false)
    expect(botonesCancelar()).toHaveLength(3)
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
  })

  it('al confirmar, quita solo esa cita, avisa y lleva el foco al título', async () => {
    render(<Appointments />)
    await userEvent.click(botonesCancelar()[1])
    await userEvent.click(within(dialogo()).getByRole('button', { name: 'Cancelar cita' }))
    expect(dialogo().open).toBe(false)
    expect(screen.queryByRole('heading', { name: 'Dentista' })).not.toBeInTheDocument()
    expect(botonesCancelar()).toHaveLength(2)
    expect(screen.getByRole('status')).toHaveTextContent('Cita cancelada')
    expect(screen.getByRole('heading', { level: 1 })).toHaveFocus()
  })

  it('sin citas, lo dice', async () => {
    render(<Appointments />)
    while (botonesCancelar().length > 0) {
      await userEvent.click(botonesCancelar()[0])
      await userEvent.click(within(dialogo()).getByRole('button', { name: 'Cancelar cita' }))
    }
    expect(screen.getByRole('heading', { name: 'Sin citas pendientes' })).toBeInTheDocument()
  })
})
