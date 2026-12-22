// Lógica de la pantalla de citas (src/screens/citas.tsx): cancelar una cita
// pide confirmación, y solo se cancela la elegida. Va aquí y no en src/screens/
// porque cada .tsx de esa carpeta sale en el menú de la app como una pantalla.
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Appointments from '../screens/citas'

const cancelButtons = () => screen.queryAllByRole('button', { name: 'Cancelar cita' })

describe('Pantalla de citas', () => {
  it('los encabezados van en orden: h1 y un h2 por cita', () => {
    render(<Appointments />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Mis citas')
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(2)
  })

  it('«Cancelar cita» no cancela todavía: abre el diálogo con los datos de esa cita', async () => {
    render(<Appointments />)
    await userEvent.click(cancelButtons()[1])
    expect(screen.getByRole('dialog', { name: '¿Cancelar la cita?' })).toHaveAccessibleDescription(
      /Análisis de sangre del 19 de enero/,
    )
    expect(screen.queryByText('Cancelada')).not.toBeInTheDocument()
  })

  it.each(['Conservar cita', 'Cerrar'])('«%s» cierra el diálogo sin cancelar nada', async (name) => {
    render(<Appointments />)
    await userEvent.click(cancelButtons()[0])
    await userEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.queryByText('Cancelada')).not.toBeInTheDocument()
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
  })

  it('al confirmar, cancela solo esa cita y sale el aviso', async () => {
    render(<Appointments />)
    await userEvent.click(cancelButtons()[0])
    await userEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Cancelar cita' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getAllByText('Cancelada')).toHaveLength(1)
    expect(cancelButtons()).toHaveLength(1)
    expect(screen.getByRole('status')).toHaveTextContent('Cita cancelada')
  })
})
