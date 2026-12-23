// Lógica de la pantalla de citas: cancelar pide confirmación y solo cambia la
// cita elegida. El test vive aquí y no en src/screens/, porque la app convierte
// en pantalla cada archivo .tsx de esa carpeta.
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Appointments from '../screens/citas'

const dialog = () => document.querySelector('dialog')!
const cardButtons = () =>
  screen.getAllByRole('button', { name: 'Cancelar cita' }).filter((button) => !dialog().contains(button))

describe('Pantalla de citas', () => {
  it('tiene un h1 y cada cita es un h2 con su botón', () => {
    render(<Appointments />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Citas')
    expect(screen.getByRole('heading', { level: 2, name: 'Revisión dental' })).toBeInTheDocument()
    expect(screen.getAllByText('Cancelar cita').filter((button) => !dialog().contains(button))).toHaveLength(3)
  })

  it('pide confirmación con los datos de la cita elegida, y «Mantener cita» no la cancela', async () => {
    render(<Appointments />)
    await userEvent.click(cardButtons()[1])
    expect(dialog().open).toBe(true)
    expect(dialog()).toHaveAccessibleDescription(/21 de enero a las 17:00 con el doctor Vidal/)

    await userEvent.click(within(dialog()).getByRole('button', { name: 'Mantener cita' }))
    expect(dialog().open).toBe(false)
    expect(cardButtons()).toHaveLength(3)
    expect(screen.queryByText('Cancelada')).not.toBeInTheDocument()
  })

  it('cerrar el diálogo con Esc tampoco la cancela', async () => {
    render(<Appointments />)
    await userEvent.click(cardButtons()[0])
    // Lo que hace el navegador al pulsar Esc.
    dialog().close()
    await waitFor(() => expect(cardButtons()).toHaveLength(3))
    expect(screen.queryByText('Cancelada')).not.toBeInTheDocument()
  })

  it('al confirmar, solo cambia esa cita y sale el aviso', async () => {
    render(<Appointments />)
    await userEvent.click(cardButtons()[1])
    await userEvent.click(within(dialog()).getByRole('button', { name: 'Cancelar cita' }))
    expect(dialog().open).toBe(false)
    expect(cardButtons()).toHaveLength(2)
    expect(screen.getAllByText('Cancelada')).toHaveLength(1)
    expect(screen.getByRole('status')).toHaveTextContent('Cita cancelada')
  })
})
