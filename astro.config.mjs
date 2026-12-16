// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
    site: 'https://example.com',
    vite: {
        optimizeDeps: {
            include: ['astro/toolbar'],
        },
    },
    integrations: [mdx(), sitemap(), icon()],
    markdown: {
        shikiConfig: { theme: 'github-dark' },
    },
    fonts: [
        {
            provider: fontProviders.local(),
            name: 'DM Sans',
            cssVariable: '--font-sans',
            fallbacks: ['sans-serif'],
            options: {
                variants: [
                    {
                        src: ['./src/assets/fonts/dm-sans.ttf'],
                        weight: 400,
                        style: 'normal',
                        display: 'swap',
                    }
                ]
            }
        },
        {
            provider: fontProviders.local(),
            name: 'IBM Plex Mono',
            cssVariable: '--font-mono',
            fallbacks: ['monospace'],
            options: {
                variants: [
                    {
                        src: ['./src/assets/fonts/ibm-plex-mono.ttf'],
                        weight: 400,
                        style: 'normal',
                        display: 'swap',
                    }
                ]
            }
        }
    ],
});