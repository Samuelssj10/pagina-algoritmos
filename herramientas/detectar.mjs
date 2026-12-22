// Compara los códigos de clase con el registro de lo ya procesado. Nunca escribe en la carpeta de códigos.
//   node herramientas/detectar.mjs                          muestra nuevos, modificados y eliminados
//   node herramientas/detectar.mjs --registrar "ruta" tema  anota un archivo como procesado (uno o más temas)
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const aqui = dirname(fileURLToPath(import.meta.url));
const REGISTRO = join(aqui, 'registro.json');
const ORIGEN = process.env.ALGORITMOS_DIR ?? resolve(aqui, '../../Semestre 1/Algoritmos');
const IGNORAR = new Set(['imagenes', '__pycache__', 'node_modules', 'venv']);

if (!existsSync(ORIGEN)) {
  console.error('No encuentro la carpeta de códigos. Se espera en "../Semestre 1/Algoritmos" o en la variable ALGORITMOS_DIR.');
  process.exit(1);
}
const registro = existsSync(REGISTRO) ? JSON.parse(readFileSync(REGISTRO, 'utf8')) : { version: 1, archivos: {} };

const actuales = {};
(function recorrer(carpeta) {
  for (const e of readdirSync(carpeta, { withFileTypes: true })) {
    if (e.name.startsWith('.') || IGNORAR.has(e.name)) continue;
    const ruta = join(carpeta, e.name);
    if (e.isDirectory()) recorrer(ruta);
    else if (/\.(py|psc)$/i.test(e.name)) {
      const contenido = readFileSync(ruta, 'latin1').replace(/\r\n/g, '\n');
      const clave = relative(ORIGEN, ruta).split(sep).join('/').normalize('NFC');
      actuales[clave] = createHash('sha256').update(contenido, 'latin1').digest('hex');
    }
  }
})(ORIGEN);

const [orden, ruta, ...temas] = process.argv.slice(2);
if (orden === '--registrar') {
  const clave = ruta?.replaceAll('\\', '/').normalize('NFC');
  if (!actuales[clave]) { console.error(`No existe en la carpeta de códigos: ${ruta}`); process.exit(1); }
  if (!temas.length) { console.error('Indica al menos un id de tema, o "sin-tema".'); process.exit(1); }
  registro.archivos[clave] = { sha256: actuales[clave], temas };
  registro.archivos = Object.fromEntries(Object.entries(registro.archivos).sort(([a], [b]) => a.localeCompare(b)));
  writeFileSync(REGISTRO, `${JSON.stringify(registro, null, 2)}\n`);
  console.log(`Registrado: ${clave} -> ${temas.join(', ')}`);
} else if (orden) {
  console.error(`Opción desconocida: ${orden}`);
  process.exit(1);
} else {
  const previos = registro.archivos;
  const grupos = {
    Nuevos: Object.keys(actuales).filter((a) => !previos[a]),
    Modificados: Object.keys(actuales).filter((a) => previos[a] && previos[a].sha256 !== actuales[a]),
    Eliminados: Object.keys(previos).filter((a) => !actuales[a]),
  };
  for (const [nombre, lista] of Object.entries(grupos)) {
    console.log(`${nombre}: ${lista.length}`);
    lista.forEach((a) => console.log(`  ${a}${previos[a] ? `  (temas: ${previos[a].temas.join(', ')})` : ''}`));
  }
}
