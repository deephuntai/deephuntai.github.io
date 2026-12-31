import { defineConfig, fontProviders } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://deephuntai.github.io',
  integrations: [mdx(), sitemap()],
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Atkinson',
      cssVariable: '--font-atkinson',
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/atkinson-regular.woff'],
            weight: '400',
            style: 'normal',
          },
          {
            src: ['./src/assets/fonts/atkinson-bold.woff'],
            weight: '700',
            style: 'normal',
          },
        ],
      },
    },
  ],
});
