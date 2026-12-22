// Controla el Web Worker de Python: carga, ejecución, límite de tiempo y reinicio.
export const LIMITE_MS = 5000;

let trabajador = null;
let listo = null;
let rechazarListo = null;
let actual = null; // ejecución en curso
let contador = 0;
const oyentes = new Set();

export let estado = 'apagado'; // apagado | cargando | listo | fallo
function cambiarEstado(nuevo) {
  estado = nuevo;
  oyentes.forEach((f) => f(nuevo));
}
export function alCambiarEstado(f) {
  oyentes.add(f);
  f(estado);
  return () => oyentes.delete(f);
}

function apagar(nuevoEstado = 'apagado') {
  trabajador?.terminate();
  trabajador = null;
  listo = null;
  cambiarEstado(nuevoEstado);
}

export function cargar() {
  if (listo) return listo;
  cambiarEstado('cargando');
  const w = new Worker(new URL('./trabajador.js', import.meta.url), { type: 'module' });
  trabajador = w;
  listo = new Promise((resolver, rechazar) => {
    rechazarListo = rechazar;
    w.onmessage = ({ data }) => {
      if (data.tipo === 'listo') {
        cambiarEstado('listo');
        resolver();
      } else if (data.tipo === 'fallo') {
        apagar('fallo');
        rechazar(new Error(data.mensaje));
      } else if (actual?.id === data.id) {
        if (data.tipo === 'salida') actual.alSalir?.(data.texto);
        else actual.terminar(data.resultado);
      }
    };
    w.onerror = (e) => {
      apagar('fallo');
      rechazar(new Error(e.message || 'No se pudo iniciar Python'));
      actual?.terminar({ estado: 'roto', mensaje: e.message });
    };
  });
  listo.catch(() => {});
  return listo;
}

/** Detiene lo que se esté ejecutando y vuelve a preparar Python. */
export function detener(motivo = 'detenido') {
  const pendiente = actual;
  const cargando = estado === 'cargando';
  if (!pendiente && !cargando) return;
  apagar();
  if (cargando) rechazarListo?.(new Error('detenido'));
  pendiente?.terminar({ estado: motivo });
  cargar();
}

/** Ejecuta código. Nunca lanza: siempre devuelve { estado, ... }. */
export async function ejecutar({ codigo, entradas = [], modo = 'interactivo', semilla = 1, alSalir }) {
  try {
    await cargar();
  } catch (e) {
    return { estado: e.message === 'detenido' ? 'detenido' : 'sin-python', mensaje: e.message };
  }
  if (actual) return { estado: 'ocupado' };
  return new Promise((resolver) => {
    const id = ++contador;
    const reloj = setTimeout(() => detener('tiempo'), LIMITE_MS);
    actual = {
      id,
      alSalir,
      terminar(resultado) {
        clearTimeout(reloj);
        actual = null;
        if (resultado.estado === 'roto') {
          apagar();
          cargar();
        }
        resolver(resultado);
      },
    };
    trabajador.postMessage({ id, codigo, entradas, modo, semilla });
  });
}
