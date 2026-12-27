// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import starlight from '@astrojs/starlight';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
// import wasm from 'vite-plugin-wasm';
// import topLevelAwait from 'vite-plugin-top-level-await';
export default defineConfig({
    site: 'https://edwbennett.github.io',
    base: '/hello-world',
    output: 'static',
    markdown: {
        remarkPlugins: [remarkMath],
        rehypePlugins: [rehypeKatex],
    },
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
            customCss: ['katex/dist/katex.min.css'],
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
