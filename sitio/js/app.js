import { temas } from '../contenido/indice.js';
import { proyectos } from '../contenido/proyectos.js';
import { gruposCodigo } from '../contenido/practica/codigo.js';
import * as ayuda from '../contenido/ayuda.js';
import { gruposLogica } from '../contenido/practica/logica.js';
import { crearEditor } from './editor.js';
import { escapar, resaltar } from './resaltar.js';
import { diagnosticar, requisitosPendientes, salidaCorrecta } from './comparar.js';
import { describir } from './explicar.js';
import { pintarReto } from './logica.js';
import * as motor from './motor.js';
import * as progreso from './progreso.js';

const $ = (s, raiz = document) => raiz.querySelector(s);
const $$ = (s, raiz = document) => [...raiz.querySelectorAll(s)];
const main = $('#contenido');
const menu = $('#menu');

const proyectoDe = (t) => proyectos.find((p) => p.despuesDe === t.id);
const irATema = (t) => (t ? { ruta: `#/tema/${t.id}`, texto: `Siguiente módulo: ${t.titulo}` } : { ruta: '#/', texto: 'Volver al inicio' });
const irAProyecto = (p) => ({ ruta: `#/ejercicio/${p.id}`, texto: `Proyecto guiado: ${p.titulo}` });
const siguienteDe = (lista, i, prefijo, tipo, seccion) => (lista[i + 1]
  ? { ruta: `#/${tipo}/${lista[i + 1].id}`, texto: `${prefijo}: ${lista[i + 1].titulo}` }
  : { ruta: seccion, texto: 'Volver a la lista' });

/* Todo lo que se resuelve con código comparte la misma vista. "clase" dice de dónde viene. */
const ejercicios = [
  ...temas.flatMap((t, n) => t.ejercicios.map((e, i) => ({
    ...e, clase: 'tema', tema: t,
    volver: { ruta: `#/tema/${t.id}`, texto: 'Volver al tema' },
    lugar: `${t.titulo} · Ejercicio ${i + 1} de ${t.ejercicios.length}`,
    siguiente: t.ejercicios[i + 1]
      ? { ruta: `#/ejercicio/${t.ejercicios[i + 1].id}`, texto: `Siguiente ejercicio: ${t.ejercicios[i + 1].titulo}` }
      : proyectoDe(t) ? irAProyecto(proyectoDe(t)) : irATema(temas[n + 1]),
  }))),
  ...proyectos.map((p) => {
    const n = temas.findIndex((t) => t.id === p.despuesDe);
    return {
      ...p, clase: 'proyecto', tema: temas[n],
      volver: { ruta: `#/tema/${p.despuesDe}`, texto: 'Volver al tema' },
      lugar: `Proyecto guiado · Después de ${temas[n].titulo}`,
      siguiente: irATema(temas[n + 1]),
    };
  }),
  ...gruposCodigo.flatMap((g) => g.ejercicios).map((e, i, lista) => ({
    ...e, clase: 'codigo', tema: temas.find((t) => t.id === e.tema),
    volver: { ruta: '#/programacion', texto: 'Volver a la lista' },
    lugar: `Práctica de programación · Ejercicio ${i + 1} de ${lista.length}`,
    siguiente: siguienteDe(lista, i, 'Siguiente ejercicio', 'ejercicio', '#/programacion'),
  })),
];
const retosLogica = gruposLogica.flatMap((g) => g.retos).map((x, i, lista) => ({
  ...x, lugar: `Práctica de lógica · Reto ${i + 1} de ${lista.length}`, siguiente: siguienteDe(lista, i, 'Siguiente reto', 'logica', '#/logica'),
}));
const deLaRuta = ejercicios.filter((e) => e.clase !== 'codigo'); // la práctica es libre: no cuenta en el avance
const deCodigo = ejercicios.filter((e) => e.clase === 'codigo');
const NIVELES = ['', 'Muy fácil', 'Fácil', 'Medio', 'Difícil', 'Reto'];
const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
const resuelto = (e) => progreso.ejercicio(e.id).resuelto;
const resueltos = (t) => t.ejercicios.filter(resuelto).length;
const temaCompleto = (t) => progreso.temaVisto(t.id) && resueltos(t) === t.ejercicios.length;

let limpiezas = []; // se ejecutan al salir de cada vista
let rutaAntesDelLab = '#/'; // a dónde vuelve el botón del laboratorio
let codigoParaLab = null; // ejemplo que se abre en el laboratorio

let relojAviso;
function avisar(mensaje) {
  $('#aviso').textContent = mensaje;
  $('#aviso').classList.add('visible');
  clearTimeout(relojAviso);
  relojAviso = setTimeout(() => $('#aviso').classList.remove('visible'), 4000);
}

/* ---------- Progreso general y menú ---------- */

function calcularAvance() {
  const total = temas.length + deLaRuta.length;
  const hechos = temas.filter((t) => progreso.temaVisto(t.id)).length
    + deLaRuta.filter(resuelto).length;
  return { total, hechos, porcentaje: Math.floor((hechos / total) * 100) };
}

function barra(porcentaje, etiqueta) {
  return `<div class="progreso" role="progressbar" aria-label="${etiqueta}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${porcentaje}"><span style="width:${porcentaje}%"></span></div>`;
}

/** Proyecto que sigue a un tema, para el menú y para las listas. */
function filaProyecto(t, actual) {
  const p = proyectoDe(t);
  if (!p) return '';
  return `<li class="proyecto"><a href="#/ejercicio/${p.id}" ${p.id === actual ? 'aria-current="page"' : ''}>
    <span class="n ${resuelto(p) ? 'hecho' : ''}">${resuelto(p) ? '✓' : '★'}</span>
    <span><b>${p.titulo}</b></span><small>Proyecto</small></a></li>`;
}

/** "actual" es el id del tema o del proyecto abierto. */
function pintarMenu(actual) {
  const { porcentaje } = calcularAvance();
  const lista = (avanzado) => temas.filter((t) => Boolean(t.avanzado) === avanzado).map((t) => `
    <li><a href="#/tema/${t.id}" ${t.id === actual ? 'aria-current="page"' : ''}>
      <span class="n ${temaCompleto(t) ? 'hecho' : ''}">${temaCompleto(t) ? '✓' : temas.indexOf(t) + 1}</span>
      <span>${t.titulo}</span>
      <small aria-label="${resueltos(t)} de ${t.ejercicios.length} ejercicios resueltos">${resueltos(t)}/${t.ejercicios.length}</small>
    </a></li>${filaProyecto(t, actual)}`).join('');
  menu.innerHTML = `
    <div class="menu-avance"><p>Tu avance: <b>${porcentaje} %</b></p>${barra(porcentaje, 'Avance total')}</div>
    <h2>Temas de clase</h2><ol>${lista(false)}</ol>
    <h2>Avanzado</h2><ol>${lista(true)}</ol>`;
}

function abrirMenu(abrir) {
  document.body.classList.toggle('menu-abierto', abrir);
  $('#abrir-menu').setAttribute('aria-expanded', abrir);
}
$('#abrir-menu').addEventListener('click', () => abrirMenu(!document.body.classList.contains('menu-abierto')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) abrirMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && document.body.classList.contains('menu-abierto')) {
    abrirMenu(false);
    $('#abrir-menu').focus();
  }
});

/** Siguiente paso sugerido: primer tema sin ver o primer ejercicio sin resolver. */
function siguientePaso() {
  for (const t of temas) {
    if (!progreso.temaVisto(t.id)) return { ruta: `#/tema/${t.id}`, texto: t.titulo };
    const e = t.ejercicios.find((x) => !progreso.ejercicio(x.id).resuelto);
    if (e) return { ruta: `#/ejercicio/${e.id}`, texto: e.titulo };
    const p = proyectoDe(t);
    if (p && !resuelto(p)) return { ruta: `#/ejercicio/${p.id}`, texto: p.titulo };
  }
  return null;
}

const SECCIONES = { '#/ruta': 'Ruta de aprendizaje', '#/programacion': 'Práctica de programación', '#/logica': 'Práctica de lógica', '#/ayuda': 'la ayuda' };

function nombreDeRuta(ruta) {
  if (SECCIONES[ruta]) return SECCIONES[ruta];
  const [, tipo, id] = ruta?.match(/^#\/(tema|ejercicio|logica)\/(.+)$/) ?? [];
  return ({ tema: temas, ejercicio: ejercicios, logica: retosLogica }[tipo] ?? []).find((x) => x.id === id)?.titulo;
}

/* ---------- Inicio ---------- */

function vistaInicio() {
  const { hechos, porcentaje } = calcularAvance();
  const guardada = progreso.ultimo();
  const seguir = nombreDeRuta(guardada);
  const cuenta = (lista) => `${lista.filter(resuelto).length} de ${lista.length} resueltos`;
  const puerta = (ruta, dibujo, titulo, texto, detalle) => `<li><a href="${ruta}">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${dibujo}"/></svg><h2>${titulo}</h2><p>${texto}</p><small>${detalle}</small></a></li>`;
  main.innerHTML = `
    <div class="inicio">
      <h1>Aprende a pensar como quien programa</h1>
      <p class="entrada">Estudia y practica con Python desde el navegador, sin instalar nada. ¿Qué quieres hacer hoy?</p>
      <p>${seguir ? `<a class="boton principal" href="${guardada}">Continuar: ${seguir}</a>` : '<a class="boton principal" href="#/ayuda">Nunca he programado: empezar aquí</a>'}</p>
      <ul class="puertas">
        ${puerta('#/ruta', 'M12 6.500C10 5 7 4.500 3.500 5v13.500c3.500-.5 6.500 0 8.500 1.500 2-1.500 5-2 8.500-1.500V5C17 4.500 14 5 12 6.500zM12 6.500V20', 'Ruta de aprendizaje', 'Aprende desde cero, un tema a la vez, con ejemplos y ejercicios.', hechos ? `${porcentaje} % completado` : `${temas.length} temas`)}
        ${puerta('#/programacion', 'M8.500 7l-5 5 5 5M15.500 7l5 5-5 5', 'Práctica de programación', 'Escribe programas completos y compruébalos al instante.', cuenta(deCodigo))}
        ${puerta('#/logica', 'M9.500 18h5M10.500 21h3M12 3a6 6 0 0 0-3.500 10.900c.7.500 1 1.300 1 2.100h5c0-.8.3-1.600 1-2.100A6 6 0 0 0 12 3z', 'Práctica de lógica', 'Retos para razonar, sin escribir código.', cuenta(retosLogica))}
        ${puerta('#/laboratorio', 'M9.500 3h5M10.500 3v6L5 18.500A1.700 1.700 0 0 0 6.500 21h11a1.700 1.700 0 0 0 1.500-2.500L13.500 9V3M7.500 15h9', 'Laboratorio libre', 'Un editor de Python para probar lo que quieras.', 'Sin ejercicios ni correcciones')}
      </ul>
    </div>`;
}

/* ---------- Ruta de aprendizaje ---------- */

function vistaRuta() {
  const { hechos, total, porcentaje } = calcularAvance();
  const sugerido = siguientePaso();
  const tarjetas = (avanzado) => temas.filter((t) => Boolean(t.avanzado) === avanzado).map((t) => `
    <li><a href="#/tema/${t.id}">
      <span class="n ${temaCompleto(t) ? 'hecho' : ''}">${temaCompleto(t) ? '✓' : temas.indexOf(t) + 1}</span>
      <span><b>${t.titulo}</b><span class="tenue">${t.resumen}</span></span>
      <small>${resueltos(t)} de ${t.ejercicios.length}</small>
    </a></li>${filaProyecto(t)}`).join('');

  main.innerHTML = `
    <section class="portada">
      ${botonVolver('#/', 'Volver al inicio')}
      <h1>Ruta de aprendizaje</h1>
      <p class="tenue">${hechos} de ${total} pasos completados (${porcentaje} %)</p>
      ${barra(porcentaje, 'Avance total')}
      <p>${sugerido ? `<a class="boton principal" href="${sugerido.ruta}">${hechos ? 'Siguiente paso' : 'Empezar'}: ${sugerido.texto}</a>` : '<b>Completaste toda la ruta.</b>'}</p>
    </section>
    <section><h2>Temas de clase</h2><p class="tenue">Van en orden, pero puedes entrar a cualquiera.</p><ol class="ruta">${tarjetas(false)}</ol></section>
    <section><h2>Avanzado</h2><p class="tenue">Lo que sigue cuando ya dominas los ciclos.</p><ol class="ruta">${tarjetas(true)}</ol></section>
    <section class="datos">
      <h2>Tu progreso</h2>
      <p>Se guarda solo en este navegador. Expórtalo para llevarlo a otro equipo. Incluye la ruta, las prácticas y tu código.</p>
      <div class="fila">
        <button class="boton" id="exportar">Exportar progreso</button>
        <button class="boton" id="importar">Importar progreso</button>
        <button class="boton peligro" id="borrar">Borrar progreso</button>
        <input type="file" id="archivo" accept="application/json,.json" hidden>
      </div>
    </section>`;

  $('#exportar').onclick = () => {
    const url = URL.createObjectURL(new Blob([progreso.exportar()], { type: 'application/json' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: 'progreso-algoritmos.json' });
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  $('#importar').onclick = () => $('#archivo').click();
  $('#archivo').onchange = async ({ target }) => {
    try {
      progreso.importar(await target.files[0].text());
      navegar();
      avisar('Progreso importado. Se unió con el que ya tenías.');
    } catch (e) {
      target.value = '';
      avisar(e.message);
    }
  };
  $('#borrar').onclick = () => {
    if (!confirm('Se borrarán los temas vistos, los ejercicios resueltos y tu código en este navegador. ¿Continuar?')) return;
    progreso.borrarTodo();
    navegar();
    avisar('Progreso borrado.');
  };
}

/* ---------- Tema ---------- */

const bloqueCodigo = (codigo) => `<pre class="codigo" tabindex="0"><code>${resaltar(codigo)}</code></pre>`;

/** Código, lo que sale en pantalla y qué hace cada línea. */
function vistaEjemplo({ codigo, salida, pasos }, n) {
  const lineas = codigo.split('\n');
  return `<div class="ejemplo"><h3>El programa</h3>${bloqueCodigo(codigo)}
    <h3>En la pantalla verás</h3><pre class="codigo pantalla">${escapar(salida)}</pre>
    <details open><summary>¿Qué hace cada línea?</summary><ol class="lineas">${pasos.map((p, i) => (lineas[i].trim()
      ? `<li value="${i + 1}"><code>${resaltar(lineas[i].trim())}</code><span>${p}</span></li>` : '')).join('')}</ol></details>
    <button class="boton chico" data-probar="${n}">Probar en el laboratorio</button></div>`;
}

function vistaTema(t) {
  const i = temas.indexOf(t);
  const siguiente = temas[i + 1];
  const ejemplos = [];
  const seccion = (s) => {
    const n = s.ejemplo ? ejemplos.push(s.ejemplo) - 1 : -1;
    return `<section><h2>${s.titulo}</h2>${s.html}
      ${s.ejemplo ? vistaEjemplo(s.ejemplo, n) : ''}
      ${s.despues ?? ''}</section>`;
  };
  main.innerHTML = `
    <article class="lectura">
      ${botonVolver('#/ruta', 'Todos los temas')}
      <p class="tenue">Tema ${i + 1} de ${temas.length}${t.avanzado ? ' <span class="etiqueta">Avanzado</span>' : ''}</p>
      <h1>${t.titulo}</h1>
      <p class="entrada">${t.resumen}</p>
      <div class="indice" role="group" aria-label="Ir a una parte del tema">
        <button class="boton chico" data-ir="resumen">Resumen</button>
        <button class="boton chico" data-ir="fallas">Si algo no te funciona</button>
        <button class="boton chico" data-ir="ejercicios">Ejercicios (${resueltos(t)} de ${t.ejercicios.length})</button>
      </div>
      ${t.teoria.map(seccion).join('')}
      <section class="en-corto" id="resumen"><h2>En pocas palabras</h2><ul>${t.enCorto.map((x) => `<li>${x}</li>`).join('')}</ul>
        <p class="tenue">¿Una palabra rara? Búscala en el <a href="#/ayuda">diccionario</a>.</p></section>
      <section id="fallas"><h2>Si algo no te funciona</h2><p>Estos errores nos pasan a todos. Ábrelos si te suena alguno.</p>
        ${t.errores.map((e) => `<details class="error-comun"><summary>${e.titulo}</summary>
          <p>${e.explicacion}</p>
          <div class="comparacion"><div><h3>Así falla</h3>${bloqueCodigo(e.mal)}</div><div><h3>Así funciona</h3>${bloqueCodigo(e.bien)}</div></div>
        </details>`).join('')}
      </section>
      <section id="ejercicios"><h2>Ejercicios</h2>
        ${resueltos(t) === t.ejercicios.length ? `<p class="veredicto ok"><b>¡Excelente! Terminaste este módulo.</b></p>` : ''}
        <ol class="ruta">${t.ejercicios.map((e, n) => {
          const p = progreso.ejercicio(e.id);
          return `<li><a href="#/ejercicio/${e.id}"><span class="n ${p.resuelto ? 'hecho' : ''}">${p.resuelto ? '✓' : n + 1}</span>
            <span><b>${e.titulo}</b></span><small>${NIVELES[e.dificultad]}</small></a></li>`;
        }).join('')}${filaProyecto(t)}</ol>
      </section>
      <div class="fila final">
        <button class="boton principal" id="visto"></button>
        ${siguiente ? `<a class="boton" href="#/tema/${siguiente.id}">Siguiente tema: ${siguiente.titulo}</a>` : ''}
      </div>
    </article>`;

  const boton = $('#visto');
  const pintar = () => {
    const visto = progreso.temaVisto(t.id);
    boton.textContent = visto ? '✓ Tema visto (desmarcar)' : 'Marcar tema como visto';
    boton.classList.toggle('principal', !visto);
  };
  pintar();
  boton.onclick = () => {
    progreso.marcarTema(t.id, !progreso.temaVisto(t.id));
    pintar();
    pintarMenu(t.id);
  };
  const suave = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  $$('[data-ir]').forEach((b) => { b.onclick = () => $(`#${b.dataset.ir}`).scrollIntoView({ behavior: suave }); });
  $$('[data-probar]').forEach((b) => {
    b.onclick = () => {
      codigoParaLab = ejemplos[b.dataset.probar].codigo;
      location.hash = '#/laboratorio';
    };
  });
}

/* ---------- Consola de ejecución ---------- */

function crearConsola({ editor, alEmpezar, alTerminar }) {
  const caja = document.createElement('section');
  caja.className = 'consola';
  caja.setAttribute('aria-label', 'Resultado de la ejecución');
  caja.innerHTML = `
    <div class="consola-cabeza"><b>Pantalla</b><span class="estado" role="status"></span></div>
    <pre class="consola-texto" tabindex="0"></pre>
    <form class="consola-entrada" hidden><label>Escribe el dato y pulsa Enter<input autocomplete="off" autocapitalize="off" spellcheck="false"></label><button class="boton chico">Enviar</button></form>
    <div class="consola-error" role="alert"></div>`;
  const texto = $('.consola-texto', caja);
  const forma = $('.consola-entrada', caja);
  const campo = $('input', forma);
  const error = $('.consola-error', caja);
  const estado = $('.estado', caja);
  let entradas = [];
  let codigo = '';
  let semilla = 1;
  let turno = 0;

  limpiezas.push(motor.alCambiarEstado((e) => {
    estado.textContent = { cargando: 'Preparando Python…', listo: 'Python listo', fallo: 'Python no cargó', apagado: '' }[e];
  }));

  function limpiar() {
    texto.textContent = '';
    error.innerHTML = '';
    forma.hidden = true;
  }

  // Cada dato nuevo vuelve a ejecutar el programa desde el inicio con todos los datos escritos.
  async function correr() {
    const mio = ++turno;
    alEmpezar();
    forma.hidden = true;
    error.innerHTML = '';
    let primera = true;
    const r = await motor.ejecutar({
      codigo, entradas, semilla, modo: 'interactivo',
      alSalir(t) {
        if (mio !== turno) return;
        if (primera) texto.textContent = '';
        primera = false;
        texto.append(t);
        texto.scrollTop = texto.scrollHeight;
      },
    });
    if (mio !== turno || !caja.isConnected) return;
    if (primera) texto.textContent = r.estado === 'ok' ? '(El programa terminó sin mostrar nada. ¿Falta un print?)' : '';
    if (r.estado === 'entrada') {
      forma.hidden = false;
      campo.value = '';
      campo.focus();
    } else if (r.estado !== 'ok') {
      mostrarProblema(r);
    }
    alTerminar(r);
  }

  function mostrarProblema(r) {
    const d = describir(r, editor.valor);
    error.innerHTML = `<p><b>${escapar(d.titulo)}</b></p><p>${escapar(d.texto)}</p>${d.tecnico ? `<p class="tecnico">Así lo dice Python: <code>${escapar(d.tecnico)}</code></p>` : ''}`;
    editor.marcarError(r.linea);
  }

  forma.addEventListener('submit', (e) => {
    e.preventDefault();
    entradas.push(campo.value);
    correr();
  });

  return {
    caja,
    limpiar,
    mostrarProblema,
    iniciar() {
      codigo = editor.valor;
      entradas = [];
      semilla = Math.floor(Math.random() * 1e9);
      editor.marcarError(null);
      limpiar();
      correr();
    },
    /** Olvida una ejecución que esperaba datos. */
    cancelar() {
      turno++;
      forma.hidden = true;
    },
  };
}

/** Editor, botones y consola. Lo comparten el laboratorio y los ejercicios. */
function crearTaller({ valor, etiqueta, guardar, comprobar, alIniciar, extra = '' }) {
  const caja = document.createElement('div');
  caja.className = 'taller';
  let reloj;
  let pendiente = null;
  const guardarYa = () => {
    clearTimeout(reloj);
    if (pendiente !== null) guardar(pendiente);
    pendiente = null;
  };
  const editor = crearEditor({
    valor, etiqueta,
    alCambiar(v) {
      pendiente = v;
      clearTimeout(reloj);
      reloj = setTimeout(guardarYa, 400);
    },
    alEjecutar: () => ejecutar.click(),
  });
  addEventListener('pagehide', guardarYa);
  limpiezas.push(() => { guardarYa(); removeEventListener('pagehide', guardarYa); });

  const botones = document.createElement('div');
  botones.className = 'fila';
  botones.innerHTML = `
    <button class="boton ${comprobar ? '' : 'principal'}" data-b="ejecutar">Ejecutar</button>
    ${comprobar ? '<button class="boton principal" data-b="comprobar">Comprobar solución</button>' : ''}
    <button class="boton" data-b="detener" disabled>Detener</button>${extra}`;
  const [ejecutar, revisar, parar] = ['ejecutar', 'comprobar', 'detener'].map((b) => $(`[data-b=${b}]`, botones));

  const ocupar = (si) => {
    ejecutar.disabled = si;
    if (revisar) revisar.disabled = si;
    parar.disabled = !si;
  };
  const consola = crearConsola({ editor, alEmpezar: () => ocupar(true), alTerminar: () => ocupar(false) });
  ejecutar.onclick = () => { alIniciar?.(); consola.iniciar(); };
  parar.onclick = () => motor.detener();
  if (revisar) {
    revisar.onclick = async () => {
      guardarYa();
      consola.cancelar();
      consola.limpiar();
      editor.marcarError(null);
      ocupar(true);
      await comprobar({ codigo: editor.valor, consola });
      ocupar(false);
    };
  }
  const ayuda = document.createElement('p');
  ayuda.className = 'tenue ayuda';
  ayuda.innerHTML = `${comprobar ? '<b>Ejecutar</b>: lo pruebas tú. <b>Comprobar solución</b>: la página lo revisa. ' : ''}La tecla Tab pone los espacios del comienzo; con Esc y luego Tab sales del cuadro.`;
  caja.append(editor.caja, botones, ayuda, consola.caja);
  limpiezas.push(() => { consola.cancelar(); motor.detener(); });
  motor.cargar();
  return { caja, editor, botones, consola };
}

const botonVolver = (ruta, texto) => `<a class="boton chico volver" href="${ruta}"><span aria-hidden="true">←</span> ${texto}</a>`;

/** Felicita al terminar un módulo o un proyecto. */
function celebrar({ titulo, texto, siguiente }) {
  const ventana = document.createElement('dialog');
  ventana.className = 'logro';
  ventana.setAttribute('aria-labelledby', 'logro-titulo');
  ventana.innerHTML = `
    <span class="logro-marca" aria-hidden="true">✓</span>
    <h2 id="logro-titulo">${titulo}</h2>
    <p>${texto}</p>
    <div class="fila">
      <a class="boton principal" href="${siguiente.ruta}">${siguiente.texto}</a>
      <button class="boton">Seguir aquí</button>
    </div>`;
  $('button', ventana).onclick = () => ventana.close();
  ventana.addEventListener('close', () => ventana.remove());
  limpiezas.push(() => ventana.remove());
  document.body.append(ventana);
  ventana.showModal();
}

/* ---------- Ejercicio ---------- */

const datosDeEntrada = (entradas) => (entradas.length ? entradas.map(escapar).join('\n') : '(nada: este programa no pregunta)');

/** Ejecuta todos los casos de prueba. Se detiene en el primer fallo del programa. */
export async function probar(ejercicio, codigo) {
  const pendientes = requisitosPendientes(codigo, ejercicio.requiere);
  const casos = [];
  for (const caso of ejercicio.casos) {
    let salida = '';
    const r = await motor.ejecutar({ codigo, entradas: caso.entradas, modo: 'prueba', alSalir: (t) => { salida += t; } });
    casos.push({ caso, salida, r, bien: r.estado === 'ok' && salidaCorrecta(salida, caso.salida) });
    if (r.estado !== 'ok') break;
  }
  return { pendientes, casos, bien: !pendientes.length && casos.length === ejercicio.casos.length && casos.every((c) => c.bien) };
}

const enMenu = (e) => ({ tema: e.tema?.id, proyecto: e.id })[e.clase];

function vistaEjercicio(e) {
  const guardado = progreso.ejercicio(e.id);
  const esProyecto = e.clase === 'proyecto';
  const intentosParaVer = esProyecto ? 3 : 1;
  const conInterruptor = e.clase === 'codigo'; // las ayudas empiezan ocultas
  const primero = e.casos[0];
  main.innerHTML = `
    <article class="ejercicio">
      <div class="enunciado">
        ${botonVolver(e.volver.ruta, e.volver.texto)}
        <p class="tenue">${e.lugar} · ${NIVELES[e.dificultad]}</p>
        <h1>${e.titulo} <span id="marca-resuelto" class="etiqueta ok" ${guardado.resuelto ? '' : 'hidden'}>Resuelto</span></h1>
        ${e.enunciado}
        <h2>Ejemplo</h2>
        <div class="comparacion">
          <div><h3>Si la persona escribe</h3><pre class="codigo">${datosDeEntrada(primero.entradas)}</pre></div>
          <div><h3>Tu programa muestra</h3><pre class="codigo">${escapar(primero.salida)}</pre></div>
        </div>
        ${primero.entradas.length && !conInterruptor ? '<p class="tenue">Necesitas un <code>input()</code> por cada dato, en ese orden. La pregunta que pongas adentro puede ser la que tú quieras.</p>' : ''}
        ${conInterruptor ? `<label class="interruptor"><input type="checkbox" role="switch" id="ver-indicaciones" aria-controls="indicaciones" ${guardado.indicaciones ? 'checked' : ''}>
          <span><b>Mostrar indicaciones</b>Actívalas si te sientes perdido. Primero inténtalo por tu cuenta.</span></label>` : ''}
        <div id="indicaciones">
        ${conInterruptor ? `<h2>Paso a paso</h2><ol class="paso-a-paso">${e.indicaciones.map((x) => `<li>${x}</li>`).join('')}</ol>
          <p class="tenue">Usa lo visto hasta <a href="#/tema/${e.tema.id}">${e.tema.titulo}</a>. Necesitas un <code>input()</code> por cada dato, en el orden del ejemplo.</p>` : ''}
        ${esProyecto
          ? `<h2>Tu guía</h2><p class="tenue">Avanza paso a paso y marca lo que vayas logrando. Las preguntas te orientan; el programa lo decides tú.</p>
        <ol class="guia">${e.pasos.map((p, i) => `<li><label><input type="checkbox" data-paso="${i}" ${guardado.pasos?.includes(i) ? 'checked' : ''}><span><b>${p.titulo}</b>${p.guia}</span></label></li>`).join('')}</ol>`
          : '<h2>Pistas</h2><ol id="pistas"></ol><button class="boton chico" id="pista"></button>'}
        </div>
        <div id="zona-solucion"><h2>Solución</h2><div id="solucion"></div></div>
      </div>
      <div class="practica"><div id="taller"></div><div id="resultados" aria-live="polite"></div>
        <div class="fila final" id="siguiente"></div></div>
    </article>`;

  /* Pasos marcados en los proyectos */
  $$('[data-paso]').forEach((c) => {
    c.onchange = () => progreso.actualizarEjercicio(e.id, { pasos: $$('[data-paso]:checked').map((x) => Number(x.dataset.paso)) });
  });

  /* Interruptor de indicaciones: se recuerda en cada ejercicio */
  const aplicarInterruptor = () => {
    if (!conInterruptor) return;
    const activas = $('#ver-indicaciones').checked;
    $('#indicaciones').hidden = !activas;
    $('#zona-solucion').hidden = !activas && !resuelto(e); // al resolverlo siempre se puede comparar
  };
  if (conInterruptor) {
    $('#ver-indicaciones').onchange = ({ target }) => {
      progreso.actualizarEjercicio(e.id, { indicaciones: target.checked });
      aplicarInterruptor();
    };
  }

  /* Pistas progresivas */
  const pintarPistas = () => {
    const n = Math.min(progreso.ejercicio(e.id).pistas, e.pistas.length);
    $('#pistas').innerHTML = e.pistas.slice(0, n).map((p) => `<li>${p}</li>`).join('');
    const b = $('#pista');
    b.hidden = n === e.pistas.length;
    b.textContent = n ? `Ver otra pista (${n} de ${e.pistas.length})` : 'Ver una pista';
  };
  if (!esProyecto) {
    $('#pista').onclick = () => {
      progreso.actualizarEjercicio(e.id, { pistas: progreso.ejercicio(e.id).pistas + 1 });
      pintarPistas();
    };
    pintarPistas();
  }

  /* Solución: disponible tras comprobar una vez, o tres en los proyectos */
  const pintarSolucion = () => {
    const p = progreso.ejercicio(e.id);
    const abierta = $('#solucion details')?.open;
    $('#solucion').innerHTML = p.intentos >= intentosParaVer || p.resuelto
      ? `<details ${abierta ? 'open' : ''}><summary>${esProyecto ? 'Ver una solución posible' : 'Ver una solución explicada'}</summary>${bloqueCodigo(e.solucion)}<p>${e.explicacion}</p></details>`
      : `<p class="tenue">${esProyecto ? 'Aparece cuando lo resuelvas, o después de intentarlo tres veces.' : 'Aparece después de tu primer intento. Inténtalo aunque no estés seguro.'}</p>`;
    aplicarInterruptor();
  };
  pintarSolucion();

  const pintarSiguiente = () => {
    $('#siguiente').innerHTML = `<a class="boton ${resuelto(e) ? 'principal' : ''}" href="${e.siguiente.ruta}">${e.siguiente.texto}</a>`;
  };
  pintarSiguiente();

  const taller = crearTaller({
    valor: guardado.codigo ?? e.inicial,
    etiqueta: `Código para ${e.titulo}`,
    guardar: (codigo) => progreso.actualizarEjercicio(e.id, { codigo }),
    alIniciar: () => { $('#resultados').innerHTML = ''; },
    extra: '<button class="boton" data-b="reiniciar">Reiniciar código</button>',
    async comprobar({ codigo, consola }) {
      const zona = $('#resultados');
      const igual = codigo.trim() === e.inicial.trim() || !codigo.trim();
      if (igual) {
        zona.innerHTML = '<p class="nota">Primero escribe algo en el cuadro. No importa si no estás seguro: aquí se vale equivocarse.</p>';
        return;
      }
      zona.innerHTML = '<p class="nota">Comprobando…</p>';
      const { pendientes, casos, bien } = await probar(e, codigo);
      if (!zona.isConnected) return;
      const ultimoCaso = casos.at(-1);
      if (['detenido', 'sin-python', 'ocupado', 'roto'].includes(ultimoCaso.r.estado)) {
        zona.innerHTML = '';
        consola.mostrarProblema(ultimoCaso.r);
        return; // no cuenta como intento: el programa no llegó a evaluarse
      }
      const antes = progreso.ejercicio(e.id);
      progreso.actualizarEjercicio(e.id, { codigo, intentos: antes.intentos + 1, resuelto: antes.resuelto || bien });
      if (ultimoCaso.r.estado !== 'ok') consola.mostrarProblema(ultimoCaso.r);
      const logrados = casos.filter((c) => c.bien).length;
      const fallo = casos.find((c) => !c.bien);
      zona.innerHTML = `
        <div class="veredicto ${bien ? 'ok' : 'mal'}">
          <b>${bien ? '¡Muy bien! Funciona en todas las pruebas.' : logrados ? `¡Vas bien! Funciona en ${logrados} de ${plural(e.casos.length, 'prueba', 'pruebas')}. Falta un poquito.` : 'Todavía no, pero vas por buen camino.'}</b>
          ${fallo?.r.estado === 'ok' && !fallo.bien ? `<p>${diagnosticar(fallo.salida, fallo.caso.salida)}</p>` : ''}
          ${fallo && fallo.r.estado !== 'ok' ? '<p>Tu programa se detuvo antes de terminar. Mira arriba qué pasó.</p>' : ''}
          ${pendientes.map((m) => `<p>${m}</p>`).join('')}
          ${!bien && !antes.resuelto && antes.intentos >= 2 ? `<p>¿Llevas rato con este? Es normal. ${conInterruptor && !$('#ver-indicaciones').checked ? 'Activa las indicaciones y mira' : 'Mira'} una pista o la solución, entiéndela y vuelve a escribirla con tus palabras. Eso también es aprender.</p>` : ''}
        </div>
        ${fallo ? `<div class="caso"><p><b>Probamos tu programa con estos datos:</b></p>
          <div class="comparacion tres">
            <div><h3>Escribimos</h3><pre class="codigo">${datosDeEntrada(fallo.caso.entradas)}</pre></div>
            <div><h3>Lo que debía salir</h3><pre class="codigo">${escapar(fallo.caso.salida)}</pre></div>
            <div><h3>Lo que salió</h3><pre class="codigo">${escapar(fallo.salida.slice(0, 1500).trimEnd()) || '(nada)'}</pre></div>
          </div></div>` : ''}`;
      $('#marca-resuelto').hidden = !progreso.ejercicio(e.id).resuelto;
      const primeraVez = bien && !antes.resuelto;
      const terminoModulo = primeraVez && e.clase === 'tema' && resueltos(e.tema) === e.tema.ejercicios.length;
      if (terminoModulo) progreso.marcarTema(e.tema.id, true);
      pintarSolucion();
      pintarSiguiente();
      pintarMenu(enMenu(e));
      zona.scrollIntoView({ block: 'nearest' });
      if (terminoModulo) {
        const proyecto = proyectoDe(e.tema);
        celebrar({
          titulo: '¡Excelente! Terminaste un módulo',
          texto: `Resolviste los ${e.tema.ejercicios.length} ejercicios de <b>${e.tema.titulo}</b>.${proyecto ? ' Ahora ponlo todo junto en un proyecto.' : ''}`,
          siguiente: proyecto ? irAProyecto(proyecto) : irATema(temas[temas.indexOf(e.tema) + 1]),
        });
      } else if (primeraVez && esProyecto) {
        celebrar({ titulo: '¡Excelente! Terminaste un proyecto', texto: `Construiste <b>${e.titulo}</b> por tu cuenta.`, siguiente: e.siguiente });
      }
    },
  });
  $('#taller').append(taller.caja);
  $('[data-b=reiniciar]', taller.botones).onclick = () => {
    if (taller.editor.valor !== e.inicial && !confirm('Se reemplazará tu código por el inicial. ¿Continuar?')) return;
    taller.editor.valor = e.inicial;
    $('#resultados').innerHTML = '';
  };
}

/* ---------- Ayuda ---------- */

function vistaAyuda() {
  main.innerHTML = `
    <article class="lectura">
      ${botonVolver('#/', 'Volver al inicio')}
      <h1>¿Nunca has programado? Empieza aquí</h1>
      <p class="entrada">No necesitas saber nada antes, ni ser bueno en matemáticas. Si sabes seguir una receta, puedes aprender a programar.</p>
      <section><h2>Cómo usar esta página</h2>
        <ol class="guia-uso">${ayuda.pasos.map((p) => `<li><b>${p.titulo}.</b> ${p.html}</li>`).join('')}</ol>
        <p><a class="boton principal" href="#/tema/${temas[0].id}">Ir al primer tema: ${temas[0].titulo}</a></p></section>
      <section><h2>Para qué sirve cada botón</h2>
        <dl class="palabras">${ayuda.botones.map((b) => `<div><dt>${b.nombre}</dt><dd>${b.html}</dd></div>`).join('')}</dl></section>
      <section><h2>Cuando algo no te salga</h2><ul>${ayuda.calma.map((c) => `<li>${c}</li>`).join('')}</ul></section>
      <section><h2>Diccionario de palabras raras</h2><p class="tenue">No te las aprendas. Vuelve cuando te encuentres una.</p>
        <dl class="palabras">${ayuda.palabras.map(([p, s]) => `<div><dt>${p}</dt><dd>${s}</dd></div>`).join('')}</dl></section>
    </article>`;
}

/* ---------- Prácticas ---------- */

/** Lista de una práctica: grupos con sus ejercicios o retos. */
function vistaLista({ titulo, texto, lista, tipo, grupos }) {
  main.innerHTML = `
    <article class="lectura">
      ${botonVolver('#/', 'Volver al inicio')}
      <h1>${titulo}</h1>
      <p class="entrada">${texto}</p>
      <p class="tenue">${lista.filter(resuelto).length} de ${lista.length} resueltos</p>
      ${grupos.map((g) => `<section><h2>${g.titulo}</h2>${g.descripcion ? `<p class="tenue">${g.descripcion}</p>` : ''}
        <ol class="ruta">${g.items.map((x, i) => `<li><a href="#/${tipo}/${x.id}">
          <span class="n ${resuelto(x) ? 'hecho' : ''}">${resuelto(x) ? '✓' : i + 1}</span>
          <span><b>${x.titulo}</b>${x.tema ? `<span class="tenue">Hasta ${temas.find((t) => t.id === x.tema).titulo}</span>` : ''}</span>
          <small>${NIVELES[x.dificultad]}</small></a></li>`).join('')}</ol></section>`).join('')}
    </article>`;
}

const vistaProgramacion = () => vistaLista({
  titulo: 'Práctica de programación',
  texto: 'Programas completos para escribir y comprobar. Hazlos en el orden que quieras.',
  lista: deCodigo, tipo: 'ejercicio', grupos: gruposCodigo.map((g) => ({ ...g, items: g.ejercicios })),
});
const vistaRetos = () => vistaLista({
  titulo: 'Práctica de lógica',
  texto: 'Retos para razonar, sin escribir código. Ten papel y lápiz a la mano.',
  lista: retosLogica, tipo: 'logica', grupos: gruposLogica.map((g) => ({ ...g, items: g.retos })),
});

function vistaLogica(x) {
  main.innerHTML = `
    <article class="lectura">
      ${botonVolver('#/logica', 'Volver a la lista')}
      <p class="tenue">${x.lugar} · ${NIVELES[x.dificultad]}</p>
      <h1>${x.titulo} <span id="marca-resuelto" class="etiqueta ok" ${resuelto(x) ? '' : 'hidden'}>Resuelto</span></h1>
      <div id="reto"></div>
      <div class="fila final"><a id="siguiente" class="boton ${resuelto(x) ? 'principal' : ''}" href="${x.siguiente.ruta}">${x.siguiente.texto}</a></div>
    </article>`;
  pintarReto($('#reto'), x, {
    alResolver() {
      $('#marca-resuelto').hidden = false;
      $('#siguiente').classList.add('principal');
    },
  });
}

/* ---------- Laboratorio ---------- */

const EJEMPLO_LIBRE = `# Escribe aquí lo que quieras probar
nombre = input("¿Cómo te llamas? ")
print(f"Hola, {nombre}")

for i in range(1, 4):
    print("Vuelta", i)
`;

function vistaLaboratorio() {
  const guardado = progreso.codigoLibre();
  const ejemplo = codigoParaLab;
  codigoParaLab = null;
  main.innerHTML = `
    <article class="laboratorio">
      ${botonVolver(rutaAntesDelLab, nombreDeRuta(rutaAntesDelLab) ? `Volver a ${nombreDeRuta(rutaAntesDelLab)}` : 'Volver al inicio')}
      <h1>Laboratorio libre</h1>
      <p>Escribe lo que quieras y pulsa Ejecutar. No puedes dañar nada: si el programa se queda pegado, se detiene solo a los 5 segundos.</p>
      ${ejemplo !== null ? '<p class="nota" id="aviso-ejemplo">Estás viendo un ejemplo. Tu código guardado sigue intacto hasta que edites este. <button class="boton chico" id="volver">Volver a mi código</button></p>' : ''}
      <div id="taller"></div>
    </article>`;
  const taller = crearTaller({
    valor: ejemplo ?? guardado ?? EJEMPLO_LIBRE,
    etiqueta: 'Código del laboratorio',
    guardar: progreso.guardarLibre,
    extra: '<button class="boton" data-b="descargar">Descargar .py</button>',
  });
  $('#taller').append(taller.caja);
  $('[data-b=descargar]', taller.botones).onclick = () => {
    const url = URL.createObjectURL(new Blob([taller.editor.valor], { type: 'text/x-python' }));
    Object.assign(document.createElement('a'), { href: url, download: 'programa.py' }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  if (ejemplo !== null) {
    $('#volver').onclick = () => {
      taller.editor.valor = guardado ?? EJEMPLO_LIBRE;
      $('#aviso-ejemplo').remove();
    };
  }
}

/* ---------- Navegación ---------- */

function navegar() {
  limpiezas.forEach((f) => f());
  limpiezas = [];
  const [, tipo, id] = location.hash.match(/^#\/(\w*)\/?([a-z0-9-]*)$/) ?? [];
  const tema = tipo === 'tema' && temas.find((t) => t.id === id);
  const ejercicio = tipo === 'ejercicio' && ejercicios.find((e) => e.id === id);
  const reto = tipo === 'logica' && retosLogica.find((x) => x.id === id);
  if (tema || (ejercicio && ejercicio.clase !== 'codigo')) progreso.recordar(location.hash);
  if (tipo !== 'laboratorio') rutaAntesDelLab = nombreDeRuta(location.hash) ? location.hash : '#/';
  // El menú de temas solo acompaña a la ruta; las demás secciones van despejadas.
  const enRuta = Boolean(tema || (ejercicio && ejercicio.clase !== 'codigo'));
  document.body.classList.toggle('sin-menu', !enRuta);
  pintarMenu(tema ? tema.id : ejercicio ? enMenu(ejercicio) : null);
  const seccion = enRuta ? 'ruta' : ejercicio ? 'programacion' : tipo;
  $$('.secciones a').forEach((a) => {
    if (a.hash === `#/${seccion}`) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  });

  let titulo = '';
  if (tema) { vistaTema(tema); titulo = tema.titulo; }
  else if (ejercicio) { vistaEjercicio(ejercicio); titulo = ejercicio.titulo; }
  else if (reto) { vistaLogica(reto); titulo = reto.titulo; }
  else if (tipo === 'ayuda') { vistaAyuda(); titulo = 'Empieza aquí'; }
  else if (tipo === 'ruta') { vistaRuta(); titulo = 'Ruta de aprendizaje'; }
  else if (tipo === 'programacion' || tipo === 'practica') { vistaProgramacion(); titulo = 'Práctica de programación'; }
  else if (tipo === 'logica' && !id) { vistaRetos(); titulo = 'Práctica de lógica'; }
  else if (tipo === 'laboratorio') { vistaLaboratorio(); titulo = 'Laboratorio libre'; }
  else if (!tipo) vistaInicio();
  else {
    main.innerHTML = '<h1>No encontramos esa página</h1><p>Puede que el tema haya cambiado. <a href="#/">Volver al inicio</a></p>';
  }
  document.title = titulo ? `${titulo} · Algoritmos paso a paso` : 'Algoritmos paso a paso';
  if (!progreso.guardadoDisponible) avisar('Este navegador no permite guardar el progreso. Expórtalo antes de cerrar.');
}

addEventListener('hashchange', () => {
  if (location.hash && !location.hash.startsWith('#/')) return; // enlace "Saltar al contenido"
  abrirMenu(false);
  navegar();
  scrollTo(0, 0);
  main.focus({ preventScroll: true });
});
navegar();
