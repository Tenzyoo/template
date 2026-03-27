import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/YOUR_REPO_NAME/',  // Change this to your repository name
  server: {
    port: 3000,
    open: true
  }
})