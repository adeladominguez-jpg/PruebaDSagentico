// Lógica de Button: lo que hace cada prop y cada estado de contracts/button.json.
// El teclado (Tab, Enter, Espacio y el anillo de foco) y la accesibilidad los
// prueba Storybook: la historia Teclado y el panel Accessibility.
import { IconArrowRight, IconPlus } from '@tabler/icons-react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Button } from '@/components'

describe('Button', () => {
  describe('children', () => {
    it('el texto se ve y es el nombre del botón', () => {
      render(<Button>Guardar cita</Button>)
      expect(screen.getByRole('button', { name: 'Guardar cita' })).toHaveTextContent('Guardar cita')
    })
  })

  describe('variant', () => {
    it('por defecto es primary', () => {
      render(<Button>Guardar cita</Button>)
      expect(screen.getByRole('button')).toHaveClass('bg-button-background-brand', 'text-button-text-brand-inverted')
    })

    it.each([
      ['primary', ['bg-button-background-brand', 'text-button-text-brand-inverted']],
      ['secondary', ['bg-button-background-neutral', 'border-button-border-neutral-strong', 'text-button-text-neutral']],
      ['ghost', ['text-button-text-brand']],
      ['error', ['bg-button-background-danger', 'text-button-text-danger-inverted']],
    ] as const)('%s pone su fondo, su texto y su borde', (variant, clases) => {
      render(<Button variant={variant}>Guardar cita</Button>)
      expect(screen.getByRole('button')).toHaveClass(...clases)
    })

    it('ghost no tiene fondo', () => {
      render(<Button variant="ghost">Guardar cita</Button>)
      expect(screen.getByRole('button').className).not.toMatch(/(^| )bg-/)
    })
  })

  describe('size', () => {
    it('por defecto es md: 40 px de alto', () => {
      render(<Button>Guardar cita</Button>)
      expect(screen.getByRole('button')).toHaveClass('h-10', 'px-button-padding-x-md')
    })

    it.each([
      ['sm', 'h-8', 'size-button-icon-size-sm'],
      ['md', 'h-10', 'size-button-icon-size-md'],
      ['lg', 'h-12', 'size-button-icon-size-lg'],
    ] as const)('%s cambia el alto del botón y el tamaño del icono', (size, alto, icono) => {
      const { container } = render(
        <Button size={size} iconStart={IconPlus}>
          Añadir
        </Button>,
      )
      expect(screen.getByRole('button')).toHaveClass(alto)
      expect(container.querySelector('svg')).toHaveClass(icono)
    })
  })

  describe('iconStart e iconEnd', () => {
    it('iconStart va delante del texto y el lector de pantalla no lo dice', () => {
      render(<Button iconStart={IconPlus}>Añadir</Button>)
      const icono = screen.getByRole('button').firstElementChild
      expect(icono).toHaveClass('tabler-icon-plus')
      expect(icono).toHaveAttribute('aria-hidden', 'true')
    })

    it('iconEnd va detrás del texto y el lector de pantalla no lo dice', () => {
      render(<Button iconEnd={IconArrowRight}>Siguiente</Button>)
      const icono = screen.getByRole('button').lastElementChild
      expect(icono).toHaveClass('tabler-icon-arrow-right')
      expect(icono).toHaveAttribute('aria-hidden', 'true')
    })

    it('los dos pueden ir a la vez', () => {
      render(
        <Button iconStart={IconPlus} iconEnd={IconArrowRight}>
          Añadir y seguir
        </Button>,
      )
      const boton = screen.getByRole('button')
      expect(boton.firstElementChild).toHaveClass('tabler-icon-plus')
      expect(boton.lastElementChild).toHaveClass('tabler-icon-arrow-right')
    })

    it('el icono toma el color de la variante', () => {
      const { container } = render(
        <Button variant="error" iconStart={IconPlus}>
          Borrar
        </Button>,
      )
      expect(container.querySelector('svg')).toHaveClass('text-button-icon-danger-inverted')
    })
  })

  describe('aria-label (botón solo con icono)', () => {
    it('aria-label es el nombre del botón y el botón es cuadrado', () => {
      render(<Button iconStart={IconPlus} aria-label="Añadir cita" />)
      const boton = screen.getByRole('button', { name: 'Añadir cita' })
      expect(boton).toHaveClass('size-10')
      expect(boton).not.toHaveClass('h-10')
    })

    it.each([
      ['sm', 'size-8'],
      ['lg', 'size-12'],
    ] as const)('en %s el cuadrado sigue el tamaño', (size, clase) => {
      render(<Button size={size} iconStart={IconPlus} aria-label="Añadir cita" />)
      expect(screen.getByRole('button')).toHaveClass(clase)
    })
  })

  describe('fullWidth', () => {
    it('por defecto el botón mide lo que su contenido', () => {
      render(<Button>Guardar cita</Button>)
      expect(screen.getByRole('button')).not.toHaveClass('w-full')
    })

    it('con fullWidth ocupa todo el ancho', () => {
      render(<Button fullWidth>Guardar cita</Button>)
      expect(screen.getByRole('button')).toHaveClass('w-full')
    })
  })

  describe('onClick', () => {
    it('se llama al pulsar el botón', async () => {
      const onClick = vi.fn()
      render(<Button onClick={onClick}>Guardar cita</Button>)
      await userEvent.click(screen.getByRole('button'))
      expect(onClick).toHaveBeenCalledTimes(1)
    })
  })

  describe('disabled (estado)', () => {
    it('no se puede pulsar: onClick no se llama', async () => {
      const onClick = vi.fn()
      render(
        <Button disabled onClick={onClick}>
          Guardar cita
        </Button>,
      )
      const boton = screen.getByRole('button')
      expect(boton).toBeDisabled()
      await userEvent.click(boton)
      expect(onClick).not.toHaveBeenCalled()
    })

    it('el icono se apaga junto con el botón', () => {
      const { container } = render(
        <Button disabled iconStart={IconPlus}>
          Añadir
        </Button>,
      )
      expect(container.querySelector('svg')).toHaveClass('group-disabled:text-button-icon-neutral-disabled')
    })
  })

  describe('hover y pressed (estados)', () => {
    it.each([
      ['primary', 'brand'],
      ['secondary', 'neutral'],
      ['ghost', 'neutral'],
      ['error', 'danger'],
    ] as const)('en %s usan los tokens de %s, y solo con el botón activado', (variant, rol) => {
      render(<Button variant={variant}>Guardar cita</Button>)
      expect(screen.getByRole('button')).toHaveClass(
        `enabled:hover:bg-button-background-${rol}-hover`,
        `enabled:active:bg-button-background-${rol}-pressed`,
      )
    })
  })

  describe('type', () => {
    it('por defecto es button y no envía el formulario', async () => {
      const onSubmit = vi.fn((evento: { preventDefault: () => void }) => evento.preventDefault())
      render(
        <form onSubmit={onSubmit}>
          <Button>Guardar cita</Button>
        </form>,
      )
      const boton = screen.getByRole('button')
      expect(boton).toHaveAttribute('type', 'button')
      await userEvent.click(boton)
      expect(onSubmit).not.toHaveBeenCalled()
    })

    it('con type="submit" envía el formulario', async () => {
      const onSubmit = vi.fn((evento: { preventDefault: () => void }) => evento.preventDefault())
      render(
        <form onSubmit={onSubmit}>
          <Button type="submit">Guardar cita</Button>
        </form>,
      )
      await userEvent.click(screen.getByRole('button'))
      expect(onSubmit).toHaveBeenCalledTimes(1)
    })
  })

  describe('className', () => {
    it('se añade a las clases del botón, sin quitar las suyas', () => {
      render(<Button className="mt-4">Guardar cita</Button>)
      expect(screen.getByRole('button')).toHaveClass('mt-4', 'rounded-button-radius', 'bg-button-background-brand')
    })
  })
})
