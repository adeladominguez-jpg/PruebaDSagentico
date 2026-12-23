// Lógica de la pantalla de citas (src/screens/citas.tsx): cancelar una cita pide
// confirmación y solo quita esa. El test está aquí y no junto a la pantalla
// porque src/App.tsx pone en el menú todo lo que hay en src/screens/.
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Appointments from '../screens/citas'

const lista = () => screen.getByRole('list')
const citas = () => within(lista()).getAllByRole('listitem')
const pedirCancelar = () =>
  userEvent.click(within(citas()[0]).getByRole('button', { name: 'Cancelar cita' }))
const enDialogo = (name: string) => within(screen.getByRole('dialog')).getByRole('button', { name })

describe('Pantalla de citas', () => {
  it('tiene un h1 y un h2 por cita, y el diálogo empieza cerrado', () => {
    render(<Appointments />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Citas')
    expect(within(lista()).getAllByRole('heading', { level: 2 })).toHaveLength(3)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('«Cancelar cita» pide confirmación y dice de qué cita se trata', async () => {
    render(<Appointments />)
    await pedirCancelar()
    expect(screen.getByRole('dialog', { name: '¿Cancelar la cita?' })).toHaveAccessibleDescription(
      /Medicina general, 12 de enero a las 10:30, con la doctora Ruiz/,
    )
    expect(citas()).toHaveLength(3)
  })

  it.each(['Mantener cita', 'Cerrar'])('«%s» cierra el diálogo sin cancelar nada', async (name) => {
    render(<Appointments />)
    await pedirCancelar()
    await userEvent.click(enDialogo(name))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(citas()).toHaveLength(3)
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
  })

  it('al confirmar, quita solo esa cita y lo avisa', async () => {
    render(<Appointments />)
    await pedirCancelar()
    await userEvent.click(enDialogo('Cancelar cita'))
    expect(citas()).toHaveLength(2)
    expect(screen.queryByText('Medicina general')).not.toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('Cita cancelada')
  })

  it('al cancelar la última, dice que no hay citas', async () => {
    render(<Appointments />)
    for (let i = 0; i < 3; i++) {
      await pedirCancelar()
      await userEvent.click(enDialogo('Cancelar cita'))
    }
    expect(screen.getByRole('heading', { level: 2, name: 'No tienes citas' })).toBeInTheDocument()
  })
})
