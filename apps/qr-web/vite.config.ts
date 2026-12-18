import preact from '@preact/preset-vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [preact()],
  server: { port: 5173 },
  preview: { port: 8000 },
  build: { target: 'es2020' },
});
