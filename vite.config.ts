import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { mdsvex } from 'mdsvex';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    tailwindcss(),
    mdsvex({ extensions: ['.svx'], heading_ids: true, highlight: false }),
    sveltekit({ adapter: adapter({ fallback: '404.html' }), extensions: ['.svelte', '.svx'] }),
  ],
});
