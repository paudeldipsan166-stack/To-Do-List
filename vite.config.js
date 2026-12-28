import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Connects React (automatic JSX + Fast Refresh) and Tailwind CSS v4 to Vite
export default defineConfig({
    plugins: [react(), tailwindcss()],
});
