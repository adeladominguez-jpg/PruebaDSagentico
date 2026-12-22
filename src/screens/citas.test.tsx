// Lógica de la pantalla de citas: cancelar pide confirmación y solo afecta a la cita elegida.
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Appointments from './citas'

const cancelButtons = () => screen.getAllByRole('button', { name: /^Cancelar cita: / })
const openDialog = () => userEvent.click(screen.getByRole('button', { name: /^Cancelar cita: Dermatología/ }))

describe('Pantalla de citas', () => {
  it('pide confirmación y dice qué cita se va a cancelar', async () => {
    render(<Appointments />)
    await openDialog()
    expect(screen.getByRole('dialog', { name: '¿Cancelar la cita?' })).toHaveAccessibleDescription(/Dermatología/)
    expect(screen.queryByText('Cancelada')).not.toBeInTheDocument()
  })

  it('«Conservar cita» cierra el diálogo sin cancelar nada', async () => {
    render(<Appointments />)
    const total = cancelButtons().length
    await openDialog()
    await userEvent.click(screen.getByRole('button', { name: 'Conservar cita' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(cancelButtons()).toHaveLength(total)
  })

  it('al confirmar, cancela solo esa cita, avisa y lleva el foco al título', async () => {
    render(<Appointments />)
    const total = cancelButtons().length
    await openDialog()
    await userEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Cancelar cita' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getAllByText('Cancelada')).toHaveLength(1)
    expect(cancelButtons()).toHaveLength(total - 1)
    expect(screen.getByRole('status')).toHaveTextContent('Cita de Dermatología cancelada')
    expect(screen.getByRole('heading', { level: 1 })).toHaveFocus()
  })
})
