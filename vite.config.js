import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/coinflip-owlbear/',
  server: {
    cors: {
      origin: "https://www.owlbear.rodeo",
    },
  },
})
