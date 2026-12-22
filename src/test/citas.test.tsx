// Lógica de la pantalla de citas: cancelar una cita pide confirmación antes.
// El test está aquí y no en src/screens/, porque cada archivo de esa carpeta
// sale en el menú de la app como una pantalla.
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Citas from '../screens/citas'

const dialogo = () => document.querySelector('dialog')!

describe('Citas', () => {
  it('no cancela la cita hasta que se confirma en el diálogo', async () => {
    render(<Citas />)
    await userEvent.click(screen.getByRole('button', { name: 'Cancelar cita: Dentista' }))
    expect(dialogo().open).toBe(true)
    expect(dialogo()).toHaveTextContent('20 de enero a las 17:00 con el doctor Vidal')

    await userEvent.click(within(dialogo()).getByRole('button', { name: 'Mantener cita' }))
    expect(dialogo().open).toBe(false)
    expect(screen.getAllByText('Confirmada')).toHaveLength(2)
  })

  it('al confirmar, cancela solo la cita elegida y avisa', async () => {
    render(<Citas />)
    await userEvent.click(screen.getByRole('button', { name: 'Cancelar cita: Dentista' }))
    await userEvent.click(within(dialogo()).getByRole('button', { name: 'Cancelar cita' }))

    expect(dialogo().open).toBe(false)
    expect(screen.getByRole('status')).toHaveTextContent('Cita cancelada')
    expect(screen.getByText('Cancelada')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Cancelar cita: Dentista' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Cancelar cita: Medicina general' })).toBeInTheDocument()
  })
})
