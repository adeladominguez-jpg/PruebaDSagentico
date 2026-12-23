import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import Citas from './citas'

test('pide confirmación antes de cancelar, y «Mantener cita» no la quita', async () => {
  const user = userEvent.setup()
  render(<Citas />)

  await user.click(screen.getByRole('button', { name: 'Cancelar cita: Dentista' }))
  const dialog = screen.getByRole('dialog', { name: '¿Cancelar la cita?' })
  expect(dialog).toHaveAccessibleDescription(/Dentista del 12 de enero/)

  await user.click(within(dialog).getByRole('button', { name: 'Mantener cita' }))
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'Dentista' })).toBeInTheDocument()
  expect(screen.getByRole('status')).toBeEmptyDOMElement()
})

test('al confirmar, quita solo esa cita, avisa y no pierde el foco', async () => {
  const user = userEvent.setup()
  render(<Citas />)

  for (const title of ['Dentista', 'Revisión de la vista', 'Medicina general']) {
    await user.click(screen.getByRole('button', { name: `Cancelar cita: ${title}` }))
    await user.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Cancelar cita' }))

    expect(screen.queryByRole('heading', { name: title })).not.toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('Cita cancelada')
    const next = screen.queryAllByRole('button', { name: /^Cancelar cita: / })[0]
    expect(next ?? screen.getByRole('heading', { name: 'Citas' })).toHaveFocus()
  }

  expect(screen.getByText('No tienes citas próximas.')).toBeInTheDocument()
})
