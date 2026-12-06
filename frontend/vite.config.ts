import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    // Vite refuses requests whose Host header it doesn't recognize. Allow
    // Tailscale's MagicDNS names so `tailscale serve` can forward your
    // iPhone to this dev server (see docs/iphone.md). The server itself still
    // listens only on this Mac; Tailscale is what carries the connection.
    allowedHosts: ['.ts.net'],
    proxy: {
      '/api': 'http://localhost:8000',
      '/photos': 'http://localhost:8000',
      '/geo': 'http://localhost:8000',
    },
  },
})
