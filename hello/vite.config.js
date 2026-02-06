import { defineConfig } from 'vite'
import myPlugin from './vite-plugin-exemple.js'

export default defineConfig({
  plugins: [
    myPlugin()
  ]
})