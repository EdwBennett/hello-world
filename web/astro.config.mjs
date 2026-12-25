// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import starlight from '@astrojs/starlight';
// import wasm from 'vite-plugin-wasm';
// import topLevelAwait from 'vite-plugin-top-level-await';
export default defineConfig({
    site: 'https://edwbennett.github.io',
    base: '/hello-world',
    output: 'static',
    fonts: [
        {
            provider: fontProviders.google(),
            name: 'Noto Sans',
            cssVariable: '--font-noto-sans',
            subsets: ['latin', 'cyrillic'],
            fallbacks: ['sans-serif'],
        },
    ],
    integrations: [
        starlight({
            title: 'Hello World Docs',
            components: {
                Head: './src/components/Head.astro',
            },
        }),
    ],
    vite: {
        plugins: [
            // wasm(),
            // topLevelAwait(),
        ],
    },
});
