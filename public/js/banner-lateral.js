// Pone en marcha cada banner una sola vez, cuando entra en pantalla.
(() => {
  const todos = document.querySelectorAll('[data-banner-lateral]');
  if (!todos.length || !('IntersectionObserver' in window)) return;
  const ver = new IntersectionObserver((entradas) => {
    for (const { isIntersecting, target } of entradas) {
      if (!isIntersecting) continue;
      target.classList.add('va');
      ver.unobserve(target);
    }
  }, { threshold: 0.35 });
  for (const b of todos) {
    b.classList.add('espera');
    ver.observe(b);
  }
})();
