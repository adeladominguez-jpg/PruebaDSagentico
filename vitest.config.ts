import { defineConfig, mergeConfig } from 'vitest/config'
import viteConfig from './vite.config.ts'

// Configuración de los tests de lógica (npm test). Parte de la de la app, así
// que tiene los mismos plugins y el mismo alias «@/components».
export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      // Los tests corren en jsdom, un navegador simulado: no dibuja nada, pero
      // tiene la página, sus elementos y sus eventos.
      environment: 'jsdom',
      // Un test por componente, junto a él: src/components/Button.test.tsx.
      include: ['src/**/*.test.tsx'],
      setupFiles: ['./src/test/setup.ts'],
    },
  }),
)
