// Banners de la barra lateral. Cada uno lleva a una página propia del sitio;
// el titular y el apoyo salen de lo que esa página ya dice.
export interface BannerLateral {
  id: string;
  titular: string;
  apoyo: string;
  /** Palabra clave de la página de destino. */
  ancla: string;
  href: string;
  alt: string;
  /** Se comparan con la dirección de la página: primero el producto, después la ocasión. */
  producto?: RegExp;
  ocasion?: RegExp;
}

export const BANNERS: BannerLateral[] = [
  { id: 'corredizo', titular: 'Corre junto a tu ventana', apoyo: 'Marco de aluminio a medida y malla reemplazable.', ancla: 'Mosquitero corredizo', href: '/mosquiteros/corredizos/', alt: 'Ventana corrediza de una sala con mosquitero de aluminio', producto: /(?:^|-)(?:corrediza|ventana-de-aluminio|ventanas-de-aluminio)/ },
  { id: 'magnetico', titular: 'Se cierra detrás de ti', apoyo: 'Pasas empujando y los imanes juntan la malla.', ancla: 'Mosquitero magnético', href: '/mosquiteros/magneticos/', alt: 'Una persona cruza una puerta con mosquitero magnético', producto: /(?:^|-)(?:puerta-corrediza|magnetico|para-puerta)/ },
  { id: 'abatible', titular: 'Abre y cierra todo el día', apoyo: 'Con bisagras y cierre automático.', ancla: 'Mosquitero abatible', href: '/mosquiteros/abatibles/', alt: 'Puerta mosquitera abatible en la entrada de una casa', producto: /(?:^|-)(?:puertas|manija)/ },
  { id: 'enrollable', titular: 'Baja solo cuando lo usas', apoyo: 'Después la malla se guarda en su cajón.', ancla: 'Mosquitero enrollable', href: '/mosquiteros/enrollables/', alt: 'Ventana de recámara con mosquitero enrollable a media altura', producto: /(?:^|-)(?:persiana|no-se-vea|ajustable|departamento|cama)/, ocasion: /(?:^|-)(?:zancudos-del-cuarto)/ },
  { id: 'terraza', titular: 'Ventila sin perder la terraza', apoyo: 'La malla plisada se recoge hacia un lado.', ancla: 'Mosquitero para terraza', href: '/mosquiteros/para-balcones-y-terrazas/', alt: 'Puerta amplia a la terraza con mosquitero plisado', producto: /(?:^|-)(?:aire-y-luz|seguridad)/, ocasion: /(?:^|-)(?:temporada)/ },
  { id: 'malla', titular: 'Una malla para cada ventana', apoyo: 'Cinco materiales, por metro o en tu marco.', ancla: 'Malla mosquitera', href: '/mosquiteros/malla-mosquitera/', alt: 'Rollo de malla mosquitera extendido sobre una mesa', producto: /(?:^|-)(?:malla-mosquitera|tela|malla-mosquitero|malla-de)/ },
  { id: 'mascotas', titular: 'Ventila con mascotas en casa', apoyo: 'Malla por metro para puertas y ventanas.', ancla: 'Malla para mascotas', href: '/mosquiteros/malla-mosquitera/reforzada-para-mascotas/', alt: 'Perro sentado detrás de una puerta con mosquitero', producto: /(?:^|-)(?:gatos|mascotas)/ },
  { id: 'medicion', titular: 'Nosotros tomamos las medidas', apoyo: 'Vamos a tu domicilio y revisamos el marco.', ancla: 'Medición a domicilio', href: '/servicios/medicion/', alt: 'Cinta métrica extendida de lado a lado en una ventana', producto: /(?:^|-)(?:medir|a-medida|precio|preguntar|descuadrada)/ },
  { id: 'reparacion', titular: 'Cambia solo la malla', apoyo: 'Si el bastidor aguanta, se queda el mismo.', ancla: 'Reparación de mosquiteros', href: '/servicios/reparacion/', alt: 'Cambio de malla de un mosquitero sobre una mesa', producto: /(?:^|-)(?:reparar|mantenimiento|quitar|cambiar)/ },
  { id: 'instalacion', titular: 'Lo dejamos funcionando', apoyo: 'Revisamos que cierre y corra antes de irnos.', ancla: 'Instalación de mosquiteros', href: '/servicios/instalacion/', alt: 'Unas manos fijan un mosquitero al marco de la ventana', producto: /(?:^|-)(?:poner|colocar|comprar|trabajamos)/ },
  { id: 'accesorios', titular: 'Las piezas, por separado', apoyo: 'Malla, perfiles, herrajes y rodamientos.', ancla: 'Accesorios para mosquitero', href: '/mosquiteros/accesorios/', alt: 'Rollos de malla, perfiles de aluminio y cordón sobre una mesa', producto: /(?:^|-)(?:como-hacer|perfiles)/ },
  { id: 'fijo', titular: 'Se monta y se queda', apoyo: 'Sin mecanismo, para ventanas de poco uso.', ancla: 'Mosquitero fijo', href: '/mosquiteros/fijos/', alt: 'Ventana de baño con mosquitero fijo de aluminio', producto: /(?:^|-)(?:bano|herreria|pvc)/, ocasion: /(?:^|-)(?:tipos-de-mosquitero)/ },
];

const limpia = (ruta: string) => ruta.replace(/#.*$/, '').replace(/\.html$/, '').replace(/\/+$/, '') || '/';

/** Primero por producto y después por ocasión; si ninguno coincide, reparte según la dirección. Nunca enlaza a la página actual. */
export function elegirBanner(ruta: string, excluir: string[] = []): BannerLateral | undefined {
  const actual = limpia(ruta);
  const fuera = new Set([actual, ...excluir.map(limpia)]);
  const libres = BANNERS.filter((b) => !fuera.has(limpia(b.href)));
  const slug = actual.split('/').pop() ?? '';
  const suma = [...actual].reduce((t, c) => t + c.charCodeAt(0), 0);
  // Entre varios productos gana el que se nombra antes en la dirección.
  const nombrado = libres
    .map((b) => ({ b, en: b.producto ? slug.search(b.producto) : -1 }))
    .filter((x) => x.en >= 0)
    .sort((x, y) => x.en - y.en)[0]?.b;
  return nombrado ?? libres.find((b) => b.ocasion?.test(slug)) ?? libres[suma % libres.length];
}
