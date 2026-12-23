import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

// The capital letters matter: GitHub Pages serves the site at this path.
export default defineConfig({base: '/Art-Of-Building/', plugins: [react()], build: {chunkSizeWarningLimit: 1200}});
