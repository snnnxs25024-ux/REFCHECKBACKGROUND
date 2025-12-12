import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    // This allows process.env to be used in the client-side code without crashing,
    // although for Vite it's recommended to use import.meta.env
    'process.env': process.env
  }
});