// Compartido por el render Astro, el compilador Markdown y el postbuild.
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import sharp from 'sharp';

export const avif = { quality: 48, effort: 4 };
const originales = new Map();

/** @param {string} src */
async function leer(src) {
  if (!/^\/images\/(?:[\w.-]+\/)*[\w.-]+$/u.test(src) || src.split('/').includes('..')) {
    throw new Error('Ruta de imagen local inválida: ' + src);
  }
  const data = await readFile('public' + src);
  const { width, height } = await sharp(data).metadata();
  if (!width || !height) throw new Error('Imagen sin dimensiones: ' + src);
  const hash = createHash('sha256').update(JSON.stringify([avif, sharp.versions.vips, sharp.versions.heif]))
    .update(data).digest('hex').slice(0, 16);
  return { width, height, hash };
}

/** @param {string} src @param {number[]} anchos */
export async function variantes(src, anchos = [480, 768]) {
  if (!originales.has(src)) originales.set(src, leer(src));
  const { width, height, hash } = await originales.get(src);
  const candidatos = [...new Set(anchos)].filter(w => Number.isInteger(w) && w > 0 && w < width)
    .sort((a, b) => a - b).map(w => '/images/r/' + hash + '-' + w + '.avif ' + w + 'w');
  const srcset = candidatos.length ? [...candidatos, src + ' ' + width + 'w'].join(', ') : undefined;
  return { width, height, srcset };
}

// Para lazy, el navegador puede medir la caja real (incluye @container).
// El resto de la lista cubre los casos sin soporte de sizes="auto" y el LCP.
export const medidas = {
  tarjeta: '(min-width: 1100px) 320px, (min-width: 640px) 46vw, 94vw',
  galeria: '(min-width: 900px) min(42vw, 580px), 94vw',
  miniatura: '(min-width: 900px) min(22vw, 320px), 46vw',
  lateral: '72px',
  ficha: '(min-width: 1024px) min(46vw, 640px), 94vw',
  proyecto: '(min-width: 900px) min(56vw, 800px), 94vw',
  prosa: '(min-width: 1100px) min(64vw, 920px), 94vw',
};

/** @param {boolean} priority @param {string} [loading] */
export function carga(priority, loading) {
  const valor = priority ? 'eager' : 'lazy';
  if (loading && loading !== valor) throw new Error('Img: loading incompatible con priority');
  return valor;
}
