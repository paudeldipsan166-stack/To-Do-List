import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

// Connects Tailwind CSS v4 directly to Vite
export default defineConfig({
    plugins: [tailwindcss()],
});
