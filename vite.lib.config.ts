import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/*
 * Builds the publishable package into dist/: index.js (ESM) + styles.css.
 * Type declarations are emitted separately by tsconfig.build.json (see the build:lib script).
 * The demo app is built by vite.config.ts instead.
 */
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    copyPublicDir: false,
    lib: {
      entry: 'src/package.ts',
      formats: ['es'],
      fileName: 'index',
      cssFileName: 'styles',
    },
    cssCodeSplit: false,
    rolldownOptions: {
      // Apps provide React; never bundle it (one copy, no "Invalid hook call").
      external: [/^react($|\/)/, /^react-dom($|\/)/],
      output: {
        // Components use hooks and context; marks the bundle for the Next.js App Router.
        banner: "'use client';",
      },
    },
  },
});
