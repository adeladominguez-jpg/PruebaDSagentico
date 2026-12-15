import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { defineConfig, type AliasOptions } from 'vite'

// Alias de los componentes: «@/components» es el índice src/components/index.ts.
// Solo existe esa forma exacta. «@/components/Button» no funciona, para que todo
// el proyecto use el índice. TypeScript tiene el mismo alias en tsconfig.app.json,
// y Storybook lo toma de aquí (.storybook/main.ts).
export const alias: AliasOptions = [
  {
    find: /^@\/components$/,
    replacement: fileURLToPath(new URL('./src/components/index.ts', import.meta.url)),
  },
]

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias },
  server: {
    // La app siempre se abre en http://localhost:3000.
    port: 3000,
    // Si el puerto 3000 está ocupado, avisa con un error en vez de usar otro.
    strictPort: true,
  },
})
