// Compara la salida del estudiante con la esperada y revisa requisitos del código.
// Lo usan la página y herramientas/verificar.mjs, para que ambos juzguen igual.

const NUMERO = /^[-+]?\d+(\.\d+)?(e[-+]?\d+)?$/i;

/** Ignora líneas vacías, espacios repetidos, mayúsculas y tildes. */
export function normalizar(texto) {
  return texto
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .split('\n')
    .map((l) => l.trim().replace(/\s+/g, ' ').toLowerCase())
    .filter(Boolean);
}

// Separa números, palabras y símbolos, para que "Total:-5" y "Total: -5" sean iguales.
// Los signos de puntuación no cuentan: a quien empieza no se le corrige la ortografía.
const trozos = (linea) => linea.match(/\d+(?:\.\d+)?(?:e[-+]?\d+)?|\p{L}+|[^\s\d\p{L}]/giu)?.filter((t) => !/^[:;,.!¡?¿"']$/.test(t)) ?? [];

function lineasIguales(a, b) {
  if (a === b) return true;
  const x = trozos(a);
  const y = trozos(b);
  return (
    x.length === y.length &&
    x.every((t, i) => {
      if (t === y[i]) return true;
      if (!NUMERO.test(t) || !NUMERO.test(y[i])) return false;
      const [m, n] = [Number(t), Number(y[i])];
      return Math.abs(m - n) <= 1e-6 * Math.max(1, Math.abs(m) * 1e-3);
    })
  );
}

export function salidaCorrecta(obtenida, esperada) {
  const a = normalizar(obtenida);
  const b = normalizar(esperada);
  return a.length === b.length && a.every((l, i) => lineasIguales(l, b[i]));
}

const numeros = (lineas) => lineas.flatMap(trozos).filter((t) => NUMERO.test(t)).map(Number);

/** Dice con palabras sencillas en qué se diferencia la salida. */
export function diagnosticar(obtenida, esperada) {
  const a = normalizar(obtenida);
  const b = normalizar(esperada);
  if (!a.length) return 'Tu programa no mostró nada. ¿Te faltó un print()?';
  const [x, y] = [numeros(a), numeros(b)];
  const mismosNumeros = x.length > 0 && x.length === y.length && x.every((n, i) => Math.abs(n - y[i]) <= 1e-6 * Math.max(1, Math.abs(n)));
  if (mismosNumeros && a.length === b.length) return '¡Tus números están bien! Solo cambia el texto que los acompaña. Escríbelo igual que en "Lo que debía salir".';
  if (mismosNumeros) return '¡Tus números están bien! Fíjate en qué va en cada línea: cada print() empieza una línea nueva.';
  const i = b.findIndex((l, n) => a[n] === undefined || !lineasIguales(a[n], l));
  if (i === -1) return 'Vas bien, pero tu programa muestra líneas de más. Mira cuáles sobran al final.';
  if (a[i] === undefined) return `Lo que mostraste está bien, pero falta algo: debían salir ${b.length} ${b.length === 1 ? 'línea' : 'líneas'} y salieron ${a.length}.`;
  return b.length > 1 ? `Compara la línea ${i + 1}: ahí empieza la diferencia.` : 'Compara lo que debía salir con lo que salió. Haz la cuenta a mano con esos datos y mira en qué paso cambia.';
}

/** Quita comentarios y el contenido de los textos, para buscar instrucciones reales. */
export function soloInstrucciones(codigo) {
  return codigo.replace(/("""|''')[\s\S]*?\1|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|#[^\n]*/g, (t) =>
    t[0] === '#' ? '' : '""',
  );
}

/** Devuelve los mensajes de los requisitos que no se cumplen. */
export function requisitosPendientes(codigo, requiere = []) {
  const limpio = soloInstrucciones(codigo);
  return requiere
    .filter(({ patron, prohibido }) => new RegExp(patron, 'm').test(limpio) === Boolean(prohibido))
    .map((r) => r.mensaje);
}
