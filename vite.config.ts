import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    port: 5173,
    host: true, // allow external access
    allowedHosts: [
      ".ngrok-free.app",
      ".ngrok-free.dev" // wildcard for all ngrok domains
    ]
  }
})
