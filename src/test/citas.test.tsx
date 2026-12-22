// Lógica de la pantalla de citas (src/screens/citas.tsx). El test vive aquí y no
// en src/screens/ porque la app convierte en pantalla cada .tsx de esa carpeta.
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Appointments from '../screens/citas'

const cancelButtons = () => screen.getAllByRole('button', { name: 'Cancelar cita' })

describe('Pantalla de citas', () => {
  it('pregunta antes de cancelar, y «Mantener cita» no cancela nada', async () => {
    render(<Appointments />)
    await userEvent.click(cancelButtons()[0])
    const dialog = screen.getByRole('dialog', { name: '¿Cancelar la cita?' })
    expect(dialog).toHaveAccessibleDescription(/Medicina general, 12 de enero/)

    await userEvent.click(within(dialog).getByRole('button', { name: 'Mantener cita' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.queryByText('Cancelada')).not.toBeInTheDocument()
    expect(cancelButtons()).toHaveLength(3)
  })

  it('al confirmar, cancela solo esa cita, lo cuenta y lleva el foco al título', async () => {
    render(<Appointments />)
    await userEvent.click(cancelButtons()[1])
    const dialog = screen.getByRole('dialog')
    await userEvent.click(within(dialog).getByRole('button', { name: 'Cancelar cita' }))

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getAllByText('Cancelada')).toHaveLength(1)
    expect(cancelButtons()).toHaveLength(2)
    expect(screen.getByRole('status')).toHaveTextContent('Cita cancelada')
    expect(screen.getByRole('heading', { level: 1 })).toHaveFocus()
  })
})
