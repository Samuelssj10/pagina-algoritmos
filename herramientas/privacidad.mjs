// Busca datos personales y credenciales en lo que se va a subir a GitHub.
// Las palabras privadas (nombres, documentos) van en herramientas/privado.local.txt, que no se sube.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const git = (...a) => execFileSync('git', a, { cwd: raiz, encoding: 'utf8', maxBuffer: 1e8 });
const plano = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

const PATRONES = [
  ['correo', /[\w.+-]+@(?!users\.noreply\.github\.com|anthropic\.com)[\w-]+\.[a-z]{2,}/i],
  ['ruta personal', /[a-z]:[\\/]+users[\\/]|\/(?:home|Users)\/\w+\/|\/c\/Users\//i],
  ['credencial', /gh[pousr]_\w{20,}|github_pat_\w+|sk-[\w-]{20,}|AKIA[0-9A-Z]{16}|nfp_\w{20,}|-----BEGIN [A-Z ]*PRIVATE KEY/],
];
const lista = join(raiz, 'herramientas/privado.local.txt');
const palabras = existsSync(lista) ? readFileSync(lista, 'utf8').split(/\r?\n/).map((l) => plano(l.trim())).filter(Boolean) : [];
if (!palabras.length) console.warn('Aviso: no hay herramientas/privado.local.txt; solo se buscan patrones generales.');

const archivos = git('ls-files', '-z', '--cached', '--others', '--exclude-standard').split('\0').filter(Boolean);
const hallazgos = [];
for (const a of archivos) {
  if (!existsSync(join(raiz, a))) continue;
  const lineas = [a, ...readFileSync(join(raiz, a), 'utf8').split('\n')];
  lineas.forEach((l, i) => {
    for (const [tipo, p] of PATRONES) if (p.test(l) && !(a === 'herramientas/privacidad.mjs')) hallazgos.push(`${a}:${i} ${tipo}`);
    if (palabras.some((p) => plano(l).includes(p))) hallazgos.push(`${a}:${i} palabra privada`);
  });
}
if (hallazgos.length) {
  console.error(`No subas todavía. ${hallazgos.length} hallazgos:\n- ${hallazgos.join('\n- ')}`);
  process.exit(1);
}
console.log(`Sin datos personales en ${archivos.length} archivos.`);
