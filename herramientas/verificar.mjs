// Revisa la estructura del contenido y comprueba que cada solución pase sus propios casos.
import { spawn } from 'node:child_process';
import { readdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { temas } from '../sitio/contenido/indice.js';
import { gruposCodigo } from '../sitio/contenido/practica/codigo.js';
import { gruposLogica } from '../sitio/contenido/practica/logica.js';
import { proyectos } from '../sitio/contenido/proyectos.js';
import { requisitosPendientes, salidaCorrecta } from '../sitio/js/comparar.js';
import { explicarError } from '../sitio/js/explicar.js';

const aqui = dirname(fileURLToPath(import.meta.url));
const fallas = [];
const falla = (donde, que) => fallas.push(`${donde}: ${que}`);
const ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const ids = new Set();
const trabajos = [];

// El corrector debe ser flexible con los espacios, pero no con el resultado.
for (const [a, b, iguales] of [
  ['Fahrenheit:-40.0', 'Fahrenheit: -40.0', true], ['Fahrenheit:77', 'Fahrenheit: 77.0', true], ['$ 20', '$20.0', true], ['area 5', 'Área: 5.0', true], ['Hola Ana', '¡Hola, Ana!', true], ['Total: 5', 'Suma: 5', false],
  ['7x1=7', '7 x 1 = 7', true], ['Fahrenheit: 40.0', 'Fahrenheit: -40.0', false], ['12 3', '1 23', false],
  ['1 2 3', '123', false], ['BNB', 'B N B', false], ['****', '***', false], ['Total: 5.1', 'Total: 5.2', false], ['a\nb', 'a b', false],
]) if (salidaCorrecta(a, b) !== iguales) falla('comparar.js', `"${a}" y "${b}" deberían ser ${iguales ? 'iguales' : 'distintos'}`);

const archivos = (await readdir(join(aqui, '../sitio/contenido/temas'))).filter((f) => f.endsWith('.js'));
if (archivos.length !== temas.length) falla('indice.js', `hay ${archivos.length} archivos de tema y ${temas.length} registrados`);

const primerAvanzado = temas.findIndex((t) => t.avanzado);
if (primerAvanzado >= 0 && temas.slice(primerAvanzado).some((t) => !t.avanzado)) falla('indice.js', 'hay un tema de clase después de uno avanzado');

function revisarOrden(grupo, lista) {
  lista.forEach((e, i) => { if (i && e.dificultad < lista[i - 1].dificultad) falla(`${grupo} / ${e.id}`, 'es más fácil que el anterior'); });
}

/** Revisa un ejercicio de código: datos completos y solución contra sus casos. */
function revisarEjercicio(e, grupo) {
  const donde = `${grupo} / ${e.id}`;
  if (!ID.test(e.id ?? '')) falla(donde, 'id no válido');
  if (ids.has(e.id)) falla(donde, 'id repetido');
  ids.add(e.id);
  for (const k of ['titulo', 'enunciado', 'inicial', 'solucion', 'explicacion']) if (typeof e[k] !== 'string' || !e[k]) falla(donde, `falta ${k}`);
  if (!(e.dificultad >= 1 && e.dificultad <= 5)) falla(donde, 'dificultad fuera de 1 a 5');
  if (!e.casos?.length) { falla(donde, 'no tiene casos de prueba'); return; }
  if (e.casos.some((c) => c.entradas.length) && e.casos.length < 2) falla(donde, 'si pide datos, necesita al menos 2 casos');
  for (const m of requisitosPendientes(e.solucion, e.requiere)) falla(donde, `la solución no cumple su requisito: ${m}`);
  e.casos.forEach((c, i) => {
    if (!c.entradas.every((x) => typeof x === 'string')) falla(donde, 'las entradas deben ser textos');
    trabajos.push({ tipo: 'solucion', donde: `${donde} caso ${i + 1}`, codigo: e.solucion, entradas: c.entradas, esperada: c.salida, modo: 'prueba' });
  });
  trabajos.push({ tipo: 'inicial', donde, ejercicio: e, codigo: e.inicial, entradas: e.casos[0].entradas, esperada: e.casos[0].salida, modo: 'prueba' });
}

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
    if (!s.ejemplo) continue;
    const donde = `${t.id} / ${s.titulo}`;
    const lineas = s.ejemplo.codigo.split('\n').length;
    if (s.ejemplo.pasos?.length !== lineas) falla(donde, `explica ${s.ejemplo.pasos?.length ?? 0} líneas y el ejemplo tiene ${lineas}`);
    trabajos.push({ tipo: 'ejemplo', donde, codigo: s.ejemplo.codigo, entradas: s.ejemplo.entradas ?? [], esperada: s.ejemplo.salida, modo: 'interactivo' });
  }
  if (!(t.enCorto?.length >= 2)) falla(t.id, 'falta el resumen enCorto');
  for (const e of t.errores ?? []) for (const k of ['titulo', 'explicacion', 'mal', 'bien']) if (!e[k]) falla(t.id, `error común sin ${k}`);

  revisarOrden(t.id, t.ejercicios ?? []);
  for (const e of t.ejercicios ?? []) {
    revisarEjercicio(e, t.id);
    if (!(e.pistas?.length >= 2)) falla(e.id, 'necesita al menos 2 pistas');
  }
}

const existeTema = (id) => temas.some((t) => t.id === id);
for (const p of proyectos) {
  revisarEjercicio(p, 'proyectos');
  if (!existeTema(p.despuesDe)) falla(p.id, 'despuesDe no es un tema');
  if (proyectos.filter((x) => x.despuesDe === p.despuesDe).length > 1) falla(p.id, 'ya hay otro proyecto después de ese tema');
  if (!(p.pasos?.length >= 4) || p.pasos.some((x) => !x.titulo || !x.guia)) falla(p.id, 'necesita al menos 4 pasos con titulo y guia');
}
for (const g of gruposCodigo) {
  revisarOrden(g.titulo, g.ejercicios);
  for (const e of g.ejercicios) {
    revisarEjercicio(e, 'código');
    if (!existeTema(e.tema)) falla(e.id, 'tema no existe');
    if (!(e.indicaciones?.length >= 3)) falla(e.id, 'necesita al menos 3 indicaciones');
    if (!(e.pistas?.length >= 2)) falla(e.id, 'necesita al menos 2 pistas');
  }
}
for (const g of gruposLogica) {
  revisarOrden(g.titulo, g.retos);
  for (const x of g.retos) {
    const donde = `lógica / ${x.id}`;
    if (!ID.test(x.id ?? '')) falla(donde, 'id no válido');
    if (ids.has(x.id)) falla(donde, 'id repetido');
    ids.add(x.id);
    for (const k of ['titulo', 'enunciado', 'pista', 'explicacion']) if (!x[k]) falla(donde, `falta ${k}`);
    if (!(x.dificultad >= 1 && x.dificultad <= 5)) falla(donde, 'dificultad fuera de 1 a 5');
    if (x.tipo === 'respuesta') {
      if (!x.respuesta) falla(donde, 'falta respuesta');
      if (x.codigo) trabajos.push({ tipo: 'solucion', donde, codigo: x.codigo, entradas: [], esperada: x.respuesta, modo: 'prueba' });
    } else if (x.tipo === 'opcion') {
      if (!x.opciones?.[x.correcta] || new Set(x.opciones).size !== x.opciones.length) falla(donde, 'opciones o correcta no válidas');
    } else if (x.tipo === 'ordenar') {
      const iguales = x.pasos?.length === x.desorden?.length && [...x.desorden].sort((a, b) => a - b).every((n, i) => n === i);
      if (!iguales || x.desorden.every((n, i) => n === i)) falla(donde, 'desorden debe tener cada posición una vez y no empezar resuelto');
    } else falla(donde, 'tipo desconocido');
  }
}

// Errores típicos de quien empieza y una frase que debe aparecer en la explicación.
for (const [codigo, frase] of [
  ['print("Hola)', 'comillas'], ['print(“Hola”)', 'curvas'], ['print "Hola"', 'faltan los paréntesis'], ['Print("a")', 'Se escribe print'],
  ['print(Hola)', 'entre comillas'], ['pritn("x")', '¿Quisiste escribir print?'], ['print("a"', 'no lo cerraste'], ['print("a"))', 'sobra'],
  ['x == 5', 'un solo ='], ['x = 5\nif x = 5:\n    print(1)', 'se usan dos'], ['if 5 > 3\n    print(1)', 'dos puntos'], ['if 5 > 3:\nprint(1)', 'Tab'],
  [' x = 5', 'espacios de más'], ['1nota = 5', 'empezar con un número'], ['mi nota = 5', 'no puede llevar espacios'], ['nota-final = 5', 'guion'],
  ['5 = x', 'al revés'], ['else:\n    print(1)', 'sin su if'], ['if True:\n    print(1)\nprint(2)\nelse:\n    print(3)', 'sin su if'],
  ['if 1 > 3:\n    print(1)\nelse 1 < 2:\n    print(2)', 'sin condición'], ['nota = 4,5\nprint(nota + 1)', 'punto'], ['print(float("4,5"))', '4.5'],
  ['Si 5 > 3:\n    print(1)', 'inglés'], ['Escribir "Hola"', 'inglés'], ['for i in 5:\n    print(i)', 'range'], ['a = 5\nif a => 3:\n    print(1)', '>='],
  ['if 1 > 0 && 2 > 1:\n    print(1)', 'and'], ['x = 5\nx++', 'x = x + 1'], ['class = 5', 'ya usa'], ['whille True:\n    pass', 'escribir while'], ['While 1 > 2:\n    pass', 'escribir while'], ['esle:\n    pass', 'Hay algo mal escrito'], ['nombre = "Ana"\nprint(nombr)', 'nombre'],
  ['print(int("4.5"))', 'float()'], ['print("a" + 5)', 'juntando'], ['def f(a):\n    return a\nf()', 'def'], ['print(5 / 0)', 'cero'], ['break', 'ciclo'],
]) trabajos.push({ tipo: 'error', donde: `explicar.js / ${JSON.stringify(codigo)}`, codigo, entradas: [], frase, modo: 'prueba' });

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
  if (t.tipo === 'error') {
    const texto = r.estado === 'error' ? explicarError(r, t.codigo) : '(no hubo error)';
    if (!texto.includes(t.frase)) falla(t.donde, `se esperaba "${t.frase}" y dice: ${texto}`);
  } else if (t.tipo === 'inicial') {
    if (r.estado === 'ok' && salidaCorrecta(r.salida, t.esperada) && !requisitosPendientes(t.codigo, t.ejercicio.requiere).length) falla(t.donde, 'el código inicial ya resuelve el ejercicio');
  } else if (r.estado !== 'ok') falla(t.donde, `${r.tipo ?? r.estado}: ${r.mensaje ?? ''} (línea ${r.linea ?? '?'})`);
  else if (r.usadas !== t.entradas.length) falla(t.donde, `usó ${r.usadas} de ${t.entradas.length} entradas`);
  else if (t.tipo === 'ejemplo') {
    const limpia = (x) => x.split('\n').map((l) => l.trimEnd()).join('\n').trimEnd();
    if (limpia(r.salida) !== limpia(t.esperada ?? '')) falla(t.donde, `la pantalla del ejemplo no coincide\n    escrita: ${JSON.stringify(t.esperada)}\n    real:    ${JSON.stringify(r.salida)}`);
  } else if (t.tipo === 'solucion' && !salidaCorrecta(r.salida, t.esperada)) falla(t.donde, `salida distinta\n    esperada: ${JSON.stringify(t.esperada)}\n    obtenida: ${JSON.stringify(r.salida)}`);
});

const total = temas.reduce((n, t) => n + t.ejercicios.length, 0);
const practica = [gruposCodigo.flatMap((g) => g.ejercicios), gruposLogica.flatMap((g) => g.retos)].map((l) => l.length);
console.log(`${proyectos.length} proyectos, ${practica[0]} prácticas de código, ${practica[1]} retos de lógica.`);
console.log(`${temas.length} temas, ${total} ejercicios, ${trabajos.filter((t) => t.tipo === 'solucion').length} casos, ${trabajos.filter((t) => t.tipo === 'ejemplo').length} ejemplos.`);
if (fallas.length) {
  console.error(`\n${fallas.length} problemas:\n- ${fallas.join('\n- ')}`);
  process.exit(1);
}
console.log('Todo correcto.');
