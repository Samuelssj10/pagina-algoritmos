import { temas } from '../contenido/indice.js';
import { crearEditor } from './editor.js';
import { escapar, resaltar } from './resaltar.js';
import { requisitosPendientes, salidaCorrecta } from './comparar.js';
import { describir } from './explicar.js';
import * as motor from './motor.js';
import * as progreso from './progreso.js';

const $ = (s, raiz = document) => raiz.querySelector(s);
const $$ = (s, raiz = document) => [...raiz.querySelectorAll(s)];
const main = $('#contenido');
const menu = $('#menu');

const ejercicios = temas.flatMap((t) => t.ejercicios.map((e, i) => ({ ...e, tema: t, numero: i + 1 })));
const NIVELES = ['', 'Muy fácil', 'Fácil', 'Medio', 'Difícil', 'Reto'];
const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
const resueltos = (t) => t.ejercicios.filter((e) => progreso.ejercicio(e.id).resuelto).length;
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
  const total = temas.length + ejercicios.length;
  const hechos = temas.filter((t) => progreso.temaVisto(t.id)).length
    + ejercicios.filter((e) => progreso.ejercicio(e.id).resuelto).length;
  return { total, hechos, porcentaje: Math.floor((hechos / total) * 100) };
}

function barra(porcentaje, etiqueta) {
  return `<div class="progreso" role="progressbar" aria-label="${etiqueta}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${porcentaje}"><span style="width:${porcentaje}%"></span></div>`;
}

function pintarMenu(temaActual) {
  const { porcentaje } = calcularAvance();
  const lista = (avanzado) => temas.filter((t) => Boolean(t.avanzado) === avanzado).map((t) => `
    <li><a href="#/tema/${t.id}" ${t.id === temaActual ? 'aria-current="page"' : ''}>
      <span class="n ${temaCompleto(t) ? 'hecho' : ''}">${temaCompleto(t) ? '✓' : temas.indexOf(t) + 1}</span>
      <span>${t.titulo}</span>
      <small aria-label="${resueltos(t)} de ${t.ejercicios.length} ejercicios resueltos">${resueltos(t)}/${t.ejercicios.length}</small>
    </a></li>`).join('');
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
  }
  return null;
}

function nombreDeRuta(ruta) {
  const [, tipo, id] = ruta?.match(/^#\/(tema|ejercicio)\/(.+)$/) ?? [];
  return (tipo === 'tema' ? temas : ejercicios).find((x) => x.id === id)?.titulo;
}

/* ---------- Inicio ---------- */

function vistaInicio() {
  const { hechos, total, porcentaje } = calcularAvance();
  const guardada = progreso.ultimo();
  const sugerido = siguientePaso();
  const continuar = nombreDeRuta(guardada) ? { ruta: guardada, texto: nombreDeRuta(guardada) } : sugerido;
  const tarjetas = (avanzado) => temas.filter((t) => Boolean(t.avanzado) === avanzado).map((t) => `
    <li><a href="#/tema/${t.id}">
      <span class="n ${temaCompleto(t) ? 'hecho' : ''}">${temaCompleto(t) ? '✓' : temas.indexOf(t) + 1}</span>
      <span><b>${t.titulo}</b><span class="tenue">${t.resumen}</span></span>
      <small>${resueltos(t)} de ${t.ejercicios.length}</small>
    </a></li>`).join('');

  main.innerHTML = `
    <section class="portada">
      <h1>Aprende a pensar como quien programa</h1>
      <p>Lee un tema corto, pruébalo en Python aquí mismo y resuelve ejercicios que se corrigen solos. No hay que instalar nada.</p>
      <div class="fila">
        ${continuar ? `<a class="boton principal" href="${continuar.ruta}">${hechos || guardada ? 'Continuar' : 'Empezar'}: ${continuar.texto}</a>` : '<b>Completaste toda la ruta.</b>'}
        <a class="boton" href="#/laboratorio">Abrir el laboratorio</a>
      </div>
      <p class="tenue">${hechos} de ${total} pasos completados (${porcentaje} %)</p>
      ${barra(porcentaje, 'Avance total')}
      ${sugerido && continuar?.ruta !== sugerido.ruta ? `<p class="tenue">Siguiente paso sugerido: <a href="${sugerido.ruta}">${sugerido.texto}</a></p>` : ''}
    </section>
    <section><h2>Temas de clase</h2><p class="tenue">Van en orden, pero puedes entrar a cualquiera.</p><ol class="ruta">${tarjetas(false)}</ol></section>
    <section><h2>Avanzado</h2><p class="tenue">Lo que sigue cuando ya dominas los ciclos.</p><ol class="ruta">${tarjetas(true)}</ol></section>
    <section class="datos">
      <h2>Tu progreso</h2>
      <p>Se guarda solo en este navegador. Expórtalo para llevarlo a otro equipo.</p>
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

function vistaTema(t) {
  const i = temas.indexOf(t);
  const siguiente = temas[i + 1];
  const ejemplos = [];
  const seccion = (s) => {
    const n = s.ejemplo ? ejemplos.push(s.ejemplo) - 1 : -1;
    return `<section><h2>${s.titulo}</h2>${s.html}
      ${s.ejemplo ? `${bloqueCodigo(s.ejemplo.codigo)}<button class="boton chico" data-probar="${n}">Probar en el laboratorio</button>` : ''}
      ${s.despues ?? ''}</section>`;
  };
  main.innerHTML = `
    <article class="lectura">
      <p class="tenue">Tema ${i + 1} de ${temas.length}${t.avanzado ? ' <span class="etiqueta">Avanzado</span>' : ''}</p>
      <h1>${t.titulo}</h1>
      <p class="entrada">${t.resumen}</p>
      ${t.teoria.map(seccion).join('')}
      <section><h2>Errores comunes</h2>
        ${t.errores.map((e) => `<details class="error-comun"><summary>${e.titulo}</summary>
          <p>${e.explicacion}</p>
          <div class="comparacion"><div><h3>Con error</h3>${bloqueCodigo(e.mal)}</div><div><h3>Corregido</h3>${bloqueCodigo(e.bien)}</div></div>
        </details>`).join('')}
      </section>
      <section><h2>Ejercicios</h2>
        ${resueltos(t) === t.ejercicios.length ? `<p class="veredicto ok"><b>¡Excelente! Terminaste este módulo.</b></p>` : ''}
        <ol class="ruta">${t.ejercicios.map((e, n) => {
          const p = progreso.ejercicio(e.id);
          return `<li><a href="#/ejercicio/${e.id}"><span class="n ${p.resuelto ? 'hecho' : ''}">${p.resuelto ? '✓' : n + 1}</span>
            <span><b>${e.titulo}</b></span><small>${NIVELES[e.dificultad]}</small></a></li>`;
        }).join('')}</ol>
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
    const d = describir(r);
    error.innerHTML = `<p><b>${escapar(d.titulo)}</b></p><p>${escapar(d.texto)}</p>${d.tecnico ? `<p class="tecnico">Mensaje original: <code>${escapar(d.tecnico)}</code></p>` : ''}`;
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
function crearTaller({ valor, etiqueta, guardar, comprobar, extra = '' }) {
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
  ejecutar.onclick = () => consola.iniciar();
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
  ayuda.textContent = 'Ctrl + Enter ejecuta. Tab agrega sangría; pulsa Esc y luego Tab para salir del editor.';
  caja.append(editor.caja, botones, ayuda, consola.caja);
  limpiezas.push(() => { consola.cancelar(); motor.detener(); });
  motor.cargar();
  return { caja, editor, botones, consola };
}

const botonVolver = (ruta, texto) => `<a class="boton chico volver" href="${ruta}"><span aria-hidden="true">←</span> ${texto}</a>`;

/** Felicita al resolver el último ejercicio pendiente de un tema. */
function celebrarModulo(t) {
  const siguiente = temas[temas.indexOf(t) + 1];
  const ventana = document.createElement('dialog');
  ventana.className = 'logro';
  ventana.setAttribute('aria-labelledby', 'logro-titulo');
  ventana.innerHTML = `
    <span class="logro-marca" aria-hidden="true">✓</span>
    <h2 id="logro-titulo">¡Excelente! Terminaste un módulo</h2>
    <p>Resolviste los ${t.ejercicios.length} ejercicios de <b>${t.titulo}</b>.</p>
    <div class="fila">
      ${siguiente ? `<a class="boton principal" href="#/tema/${siguiente.id}">Siguiente módulo: ${siguiente.titulo}</a>` : '<a class="boton principal" href="#/">Volver al inicio</a>'}
      <button class="boton">Seguir aquí</button>
    </div>`;
  $('button', ventana).onclick = () => ventana.close();
  ventana.addEventListener('close', () => ventana.remove());
  limpiezas.push(() => ventana.remove());
  document.body.append(ventana);
  ventana.showModal();
}

/* ---------- Ejercicio ---------- */

const datosDeEntrada = (entradas) => (entradas.length ? entradas.map(escapar).join('\n') : '(no pide datos)');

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

function vistaEjercicio(e) {
  const guardado = progreso.ejercicio(e.id);
  const pos = ejercicios.findIndex((x) => x.id === e.id);
  const siguiente = ejercicios[pos + 1];
  const primero = e.casos[0];
  main.innerHTML = `
    <article class="ejercicio">
      <div class="enunciado">
        ${botonVolver(`#/tema/${e.tema.id}`, 'Volver al tema')}
        <p class="tenue"><a href="#/tema/${e.tema.id}">${e.tema.titulo}</a> · Ejercicio ${e.numero} de ${e.tema.ejercicios.length} · ${NIVELES[e.dificultad]}</p>
        <h1>${e.titulo} <span id="marca-resuelto" class="etiqueta ok" ${guardado.resuelto ? '' : 'hidden'}>Resuelto</span></h1>
        ${e.enunciado}
        <h2>Ejemplo</h2>
        <div class="comparacion">
          <div><h3>Entrada</h3><pre class="codigo">${datosDeEntrada(primero.entradas)}</pre></div>
          <div><h3>Salida</h3><pre class="codigo">${escapar(primero.salida)}</pre></div>
        </div>
        ${primero.entradas.length ? '<p class="tenue">Cada línea de entrada responde a un <code>input()</code>. Los mensajes que pongas dentro de <code>input()</code> no afectan la corrección.</p>' : ''}
        <h2>Pistas</h2>
        <ol id="pistas"></ol>
        <button class="boton chico" id="pista"></button>
        <h2>Solución</h2>
        <div id="solucion"></div>
      </div>
      <div class="practica"><div id="taller"></div><div id="resultados" aria-live="polite"></div>
        <div class="fila final" id="siguiente"></div></div>
    </article>`;

  /* Pistas progresivas */
  const pintarPistas = () => {
    const n = Math.min(progreso.ejercicio(e.id).pistas, e.pistas.length);
    $('#pistas').innerHTML = e.pistas.slice(0, n).map((p) => `<li>${p}</li>`).join('');
    const b = $('#pista');
    b.hidden = n === e.pistas.length;
    b.textContent = n ? `Ver otra pista (${n} de ${e.pistas.length})` : 'Ver una pista';
  };
  $('#pista').onclick = () => {
    progreso.actualizarEjercicio(e.id, { pistas: progreso.ejercicio(e.id).pistas + 1 });
    pintarPistas();
  };
  pintarPistas();

  /* Solución: disponible tras comprobar al menos una vez */
  const pintarSolucion = () => {
    const p = progreso.ejercicio(e.id);
    const abierta = $('#solucion details')?.open;
    $('#solucion').innerHTML = p.intentos || p.resuelto
      ? `<details ${abierta ? 'open' : ''}><summary>Ver una solución explicada</summary>${bloqueCodigo(e.solucion)}<p>${e.explicacion}</p></details>`
      : '<p class="tenue">Se habilita cuando compruebes tu primer intento.</p>';
  };
  pintarSolucion();

  const pintarSiguiente = () => {
    const listo = progreso.ejercicio(e.id).resuelto;
    $('#siguiente').innerHTML = siguiente
      ? `<a class="boton ${listo ? 'principal' : ''}" href="#/ejercicio/${siguiente.id}">Siguiente ejercicio: ${siguiente.titulo}</a>`
      : '<a class="boton" href="#/">Volver al inicio</a>';
  };
  pintarSiguiente();

  const taller = crearTaller({
    valor: guardado.codigo ?? e.inicial,
    etiqueta: `Código para ${e.titulo}`,
    guardar: (codigo) => progreso.actualizarEjercicio(e.id, { codigo }),
    extra: '<button class="boton" data-b="reiniciar">Reiniciar código</button>',
    async comprobar({ codigo, consola }) {
      const zona = $('#resultados');
      const igual = codigo.trim() === e.inicial.trim() || !codigo.trim();
      if (igual) {
        zona.innerHTML = '<p class="nota">Escribe tu intento antes de comprobar.</p>';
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
          <b>${bien ? '¡Correcto! Pasaste todas las pruebas.' : `Todavía no. Pasaste ${logrados} de ${plural(e.casos.length, 'prueba', 'pruebas')}.`}</b>
          ${pendientes.map((m) => `<p>${m}</p>`).join('')}
        </div>
        ${fallo ? `<div class="caso"><p><b>Primera prueba que falla</b></p>
          <div class="comparacion tres">
            <div><h3>Entrada</h3><pre class="codigo">${datosDeEntrada(fallo.caso.entradas)}</pre></div>
            <div><h3>Se esperaba</h3><pre class="codigo">${escapar(fallo.caso.salida)}</pre></div>
            <div><h3>Tu programa mostró</h3><pre class="codigo">${escapar(fallo.salida.slice(0, 1500).trimEnd()) || '(nada)'}</pre></div>
          </div></div>` : ''}`;
      $('#marca-resuelto').hidden = !progreso.ejercicio(e.id).resuelto;
      const terminoModulo = bien && !antes.resuelto && resueltos(e.tema) === e.tema.ejercicios.length;
      if (terminoModulo) progreso.marcarTema(e.tema.id, true);
      pintarSolucion();
      pintarSiguiente();
      pintarMenu(e.tema.id);
      zona.scrollIntoView({ block: 'nearest' });
      if (terminoModulo) celebrarModulo(e.tema);
    },
  });
  $('#taller').append(taller.caja);
  $('[data-b=reiniciar]', taller.botones).onclick = () => {
    if (taller.editor.valor !== e.inicial && !confirm('Se reemplazará tu código por el inicial. ¿Continuar?')) return;
    taller.editor.valor = e.inicial;
    $('#resultados').innerHTML = '';
  };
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
      <h1>Laboratorio</h1>
      <p>Python real, ejecutado en tu navegador. Experimenta sin miedo: si algo se queda en un bucle, se detiene a los 5 segundos.</p>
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
  if (tema || ejercicio) progreso.recordar(location.hash);
  if (tema || ejercicio || !tipo) rutaAntesDelLab = tipo ? location.hash : '#/';
  pintarMenu(tema ? tema.id : ejercicio ? ejercicio.tema.id : null);

  let titulo = '';
  if (tema) { vistaTema(tema); titulo = tema.titulo; }
  else if (ejercicio) { vistaEjercicio(ejercicio); titulo = ejercicio.titulo; }
  else if (tipo === 'laboratorio') { vistaLaboratorio(); titulo = 'Laboratorio'; }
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
