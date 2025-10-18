import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react()],
    define: {
      // For voice therapy (audio-orb uses process.env.API_KEY)
      'process.env.API_KEY': JSON.stringify(env.VITE_GEMINI_API_KEY),
      'process.env.GEMINI_API_KEY': JSON.stringify(env.VITE_GEMINI_API_KEY),
      // For chat therapy
      'import.meta.env.VITE_CHAT_API_KEY': JSON.stringify(env.VITE_CHAT_API_KEY),
    },
    optimizeDeps: {
      include: ['lit', '@google/genai', 'three'],
    },
  };
})
