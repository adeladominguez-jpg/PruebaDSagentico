// Lógica de la pantalla de citas (src/screens/citas.tsx). No está junto a la
// pantalla porque la app convierte en página cada .tsx de src/screens/.
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Appointments from '../screens/citas'

const dialogo = () => within(screen.getByRole('dialog'))
const abrir = (cita: string) =>
  userEvent.click(screen.getByRole('button', { name: `Cancelar cita: ${cita}` }))

describe('Pantalla de citas', () => {
  it('pide confirmación antes de cancelar, y dice qué cita es', async () => {
    render(<Appointments />)
    await abrir('Dentista')
    expect(screen.getByRole('dialog')).toHaveAccessibleDescription(/doctor Vidal del 21 de enero/)
    expect(screen.getByRole('heading', { name: 'Dentista' })).toBeInTheDocument()
  })

  it('con «Mantener cita», la cita sigue en la lista', async () => {
    render(<Appointments />)
    await abrir('Dentista')
    await userEvent.click(dialogo().getByRole('button', { name: 'Mantener cita' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Dentista' })).toBeInTheDocument()
  })

  it('al confirmar, quita solo esa cita, avisa y pasa el foco a la siguiente', async () => {
    render(<Appointments />)
    await abrir('Dentista')
    await userEvent.click(dialogo().getByRole('button', { name: 'Cancelar cita' }))
    expect(screen.queryByRole('heading', { name: 'Dentista' })).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Medicina general' })).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('Cita cancelada')
    expect(screen.getByRole('button', { name: 'Cancelar cita: Revisión de la vista' })).toHaveFocus()
  })

  it('sin citas, lo dice', async () => {
    render(<Appointments />)
    for (const cita of ['Medicina general', 'Dentista', 'Revisión de la vista']) {
      await abrir(cita)
      await userEvent.click(dialogo().getByRole('button', { name: 'Cancelar cita' }))
    }
    expect(screen.getByText('No tienes próximas citas.')).toBeInTheDocument()
  })
})
