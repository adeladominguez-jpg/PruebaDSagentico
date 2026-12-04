import type { Preview } from '@storybook/react-vite'
// Carga Tailwind para que los componentes se vean igual que en la app.
import '../src/index.css'

const preview: Preview = {
  parameters: {
    layout: 'padded',
    controls: { expanded: true },
    // Panel de accesibilidad. Un problema cuenta como fallo y no como aviso
    // para más adelante: el principio 3 del ADR-001 pide 0 problemas en cada
    // historia.
    a11y: { test: 'error' },
    options: {
      // Orden del menú lateral: Status, los fundamentos y después los componentes.
      storySort: {
        order: ['Status', 'Fundamentos', ['Primitivos', 'Semánticos'], 'Componentes'],
      },
    },
  },
}

export default preview
