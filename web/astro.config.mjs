// @ts-check
import { defineConfig } from 'astro/config';
// import starlight from '@astrojs/starlight';
// import wasm from 'vite-plugin-wasm';
// import topLevelAwait from 'vite-plugin-top-level-await';
export default defineConfig({
    site: 'https://edwbennett.github.io',
    base: '/hello-world',
    output: 'static',
    integrations: [
        // starlight({
        // title: 'Hello World Docs',
        // }),
    ],
    vite: {
        plugins: [
            // wasm(),
            // topLevelAwait(),
        ],
    },
});
