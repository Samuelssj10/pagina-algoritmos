// Progreso del estudiante en localStorage. Todo se guarda por identificador estable.
const CLAVE = 'algoritmos-progreso';
const vacio = () => ({ version: 1, temas: {}, ejercicios: {}, libre: null, ultimo: null });

const esObjeto = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);
const texto = (x) => (typeof x === 'string' ? x.slice(0, 100000) : undefined);
const claveSegura = (k) => /^[a-z0-9-]{1,80}$/.test(k);

/** Acepta solo datos con la forma esperada; descarta el resto. */
function limpiar(datos) {
  if (!esObjeto(datos) || datos.version !== 1) throw new Error('El archivo no es un progreso válido de esta página.');
  const p = vacio();
  for (const [id, visto] of Object.entries(esObjeto(datos.temas) ? datos.temas : {})) {
    if (claveSegura(id) && visto) p.temas[id] = true;
  }
  for (const [id, e] of Object.entries(esObjeto(datos.ejercicios) ? datos.ejercicios : {})) {
    if (!claveSegura(id) || !esObjeto(e)) continue;
    p.ejercicios[id] = {
      resuelto: e.resuelto === true,
      intentos: Number.isInteger(e.intentos) && e.intentos > 0 ? e.intentos : 0,
      pistas: Number.isInteger(e.pistas) && e.pistas > 0 ? e.pistas : 0,
      pasos: Array.isArray(e.pasos) ? e.pasos.filter((n) => Number.isInteger(n) && n >= 0 && n < 50) : undefined,
      indicaciones: e.indicaciones === true || undefined,
      codigo: texto(e.codigo),
    };
  }
  p.libre = texto(datos.libre) ?? null;
  if (/^#\/(tema|ejercicio)\/[a-z0-9-]+$/.test(datos.ultimo)) p.ultimo = datos.ultimo;
  return p;
}

let datos = vacio();
export let guardadoDisponible = true;
try {
  const crudo = localStorage.getItem(CLAVE);
  if (crudo) {
    try {
      datos = limpiar(JSON.parse(crudo));
    } catch {
      localStorage.setItem(`${CLAVE}-dañado`, crudo); // no se pierde: queda una copia
    }
  }
} catch {
  guardadoDisponible = false;
}

function guardar() {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(datos));
    guardadoDisponible = true;
  } catch {
    guardadoDisponible = false;
  }
}

// Si hay otra pestaña abierta, se toma lo que ella guardó.
addEventListener('storage', (e) => {
  if (e.key !== CLAVE || !e.newValue) return;
  try {
    datos = limpiar(JSON.parse(e.newValue));
  } catch { /* se conserva lo actual */ }
});

export const temaVisto = (id) => datos.temas[id] === true;
export function marcarTema(id, visto) {
  if (visto) datos.temas[id] = true;
  else delete datos.temas[id];
  guardar();
}

export const ejercicio = (id) => ({ resuelto: false, intentos: 0, pistas: 0, ...datos.ejercicios[id] });
export function actualizarEjercicio(id, cambios) {
  datos.ejercicios[id] = { ...ejercicio(id), ...cambios };
  guardar();
}

export const codigoLibre = () => datos.libre;
export function guardarLibre(codigo) {
  datos.libre = codigo;
  guardar();
}

export const ultimo = () => datos.ultimo;
export function recordar(ruta) {
  datos.ultimo = ruta;
  guardar();
}

export const exportar = () => JSON.stringify(datos, null, 2);

/** Une lo importado con lo que ya hay: nunca quita ejercicios resueltos ni código propio. */
export function importar(json) {
  let crudo;
  try {
    crudo = JSON.parse(json);
  } catch {
    throw new Error('El archivo no es un JSON válido.');
  }
  const nuevo = limpiar(crudo);
  Object.assign(datos.temas, nuevo.temas);
  for (const [id, n] of Object.entries(nuevo.ejercicios)) {
    const a = datos.ejercicios[id];
    if (!a) {
      datos.ejercicios[id] = n;
      continue;
    }
    const usarNuevo = a.codigo === undefined || (n.resuelto && !a.resuelto && n.codigo !== undefined);
    datos.ejercicios[id] = {
      resuelto: a.resuelto || n.resuelto,
      intentos: Math.max(a.intentos, n.intentos),
      pistas: Math.max(a.pistas, n.pistas),
      pasos: a.pasos || n.pasos ? [...new Set([...(a.pasos ?? []), ...(n.pasos ?? [])])] : undefined,
      indicaciones: a.indicaciones,
      codigo: usarNuevo ? n.codigo : a.codigo,
    };
  }
  datos.libre ??= nuevo.libre;
  datos.ultimo ??= nuevo.ultimo;
  guardar();
}

export function borrarTodo() {
  datos = vacio();
  guardar();
}
