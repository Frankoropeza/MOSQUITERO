import { MEDICION_CONDICION, PRECIOS_REFERENCIA, formatearPrecio, precioMasBajo } from "@config/precios";
export const generales: { question: string; answer: string }[] = [
  {
    question: "¿Cuánto cuesta un mosquitero para ventana?",
    answer: `Un mosquitero para ventana a medida, fabricado e instalado, parte de ${formatearPrecio(PRECIOS_REFERENCIA.fijos.ventana)} en un fijo y llega a ${formatearPrecio(PRECIOS_REFERENCIA.plisados.ventana)} en un plisado, para una ventana de hasta 1.00 × 1.20 m. Si sólo hay que cambiar la malla, desde ${formatearPrecio(PRECIOS_REFERENCIA.cambioDeMalla.ventana)} por hoja. Revisa <a href="/blog/de-que-depende-el-precio-de-un-mosquitero/">de qué depende el precio de un mosquitero</a> antes de comparar tu caso.`,
  },
  {
    question: "¿Cómo mido el vano de mi ventana para pedir un mosquitero?",
    answer:
      "Con un flexómetro metálico, mide por dentro del marco: el <strong>ancho</strong> en tres alturas (arriba, en medio y abajo) y el <strong>alto</strong> en tres puntos (izquierda, centro y derecha). De cada terna, quédate con la <strong>medida menor</strong>. Los vanos casi nunca son perfectamente rectangulares, y una pieza fabricada sobre la medida mayor simplemente no entra. Anota los números en centímetros y mándanoslos con una foto de la ventana completa: con eso confirmamos el tipo y te decimos si el vano necesita algún ajuste antes de fabricar.",
  },
  {
    question: "¿Qué tipos de mosquiteros hay para ventanas y cuál me conviene?",
    answer:
      "Hay seis tipos, y lo que define cuál te conviene es el marco que ya tienes y el uso que le das, no el gusto. Los <strong>corredizos</strong> van con ventanas corredizas; los <strong>abatibles</strong>, con puertas de acceso diario; los <strong>enrollables</strong>, cuando quieres que la malla desaparezca al no usarla; los <strong>plisados</strong>, en vanos amplios y puertas de cristal; los <strong>fijos</strong>, en ventanas que no se abren, y los <strong>magnéticos</strong>, en puertas de paso. Si tu caso no encaja claro en ninguno, mándanos una foto de la ventana abierta: con verla sabemos cuál corresponde y te evitamos pagar la pieza equivocada.",
  },
  {
    question: "¿Hacen mosquiteros a medida o venden medidas estándar?",
    answer:
      "Solo <strong>a medida</strong>. Cada pieza se fabrica con las dimensiones exactas de tu vano; no cortamos sobre medidas de línea ni adaptamos un marco genérico. Es la única forma de que el mosquitero cierre completo, sin las holguras por donde se cuela justo lo que querías dejar afuera.",
  },
  {
    question: "¿Pueden cambiar la malla de un mosquitero que ya tengo?",
    answer:
      "Sí. Si el marco y los herrajes están sanos, se cambia <strong>solo la tela</strong> y la pieza queda funcional otra vez por una fracción de lo que cuesta reponerla. Si el perfil está vencido o torcido, o el herraje ya no sujeta, te lo decimos con franqueza y te damos las dos cifras —reparar y reponer— para que decidas tú con los números enfrente.",
  },
  {
    question: "¿De qué depende el precio de un mosquitero?",
    answer:
      `De tres cosas: las <strong>medidas</strong> del vano, el <strong>tipo</strong> de mosquitero y la <strong>malla</strong> que lleve. Por eso lo que publicamos es un precio de referencia, <strong>desde ${formatearPrecio(precioMasBajo("ventana"))}</strong> en ventana, para una pieza de medida estándar con instalación e IVA incluidos; no es la cotización de tu ventana. Mándanos las medidas y te pasamos el precio <strong>por pieza</strong>, con el tipo y la malla que recomendamos para tu caso.`,
  },
  {
    question: "¿Qué malla conviene en mi caso?",
    // TODO: confirmar con el cliente el catálogo REAL de mallas (nombres y
    // disponibilidad) antes de publicar. La respuesta describe criterios de
    // selección, no productos concretos, justo para no comprometer stock.
    answer:
      "Depende de lo que tengas que resolver, no del precio por metro. Hay malla mosquitera estándar de fibra de vidrio para insecto común, tejidos <strong>reforzados</strong> y más resistentes donde hay perros o gatos que se recargan, y tramas más cerradas para insecto pequeño. Cuéntanos si hay mascotas, si la ventana da a jardín o a la calle y qué tanto te importa conservar la vista: con eso te decimos qué tela pedir y por qué.",
  },
  {
    question: "¿Hacen medición a domicilio?",
    // 2026-09-28: medición sin costo y sin compromiso, como la ofrece la
    // competencia (Frank: «maneja los costos que tiene la competencia»).
    // Fuente única del texto: MEDICION_CONDICION en config/precios.ts.
    answer:
      `Sí, y es <strong>${MEDICION_CONDICION.toLowerCase()}</strong>. Conviene sobre todo cuando el vano es complicado o son <strong>varias piezas</strong> y un error de medición se multiplica. Escríbenos con tu zona y agendamos. Si tu caso es simple, te ahorramos el paso: te decimos cómo medir y listo.`,
  },
  {
    question: "¿Cuánto tardan en entregar e instalar?",
    // TODO: el cliente debe dar el plazo REAL por tipo de pieza. Prohibido poner
    // un número aquí hasta tenerlo verificado (regla: cero contenido fabricado).
    answer:
      "El plazo depende del tipo de pieza y de cuántas sean. Te lo confirmamos <strong>al cotizar</strong>, junto con el precio y por escrito: preferimos darte una fecha que podamos sostener a una cifra bonita que se caiga a la semana.",
  },
];
export function completarFaq(items: {question:string; answer:string}[] = []) {
  const resultado = [...items];
  for (const pregunta of generales) {
    if (resultado.length >= 8) break;
    if (!resultado.some(item => item.question === pregunta.question)) resultado.push(pregunta);
  }
  return resultado;
}
export const stripTags = (html: string) => html.replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').trim();
