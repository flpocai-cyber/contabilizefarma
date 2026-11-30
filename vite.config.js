import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ isPreview }) => ({
  plugins: [react()],
  appType: isPreview ? 'mpa' : 'spa',
}))
