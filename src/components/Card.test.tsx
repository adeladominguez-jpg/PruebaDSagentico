// Lógica de Card: lo que hace cada prop de contracts/card.json (no tiene
// estados). El teclado y la accesibilidad los prueba Storybook: la historia
// Teclado y el panel Accessibility.
import { IconPill } from '@tabler/icons-react'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Button, Card } from '@/components'

const imagen = { src: '/revision.svg', alt: 'Una médica toma la tensión a un paciente' }

describe('Card', () => {
  describe('title', () => {
    it('sale como encabezado', () => {
      render(<Card title="Ibuprofeno 600 mg" />)
      expect(screen.getByRole('heading', { name: 'Ibuprofeno 600 mg' })).toBeInTheDocument()
    })

    it('sin title, no hay encabezado', () => {
      render(<Card>Contenido</Card>)
      expect(screen.queryByRole('heading')).not.toBeInTheDocument()
    })
  })

  describe('titleLevel', () => {
    it('por defecto, el título es un h3', () => {
      render(<Card title="Ibuprofeno 600 mg" />)
      expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('Ibuprofeno 600 mg')
    })

    it.each([2, 3, 4, 5, 6] as const)('con titleLevel={%i}, el título es de ese nivel', (nivel) => {
      render(<Card title="Ibuprofeno 600 mg" titleLevel={nivel} />)
      expect(screen.getByRole('heading', { level: nivel })).toHaveTextContent('Ibuprofeno 600 mg')
    })

    it('el nivel no cambia cómo se ve el título', () => {
      render(
        <>
          <Card title="Nivel 2" titleLevel={2} />
          <Card title="Nivel 5" titleLevel={5} />
        </>,
      )
      expect(screen.getByRole('heading', { level: 2 }).className).toBe(screen.getByRole('heading', { level: 5 }).className)
    })
  })

  describe('description', () => {
    it('sale debajo del título', () => {
      render(<Card title="Ibuprofeno 600 mg" description="Cada 8 horas, con comida." />)
      expect(screen.getByText('Cada 8 horas, con comida.')).toBeInTheDocument()
    })
  })

  describe('iconStart', () => {
    it('sale delante del título y el lector de pantalla no lo dice', () => {
      const { container } = render(<Card title="Ibuprofeno 600 mg" iconStart={IconPill} />)
      const icono = container.querySelector('svg')
      expect(icono).toHaveClass('tabler-icon-pill', 'size-card-icon-size')
      expect(icono).toHaveAttribute('aria-hidden', 'true')
    })
  })

  describe('image', () => {
    it('sale arriba con su texto alternativo, y la tarjeta recorta sus esquinas', () => {
      const { container } = render(<Card image={imagen} title="Revisión anual" />)
      const img = screen.getByRole('img', { name: imagen.alt })
      expect(img).toHaveAttribute('src', imagen.src)
      expect(img).toHaveAttribute('loading', 'lazy')
      expect(container.firstElementChild).toHaveClass('overflow-hidden')
    })

    it('con alt vacío es decorativa: el lector de pantalla no la dice', () => {
      render(<Card image={{ src: imagen.src, alt: '' }} title="Revisión anual" />)
      expect(screen.queryByRole('img')).not.toBeInTheDocument()
    })

    it('si solo hay imagen, no deja un hueco vacío debajo', () => {
      const { container } = render(<Card image={imagen} />)
      expect(container.firstElementChild?.children).toHaveLength(1)
    })

    it('sin imagen, la tarjeta no recorta nada', () => {
      const { container } = render(<Card title="Revisión anual" />)
      expect(container.firstElementChild).not.toHaveClass('overflow-hidden')
    })
  })

  describe('footer', () => {
    it('sale abajo, separado por una línea', () => {
      render(<Card title="Revisión anual" footer={<Button>Pedir cita</Button>} />)
      const pie = screen.getByRole('button', { name: 'Pedir cita' }).parentElement
      expect(pie).toHaveClass('border-t-card-border-width')
    })
  })

  describe('variant', () => {
    it('por defecto es secondary: con borde y sin sombra', () => {
      const { container } = render(<Card title="Revisión anual" />)
      expect(container.firstElementChild).toHaveClass('border-card-border-width', 'border-card-border-neutral')
      expect(container.firstElementChild).not.toHaveClass('shadow-card-shadow')
    })

    it('elevated: con sombra y sin borde', () => {
      const { container } = render(<Card title="Revisión anual" variant="elevated" />)
      expect(container.firstElementChild).toHaveClass('shadow-card-shadow')
      expect(container.firstElementChild).not.toHaveClass('border-card-border-width')
    })
  })

  describe('children', () => {
    it('sale entre la cabecera y el pie', () => {
      render(
        <Card title="Revisión anual" footer={<Button>Pedir cita</Button>}>
          <p>Te toca en marzo.</p>
        </Card>,
      )
      const titulo = screen.getByRole('heading')
      const contenido = screen.getByText('Te toca en marzo.')
      const pie = screen.getByRole('button')
      expect(titulo.compareDocumentPosition(contenido) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
      expect(contenido.compareDocumentPosition(pie) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    })
  })

  describe('className', () => {
    it('se añade a las clases de la tarjeta, sin quitar las suyas', () => {
      const { container } = render(<Card title="Revisión anual" className="mt-4" />)
      expect(container.firstElementChild).toHaveClass('mt-4', 'rounded-card-radius', 'bg-card-background-neutral')
    })
  })
})
