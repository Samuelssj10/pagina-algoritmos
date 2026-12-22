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
  aplicar();
  sistema.addEventListener('change', aplicar);
  addEventListener('DOMContentLoaded', () => {
    aplicar();
    document.getElementById('cambiar-color').addEventListener('click', () => {
      elegido = document.documentElement.dataset.color === 'oscuro' ? 'claro' : 'oscuro';
      try { localStorage.setItem(CLAVE, elegido); } catch { /* solo dura esta visita */ }
      aplicar();
    });
  });
})();
