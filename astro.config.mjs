import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
// SITE und BASE setzt der GitHub-Pages-Ablauf (.github/workflows/pages.yml).
// Mit eigener Domain später: site = 'https://deine-domain.de', base weglassen.
export default defineConfig({
  site: process.env.SITE ?? 'https://www.vivid.example',
  base: process.env.BASE ?? '/',
});
