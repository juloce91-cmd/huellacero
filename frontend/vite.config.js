import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

// El "build" deja los ficheros compilados directamente en backend/public
// para que Express los sirva en produccion. Durante el desarrollo, Vite
// arranca su propio servidor en el 5173 y hace proxy de /api al backend.

export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:3000'
    }
  },
  build: {
    outDir: '../backend/public',
    emptyOutDir: true,
    // No minificamos el codigo para que el navegador (Ctrl+U / DevTools)
    // muestre el JavaScript de forma legible. Tambien generamos sourcemaps
    // para poder ver los .vue originales en la pestaña Sources del navegador.
    minify: false,
    sourcemap: true,
    // Nombres limpios sin hash de cache-busting.
    rollupOptions: {
      output: {
        entryFileNames: 'assets/[name].js',
        chunkFileNames: 'assets/[name].js',
        assetFileNames: 'assets/[name].[ext]'
      }
    }
  }
});
