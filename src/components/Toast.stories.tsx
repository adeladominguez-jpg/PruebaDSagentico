import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconCalendarCheck } from '@tabler/icons-react'
import { useState } from 'react'
import { expect, fn, userEvent, waitFor } from 'storybook/test'
import { recorrerConTab } from '../stories/teclado'
import { Button } from './Button'
import { Toast } from './Toast'

const meta = {
  title: 'Componentes/Toast',
  component: Toast,
  tags: ['autodocs'],
  args: {
    open: true,
    variant: 'secondary',
    children: 'Cita guardada',
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['secondary', 'info', 'success', 'warning', 'error'] },
    iconStart: { control: false },
    onClose: { control: false },
  },
  decorators: [
    // El aviso sale abajo de la pantalla. Aquí, abajo de este recuadro:
    // transform-gpu hace que el recuadro haga de pantalla para el aviso.
    (Story) => (
      <div className="relative h-32 transform-gpu">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Toast>

export default meta
type Story = StoryObj<typeof meta>

// Variantes

export const Secundaria: Story = {
  args: { iconStart: IconCalendarCheck },
}

export const Info: Story = {
  args: { variant: 'info', children: 'Mañana tienes cita con la doctora Ruiz a las 10:00.' },
}

export const Exito: Story = {
  name: 'Éxito',
  args: { variant: 'success', children: 'Análisis enviados a tu médica.' },
}

export const Aviso: Story = {
  args: { variant: 'warning', children: 'Te quedan 2 comprimidos de ibuprofeno.' },
}

export const VarianteError: Story = {
  name: 'Error',
  args: { variant: 'error', children: 'No se ha podido guardar la nota. Inténtalo de nuevo.' },
}

export const ConBotonCerrar: Story = {
  name: 'Con botón Cerrar',
  args: { iconStart: IconCalendarCheck, onClose: fn() },
}

// Abrir y cerrar

// Como en una pantalla: el Toast está siempre puesto, y la pantalla lo abre
// con open al guardar y lo cierra con onClose.
function Demo(args: Meta<typeof Toast>['args']) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button onClick={() => setOpen(true)}>Guardar cita</Button>
      <Toast {...args} open={open} onClose={() => setOpen(false)}>
        Cita guardada
      </Toast>
    </>
  )
}

export const AbrirYCerrar: Story = {
  name: 'Abrir y cerrar',
  args: { open: false, iconStart: IconCalendarCheck },
  render: (args) => <Demo {...args} />,
}

// Teclado

// Prueba de la regla 2 de docs/accesibilidad.md. El resultado se ve en la
// pestaña Interactions. No sale en la página de documentación, porque allí
// hay más historias y Tab pasaría también por ellas.
export const Teclado: Story = {
  tags: ['!autodocs'],
  args: { open: false, iconStart: IconCalendarCheck },
  render: (args) => <Demo {...args} />,
  play: async (contexto) => {
    const { canvas, step } = contexto
    const guardar = canvas.getByRole('button', { name: 'Guardar cita' })

    await step('Enter en «Guardar cita» abre el aviso, y el lector de pantalla lo dice', async () => {
      guardar.focus()
      await userEvent.keyboard('{Enter}')
      await waitFor(() => expect(canvas.getByRole('status')).toHaveTextContent('Cita guardada'))
    })

    // Con el aviso abierto, Tab pasa por «Guardar cita» y por «Cerrar».
    await recorrerConTab(contexto, [guardar, canvas.getByRole('button', { name: 'Cerrar' })])

    await step('Enter en «Cerrar» cierra el aviso', async () => {
      canvas.getByRole('button', { name: 'Cerrar' }).focus()
      await userEvent.keyboard('{Enter}')
      await waitFor(() => expect(canvas.getByRole('status')).toBeEmptyDOMElement())
    })
  },
}
