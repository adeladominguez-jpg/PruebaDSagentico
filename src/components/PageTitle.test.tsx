// Lógica de PageTitle: lo que hace cada prop de contracts/page-title.json (no
// tiene estados). La accesibilidad la prueba Storybook: la historia Teclado y el
// panel Accessibility.
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { PageTitle } from '@/components'

describe('PageTitle', () => {
  describe('children', () => {
    it('enseña el texto en un encabezado de nivel 1', () => {
      render(<PageTitle>Citas</PageTitle>)
      expect(screen.getByRole('heading', { level: 1, name: 'Citas' })).toBeInTheDocument()
    })

    it('lleva las clases de sus tokens', () => {
      render(<PageTitle>Citas</PageTitle>)
      expect(screen.getByRole('heading')).toHaveClass(
        'text-page-title-text-neutral',
        'text-page-title-font-size',
        'leading-page-title-line-height',
        'font-page-title-font-weight',
      )
    })
  })

  describe('className', () => {
    it('se suma sin quitar las clases del título', () => {
      render(<PageTitle className="mt-4">Citas</PageTitle>)
      expect(screen.getByRole('heading')).toHaveClass('mt-4', 'text-page-title-font-size')
    })
  })

  describe('atributos de HTML', () => {
    it('llegan al encabezado', () => {
      render(<PageTitle id="titulo">Citas</PageTitle>)
      expect(screen.getByRole('heading')).toHaveAttribute('id', 'titulo')
    })
  })
})
