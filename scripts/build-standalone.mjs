// Gera uma build que funciona com duplo clique (file://), sem servidor:
// cada página vira um script clássico único, com os chunks embutidos.
import { build } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { resolve, join } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const pages = ['index', 'humanas', 'natureza', 'matematica', 'linguagens', 'ads'];

for (const name of pages) {
  await build({
    configFile: false,
    root,
    base: './',
    logLevel: 'warn',
    plugins: [react()],
    build: {
      outDir: 'dist',
      emptyOutDir: name === 'index',
      modulePreload: false,
      cssCodeSplit: true,
      rollupOptions: {
        input: resolve(root, `${name}.html`),
        output: {
          format: 'iife',
          inlineDynamicImports: true,
          entryFileNames: 'assets/[name]-[hash].js',
          assetFileNames: 'assets/[name]-[hash][extname]',
        },
      },
    },
  });
}

// remove module/crossorigin: sem isso o Chrome bloqueia recursos em file://
for (const f of readdirSync(join(root, 'dist')).filter((f) => f.endsWith('.html'))) {
  const p = join(root, 'dist', f);
  let html = readFileSync(p, 'utf8');
  html = html
    .replace(/<script type="module" crossorigin src="([^"]+)"><\/script>/g, '<script defer src="$1"></script>')
    .replace(/<link rel="modulepreload"[^>]*>\s*/g, '')
    .replace(/<link rel="stylesheet" crossorigin href/g, '<link rel="stylesheet" href');
  writeFileSync(p, html);
}
console.log('build standalone ok:', pages.join(', '));
