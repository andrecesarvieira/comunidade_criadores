import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  site: 'https://andrecesarvieira.github.io',
  base: '/comunidade_criadores',
  publicDir: './docs/public',
  trailingSlash: 'ignore',
  vite: {
    plugins: [tailwindcss()]
  }
})
