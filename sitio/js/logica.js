// Retos de lógica: responder, elegir u ordenar. No ejecutan Python.
import { escapar, resaltar } from './resaltar.js';
import { salidaCorrecta } from './comparar.js';
import * as progreso from './progreso.js';

function controlRespuesta(zona, reto) {
  const varias = reto.respuesta.includes('\n');
  zona.innerHTML = `<label class="campo">Tu respuesta${varias
    ? '<textarea rows="4" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea>'
    : '<input autocomplete="off" autocapitalize="off" spellcheck="false">'}</label>`;
  const campo = zona.querySelector('input, textarea');
  return { vacio: () => !campo.value.trim(), correcto: () => salidaCorrecta(campo.value, reto.respuesta) };
}

function controlOpcion(zona, reto) {
  zona.innerHTML = `<fieldset class="opciones"><legend>Elige una</legend>${reto.opciones.map((o, i) =>
    `<label><input type="radio" name="opcion" value="${i}"><span>${escapar(o)}</span></label>`).join('')}</fieldset>`;
  const elegida = () => zona.querySelector('input:checked');
  return { vacio: () => !elegida(), correcto: () => Number(elegida().value) === reto.correcta };
}

function controlOrdenar(zona, reto) {
  const orden = [...reto.desorden];
  zona.innerHTML = '<ol class="ordenar"></ol>';
  const lista = zona.firstElementChild;
  function pintar(foco) {
    lista.innerHTML = orden.map((n, i) => `<li><span>${escapar(reto.pasos[n])}</span>
      <button type="button" class="boton chico" data-i="${i}" data-d="-1" aria-label="Subir: ${escapar(reto.pasos[n])}" ${i ? '' : 'disabled'}>↑</button>
      <button type="button" class="boton chico" data-i="${i}" data-d="1" aria-label="Bajar: ${escapar(reto.pasos[n])}" ${i < orden.length - 1 ? '' : 'disabled'}>↓</button></li>`).join('');
    if (foco) {
      // Si el paso llegó al borde, su botón queda inactivo: el foco pasa al otro.
      const [mismo, otro] = [foco.d, -foco.d].map((d) => lista.querySelector(`[data-i="${foco.i}"][data-d="${d}"]`));
      (mismo.disabled ? otro : mismo).focus();
    }
  }
  lista.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const [i, d] = [Number(b.dataset.i), Number(b.dataset.d)];
    [orden[i], orden[i + d]] = [orden[i + d], orden[i]];
    pintar({ i: i + d, d });
  });
  pintar();
  return { vacio: () => false, correcto: () => orden.every((n, i) => n === i) };
}

const CONTROLES = { respuesta: controlRespuesta, opcion: controlOpcion, ordenar: controlOrdenar };

/** Dibuja un reto y avisa con alResolver() la primera vez que se resuelve. */
export function pintarReto(zona, reto, { alResolver }) {
  zona.innerHTML = `
    ${reto.enunciado}
    ${reto.codigo ? `<pre class="codigo" tabindex="0"><code>${resaltar(reto.codigo)}</code></pre>` : ''}
    <form>
      <div class="control"></div>
      <div class="fila"><button class="boton principal">Comprobar</button><button type="button" class="boton" data-b="pista">Ver la pista</button></div>
    </form>
    <p class="nota" data-z="pista" hidden>${reto.pista}</p>
    <div aria-live="polite" data-z="resultado"></div>
    <div data-z="explicacion"></div>`;
  const parte = (n) => zona.querySelector(`[data-z=${n}]`);
  const control = CONTROLES[reto.tipo](zona.querySelector('.control'), reto);
  const estado = () => progreso.ejercicio(reto.id);

  // La explicación se ofrece al resolverlo o después de dos intentos.
  const pintarExplicacion = () => {
    const { resuelto, intentos } = estado();
    if ((!resuelto && intentos < 2) || parte('explicacion').firstChild) return;
    parte('explicacion').innerHTML = `<details><summary>Ver la explicación</summary><p>${reto.explicacion}</p></details>`;
  };
  pintarExplicacion();

  zona.querySelector('[data-b=pista]').onclick = (e) => {
    parte('pista').hidden = false;
    e.target.hidden = true;
  };
  zona.querySelector('form').onsubmit = (e) => {
    e.preventDefault();
    if (control.vacio()) {
      parte('resultado').innerHTML = '<p class="nota">Responde antes de comprobar.</p>';
      return;
    }
    const bien = control.correcto();
    const antes = estado();
    progreso.actualizarEjercicio(reto.id, { intentos: antes.intentos + 1, resuelto: antes.resuelto || bien });
    parte('resultado').innerHTML = `<div class="veredicto ${bien ? 'ok' : 'mal'}"><b>${bien ? '¡Correcto!' : 'Todavía no. Vuelve a pensarlo.'}</b></div>`;
    pintarExplicacion();
    if (bien) parte('explicacion').querySelector('details').open = true;
    if (bien && !antes.resuelto) alResolver();
  };
}
