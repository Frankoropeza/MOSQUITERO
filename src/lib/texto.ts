export type Segmento =
  | { tipo: 'texto'; valor: string }
  | { tipo: 'negrita'; valor: string }
  | { tipo: 'enlace'; valor: string; href: string };

const PATRON = /\[([^\]]+)\]\((\/(?![\/\\])[^)\s]*)\)|\*\*([^*]+)\*\*/g;

export function segmentos(texto: string): Segmento[] {
  const out: Segmento[] = [];
  let ultimo = 0;
  for (const m of texto.matchAll(PATRON)) {
    if (m.index! > ultimo) out.push({ tipo: 'texto', valor: texto.slice(ultimo, m.index) });
    if (m[1]) out.push({ tipo: 'enlace', valor: m[1], href: m[2] });
    else out.push({ tipo: 'negrita', valor: m[3] });
    ultimo = m.index! + m[0].length;
  }
  if (ultimo < texto.length) out.push({ tipo: 'texto', valor: texto.slice(ultimo) });
  return out;
}

