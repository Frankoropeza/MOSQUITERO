import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { parse } from 'ultrahtml';

const origen = 'https://mosquitero.mx';
const ruta = p => p.replace(/\/index\.html$/, '/').replace(/\/+$/, '') || '/';

function analizar(html, url) {
  const destinos = new Set();
  let indexable = true;
  let ficha = false;
  function visitar(nodo, contenido) {
    const { name, attributes: a = {} } = nodo;
    if (['script','style','template','header','footer'].includes(name)) return;
    if (name === 'meta' && ['robots','googlebot'].includes(a.name?.toLowerCase()) &&
        /\b(noindex|none)\b/i.test(a.content ?? '')) indexable = false;
    contenido ||= name === 'main';
    if (contenido && Object.hasOwn(a,'data-ficha-pieza')) ficha = true;
    if (contenido && name === 'a' && a.href) {
      const destino = new URL(a.href, origen + url);
      if (destino.origin === origen && ruta(destino.pathname) !== ruta(url)) destinos.add(ruta(destino.pathname));
    }
    for (const hijo of nodo.children ?? []) visitar(hijo, contenido);
  }
  visitar(parse(html), false);
  return { indexable, ficha, destinos };
}

function evaluar(paginas) {
  const entradas = new Map([...paginas.keys()].map(url => [url, new Set()]));
  const fallas = [];
  for (const [url, pagina] of paginas) {
    const internas = [...pagina.destinos].filter(d => paginas.has(d));
    for (const d of internas) entradas.get(d).add(url);
    if (pagina.ficha && internas.length < 8) fallas.push(url + ': salientes ' + internas.length + '/8');
  }
  for (const [url, p] of paginas) {
    const n = entradas.get(url).size;
    // Las etiquetas y las páginas 2, 3… del blog se alcanzan desde sus artículos y su paginación.
    if (p.indexable && !/^\/blog\/(?:tag\/.*|(?:.*\/)?\d+)$/.test(url) && n < 4) fallas.push(url + ': entrantes ' + n + '/4');
  }
  return fallas;
}

function prueba() {
  const doc = (main, extra = '') => '<html><head>' + extra + '</head><body><main>' + main + '</main></body></html>';
  const link = d => '<a href="' + d + '">Ficha</a>';
  const destinos = Array.from({length:8}, (_,i) => '/d' + i);
  const vecinos = destinos.map((d,i) => [d, analizar(doc(i < 4 ? link('/f') : '', '<meta content="noindex" name="robots">'),d)]);
  const ficha = links => analizar(doc('<article data-ficha-pieza>' + links + '</article>'),'/f');
  const paginas = new Map([...vecinos,['/f',ficha(destinos.map(link).join(''))]]);
  assert.deepEqual(evaluar(paginas), []);
  paginas.set('/d0', analizar(doc('<header>'+link('/f')+'</header><footer>'+link('/f')+'</footer>', '<meta name="robots" content="noindex">'),'/d0'));
  paginas.set('/f', ficha(destinos.slice(1).map(link).join('') + link('/d1#otro') + link('/f#yo') + link('https://otro.invalid/d0') + link('/archivo.pdf')));
  assert.deepEqual(evaluar(paginas), ['/f: salientes 7/8','/f: entrantes 3/4']);
  console.log('Prueba de enlazado OK: detectó 7/8 destinos y 3/4 orígenes.');
}

function revisar(dir) {
  const paginas = new Map();
  for (const f of readdirSync(dir, {recursive:true})) {
    if (!f.endsWith('.html')) continue;
    const url = '/' + f.replaceAll(path.sep,'/').replace(/(^|\/)index\.html$/,'$1');
    paginas.set(ruta(url), analizar(readFileSync(path.join(dir,f),'utf8'), url));
  }
  if (!paginas.size) throw new Error('Directorio sin páginas HTML: ' + dir);
  const fallas = evaluar(paginas);
  console.log(paginas.size + ' páginas, ' + fallas.length + ' fallas de enlazado.');
  if (fallas.length) { console.error(fallas.join('\n')); process.exitCode = 1; }
}

if (process.argv.includes('--prueba')) prueba();
else revisar(process.argv[2] ?? 'dist');
