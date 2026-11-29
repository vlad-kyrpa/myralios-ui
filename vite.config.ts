import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // The demo app. dist/ is reserved for the published package (vite.lib.config.ts).
  build: { outDir: 'dist-demo' },
});
