import { defineConfig } from 'vite'
import { resolve } from "path";

// https://vite.dev/config/
export default defineConfig({
  base: '/coinflip-owlbear/',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        flipheads: resolve(__dirname, 'flip-heads.html'),
        fliptails: resolve(__dirname, 'flip-tails.html'),
      },
    },
  },
  server: {
    cors: {
      origin: "https://www.owlbear.rodeo",
    },
  },
})
