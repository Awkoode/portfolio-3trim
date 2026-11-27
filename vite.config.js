import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

const r = (p) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        index: r('./index.html'),
        humanas: r('./humanas.html'),
        natureza: r('./natureza.html'),
        matematica: r('./matematica.html'),
        linguagens: r('./linguagens.html'),
        ads: r('./ads.html'),
      },
    },
  },
});
