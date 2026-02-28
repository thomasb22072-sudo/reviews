import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Explicitly allow the preview host to fix "blocked host" in this environment
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    allowedHosts: [
      'ta-01kjdrm1zvcccj9sqgswydnpv7-3000.wo-4lq1b47pwfxi6bhbo2a9l5bbf.w.modal.host',
      '.modal.host',
      'localhost',
      '127.0.0.1',
    ],
  },
})
