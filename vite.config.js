import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 8080,      // matches .vscode/launch.json ("Launch Chrome" → http://localhost:8080)
    strictPort: true,
    open: true,      // opens the browser automatically on `npm run dev`
  },
})
