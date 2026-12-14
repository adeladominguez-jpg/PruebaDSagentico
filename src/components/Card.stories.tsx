import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  IconAlertTriangle,
  IconCalendarEvent,
  IconCheck,
  IconPill,
  IconStethoscope,
} from '@tabler/icons-react'
import imagenRevision from '../stories/assets/revision-medica.svg'
import { Badge } from './Badge'
import { Button } from './Button'
import { recorrerConTab } from '../stories/teclado'
import { Card } from './Card'

// Iconos que se pueden elegir desde el panel de controles.
const icons = { Ninguno: undefined, IconPill, IconCalendarEvent, IconStethoscope }

const meta = {
  title: 'Componentes/Card',
  component: Card,
  tags: ['autodocs'],
  args: {
    title: 'Ibuprofeno 600 mg',
    description: '1 comprimido cada 8 horas',
    variant: 'secondary',
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['secondary', 'elevated'] },
    titleLevel: { control: 'inline-radio', options: [2, 3, 4, 5, 6] },
    iconStart: { control: 'select', options: Object.keys(icons), mapping: icons },
    footer: { control: false },
    children: { control: false },
  },
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

// Variantes

export const ConBorde: Story = {
  name: 'Con borde',
}

export const ConSombra: Story = {
  name: 'Con sombra',
  args: { variant: 'elevated' },
}

// Partes de la tarjeta

export const ConIcono: Story = {
  name: 'Con icono',
  args: { iconStart: IconPill },
}

export const ConPie: Story = {
  name: 'Con pie',
  args: {
    iconStart: IconPill,
    footer: (
      <>
        <Button size="sm" iconStart={IconCheck}>
          Tomado
        </Button>
        <Button size="sm" variant="ghost">
          Ver receta
        </Button>
      </>
    ),
  },
}

export const Completa: Story = {
  args: {
    iconStart: IconPill,
    children: (
      <Badge variant="warning" size="sm" iconStart={IconAlertTriangle}>
        Quedan 3 comprimidos
      </Badge>
    ),
    footer: (
      <>
        <Button size="sm" iconStart={IconCheck}>
          Tomado
        </Button>
        <Button size="sm" variant="ghost">
          Ver receta
        </Button>
      </>
    ),
  },
}

// Nivel del título

// El título sale como h3 si no se dice otra cosa. Debajo del h1 de una
// pantalla tiene que ser h2, para no saltarse un nivel. Se ve igual.
export const TituloNivel2: Story = {
  name: 'Título de nivel 2',
  args: { titleLevel: 2 },
}

// Con imagen

// La ilustración solo adorna: el título ya dice de qué es la tarjeta. Por eso
// lleva alt vacío, y el lector de pantalla se la salta. Si la imagen enseñara
// algo que no dice el texto, como una gráfica, el alt lo contaría.
export const ConImagen: Story = {
  name: 'Con imagen',
  args: {
    image: {
      src: imagenRevision,
      alt: '',
    },
    title: 'Revisión de medicina general',
    description: 'Te toca una vez al año. La última fue en enero.',
    footer: (
      <Button size="sm" iconStart={IconCalendarEvent}>
        Pedir cita
      </Button>
    ),
  },
}

export const ConImagenYSombra: Story = {
  name: 'Con imagen y sombra',
  args: {
    ...ConImagen.args,
    variant: 'elevated',
  },
}

export const SoloContenido: Story = {
  name: 'Solo contenido',
  args: {
    title: undefined,
    description: undefined,
    children: (
      <p className="text-body text-text-neutral">
        Tarjeta sin título: solo con el contenido que se pone dentro.
      </p>
    ),
  },
}

// Teclado

// Prueba de la regla 2 de docs/accesibilidad.md. Card no se puede pulsar:
// Tab solo se para en los botones del pie. Con imagen, la tarjeta esconde lo
// que se sale de ella, y la prueba comprueba que no corta el anillo de foco.
// El resultado se ve en la pestaña Interactions. No sale en la página de
// documentación, porque allí hay más historias y Tab pasaría también por ellas.
export const Teclado: Story = {
  tags: ['!autodocs'],
  args: {
    ...ConImagen.args,
    variant: 'elevated',
    footer: (
      <>
        <Button size="sm" iconStart={IconCalendarEvent}>
          Pedir cita
        </Button>
        <Button size="sm" variant="ghost">
          Ver más
        </Button>
      </>
    ),
  },
  play: async (contexto) => {
    const { canvas } = contexto
    const boton = (nombre: string) => canvas.getByRole('button', { name: nombre })
    await recorrerConTab(contexto, ['Pedir cita', 'Ver más'].map(boton))
  },
}
