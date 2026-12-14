import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState, type ReactNode } from 'react'
import { expect, fn, userEvent, waitFor } from 'storybook/test'
import { comprobarAnillo } from '../stories/teclado'
import { Button } from './Button'
import { Dialog, type DialogProps } from './Dialog'
import { Textarea } from './Textarea'

// Un botón que abre el diálogo, como en una pantalla. El diálogo empieza
// abierto o cerrado según «abierto». Los botones del pie reciben «cerrar».
type DemoProps = Omit<DialogProps, 'open' | 'footer'> & {
  abierto: boolean
  textoBoton: string
  pie?: (cerrar: () => void) => ReactNode
}

function Demo({ abierto, textoBoton, pie, onClose, ...props }: DemoProps) {
  const [open, setOpen] = useState(abierto)
  const cerrar = () => {
    setOpen(false)
    onClose()
  }
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        {textoBoton}
      </Button>
      <Dialog {...props} open={open} onClose={cerrar} footer={pie?.(cerrar)} />
    </>
  )
}

const pieBorrar = (cerrar: () => void) => (
  <>
    <Button variant="secondary" onClick={cerrar}>
      Cancelar
    </Button>
    <Button variant="error" onClick={cerrar}>
      Borrar cita
    </Button>
  </>
)

const meta = {
  title: 'Componentes/Dialog',
  component: Dialog,
  tags: ['autodocs'],
  args: {
    open: true,
    onClose: fn(),
    title: '¿Borrar la cita?',
    description: 'La cita con la doctora Ruiz del 12 de enero desaparecerá de tu calendario.',
  },
  argTypes: {
    open: { control: false },
    children: { control: false },
    footer: { control: false },
  },
  parameters: {
    // Cada historia va en su propio marco: un diálogo abierto deja sin usar
    // todo lo de detrás, y en la página de documentación taparía las demás.
    docs: { story: { inline: false, height: '420px' } },
  },
  render: ({ open, ...args }) => (
    <Demo {...args} abierto={open} textoBoton="Borrar cita" pie={pieBorrar} />
  ),
} satisfies Meta<typeof Dialog>

export default meta
type Story = StoryObj<typeof meta>

// Para confirmar algo que no tiene vuelta atrás. La acción principal va la
// última, a la derecha.
export const Confirmar: Story = {}

export const ConContenido: Story = {
  name: 'Con contenido',
  args: {
    title: 'Añadir una nota',
    description: 'La verás junto a la cita del 12 de enero.',
  },
  render: ({ open, ...args }) => (
    <Demo
      {...args}
      abierto={open}
      textoBoton="Añadir una nota"
      pie={(cerrar) => (
        <>
          <Button variant="secondary" onClick={cerrar}>
            Cancelar
          </Button>
          <Button onClick={cerrar}>Guardar nota</Button>
        </>
      )}
    >
      <Textarea label="Nota" placeholder="Qué te ha dicho la médica, qué tienes que hacer…" />
    </Demo>
  ),
}

export const SinDescripcion: Story = {
  name: 'Sin descripción',
  args: { title: 'Tu medicación de hoy', description: undefined },
  render: ({ open, ...args }) => (
    <Demo {...args} abierto={open} textoBoton="Ver medicación">
      <ul className="flex list-disc flex-col gap-space-xs pl-space-lg">
        <li>Ibuprofeno 600 mg, a las 9:00</li>
        <li>Omeprazol 20 mg, a las 9:00</li>
        <li>Ibuprofeno 600 mg, a las 17:00</li>
      </ul>
    </Demo>
  ),
}

// Teclado

// Prueba de la regla 2 de docs/accesibilidad.md. El resultado se ve en la
// pestaña Interactions. Empieza con el diálogo cerrado.
//
// Esc no se puede probar aquí: el navegador solo cierra el diálogo con una
// pulsación de verdad, y las de la prueba no cuentan. Esc se comprueba a mano.
export const Teclado: Story = {
  tags: ['!autodocs'],
  args: { open: false },
  play: async ({ canvas, canvasElement, step }) => {
    const abrir = canvas.getByRole('button', { name: 'Borrar cita' })
    // Cerrado, el diálogo no está en el árbol de accesibilidad: se busca por
    // su etiqueta de HTML.
    const dialogo = () => canvasElement.querySelector('dialog')!

    await step('Enter en el botón abre el diálogo y lleva el foco dentro', async () => {
      abrir.focus()
      await userEvent.keyboard('{Enter}')
      await waitFor(() => expect(dialogo().matches(':modal')).toBe(true))
      const cerrar = canvas.getByRole('button', { name: 'Cerrar' })
      await expect(document.activeElement, 'El foco no ha entrado en el diálogo').toBe(cerrar)
      await comprobarAnillo(cerrar)
    })

    for (const nombre of ['Cancelar', 'Borrar cita']) {
      await step(`Tab llega a «${nombre}» y se ve el foco`, async () => {
        await userEvent.tab()
        const boton = canvas.getAllByRole('button', { name: nombre }).find((b) => dialogo().contains(b))
        await expect(document.activeElement, `Tab no ha llegado a «${nombre}»`).toBe(boton)
        await comprobarAnillo(boton!)
      })
    }

    await step('Mayúsculas + Tab vuelve a «Cancelar»', async () => {
      await userEvent.tab({ shift: true })
      await expect(document.activeElement).toHaveTextContent('Cancelar')
    })

    await step('Enter en «Cancelar» cierra el diálogo y el foco vuelve al botón que lo abrió', async () => {
      await userEvent.keyboard('{Enter}')
      await waitFor(() => expect(dialogo().open).toBe(false))
      await expect(document.activeElement, 'El foco no ha vuelto al botón').toBe(abrir)
    })
  },
}
