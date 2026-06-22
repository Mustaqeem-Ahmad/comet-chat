import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    // Help Vite pre-bundle CometChat's larger ESM modules
    include: [
      '@cometchat/chat-sdk-javascript',
      '@cometchat/chat-uikit-react',
    ],
  },
})
