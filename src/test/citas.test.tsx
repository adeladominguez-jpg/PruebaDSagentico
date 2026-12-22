// Lógica de la pantalla de citas (src/screens/citas.tsx). El test está aquí y no
// junto a la pantalla porque la app abre como página todo lo que hay en src/screens/.
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Appointments from '../screens/citas.tsx'

const abrirDialogo = async (cita: string) => {
  await userEvent.click(screen.getByRole('button', { name: `Cancelar cita de ${cita}` }))
  return screen.getByRole('dialog', { name: '¿Cancelar la cita?' })
}

describe('Pantalla de citas', () => {
  it('pide confirmar antes de cancelar, y dice qué cita es', async () => {
    render(<Appointments />)
    const dialogo = await abrirDialogo('Dermatología')
    expect(dialogo).toHaveAccessibleDescription(/Dermatología del 3 de febrero a las 17:15/)
    expect(screen.getByRole('heading', { name: 'Dermatología' })).toBeInTheDocument()
  })

  it('con «Mantener cita», no se cancela nada', async () => {
    render(<Appointments />)
    const dialogo = await abrirDialogo('Dermatología')
    await userEvent.click(within(dialogo).getByRole('button', { name: 'Mantener cita' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Dermatología' })).toBeInTheDocument()
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
  })

  it('al confirmar, quita solo esa cita, avisa y lleva el foco al título', async () => {
    render(<Appointments />)
    const dialogo = await abrirDialogo('Dermatología')
    await userEvent.click(within(dialogo).getByRole('button', { name: 'Cancelar cita' }))
    expect(screen.queryByRole('heading', { name: 'Dermatología' })).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Medicina general' })).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('Cita cancelada')
    expect(screen.getByRole('heading', { level: 1 })).toHaveFocus()
  })

  it('sin citas, lo dice', async () => {
    render(<Appointments />)
    for (const cita of ['Dermatología', 'Medicina general']) {
      const dialogo = await abrirDialogo(cita)
      await userEvent.click(within(dialogo).getByRole('button', { name: 'Cancelar cita' }))
    }
    expect(screen.getByText('No tienes ninguna cita pendiente.')).toBeInTheDocument()
  })
})
