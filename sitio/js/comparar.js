// Compara la salida del estudiante con la esperada y revisa requisitos del código.
// Lo usan la página y herramientas/verificar.mjs, para que ambos juzguen igual.

const NUMERO = /^[-+]?\d+(\.\d+)?(e[-+]?\d+)?$/i;

/** Ignora líneas vacías, espacios repetidos y mayúsculas. */
export function normalizar(texto) {
  return texto
    .normalize('NFC')
    .split('\n')
    .map((l) => l.trim().replace(/\s+/g, ' ').toLowerCase())
    .filter(Boolean);
}

// Separa números pegados a símbolos: "$20.0" -> "$", "20.0"
const trozos = (linea) => linea.match(/\d+(?:\.\d+)?(?:e[-+]?\d+)?|[^\s\d]+/gi) ?? [];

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
