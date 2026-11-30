import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function fileProtocolCompatibleHtml() {
  return {
    name: 'file-protocol-compatible-html',
    enforce: 'post',
    transformIndexHtml(html) {
      return html
        .replace(/<script type="module" crossorigin src="([^"]+)"><\/script>/g, '<script defer src="$1"></script>')
        .replace(/<link rel="stylesheet" crossorigin href="([^"]+)">/g, '<link rel="stylesheet" href="$1">');
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), fileProtocolCompatibleHtml()],
  build: {
    rollupOptions: {
      output: {
        format: 'iife',
      },
    },
  },
});
