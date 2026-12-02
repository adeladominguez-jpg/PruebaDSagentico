import type { Preview } from '@storybook/react-vite'
// Carga Tailwind para que los componentes se vean igual que en la app.
import '../src/index.css'

const preview: Preview = {
  parameters: {
    layout: 'padded',
    controls: { expanded: true },
    options: {
      // Orden del menú lateral: Status, los fundamentos y después los componentes.
      storySort: {
        order: ['Status', 'Fundamentos', ['Primitivos', 'Semánticos'], 'Componentes'],
      },
    },
  },
}

export default preview
