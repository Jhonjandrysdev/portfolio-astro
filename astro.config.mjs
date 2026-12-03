// @ts-check
import { defineConfig } from 'astro/config';

import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';

// Dirección pública del sitio: de aquí salen el canonical, las etiquetas sociales, robots.txt y el sitemap.
const SITE = (process.env.PUBLIC_SITE_URL || 'https://jhonjandrysdev.com').replace(/\/+$/, '');

// https://astro.build/config
export default defineConfig({
  site: SITE,
  integrations: [tailwind(), react()]
});
