// Solo procesa candidatos que acabaron en el HTML. La caché y el manifiesto
// quedan fuera del starter y del sitio publicado. Dos originales idénticos
// comparten variante. Procesa en paralelo con concurrencia acotada.
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import sharp from 'sharp';
import { avif, variantes } from '../src/lib/imagenes.mjs';

const cache = 'node_modules/.cache/imagenes';
const manifestPath = path.join('.astro', 'variantes.json');
const pendientes = new Map();
const html = (await fs.readdir('dist', { recursive: true })).filter(f => f.endsWith('.html')).sort();
for (const f of html) {
  const h = await fs.readFile(path.join('dist', f), 'utf8');
  for (const [tag] of h.matchAll(/<img\b[^>]*>/g)) {
    const set = tag.match(/\ssrcset="([^"]+)"/)?.[1];
    if (!set?.includes('/images/r/')) continue;
    const src = tag.match(/\ssrc="([^"]+)"/)?.[1];
    if (!src || !/\ssizes="[^"]+"/.test(tag)) throw new Error(f + ': imagen responsive sin src o sizes');
    for (const [, url, w] of set.matchAll(/(\/images\/r\/[a-f0-9]+-\d+\.avif) (\d+)w/g)) {
      if (pendientes.has(url)) continue;
      const { srcset } = await variantes(src, [+w]);
      if (!srcset?.startsWith(url + ' ')) throw new Error(f + ': variante inválida ' + url);
      pendientes.set(url, { src, width: +w });
    }
  }
}

await fs.mkdir(cache, { recursive: true });
await fs.mkdir('dist/images/r', { recursive: true });
let generadas = 0;
const urls = [...pendientes.keys()].sort();
const entradas = new Map();
const concurrencia = Math.max(2, Math.min(8, os.availableParallelism?.() ?? 4));
let indice = 0;

async function procesar() {
  while (indice < urls.length) {
    const url = urls[indice++];
    const { src, width } = pendientes.get(url);
    const file = path.join(cache, path.basename(url));
    try {
      await fs.copyFile(file, 'dist' + url);
    } catch (e) {
      if (e.code !== 'ENOENT') throw e;
      const buf = await sharp('public' + src).resize({ width, withoutEnlargement: true }).avif(avif).toBuffer();
      const tmp = file + '.' + process.pid + '.' + indice;
      await fs.writeFile(tmp, buf);
      await fs.rename(tmp, file);
      await fs.writeFile('dist' + url, buf);
      generadas++;
    }
    const { size } = await fs.stat('dist' + url);
    entradas.set(url, { src, width, bytes: size });
  }
}

await Promise.all(Array.from({ length: Math.min(concurrencia, urls.length || 1) }, procesar));
const manifest = Object.fromEntries(urls.map(url => [url, entradas.get(url)]));
await fs.mkdir(path.dirname(manifestPath), { recursive: true });
await fs.writeFile(manifestPath, JSON.stringify(manifest) + '\n');
console.log('✓ variantes — %d AVIF · %d generadas · %d en caché (%d hilos)', pendientes.size, generadas, pendientes.size - generadas, concurrencia);
