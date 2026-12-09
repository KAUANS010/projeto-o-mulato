import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' permite publicar em GitHub Pages (subpasta) sem quebrar caminhos
export default defineConfig({ plugins: [react()], base: './' })
