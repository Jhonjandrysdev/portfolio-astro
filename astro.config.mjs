// @ts-check
import { defineConfig } from 'astro/config';

import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';

// Dirección pública del sitio: de aquí salen el canonical, las etiquetas sociales, robots.txt y el sitemap.
// Al comprar el dominio, define PUBLIC_SITE_URL en Vercel (o cambia el valor por defecto) y vuelve a publicar.
const SITE = (process.env.PUBLIC_SITE_URL || 'https://jhonjandrysdev.vercel.app').replace(/\/+$/, '');

// https://astro.build/config
export default defineConfig({
  site: SITE,
  integrations: [tailwind(), react()]
});
