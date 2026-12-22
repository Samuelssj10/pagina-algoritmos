// Se carga antes que los estilos para que la página no parpadee al abrir.
(() => {
  const CLAVE = 'algoritmos-color';
  const sistema = matchMedia('(prefers-color-scheme: dark)');
  let elegido = null;
  try { elegido = localStorage.getItem(CLAVE); } catch { /* sin almacenamiento */ }
  if (elegido !== 'claro' && elegido !== 'oscuro') elegido = null;

  function aplicar() {
    const oscuro = elegido ? elegido === 'oscuro' : sistema.matches;
    document.documentElement.dataset.color = oscuro ? 'oscuro' : 'claro';
    const boton = document.getElementById('cambiar-color');
    if (!boton) return;
    boton.setAttribute('aria-label', oscuro ? 'Usar modo claro' : 'Usar modo oscuro');
    boton.title = boton.getAttribute('aria-label');
    boton.innerHTML = oscuro
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/></svg>'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.500 4a8 8 0 1 0 10.500 10.500z"/></svg>';
  }
  /** Cambia el color: el tema nuevo se abre en círculo desde el botón. */
  function cambiar(boton) {
    const raiz = document.documentElement;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return aplicar();
    if (!document.startViewTransition) {
      // Navegadores sin transiciones de vista: los colores se funden poco a poco.
      raiz.classList.add('cambiando-color');
      aplicar();
      setTimeout(() => raiz.classList.remove('cambiando-color'), 450);
      return undefined;
    }
    const caja = boton.getBoundingClientRect();
    const x = caja.left + caja.width / 2;
    const y = caja.top + caja.height / 2;
    const radio = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const transicion = document.startViewTransition(aplicar);
    transicion.ready.then(() => raiz.animate(
      { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radio}px at ${x}px ${y}px)`] },
      { duration: 650, easing: 'cubic-bezier(.4, 0, .2, 1)', pseudoElement: '::view-transition-new(root)' },
    )).catch(() => { /* se saltó la animación, por ejemplo con dos clics seguidos */ });
    return undefined;
  }

  aplicar();
  sistema.addEventListener('change', aplicar);
  addEventListener('DOMContentLoaded', () => {
    aplicar();
    document.getElementById('cambiar-color').addEventListener('click', (e) => {
      elegido = document.documentElement.dataset.color === 'oscuro' ? 'claro' : 'oscuro';
      try { localStorage.setItem(CLAVE, elegido); } catch { /* solo dura esta visita */ }
      cambiar(e.currentTarget);
    });
  });
})();
