import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  build: { assetsInlineLimit: Infinity },
  esbuild: { jsx: 'automatic' },
})
