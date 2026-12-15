import type { StorybookConfig } from '@storybook/react-vite'
import { mergeConfig } from 'vite'
import { alias } from '../vite.config.ts'

const config: StorybookConfig = {
  // Storybook busca historias en todos los archivos .stories.tsx y .mdx de src/.
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  addons: [
    '@storybook/addon-docs',
    // Panel de accesibilidad: en cada historia muestra los fallos que encuentra
    // (contraste, nombres, textos alternativos…), en la pestaña Accessibility.
    '@storybook/addon-a11y',
  ],
  framework: '@storybook/react-vite',
  // Alias «@/components», el mismo de la app. Storybook ya lee vite.config.ts,
  // pero así queda escrito también aquí y sigue funcionando aunque deje de
  // leerlo. El valor sale de vite.config.ts, para que esté en un solo sitio.
  viteFinal: (configuracion) => mergeConfig(configuracion, { resolve: { alias } }),
  typescript: {
    // La tabla de opciones de la página de documentación se saca de los tipos
    // de TypeScript. Hace falta para Button: sus opciones cambian según lleve
    // texto o solo icono, y la lectura que trae Storybook no lo entiende.
    reactDocgen: 'react-docgen-typescript',
    reactDocgenTypescriptOptions: {
      tsconfigPath: './tsconfig.app.json',
      // Enseña los valores posibles de cada opción, como 'primary' o 'ghost'.
      shouldExtractLiteralValuesFromEnum: true,
      shouldRemoveUndefinedFromOptional: true,
      // Solo las opciones que explica cada componente, no las que trae de
      // HTML (como type o name). Así sale aria-label en Button.
      propFilter: (prop) =>
        !prop.declarations?.length ||
        prop.declarations.some((declaracion) => !declaracion.fileName.includes('node_modules')),
    },
  },
  core: {
    // No enviar datos de uso a Storybook.
    disableTelemetry: true,
  },
  features: {
    // Quita del menú lateral el recuadro de bienvenida «Get started».
    sidebarOnboardingChecklist: false,
  },
}

export default config
