import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import Appointments from '../screens/citas'

// Este test no está en src/screens/ porque la app toma cada archivo .tsx de
// esa carpeta como una pantalla.

const cancelButtons = () => screen.queryAllByRole('button', { name: 'Cancelar cita' })

test('«Mantener cita» cierra el diálogo y no cancela nada', async () => {
  const user = userEvent.setup()
  render(<Appointments />)

  await user.click(cancelButtons()[0])
  await user.click(screen.getByRole('button', { name: 'Mantener cita' }))

  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  expect(screen.getAllByRole('listitem')).toHaveLength(3)
  expect(screen.getByRole('status')).toBeEmptyDOMElement()
})

test('al confirmar, quita solo la cita elegida, avisa y no pierde el foco', async () => {
  const user = userEvent.setup()
  render(<Appointments />)

  await user.click(cancelButtons()[1])
  const dialog = screen.getByRole('dialog', { name: '¿Cancelar la cita?' })
  expect(dialog).toHaveTextContent('21 de enero a las 17:00 con el doctor Vidal')
  await user.click(within(dialog).getByRole('button', { name: 'Cancelar cita' }))

  expect(screen.queryByRole('heading', { name: 'Limpieza dental' })).not.toBeInTheDocument()
  expect(screen.getAllByRole('listitem')).toHaveLength(2)
  expect(screen.getByRole('status')).toHaveTextContent('Cita cancelada')
  expect(cancelButtons()[0]).toHaveFocus()
})

test('sin citas, la pantalla lo dice', async () => {
  const user = userEvent.setup()
  render(<Appointments />)

  for (let i = 0; i < 3; i++) {
    await user.click(cancelButtons()[0])
    await user.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Cancelar cita' }))
  }

  expect(screen.getByRole('heading', { level: 2, name: 'Sin citas próximas' })).toBeInTheDocument()
})
