// Lógica de la pantalla de citas: cancelar una cita, después de confirmarlo.
// Está aquí y no junto a la pantalla porque la app convierte cada archivo .tsx
// de src/screens/ en una página de su menú.
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Appointments from '../screens/citas.tsx'

const citas = () => screen.queryAllByRole('listitem')
const dialogo = () => document.querySelector('dialog')!
const pedirCancelar = () =>
  userEvent.click(within(citas()[0]).getByRole('button', { name: 'Cancelar cita: Medicina general, 12 de enero' }))

describe('Pantalla de citas', () => {
  it('los encabezados van en orden: un h1 y un h2 por cita', () => {
    render(<Appointments />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Mis citas')
    expect(within(screen.getByRole('list')).getAllByRole('heading', { level: 2 })).toHaveLength(3)
  })

  it('«Cancelar cita» pide confirmación y dice qué cita es, sin quitarla todavía', async () => {
    render(<Appointments />)
    await pedirCancelar()
    expect(dialogo().open).toBe(true)
    expect(dialogo()).toHaveAccessibleDescription(/Medicina general del 12 de enero a las 10:30/)
    expect(citas()).toHaveLength(3)
  })

  it.each(['Mantener cita', 'Cerrar'])('«%s» cierra el diálogo y no quita la cita', async (name) => {
    render(<Appointments />)
    await pedirCancelar()
    await userEvent.click(within(dialogo()).getByRole('button', { name }))
    expect(dialogo().open).toBe(false)
    expect(citas()).toHaveLength(3)
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
  })

  it('al confirmar, quita solo esa cita y lo cuenta en un aviso', async () => {
    render(<Appointments />)
    await pedirCancelar()
    await userEvent.click(within(dialogo()).getByRole('button', { name: 'Cancelar cita' }))
    expect(dialogo().open).toBe(false)
    expect(citas()).toHaveLength(2)
    expect(screen.queryByText('Medicina general')).not.toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('Cita cancelada')
  })

  it('sin citas, lo dice', async () => {
    render(<Appointments />)
    for (let quedan = 3; quedan > 0; quedan--) {
      await userEvent.click(within(citas()[0]).getByRole('button'))
      await userEvent.click(within(dialogo()).getByRole('button', { name: 'Cancelar cita' }))
    }
    expect(screen.getByText('No tienes ninguna cita pendiente.')).toBeInTheDocument()
  })
})
