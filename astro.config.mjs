import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import netlify from '@astrojs/netlify';

// Server output: dynamic routes render on demand (no getStaticPaths needed).
// Sitemap removed for now — re-add once product URLs are live from Shopify.
export default defineConfig({
  site: 'https://goodgoods.co.nz',
  output: 'server',
  adapter: netlify(),
  integrations: [react()],
});
