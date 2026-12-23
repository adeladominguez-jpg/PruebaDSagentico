import js from '@eslint/js'
import { defineConfig, globalIgnores } from 'eslint/config'
import reactHooks from 'eslint-plugin-react-hooks'
import { reactRefresh } from 'eslint-plugin-react-refresh'
import globals from 'globals'
import tseslint from 'typescript-eslint'

// Un relleno, un margen o una separación con un número de Tailwind, como pb-24,
// en lugar de un token de espacio, como pb-space-lg.
const espacioAMano =
  '/(^|[\\s:!-])(p|px|py|ps|pe|pt|pr|pb|pl|m|mx|my|ms|me|mt|mr|mb|ml|gap|gap-x|gap-y|space-x|space-y)-(\\d|\\[|\\(|px(?![\\w-]))/'
const mensajeEspacio =
  'Los espacios salen de un token, como p-space-lg (ADR-001, principio 1). Están en docs/tokens.md. Si ninguno sirve, no lo escribas a mano: propón un token.'

export default defineConfig([
  globalIgnores(['dist', 'storybook-static']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite(),
    ],
    languageOptions: {
      ecmaVersion: 2023,
      globals: globals.browser,
    },
  },
  {
    // Las pantallas y los componentes. No los tests, que usan clases de ejemplo,
    // ni antes.tsx, que guarda a la vista los errores de antes de tener reglas.
    files: ['src/screens/**/*.tsx', 'src/components/**/*.tsx'],
    ignores: ['**/*.test.tsx', 'src/screens/antes.tsx'],
    rules: {
      'no-restricted-syntax': [
        'error',
        { selector: `Literal[value=${espacioAMano}]`, message: mensajeEspacio },
        { selector: `TemplateElement[value.raw=${espacioAMano}]`, message: mensajeEspacio },
      ],
    },
  },
])
