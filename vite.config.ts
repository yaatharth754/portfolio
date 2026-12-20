import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        /* Split the heavy vendors out of the entry chunk so each piece is
           cacheable on its own and the main bundle stays under the 500 kB
           warning threshold. Behaviour is identical — same modules, same order. */
        manualChunks: {
          react: ['react', 'react-dom'],
          motion: ['framer-motion', 'animejs'],
          ogl: ['ogl'],
        },
      },
    },
  },
});
