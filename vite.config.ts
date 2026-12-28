import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { portfolioPlugin } from './build/portfolio-plugin.ts';

export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss(), portfolioPlugin()],
});
