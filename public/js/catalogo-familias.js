for (const catalogo of document.querySelectorAll('[data-catalogo]')) {
  const texto = catalogo.querySelector('[data-busqueda]');
  const selector = catalogo.querySelector('[data-selector]');
  const estado = catalogo.querySelector('[data-estado]');
  const normalizar = valor => valor.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
  const grupos = Array.from(catalogo.querySelectorAll('[data-grupo]'), elemento => ({
    elemento,
    tarjetas: Array.from(elemento.querySelectorAll('[data-resultado]'), nodo => ({
      nodo, palabras: normalizar(nodo.textContent + ' ' + (nodo.dataset.claves ?? '') + ' ' + elemento.querySelector('h3').textContent),
    })),
  }));
  function filtrar() {
    const palabras = normalizar(texto.value).split(/\s+/);
    const filtrado = texto.value.trim() !== '' || selector.value !== '';
    let total = 0;
    for (const { elemento, tarjetas } of grupos) {
      // Los seis tipos ya se ven arriba: aquí solo aparecen al buscar.
      const visible = filtrado || !('soloBusqueda' in elemento.dataset);
      const familia = visible && (!selector.value || elemento.dataset.grupo === selector.value);
      let visibles = 0;
      for (const tarjeta of tarjetas) {
        tarjeta.nodo.hidden = !(familia && palabras.every(p => tarjeta.palabras.includes(p)));
        if (!tarjeta.nodo.hidden) visibles++;
      }
      elemento.hidden = visibles === 0;
      total += visibles;
    }
    estado.textContent = !filtrado ? `${total} productos en el catálogo.` : total ? `${total} ${total === 1 ? 'resultado' : 'resultados'}.`
      : 'Sin resultados. Prueba otra palabra o quita los filtros.';
  }
  texto.addEventListener('input', filtrar);
  selector.addEventListener('change', filtrar);
  catalogo.querySelector('[data-limpiar]').addEventListener('click', () => {
    texto.value = '';
    selector.value = '';
    filtrar();
    texto.focus();
  });
  // Un enlace a una familia escondida por el filtro la muestra antes de saltar.
  function mostrarAncla(id) {
    const destino = grupos.find(({ elemento }) => elemento.id === id)?.elemento;
    if (!destino?.hidden) return;
    texto.value = '';
    selector.value = 'soloBusqueda' in destino.dataset ? destino.dataset.grupo : '';
    filtrar();
  }
  document.addEventListener('click', evento => {
    const enlace = evento.target.closest?.('a[href*="#familia-"]');
    if (enlace?.pathname === location.pathname) mostrarAncla(enlace.hash.slice(1));
  }, true);
  catalogo.querySelector('[data-controles]').hidden = false;
  filtrar();
}
