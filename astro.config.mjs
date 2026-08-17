import { defineConfig } from "astro/config";

// El dominio oficial aún no está confirmado, así que no se fija aquí. Pero un
// build de producción NUNCA debe publicar canonicals ni og:image apuntando a
// localhost: si nadie definió PUBLIC_SITE_URL, se usan las variables que Vercel
// inyecta en el build. localhost queda solo para desarrollo local.
const siteUrl =
  process.env.PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:4321");

export default defineConfig({
  site: siteUrl.replace(/\/$/, ""),
  compressHTML: true,
  prefetch: {
    prefetchAll: true,
  },
});
