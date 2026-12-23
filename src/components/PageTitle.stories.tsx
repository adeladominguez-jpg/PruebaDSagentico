import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button, Card, PageTitle } from '@/components'
import { recorrerConTab } from '../stories/teclado'

const meta = {
  title: 'Componentes/PageTitle',
  component: PageTitle,
  tags: ['autodocs'],
  args: {
    children: 'Citas',
  },
  argTypes: {
    children: { control: 'text' },
  },
} satisfies Meta<typeof PageTitle>

export default meta
type Story = StoryObj<typeof meta>

export const Principal: Story = {}

// En una pantalla estrecha, un título largo sigue en la línea siguiente.
export const TituloLargo: Story = {
  name: 'Título largo',
  args: { children: 'Mis análisis de sangre y orina' },
  render: (args) => (
    <div className="w-80">
      <PageTitle {...args} />
    </div>
  ),
}

// La Card va justo debajo del título, así que el suyo es de nivel 2. La
// separación entre los dos la pone la pantalla.
export const EnUnaPantalla: Story = {
  name: 'En una pantalla',
  render: (args) => (
    <div className="flex w-80 flex-col gap-space-lg">
      <PageTitle {...args} />
      <Card
        title="Medicina general"
        titleLevel={2}
        description="Martes 12 de enero, a las 10:30"
        footer={<Button variant="secondary">Ver la cita</Button>}
      />
    </div>
  ),
}

// Teclado

// Prueba de la regla 2 de docs/accesibilidad.md. PageTitle no se puede pulsar,
// así que Tab no se para en él. El resultado se ve en la pestaña Interactions.
// No sale en la página de documentación, porque allí hay más historias y Tab
// pasaría también por ellas.
export const Teclado: Story = {
  tags: ['!autodocs'],
  play: async (contexto) => {
    await recorrerConTab(contexto, [])
  },
}
