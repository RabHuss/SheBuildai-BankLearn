import { defineConfig } from 'vite';

// base './' keeps every asset path relative, so the build works inside Capacitor's WebView.
export default defineConfig({
  base: './',
  build: { outDir: 'dist', assetsInlineLimit: 0 }
});
