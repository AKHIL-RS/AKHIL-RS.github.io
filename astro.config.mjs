// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://akhil-rs.github.io',
  integrations: [sitemap()],
  trailingSlash: 'ignore',
});
