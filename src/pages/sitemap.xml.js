// Sitemap generado con la dirección de `site` (astro.config.mjs). Agrega aquí las rutas nuevas.
const PATHS = ["/"];

export const GET = ({ site }) => {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = PATHS.map(
    (path) => `  <url><loc>${new URL(path, site).href}</loc><lastmod>${lastmod}</lastmod></url>`,
  ).join("\n");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};
