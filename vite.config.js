import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' permite publicar el sitio en cualquier carpeta o hosting estático.
export default defineConfig({
  plugins: [react()],
  base: './',
});
