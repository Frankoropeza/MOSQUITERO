// Sitio estático con rutas canónicas terminadas en diagonal.
// @ts-check
import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

// ─────────────────────────────────────────────────────────────────────────────
// PATH ALIASES (resolve.alias) — DEBEN coincidir con compilerOptions.paths de
// tsconfig.json. tsconfig resuelve los tipos; Vite/Rollup resuelve el bundle en
// build. Sin esto, los layouts/páginas que importan "@components/*" compilan en
// el editor pero REVIENTAN en `astro build` (Could not resolve). Los alias hacen
// que los imports funcionen a cualquier profundidad de ruta (no más ../../).
// ─────────────────────────────────────────────────────────────────────────────
/** @param {string} p */
const r = (p) => fileURLToPath(new URL(p, import.meta.url));

// ─────────────────────────────────────────────────────────────────────────────
// Opciones de sitemap. Origen del patrón: PROYECTORED (filter + serialize con
// prioridades por sección). Política canónica B5: trailingSlash 'never' + site
// correcto → canonical normalizado. Ajusta el regex de categorías a los slugs
// reales del cliente (deben coincidir con TAXONOMY en src/config/site.ts).
// ─────────────────────────────────────────────────────────────────────────────
// Fecha del último commit que modificó la fuente de cada ruta.
const fechas = new Map();
for (const bloque of execFileSync('git', ['log','--format=%x00%cI','--name-only','--','src/pages','src/content','src/data'], {encoding:'utf8'}).split('\0')) {
  const [fecha, ...archivos] = bloque.trim().split(/\n+/);
  for (const archivo of archivos) if (!fechas.has(archivo)) fechas.set(archivo, fecha);
}
/** @param {string} url */
function fechaDeRuta(url) {
  const ruta = new URL(url).pathname.replace(/^\/|\/$/g, '');
  const [area, slug] = ruta.split('/');
  const colecciones = new Map([['blog','articulos'],['servicios','servicios'],['mosquiteros','productos'],['cobertura','zonas']]);
  const base = 'src/pages/' + ruta;
  // Mallas, refacciones y usos salen de la colección `piezas`.
  const pieza = area === 'mosquiteros' ? fechas.get('src/content/piezas/' + ruta.split('/').at(-1) + '.md') : undefined;
  const coleccion = 'src/content/' + colecciones.get(area) + '/' + slug;
  let fuenteBlog = 'src/pages/blog/[...page].astro';
  if (slug === 'tag') fuenteBlog = 'src/pages/blog/tag/[tag]/[...page].astro';
  if (slug === 'categoria') fuenteBlog = 'src/pages/blog/categoria/[categoria]/[...page].astro';
  // Familias sin página propia: su texto vive en paginas-familia.ts.
  const familia = area === 'mosquiteros' ? fechas.get('src/data/paginas-familia.ts') : undefined;
  return pieza ?? fechas.get(ruta ? base + '.astro' : 'src/pages/index.astro') ?? fechas.get(`${base}/index.astro`) ??
    fechas.get(coleccion + '.md') ?? fechas.get(coleccion + '.mdx') ?? (area === 'blog' ? fechas.get(fuenteBlog) : familia);
}
/** @type {import('@astrojs/sitemap').SitemapOptions} */
const sitemapOptions = {
  filter: (page) =>
    !page.includes('/404') &&
    !page.includes('/_') &&
    !page.includes('/admin'),

  // Prioridades por tipo de página: home y categorías empujan más que fichas.
  serialize(item) {
    const url = item.url;

    // Home
    if (url === 'https://mosquitero.mx/') {
      item.priority = 1.0;
      item.changefreq = /** @type {any} */ ('weekly');
    }
    // Landing de categoría (L2) — reemplaza con los slugs reales del cliente.
    else if (/\/(productos|servicios|blog|cobertura)\/?$/.test(url)) {
      item.priority = 0.9;
      item.changefreq = /** @type {any} */ ('monthly');
    }
    // Fichas internas (L3/L4): producto/servicio/zona individual.
    else if (/\/(productos|servicios|blog|cobertura)\/[^/]+\/?$/.test(url)) {
      item.priority = 0.8;
      item.changefreq = /** @type {any} */ ('monthly');
    }
    // Blog
    else if (url.includes('/blog/')) {
      item.priority = 0.6;
      item.changefreq = /** @type {any} */ ('monthly');
    }
    // Resto (contacto, nosotros, etc.)
    else {
      item.priority = 0.7;
      item.changefreq = /** @type {any} */ ('monthly');
    }

    item.lastmod = fechaDeRuta(url);
    return item;
  },
};

// ─────────────────────────────────────────────────────────────────────────────
export default defineConfig({
  site: 'https://mosquitero.mx', // URL canónica con protocolo, sin slash final. Debe = SITE.url en config/site.ts.
  output: 'static',
  compressHTML: true,
  trailingSlash: 'always', // MEDIDO en producción 2026-08-12: mosquitero.mx redirige 308 sin-slash→con-slash. Debe = SITE.trailingSlash.
  build: { format: 'directory' }, // Explícito: coincide con el trailingSlash:'always' medido (dist/ruta/index.html).

  integrations: [sitemap(sitemapOptions), mdx()],

  vite: {
    build: { assetsInlineLimit: (file) => file.endsWith('.js') ? false : undefined },
    // cacheDir local: evita colisiones de permisos entre sesiones/worktrees.
    cacheDir: '.astro/vite',
    resolve: {
      // Espejo EXACTO de tsconfig.json compilerOptions.paths (sin el /*).
      alias: {
        '@config': r('./src/config'),
        '@lib': r('./src/lib'),
        '@layouts': r('./src/layouts'),
        '@components': r('./src/components'),
        '@content': r('./src/content'),
      },
    },
  },
});
