/*import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})*/


import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({

  server: {
    allowedHosts: [
      "vaticanclara-middleemail-5173.codio.io"
    ],

    proxy: {
      '/api': {
        target: 'https://complexarmor-summerbrother-8000.codio.io',
        changeOrigin: true,
        secure: false
      }
    }
  }
})