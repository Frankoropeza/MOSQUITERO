export const GRUPOS_PIEZA = [
  'puertas', 'ventanas', 'claros', 'sin-taladrar', 'pabellones', 'mallas', 'refacciones', 'usos',
] as const;

export type GrupoPieza = typeof GRUPOS_PIEZA[number];
export type Familia = GrupoPieza | 'tipos';

function familia(base: string, nombre: string, descripcion: string, foto: string, insignia: string) {
  return { base, nombre, descripcion, foto, insignia, padre: { label: nombre, href: base } };
}

export const GRUPOS = {
  tipos: familia('/mosquiteros/', 'Tipos de mosquiteros', 'Compara cómo abre cada mecanismo y qué espacio necesita.', '/images/showcase/enrollables-1.webp', 'Por mecanismo'),
  puertas: familia('/mosquiteros/para-puertas/', 'Mosquiteros para puertas', 'Elige según el recorrido de la puerta y quién pasa por ella.', '/images/piezas/puerta-mosquitera-de-aluminio-patio.avif', 'Para puertas'),
  ventanas: familia('/mosquiteros/por-tipo-de-ventana/', 'Mosquiteros por tipo de ventana', 'Ubica la hoja, la manija y el marco donde irá la malla.', '/images/piezas/mosquitero-ventana-proyectante-interior.avif', 'Para ventanas'),
  claros: familia('/mosquiteros/grandes-claros/', 'Mosquiteros para grandes claros y terrazas', 'Compara opciones para cubrir una abertura amplia y recuperar el paso.', '/images/piezas/mosquitero-plisado-dos-hojas-terraza.avif', 'Grandes claros'),
  'sin-taladrar': familia('/mosquiteros/sin-taladrar/', 'Mosquiteros sin taladrar', 'Compara las fijaciones según el acabado del marco y el acceso a la manija.', '/images/piezas/mosquitero-con-velcro-ventana.avif', 'Sin taladrar'),
  pabellones: familia('/mosquiteros/pabellones/', 'Pabellones y mosquiteros para cama', 'Encuentra la red que corresponde a la forma de tu cama, litera o hamaca.', '/images/piezas/pabellon-mosquitero-para-cama-matrimonial.avif', 'Pabellones'),
  mallas: familia('/mosquiteros/malla-mosquitera/', 'Malla mosquitera', 'Compara las telas para colocar en tu bastidor o cambiar una malla dañada.', '/images/piezas/malla-mosquitera-fibra-de-vidrio-rollo.avif', 'Malla por metro'),
  refacciones: familia('/mosquiteros/accesorios/', 'Accesorios y refacciones', 'Identifica la pieza que guía, sujeta o cierra tu mosquitero.', '/images/piezas/perfil-aluminio-para-mosquitero-tramos.avif', 'Refacción'),
  usos: familia('/mosquiteros/', 'Mosquiteros por espacio', 'Busca por el uso del inmueble o por la abertura que necesitas cubrir.', '/images/piezas/mosquiteros-para-condominio-ventanas.avif', 'Mosquiteros por uso'),
} satisfies Record<Familia, ReturnType<typeof familia>>;

export function enlaceFamilia(id: Familia) {
  return GRUPOS[id].base + (id === 'usos' || id === 'tipos' ? `#familia-${id}` : '');
}

export const indicesNuevos = ['ventanas', 'claros', 'sin-taladrar', 'pabellones'] as const;
