// Web Worker: carga Python (Pyodide) y ejecuta código fuera del hilo de la interfaz.
const VERSION = '314.0.8';
const BASE = `https://cdn.jsdelivr.net/npm/pyodide@${VERSION}/`;

const listo = (async () => {
  const [{ loadPyodide }, motor] = await Promise.all([
    import(`${BASE}pyodide.mjs`),
    fetch(new URL('./motor.py', import.meta.url)).then((r) => {
      if (!r.ok) throw new Error('No se pudo cargar motor.py');
      return r.text();
    }),
  ]);
  const py = await loadPyodide({ indexURL: BASE });
  py.runPython(motor);
  return py.globals.get('ejecutar');
})();

listo.then(
  () => postMessage({ tipo: 'listo' }),
  (e) => postMessage({ tipo: 'fallo', mensaje: String(e?.message ?? e) }),
);

onmessage = async ({ data }) => {
  const ejecutar = await listo;
  const emitir = (texto) => postMessage({ tipo: 'salida', id: data.id, texto });
  try {
    const r = ejecutar(data.codigo, JSON.stringify(data.entradas), data.modo, emitir, data.semilla);
    postMessage({ tipo: 'fin', id: data.id, resultado: JSON.parse(r) });
  } catch (e) {
    // Fallo del propio intérprete (por ejemplo, memoria agotada): se informa y se reinicia.
    postMessage({ tipo: 'fin', id: data.id, resultado: { estado: 'roto', mensaje: String(e?.message ?? e) } });
  }
};
