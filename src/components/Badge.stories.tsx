import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  IconAlertTriangle,
  IconCheck,
  IconClock,
  IconInfoCircle,
  IconX,
} from '@tabler/icons-react'
import { Badge } from '@/components'
import { recorrerConTab } from '../stories/teclado'

// Iconos que se pueden elegir desde el panel de controles.
const icons = {
  Ninguno: undefined,
  IconCheck,
  IconClock,
  IconInfoCircle,
  IconAlertTriangle,
  IconX,
}

const meta = {
  title: 'Componentes/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: {
    children: 'Etiqueta',
    variant: 'secondary',
    size: 'md',
  },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['secondary', 'info', 'success', 'warning', 'error'],
    },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    iconStart: { control: 'select', options: Object.keys(icons), mapping: icons },
  },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

// Variantes

export const Secundaria: Story = {
  args: { children: 'Borrador' },
}

export const Info: Story = {
  args: { variant: 'info', children: 'Nuevo' },
}

export const Exito: Story = {
  name: 'Éxito',
  args: { variant: 'success', children: 'Al día' },
}

export const Aviso: Story = {
  args: { variant: 'warning', children: 'Pendiente' },
}

export const VarianteError: Story = {
  name: 'Error',
  args: { variant: 'error', children: 'Caducado' },
}

export const TodasLasVariantes: Story = {
  name: 'Todas las variantes',
  render: (args) => (
    <div className="flex flex-wrap items-center gap-space-sm">
      <Badge {...args} variant="secondary">
        Borrador
      </Badge>
      <Badge {...args} variant="info">
        Nuevo
      </Badge>
      <Badge {...args} variant="success">
        Al día
      </Badge>
      <Badge {...args} variant="warning">
        Pendiente
      </Badge>
      <Badge {...args} variant="error">
        Caducado
      </Badge>
    </div>
  ),
}

// Tamaños e icono

export const Tamanos: Story = {
  name: 'Tamaños',
  render: (args) => (
    <div className="flex flex-wrap items-center gap-space-sm">
      <Badge {...args} size="sm">
        Pequeña
      </Badge>
      <Badge {...args} size="md">
        Mediana
      </Badge>
    </div>
  ),
}

export const ConIcono: Story = {
  name: 'Con icono',
  args: { variant: 'success', iconStart: IconCheck, children: 'Al día' },
}

// Teclado

// Prueba de la regla 2 de docs/accesibilidad.md. Badge solo informa: no se
// puede pulsar, así que Tab no se para en él. El resultado se ve en la pestaña
// Interactions. No sale en la página de documentación, porque allí hay más
// historias y Tab pasaría también por ellas.
export const Teclado: Story = {
  tags: ['!autodocs'],
  render: TodasLasVariantes.render,
  play: async (contexto) => {
    await recorrerConTab(contexto, [])
  },
}
