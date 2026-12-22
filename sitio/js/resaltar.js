// Resaltado de sintaxis de Python. Devuelve HTML ya escapado.
const CLAVES = 'and|as|assert|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|not|or|pass|raise|return|try|while|with';
const REGLA = new RegExp(
  [
    '(#[^\\n]*)',
    '((?:\\b[fFrRbB]{1,2})?(?:"""[\\s\\S]*?(?:"""|$)|\'\'\'[\\s\\S]*?(?:\'\'\'|$)|"(?:\\\\.|[^"\\\\\\n])*"?|\'(?:\\\\.|[^\'\\\\\\n])*\'?))',
    `(\\b(?:${CLAVES})\\b)`,
    '(\\b(?:True|False|None|\\d+(?:\\.\\d+)?)\\b)',
    '([\\p{L}_][\\p{L}\\d_]*(?=\\s*\\())',
  ].join('|'),
  'gu',
);
const CLASES = ['com', 'txt', 'cla', 'num', 'fun'];

export const escapar = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export function resaltar(codigo) {
  let html = '';
  let fin = 0;
  for (const m of codigo.matchAll(REGLA)) {
    const i = m.slice(1).findIndex((g) => g !== undefined);
    html += `${escapar(codigo.slice(fin, m.index))}<span class="s-${CLASES[i]}">${escapar(m[0])}</span>`;
    fin = m.index + m[0].length;
  }
  return html + escapar(codigo.slice(fin));
}
