// Revisa la estructura del contenido y comprueba que cada solución pase sus propios casos.
import { spawn } from 'node:child_process';
import { readdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { temas } from '../sitio/contenido/indice.js';
import { requisitosPendientes, salidaCorrecta } from '../sitio/js/comparar.js';

const aqui = dirname(fileURLToPath(import.meta.url));
const fallas = [];
const falla = (donde, que) => fallas.push(`${donde}: ${que}`);
const ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const ids = new Set();
const trabajos = [];

const archivos = (await readdir(join(aqui, '../sitio/contenido/temas'))).filter((f) => f.endsWith('.js'));
if (archivos.length !== temas.length) falla('indice.js', `hay ${archivos.length} archivos de tema y ${temas.length} registrados`);

const primerAvanzado = temas.findIndex((t) => t.avanzado);
if (primerAvanzado >= 0 && temas.slice(primerAvanzado).some((t) => !t.avanzado)) falla('indice.js', 'hay un tema de clase después de uno avanzado');

for (const t of temas) {
  if (!ID.test(t.id ?? '')) falla(t.titulo, 'id de tema no válido');
  if (ids.has(t.id)) falla(t.id, 'id repetido');
  ids.add(t.id);
  if (!archivos.includes(`${t.id}.js`)) falla(t.id, 'el archivo no se llama igual que el id');
  for (const k of ['titulo', 'resumen']) if (!t[k]) falla(t.id, `falta ${k}`);
  if (!(t.teoria?.length >= 2)) falla(t.id, 'necesita al menos 2 secciones de teoría');
  if (!(t.errores?.length >= 2)) falla(t.id, 'necesita al menos 2 errores comunes');
  if (!(t.ejercicios?.length >= 5)) falla(t.id, 'necesita al menos 5 ejercicios');

  for (const s of t.teoria ?? []) {
    if (!s.titulo || !s.html) falla(t.id, 'sección de teoría incompleta');
    if (s.ejemplo) trabajos.push({ tipo: 'ejemplo', donde: `${t.id} / ${s.titulo}`, codigo: s.ejemplo.codigo, entradas: s.ejemplo.entradas ?? [], modo: 'prueba' });
  }
  for (const e of t.errores ?? []) for (const k of ['titulo', 'explicacion', 'mal', 'bien']) if (!e[k]) falla(t.id, `error común sin ${k}`);

  let nivel = 0;
  for (const e of t.ejercicios ?? []) {
    const donde = `${t.id} / ${e.id}`;
    if (!ID.test(e.id ?? '')) falla(donde, 'id no válido');
    if (ids.has(e.id)) falla(donde, 'id repetido');
    ids.add(e.id);
    for (const k of ['titulo', 'enunciado', 'inicial', 'solucion', 'explicacion']) if (typeof e[k] !== 'string' || !e[k]) falla(donde, `falta ${k}`);
    if (!(e.pistas?.length >= 2)) falla(donde, 'necesita al menos 2 pistas');
    if (!(e.dificultad >= 1 && e.dificultad <= 5)) falla(donde, 'dificultad fuera de 1 a 5');
    if (e.dificultad < nivel) falla(donde, 'es más fácil que el anterior');
    nivel = e.dificultad;
    if (!e.casos?.length) { falla(donde, 'no tiene casos de prueba'); continue; }
    if (e.casos.some((c) => c.entradas.length) && e.casos.length < 2) falla(donde, 'si pide datos, necesita al menos 2 casos');
    for (const m of requisitosPendientes(e.solucion, e.requiere)) falla(donde, `la solución no cumple su requisito: ${m}`);
    e.casos.forEach((c, i) => {
      if (!c.entradas.every((x) => typeof x === 'string')) falla(donde, 'las entradas deben ser textos');
      trabajos.push({ tipo: 'solucion', donde: `${donde} caso ${i + 1}`, codigo: e.solucion, entradas: c.entradas, esperada: c.salida, modo: 'prueba' });
    });
    trabajos.push({ tipo: 'inicial', donde, ejercicio: e, codigo: e.inicial, entradas: e.casos[0].entradas, esperada: e.casos[0].salida, modo: 'prueba' });
  }
}

// Se reparte entre varios procesos de Python para terminar antes.
function lote(parte) {
  return new Promise((resolver, rechazar) => {
    const p = spawn(process.env.PYTHON ?? 'python', [join(aqui, 'ejecutar_lote.py')]);
    let salida = '';
    let error = '';
    const reloj = setTimeout(() => { p.kill(); rechazar(new Error('Python tardó más de 40 s: ¿hay un bucle infinito en una solución?')); }, 40000);
    p.stdout.setEncoding('utf8').on('data', (d) => { salida += d; });
    p.stderr.on('data', (d) => { error += d; });
    p.on('error', rechazar);
    p.on('close', (codigo) => {
      clearTimeout(reloj);
      if (codigo) rechazar(new Error(error || `Python terminó con código ${codigo}`));
      else resolver(JSON.parse(salida));
    });
    p.stdin.end(JSON.stringify(parte.map(({ codigo, entradas, modo }) => ({ codigo, entradas, modo }))));
  });
}
const tamano = Math.ceil(trabajos.length / 4);
const partes = [0, 1, 2, 3].map((i) => trabajos.slice(i * tamano, (i + 1) * tamano)).filter((p) => p.length);
const resultados = (await Promise.all(partes.map(lote))).flat();

trabajos.forEach((t, i) => {
  const r = resultados[i];
  if (t.tipo === 'inicial') {
    if (r.estado === 'ok' && salidaCorrecta(r.salida, t.esperada) && !requisitosPendientes(t.codigo, t.ejercicio.requiere).length) falla(t.donde, 'el código inicial ya resuelve el ejercicio');
  } else if (r.estado !== 'ok') falla(t.donde, `${r.tipo ?? r.estado}: ${r.mensaje ?? ''} (línea ${r.linea ?? '?'})`);
  else if (r.usadas !== t.entradas.length) falla(t.donde, `usó ${r.usadas} de ${t.entradas.length} entradas`);
  else if (t.tipo === 'solucion' && !salidaCorrecta(r.salida, t.esperada)) falla(t.donde, `salida distinta\n    esperada: ${JSON.stringify(t.esperada)}\n    obtenida: ${JSON.stringify(r.salida)}`);
});

const total = temas.reduce((n, t) => n + t.ejercicios.length, 0);
console.log(`${temas.length} temas, ${total} ejercicios, ${trabajos.filter((t) => t.tipo === 'solucion').length} casos, ${trabajos.filter((t) => t.tipo === 'ejemplo').length} ejemplos.`);
if (fallas.length) {
  console.error(`\n${fallas.length} problemas:\n- ${fallas.join('\n- ')}`);
  process.exit(1);
}
console.log('Todo correcto.');
