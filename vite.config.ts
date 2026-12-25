import { copyFile, mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { docs } from './src/config/docs.ts'

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  plugins: [
    tailwindcss(),
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    {
      name: 'docs-route-entries',
      apply: 'build',
      async writeBundle({ dir }) {
        if (!dir) return

        // Serve each React Router route directly on static hosts such as GitHub Pages.
        const index = join(dir, 'index.html')
        await Promise.all(docs.filter(({ path }) => path !== '/').map(async ({ path }) => {
          const routeDir = join(dir, path.slice(1))
          await mkdir(routeDir, { recursive: true })
          await copyFile(index, join(routeDir, 'index.html'))
        }))
      },
    },
  ],
})
