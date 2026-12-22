import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { useArgs } from 'storybook/preview-api'
import { expect, fn, userEvent } from 'storybook/test'
import { Switch, type SwitchProps } from '@/components'
import { recorrerConTab } from '../stories/teclado'

const meta = {
  title: 'Componentes/Switch',
  component: Switch,
  tags: ['autodocs'],
  args: {
    label: 'Recordatorios de la medicación',
    checked: false,
    disabled: false,
    onChange: fn(),
  },
  argTypes: {
    label: { control: 'text' },
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  // Hace de pantalla: al pulsarlo cambia checked, también en el panel Controls.
  render: function Pantalla(args) {
    const [, cambiarArgs] = useArgs<SwitchProps>()
    return (
      <Switch
        {...args}
        onChange={(event) => {
          args.onChange(event)
          cambiarArgs({ checked: event.target.checked })
        }}
      />
    )
  },
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

export const Principal: Story = {}

export const Activado: Story = {
  args: { checked: true },
}

// Con disabled. No se llama «Desactivado», como en los demás componentes,
// porque aquí eso es que la opción está apagada.
export const NoSePuedeCambiar: Story = {
  name: 'No se puede cambiar',
  args: { disabled: true },
  render: (args) => (
    <div className="flex flex-col items-start gap-space-lg">
      <Switch {...args} checked={false} />
      <Switch {...args} label="Avisos de citas" checked />
    </div>
  ),
}

export const TextoLargo: Story = {
  name: 'Texto largo',
  args: { label: 'Avisos de citas, análisis pendientes y cambios en la medicación', checked: true },
  decorators: [
    (Story) => (
      <div className="w-72">
        <Story />
      </div>
    ),
  ],
}

// Teclado

// Guarda si está activado, como haría una pantalla.
function SwitchConEstado({ checked: inicial, onChange, ...props }: SwitchProps) {
  const [checked, setChecked] = useState(inicial)
  return (
    <Switch
      {...props}
      checked={checked}
      onChange={(event) => {
        onChange(event)
        setChecked(event.target.checked)
      }}
    />
  )
}

// Prueba de la regla 2 de docs/accesibilidad.md. El resultado se ve en la
// pestaña Interactions. No sale en la página de documentación, porque allí
// hay más historias y Tab pasaría también por ellas.
export const Teclado: Story = {
  tags: ['!autodocs'],
  render: (args) => (
    <div className="flex flex-col items-start gap-space-lg">
      <SwitchConEstado {...args} />
      <SwitchConEstado {...args} label="Avisos de citas" checked />
      <SwitchConEstado {...args} label="Avisos de análisis" disabled />
    </div>
  ),
  play: async (contexto) => {
    const { canvas, step, args } = contexto
    const interruptor = (nombre: string) => canvas.getByRole('switch', { name: nombre })

    // El que lleva disabled no está en la lista: Tab se lo salta.
    await recorrerConTab(contexto, ['Recordatorios de la medicación', 'Avisos de citas'].map(interruptor))

    await step('Espacio lo activa y lo desactiva, como un clic', async () => {
      const recordatorios = interruptor('Recordatorios de la medicación')
      recordatorios.focus()
      await userEvent.keyboard(' ')
      await expect(recordatorios).toBeChecked()
      await userEvent.keyboard(' ')
      await expect(recordatorios).not.toBeChecked()
      await expect(args.onChange).toHaveBeenCalledTimes(2)
    })
  },
}
