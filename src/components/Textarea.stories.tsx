import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'
import { Textarea } from '@/components'
import { recorrerConTab } from '../stories/teclado'

// Limita el ancho del área de texto. Lleva su tipo (Decorator) para que
// TypeScript entienda bien los props de Textarea, que tiene dos formas: con
// error y sin él.
const conAnchoLimitado: Decorator = (Story) => (
  <div className="max-w-md">
    <Story />
  </div>
)

const meta = {
  title: 'Componentes/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  args: {
    label: 'Notas de la consulta',
    placeholder: 'Qué te ha dicho la médica, qué tienes que hacer…',
    rows: 4,
    hideLabel: false,
    disabled: false,
  },
  decorators: [conAnchoLimitado],
} satisfies Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

export const Normal: Story = {}

export const ConAyuda: Story = {
  name: 'Con ayuda',
  args: {
    label: '¿Cómo te encuentras hoy?',
    placeholder: 'Escribe lo que quieras contar…',
    hint: 'Solo lo ves tú y la persona que te atiende.',
  },
}

export const ConError: Story = {
  name: 'Con error',
  args: {
    label: 'Motivo de la cita',
    defaultValue: 'Dolor',
    hint: 'Cuenta en una o dos frases qué te pasa.',
    invalid: true,
    errorMessage: 'Cuenta un poco más: escribe al menos 20 letras.',
  },
}

export const Desactivado: Story = {
  args: {
    label: 'Notas de la consulta',
    defaultValue: 'La consulta ya está cerrada y no se puede cambiar.',
    disabled: true,
  },
}

// La etiqueta no se ve, pero el lector de pantalla la dice al llegar. Es para
// cuando lo que rodea al área de texto ya dice para qué es.
export const EtiquetaOculta: Story = {
  name: 'Etiqueta oculta',
  args: {
    label: 'Mensaje para el asistente',
    hideLabel: true,
    placeholder: 'Escribe cómo te sientes…',
    rows: 3,
  },
}

// Teclado

// Prueba de la regla 2 de docs/accesibilidad.md. El resultado se ve en la
// pestaña Interactions. No sale en la página de documentación, porque allí
// hay más historias y Tab pasaría también por ellas.
export const Teclado: Story = {
  tags: ['!autodocs'],
  render: (args) => (
    <div className="flex flex-col gap-space-lg">
      <Textarea {...args} />
      <Textarea
        {...args}
        label="Motivo de la cita"
        defaultValue="Dolor"
        invalid
        errorMessage="Cuenta un poco más: escribe al menos 20 letras."
      />
      <Textarea {...args} label="Desactivado" defaultValue="No se puede cambiar" disabled />
    </div>
  ),
  play: async (contexto) => {
    const { canvas, step } = contexto
    const area = (nombre: string) => canvas.getByRole<HTMLTextAreaElement>('textbox', { name: nombre })

    // El área desactivada no está en la lista: Tab se la salta.
    await recorrerConTab(contexto, ['Notas de la consulta', 'Motivo de la cita'].map(area))

    await step('Se escribe con el teclado, y Enter salta de línea', async () => {
      area('Notas de la consulta').focus()
      await userEvent.keyboard('Tomar con comida{Enter}Volver en un mes')
      await expect(area('Notas de la consulta')).toHaveValue('Tomar con comida\nVolver en un mes')
    })
  },
}
