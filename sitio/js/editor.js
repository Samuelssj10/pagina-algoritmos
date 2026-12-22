// Editor de código: un <textarea> normal sobre una capa con colores y números de línea.
import { resaltar } from './resaltar.js';

export function crearEditor({ valor, etiqueta, alCambiar, alEjecutar }) {
  const caja = document.createElement('div');
  caja.className = 'editor';
  caja.innerHTML = `
    <div class="editor-numeros" aria-hidden="true"></div>
    <div class="editor-zona">
      <pre class="editor-color" aria-hidden="true"></pre>
      <textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off"></textarea>
    </div>`;
  const area = caja.querySelector('textarea');
  const color = caja.querySelector('pre');
  const numeros = caja.querySelector('.editor-numeros');
  area.setAttribute('aria-label', etiqueta);
  let lineaError = null;
  let soltarTab = false;

  function pintar() {
    color.innerHTML = `${resaltar(area.value)}\n`;
    const total = area.value.split('\n').length;
    numeros.innerHTML = Array.from({ length: total }, (_, i) =>
      i + 1 === lineaError ? `<b>${i + 1}</b>` : `<span>${i + 1}</span>`).join('');
    area.style.height = 'auto';
    area.style.height = `${Math.max(area.scrollHeight, 180)}px`;
  }

  // Conserva Ctrl+Z del navegador; si no está disponible, escribe directamente.
  function insertar(texto) {
    if (!document.execCommand('insertText', false, texto)) {
      area.setRangeText(texto, area.selectionStart, area.selectionEnd, 'end');
      area.dispatchEvent(new Event('input'));
    }
  }

  function moverSangria(quitar) {
    const { value, selectionStart: a, selectionEnd: b } = area;
    const inicio = value.lastIndexOf('\n', a - 1) + 1;
    const bloque = value.slice(inicio, b);
    const nuevo = quitar ? bloque.replace(/^ {1,4}/gm, '') : bloque.replace(/^/gm, '    ');
    if (nuevo === bloque) return;
    area.setSelectionRange(inicio, b);
    insertar(nuevo);
    if (a === b) {
      const pos = Math.max(inicio, a + nuevo.length - bloque.length);
      area.setSelectionRange(pos, pos);
    } else area.setSelectionRange(inicio, inicio + nuevo.length);
  }

  area.addEventListener('input', () => {
    lineaError = null;
    pintar();
    alCambiar?.(area.value);
  });
  area.addEventListener('scroll', () => { color.scrollLeft = area.scrollLeft; });
  area.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { soltarTab = true; return; }
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      alEjecutar?.();
    } else if (e.key === 'Tab' && !soltarTab) {
      e.preventDefault();
      if (e.shiftKey) moverSangria(true);
      else if (area.selectionStart !== area.selectionEnd) moverSangria(false);
      else insertar('    ');
    } else if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      const antes = area.value.slice(0, area.selectionStart).split('\n').pop();
      const sangria = antes.match(/^ */)[0];
      insertar(`\n${sangria}${/:\s*(#.*)?$/.test(antes) ? '    ' : ''}`);
    }
    if (e.key !== 'Shift') soltarTab = false;
  });
  area.addEventListener('blur', () => { soltarTab = false; });

  area.value = valor;
  requestAnimationFrame(pintar);
  return {
    caja,
    get valor() { return area.value; },
    set valor(v) { area.value = v; lineaError = null; pintar(); alCambiar?.(v); },
    marcarError(linea) { lineaError = linea ?? null; pintar(); },
    enfocar: () => area.focus(),
  };
}
