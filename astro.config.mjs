// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://pitchaya-utaisincharoen.vercel.app',

  integrations: [sitemap()],

  vite: {
    plugins: [tailwindcss()],
  },

  // Fonts are downloaded at build time and self-hosted from this origin:
  // no requests to Google at runtime, no layout shift from a late webfont.
  //
  // Two faces, roles reversed from the usual pairing: JetBrains Mono carries
  // headings and identity (the instrument's own readout), Source Serif 4
  // carries reading copy. Mono is never relegated to small labels only.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'JetBrains Mono',
      cssVariable: '--font-jetbrains-mono',
      weights: [400, 500, 600],
      styles: ['normal'],
      fallbacks: ['ui-monospace', 'SFMono-Regular', 'monospace'],
    },
    {
      provider: fontProviders.google(),
      name: 'Source Serif 4',
      cssVariable: '--font-source-serif',
      weights: [400, 500, 600],
      styles: ['normal', 'italic'],
      fallbacks: ['Iowan Old Style', 'Georgia', 'serif'],
    },
  ],
});
