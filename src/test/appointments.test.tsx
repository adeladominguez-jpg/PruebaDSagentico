// Lógica de la pantalla de citas (src/screens/appointments.tsx). El test va aquí
// y no en src/screens/, porque la app abre como pantalla cada archivo de esa carpeta.
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Appointments from '../screens/appointments'

const cita = 'Cancelar cita: Revisión general'

describe('Pantalla de citas', () => {
  it('pide confirmación antes de cancelar', async () => {
    render(<Appointments />)
    await userEvent.click(screen.getByRole('button', { name: cita }))
    expect(screen.getByRole('dialog')).toHaveAccessibleDescription(/12 de enero a las 10:30 con la doctora Ruiz/)
    expect(screen.getByRole('heading', { name: 'Revisión general' })).toBeInTheDocument()
  })

  it('con «Mantener cita», la cita sigue en la lista', async () => {
    render(<Appointments />)
    await userEvent.click(screen.getByRole('button', { name: cita }))
    await userEvent.click(screen.getByRole('button', { name: 'Mantener cita' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: cita })).toBeInTheDocument()
    expect(screen.queryByText('Cita cancelada')).not.toBeInTheDocument()
  })

  it('al confirmar, quita solo esa cita y lo avisa; sin citas, lo dice', async () => {
    render(<Appointments />)
    for (const title of ['Revisión general', 'Análisis de sangre', 'Fisioterapia']) {
      await userEvent.click(screen.getByRole('button', { name: `Cancelar cita: ${title}` }))
      await userEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Cancelar cita' }))
      expect(screen.queryByRole('heading', { name: title })).not.toBeInTheDocument()
      expect(screen.getByRole('status')).toHaveTextContent('Cita cancelada')
      if (title !== 'Fisioterapia') expect(screen.getByRole('heading', { name: 'Fisioterapia' })).toBeInTheDocument()
    }
    expect(screen.getByRole('heading', { name: 'No tienes citas' })).toBeInTheDocument()
  })
})
