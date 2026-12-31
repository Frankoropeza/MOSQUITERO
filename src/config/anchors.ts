import { tagLabel } from '@config/tags';
import { GRUPOS, indicesNuevos, type GrupoPieza } from './familias';

type Entrada = { kw: string; variantes: readonly string[] };
export const ANCHORS: Record<string, Entrada> = {};

function registrar(base: string, filas: string) {
  for (const fila of filas.trim().split('\n')) {
    const [slug, kw, ...variantes] = fila.split('|');
    const ruta = slug ? `${base}${slug}/` : base;
    if (!kw || ANCHORS[ruta]) throw new Error(`Ancla inválida o duplicada: ${ruta}`);
    ANCHORS[ruta] = { kw, variantes };
  }
}

registrar('/', `
|Mosquitero para ventana|Mosquiteros para ventanas|Mosquiteros a medida|Mosquiteros de aluminio
mosquiteros|Tipos de mosquiteros|Catálogo de mosquiteros
servicios|Mosquiteros a domicilio|Servicios de mosquiteros
cobertura|Mosquiteros en CDMX y Edomex|Zonas de cobertura
contacto|Cotizar mosquiteros|Cotización de mosquiteros a medida
blog|Guías de mosquiteros|Blog de mosquiteros
aviso-de-privacidad|Aviso de privacidad
`);
registrar('/mosquiteros/', `
para-puertas|Mosquitero para puerta|Mosquiteros para puertas|Puerta mosquitero|Puerta con mosquitero|Puerta mosquitero de aluminio|Mosquitero de aluminio para puerta
para-ventanas-de-aluminio|Mosquiteros para ventanas de aluminio|Mosquitero para ventana de aluminio|Mosquitero de aluminio|Precio de mosquiteros para ventanas de aluminio
magneticos|Mosquitero magnético|Mosquitero de imán|Mosquiteros magnéticos|Mosquitero para puerta con imán
enrollables|Mosquitero enrollable|Mosquiteros enrollables|Mosquitero enrollable para puerta|Mosquitero enrollable para ventana
corredizos|Mosquitero corredizo|Mosquiteros corredizos|Mosquitero corredizo para ventana
fijos|Mosquitero fijo de aluminio|Mosquitero fijo|Mosquiteros fijos
plisados|Mosquitero plisado|Mosquiteros plisados
abatibles|Mosquitero abatible|Mosquiteros abatibles
accesorios|Accesorios para mosquiteros|Refacciones para mosquitero
malla-mosquitera|Malla mosquitera|Tela mosquitera|Malla mosquitera por metro
para-balcones-y-terrazas|Mosquitero para balcón y terraza|Mosquitero para terraza
para-domos-y-cubos-de-luz|Mosquitero para domo y cubo de luz|Mosquitero para domo
para-restaurantes-y-negocios|Mosquiteros para restaurantes y negocios|Mosquiteros para restaurantes
para-condominios|Mosquiteros para condominios
`);
registrar('/servicios/', `
fabricacion|Fabricación de mosquiteros|Fabricación de mosquiteros a medida
instalacion|Instalación de mosquiteros|Instalar mosquiteros
medicion|Medición de mosquiteros|Medición a domicilio para mosquiteros
reparacion|Reparación de mosquiteros|Cambio de malla de mosquitero|Reparar mosquitero
`);
registrar('/cobertura/', `
cdmx|Mosquiteros en CDMX
edomex|Mosquiteros en Estado de México|Mosquiteros en Edomex
`);
registrar('/blog/', `
como-medir-ventana-mosquitero|Cómo medir una ventana para mosquitero|Cómo medir tu ventana
tipos-de-mosquitero-cual-elegir|Qué tipo de mosquitero elegir|Cuál mosquitero elegir
tipos-de-malla-mosquitero|Malla para mosquitero|Tipos de malla para mosquitero
de-que-depende-el-precio-de-un-mosquitero|Precio de un mosquitero|Cuánto cuesta un mosquitero|Precio de mosquiteros
mantenimiento-limpieza-mosquiteros|Limpieza de mosquiteros|Mantenimiento de mosquiteros
reparar-o-reponer-un-mosquitero|Reparar o reponer un mosquitero
por-que-mosquiteros-a-medida|Por qué un mosquitero a medida
que-preguntar-antes-de-contratar-mosquiteros|Qué preguntar antes de contratar mosquiteros
como-trabajamos-de-la-medida-a-la-instalacion|Cómo fabricamos e instalamos mosquiteros
zancudos-grandes-son-peligrosos|Zancudos grandes|¿Los zancudos grandes pican?
tipos-de-zancudos-en-mexico|Tipos de zancudos|Zancudos en México
como-eliminar-zancudos-del-cuarto|Cómo eliminar zancudos del cuarto|Cómo ahuyentar zancudos
por-que-me-pican-mas-los-zancudos|Por qué me pican mucho los zancudos|Picaduras de zancudos
mosquitos-pequenos-en-casa|Mosquitos pequeños en casa
remedios-caseros-para-zancudos|Remedios caseros para zancudos|Plantas contra zancudos
temporada-de-zancudos-en-cdmx|Temporada de zancudos en la CDMX
zancudos-y-mascotas|Zancudos y mascotas|¿Los zancudos pican a los perros?
malla-mosquitera-metalica-o-fibra-de-vidrio|Malla mosquitera metálica|Malla mosquitero metálica|Tela mosquitera metálica
malla-mosquitera-galvanizada-o-acero-inoxidable|Malla mosquitera galvanizada|Malla mosquitera de acero inoxidable
tela-mosquitera-de-plastico|Tela mosquitera de plástico|Tela para mosquitero|Malla mosquitera plástica
malla-mosquitera-negra-o-gris|Malla mosquitera negra o gris
mosquitero-y-persiana-en-la-misma-ventana|Mosquitero con persiana
mosquitero-para-ventana-descuadrada|Mosquitero para ventana descuadrada
mosquitero-para-bano|Mosquitero para baño
mosquitero-o-malla-de-seguridad|Mosquitero o malla de seguridad
mosquitero-para-ventana-con-manija|Mosquitero para ventana con manija
malla-para-gatos-y-perros|Malla para gatos|Malla mosquitera para mascotas
mosquitero-que-no-se-vea|Mosquitero que casi no se ve
la-malla-mosquitera-quita-aire-y-luz|Malla mosquitera, aire y luz
como-cambiar-la-malla-de-un-mosquitero|Cómo cambiar la malla de un mosquitero|Cómo reparar un mosquitero roto
como-quitar-un-mosquitero-de-la-ventana|Cómo quitar un mosquitero de la ventana
como-hacer-un-mosquitero-para-ventana|Cómo hacer un mosquitero para ventana|Cómo hacer un mosquitero
como-poner-tela-mosquitera-en-ventana-sin-marco|Tela mosquitera en ventanas sin marco
como-colocar-mosquitero-en-ventana-corrediza|Cómo colocar mosquitero en ventana corrediza
como-poner-mosquitero-en-ventana-de-aluminio|Cómo poner mosquiteros en ventanas|Cómo poner un mosquitero en ventana de aluminio
perfiles-de-aluminio-para-mosquitero|Perfil de aluminio para mosquitero|Tipos de perfiles para mosquitero|Perfil para mosquitero
mosquitero-para-ventana-de-herreria|Cómo pegar mosquitero en metal|Mosquitero en ventana de herrería, paso a paso
como-hacer-un-mosquitero-para-puerta|Cómo hacer un mosquitero para puerta
mosquitero-de-aluminio-pvc-o-madera|Mosquitero de aluminio, PVC o madera|Materiales para mosquitero
mosquitero-magnetico-o-abatible-para-puerta|Mosquitero magnético o abatible
mosquitero-ajustable-o-a-medida|Mosquitero ajustable o a medida
puertas-con-mosquitero-modernas|Puertas con mosquitero modernas|Puertas con malla mosquitera
puerta-corrediza-de-aluminio-con-mosquitero|Puerta corrediza de aluminio con mosquitero
mosquitero-para-cama-o-para-ventana|Mosquitero para cama|Mosquitero para bebé
ventanas-de-aluminio-con-mosquitero|Ventanas de aluminio con mosquitero|Ventanas con mosquitero
mosquiteros-para-departamento-rentado|Mosquiteros para departamento rentado
donde-comprar-mosquiteros-en-cdmx|Dónde comprar mosquiteros|Dónde comprar malla mosquitera
mosquitero-sin-taladrar|Mosquitero sin taladrar
mosquitero-para-terraza-grande|Mosquitero para terraza grande
mosquitero-antipolen-sirve|Mosquitero antipolen
puerta-mosquitera-para-perro|Puerta mosquitera para perro
`);

for (const id of indicesNuevos) ANCHORS[GRUPOS[id].base] = { kw: GRUPOS[id].nombre, variantes: [] };

const palabras: Record<GrupoPieza, string> = {
  puertas: `
puerta-mosquitera-de-aluminio|Puerta mosquitera de aluminio
puerta-corrediza|Mosquitero para puerta corrediza
puerta-doble-hoja|Mosquitero para puerta doble
puerta-enrollable-lateral|Mosquitero enrollable para puerta
puerta-con-chapa|Puerta mosquitera con chapa
paso-para-mascotas|Mosquitero con puerta para mascota
cortina-de-cadena|Cortina de cadena para puerta`,
  ventanas: `
ventana-proyectante|Mosquitero para ventana proyectante
ventana-de-herreria|Mosquitero para ventana de herrería
ventana-de-pvc|Mosquitero para ventana de PVC
ventana-de-madera|Mosquitero para ventana de madera
ventana-abatible|Mosquitero para ventana abatible
para-ventanal|Mosquitero para ventanal
ventana-con-proteccion|Mosquitero para ventana con protección
ventila-de-bano|Mosquitero para ventila de baño`,
  claros: `
motorizado|Mosquitero motorizado
plisado-doble-hoja|Mosquitero plisado de dos hojas
en-esquina|Mosquitero en esquina
cortina-enrollable-exterior|Cortina enrollable de malla para terraza
para-pergola|Mosquitero para pérgola`,
  'sin-taladrar': `
con-velcro|Mosquitero con velcro
marco-magnetico|Mosquitero magnético para ventana
ajustable|Mosquitero ajustable
kit-para-armar|Kit de mosquitero para armar
con-trampilla|Mosquitero con trampilla para manija
con-clips|Mosquitero desmontable con clips`,
  pabellones: `
para-cama|Pabellón mosquitero para cama
para-cuna|Mosquitero para cuna
para-litera|Mosquitero para litera
para-hamaca|Mosquitero para hamaca`,
  mallas: `
fibra-de-vidrio|Malla mosquitera de fibra de vidrio
aluminio|Malla mosquitera de aluminio
reforzada-para-mascotas|Malla reforzada para mascotas
acero-inoxidable|Malla de acero inoxidable para mosquitero
de-sombra|Malla de sombra para ventana
galvanizada|Malla mosquitera galvanizada
de-plastico|Malla mosquitera de plástico
para-insectos-pequenos|Malla para insectos pequeños
antipolen|Malla antipolen
alta-visibilidad|Malla mosquitera de alta visibilidad
plisada|Malla plisada para mosquitero`,
  refacciones: `
perfil-de-aluminio|Solera y perfil para mosquitero|Solera para mosquitero
esquineros|Esquineros para mosquitero
junquillo|Junquillo para mosquitero
felpa|Felpa para mosquitero corredizo
rodamientos|Carretillas para mosquitero corredizo|Rodamientos para mosquitero
herrajes|Herrajes para mosquitero
rodillo-para-junquillo|Rodillo para junquillo
parches|Parches para mosquitero
cinta-magnetica|Cinta magnética para mosquitero
cinta-velcro|Cinta velcro para mosquitero
clips-de-sujecion|Clips para mosquitero
riel-y-guia|Riel para mosquitero corredizo
resorte-para-enrollable|Resorte para mosquitero enrollable
cordon-para-plisado|Hilo para mosquitero plisado
cepillo-bajo-puerta|Cepillo guardapolvo para puerta mosquitera
cierrapuertas|Cierrapuertas para mosquitero`,
  usos: `
para-arquitectos-y-constructoras|Arquitectos y constructoras
para-hoteles|Hoteles y cabañas
para-escuelas|Escuelas y guarderías
para-clinicas-y-consultorios|Clínicas y consultorios
para-bodegas-y-naves|Bodegas y naves industriales
para-rejillas-y-ventilas|Rejillas y ventilas`,
};
for (const grupo of Object.keys(palabras) as GrupoPieza[]) registrar(GRUPOS[grupo].base, palabras[grupo]);

export function anchorText(href: string, opts: { variante?: number; minuscula?: boolean } = {}): string {
  const path = (href.split(/[?#]/, 1)[0] || '/').replace(/\/+$/, '') + '/';
  if (path.startsWith('/blog/categoria/')) {
    const slug = path.slice('/blog/categoria/'.length, -1);
    const labels: Record<string,string> = {guias:'Guías',mantenimiento:'Mantenimiento','tipos-de-malla':'Tipos de malla','la-marca':'Cómo trabajamos',novedades:'Novedades',general:'General',instalacion:'Instalación',zancudos:'Zancudos e insectos'};
    return labels[slug] ?? slug.replace(/-/g,' ');
  }
  if (path.startsWith('/blog/tag/')) return tagLabel(path.slice('/blog/tag/'.length,-1));
  const a = ANCHORS[path];
  if (!a) throw new Error(`[anchors] Ruta interna sin anchor: ${path}`);
  const t = opts.variante === undefined ? a.kw : a.variantes[opts.variante] ?? a.kw;
  return opts.minuscula && t !== 'CDMX' ? t.charAt(0).toLowerCase() + t.slice(1) : t;
}

export const PRIORIDAD_ENLACES = ['/mosquiteros/para-puertas/', '/mosquiteros/para-ventanas-de-aluminio/', '/mosquiteros/magneticos/', '/mosquiteros/enrollables/', '/mosquiteros/corredizos/', '/mosquiteros/fijos/', '/mosquiteros/abatibles/', '/mosquiteros/plisados/', '/mosquiteros/accesorios/'] as const;
