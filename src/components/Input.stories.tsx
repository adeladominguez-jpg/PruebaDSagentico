import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'
import { IconMail, IconPill, IconSearch } from '@tabler/icons-react'
import { expect, userEvent } from 'storybook/test'
import { Input } from '@/components'
import { recorrerConTab } from '../stories/teclado'

// Iconos que se pueden elegir desde el panel de controles.
const icons = { Ninguno: undefined, IconSearch, IconMail, IconPill }

// Limita el ancho del campo. Lleva su tipo (Decorator) para que TypeScript
// entienda bien los props de Input, que tiene dos formas: con error y sin él.
const conAnchoLimitado: Decorator = (Story) => (
  <div className="max-w-sm">
    <Story />
  </div>
)

const meta = {
  title: 'Componentes/Input',
  component: Input,
  tags: ['autodocs'],
  args: {
    label: 'Nombre',
    placeholder: 'Escribe tu nombre',
    size: 'md',
    hideLabel: false,
    disabled: false,
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    iconStart: { control: 'select', options: Object.keys(icons), mapping: icons },
  },
  decorators: [conAnchoLimitado],
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Normal: Story = {}

export const ConAyuda: Story = {
  name: 'Con ayuda',
  args: {
    label: 'Correo',
    type: 'email',
    placeholder: 'tu@correo.com',
    hint: 'Te enviaremos los recordatorios aquí.',
  },
}

export const ConIcono: Story = {
  name: 'Con icono',
  args: { label: 'Buscar', iconStart: IconSearch, placeholder: 'Medicamento, cita…' },
}

export const ConError: Story = {
  name: 'Con error',
  args: {
    label: 'Medicamento',
    iconStart: IconPill,
    defaultValue: 'Ibuprofeno 600',
    hint: 'Escribe el nombre y la dosis.',
    invalid: true,
    errorMessage: 'Este medicamento ya está en tu lista.',
  },
}

export const Desactivado: Story = {
  args: { defaultValue: 'No se puede cambiar', disabled: true },
}

// La etiqueta no se ve, pero el lector de pantalla dice «Mensaje para el
// asistente» al llegar al campo. Es para cuando lo que rodea al campo ya dice
// para qué es, como en un chat.
export const EtiquetaOculta: Story = {
  name: 'Etiqueta oculta',
  args: {
    label: 'Mensaje para el asistente',
    hideLabel: true,
    placeholder: 'Escribe cómo te sientes…',
  },
}

export const Tamanos: Story = {
  name: 'Tamaños',
  render: (args) => (
    <div className="flex flex-col gap-space-lg">
      <Input {...args} size="sm" label="Pequeño" />
      <Input {...args} size="md" label="Mediano" />
      <Input {...args} size="lg" label="Grande" />
    </div>
  ),
  args: { iconStart: IconSearch, placeholder: 'Buscar' },
}

// Teclado

// Prueba de la regla 2 de docs/accesibilidad.md. El resultado se ve en la
// pestaña Interactions. No sale en la página de documentación, porque allí
// hay más historias y Tab pasaría también por ellas.
export const Teclado: Story = {
  tags: ['!autodocs'],
  render: (args) => (
    <div className="flex flex-col gap-space-lg">
      <Input {...args} />
      <Input {...args} label="Buscar" iconStart={IconSearch} placeholder="Medicamento, cita…" />
      <Input
        {...args}
        label="Medicamento"
        iconStart={IconPill}
        defaultValue="Ibuprofeno 600"
        invalid
        errorMessage="Este medicamento ya está en tu lista."
      />
      <Input {...args} label="Desactivado" defaultValue="No se puede cambiar" disabled />
    </div>
  ),
  play: async (contexto) => {
    const { canvas, step } = contexto
    const campo = (nombre: string) => canvas.getByRole<HTMLInputElement>('textbox', { name: nombre })

    // El campo desactivado no está en la lista: Tab se lo salta.
    await recorrerConTab(contexto, ['Nombre', 'Buscar', 'Medicamento'].map(campo))

    await step('Se rellena con el teclado', async () => {
      campo('Nombre').focus()
      await userEvent.keyboard('Ana')
      await expect(campo('Nombre')).toHaveValue('Ana')
    })
  },
}
