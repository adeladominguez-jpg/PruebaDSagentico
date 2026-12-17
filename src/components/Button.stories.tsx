import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  IconArrowRight,
  IconCheck,
  IconPlus,
  IconTrash,
  IconX,
} from '@tabler/icons-react'
import { expect, fn, userEvent } from 'storybook/test'
import { Button } from '@/components'
import { recorrerConTab } from '../stories/teclado'

// Iconos que se pueden elegir desde el panel de controles. En Figma, iconStart
// e iconEnd ofrecen los mismos, en el mismo orden.
const icons = {
  Ninguno: undefined,
  IconPlus,
  IconCheck,
  IconArrowRight,
  IconTrash,
  IconX,
}

const meta = {
  title: 'Componentes/Button',
  component: Button,
  tags: ['autodocs'],
  args: {
    children: 'Guardar',
    variant: 'primary',
    size: 'md',
    fullWidth: false,
    disabled: false,
    onClick: fn(),
  },
  argTypes: {
    // El texto del botón se escribe tal cual, como en Figma.
    children: { control: 'text' },
    variant: {
      control: 'inline-radio',
      options: ['primary', 'secondary', 'ghost', 'error'],
    },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    iconStart: { control: 'select', options: Object.keys(icons), mapping: icons },
    iconEnd: { control: 'select', options: Object.keys(icons), mapping: icons },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

// Variantes

export const Principal: Story = {}

export const Secundario: Story = {
  args: { variant: 'secondary', children: 'Cancelar' },
}

export const SoloTexto: Story = {
  name: 'Solo texto',
  args: { variant: 'ghost', children: 'Ver más' },
}

export const VarianteError: Story = {
  name: 'Error',
  args: { variant: 'error', children: 'Borrar', iconStart: IconTrash },
}

// Tamaños

export const Tamanos: Story = {
  name: 'Tamaños',
  render: (args) => (
    <div className="flex flex-wrap items-center gap-space-md">
      <Button {...args} size="sm">
        Pequeño
      </Button>
      <Button {...args} size="md">
        Mediano
      </Button>
      <Button {...args} size="lg">
        Grande
      </Button>
    </div>
  ),
}

// Iconos

export const ConIcono: Story = {
  name: 'Con icono',
  args: { iconStart: IconPlus, children: 'Añadir' },
}

export const IconoDetras: Story = {
  name: 'Icono detrás',
  args: { iconEnd: IconArrowRight, children: 'Siguiente' },
}

export const SoloIcono: Story = {
  name: 'Solo icono',
  args: { iconStart: IconX, children: undefined, 'aria-label': 'Cerrar' },
}

// Estados

export const Desactivado: Story = {
  args: { disabled: true },
}

export const AnchoCompleto: Story = {
  name: 'Ancho completo',
  args: { fullWidth: true },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
}

// Teclado

// Prueba de la regla 2 de docs/accesibilidad.md. El resultado se ve en la
// pestaña Interactions. No sale en la página de documentación, porque allí
// hay más historias y Tab pasaría también por ellas.
export const Teclado: Story = {
  tags: ['!autodocs'],
  render: (args) => (
    <div className="flex flex-wrap items-center gap-space-md">
      <Button {...args}>Guardar</Button>
      <Button {...args} variant="secondary">
        Cancelar
      </Button>
      <Button {...args} variant="ghost">
        Ver más
      </Button>
      <Button {...args} variant="error" iconStart={IconTrash}>
        Borrar
      </Button>
      <Button {...args} iconStart={IconX} iconEnd={undefined} aria-label="Cerrar">
        {undefined}
      </Button>
      <Button {...args} disabled>
        Desactivado
      </Button>
    </div>
  ),
  play: async (contexto) => {
    const { canvas, step, args } = contexto
    const boton = (nombre: string) => canvas.getByRole('button', { name: nombre })

    // El botón desactivado no está en la lista: Tab se lo salta.
    await recorrerConTab(contexto, ['Guardar', 'Cancelar', 'Ver más', 'Borrar', 'Cerrar'].map(boton))

    await step('Enter y Espacio pulsan el botón, como un clic', async () => {
      boton('Guardar').focus()
      await userEvent.keyboard('{Enter}')
      await expect(args.onClick).toHaveBeenCalledTimes(1)
      await userEvent.keyboard(' ')
      await expect(args.onClick).toHaveBeenCalledTimes(2)
    })
  },
}
