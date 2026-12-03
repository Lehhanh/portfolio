// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// Deployed to GitHub Pages at https://lehhnh.github.io/portfolio/.
// If you move to a custom domain (or a <user>.github.io repo), set `base` to '/'.
export default defineConfig({
  site: 'https://lehhnh.github.io',
  base: '/portfolio',
  trailingSlash: 'ignore',
  integrations: [mdx()],
});
