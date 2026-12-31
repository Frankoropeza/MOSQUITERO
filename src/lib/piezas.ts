import { getCollection, type CollectionEntry } from 'astro:content';
import { GRUPOS, type GrupoPieza } from '@config/familias';

export { GRUPOS, type GrupoPieza };
export type Pieza = CollectionEntry<'piezas'>['data'];
export const PRECIO_COTIZACION = 'Precio por cotización';
export const hrefPieza = (p: Pick<Pieza, 'grupo' | 'slug'>) => `${GRUPOS[p.grupo].base}${p.slug}/`;
export const precioPieza = (p: Pieza) => p.datos.find(d => d.label === 'Precio')?.value ?? PRECIO_COTIZACION;

export async function piezas(grupo?: GrupoPieza): Promise<Pieza[]> {
  return (await getCollection('piezas')).map(e => e.data)
    .filter(p => !grupo || p.grupo === grupo)
    .sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug, 'es'));
}

const destacadas = ['puerta-corrediza', 'con-velcro', 'para-cama', 'reforzada-para-mascotas',
  'ventana-de-herreria', 'plisado-doble-hoja', 'rodamientos', 'para-condominios'];

export function masBuscadas(todas: Pieza[]) {
  return destacadas.map(slug => {
    const ficha = todas.find(p => p.slug === slug);
    if (!ficha) throw new Error(`Falta la ficha destacada ${slug}`);
    return ficha;
  });
}
