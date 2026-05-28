import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      // Work around broken package entry metadata in the installed lucide-react build.
      'lucide-react': 'lucide-react/dist/cjs/lucide-react.js',
    },
  },
  plugins: [react(),tailwindcss()],
})
