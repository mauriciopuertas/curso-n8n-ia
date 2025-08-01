import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    host: '0.0.0.0',
    allowedHosts: [
      '5173-iaw3qa9ati8ldcrzjw6it-7569e807.manusvm.computer',
      '5174-iaw3qa9ati8ldcrzjw6it-7569e807.manusvm.computer'
    ]
  }
})

