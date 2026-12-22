// Explica los errores de Python con palabras sencillas y dice qué hacer.
// Cada regla: [tipos de error, mensaje de Python, línea con el error (o null), explicación].
const NOMBRE = '[\\p{L}_][\\p{L}\\d_]*';
const re = (texto) => new RegExp(texto, 'iu');
const EN_INGLES = { si: 'if', sino: 'else', mientras: 'while', para: 'for', escribir: 'print', imprimir: 'print', leer: 'input', funcion: 'def', función: 'def' };

const REGLAS = [
  /* Espacios al comienzo de la línea */
  ['IndentationError|TabError', /expected an indented block/, null, 'Esta línea va "adentro" de la anterior, y le faltan los espacios del comienzo. Ponte al inicio de la línea y pulsa la tecla Tab una vez.'],
  ['IndentationError|TabError', /unexpected indent/, null, 'Esta línea tiene espacios de más al comienzo. Bórralos para que empiece a la misma altura que la de arriba.'],
  ['IndentationError|TabError', /./, null, 'Esta línea no quedó alineada con las demás. Las que van juntas deben empezar a la misma altura.'],

  /* Escritura */
  ['SyntaxError', /invalid (character|non-printable)/, /[“”‘’«»]/, 'Esas comillas son curvas (“ ”). Suelen aparecer al copiar de Word o WhatsApp, o al escribir desde el celular. Bórralas y escribe las rectas: "'],
  ['SyntaxError', /invalid character '(.)'/, null, (m) => `Python no reconoce el símbolo ${m[1]}. Bórralo o cámbialo. Recuerda: multiplicar es *, dividir es /, y "mayor o igual" es >=.`],
  ['SyntaxError', /Missing parentheses in call to 'print'/, null, 'A print le faltan los paréntesis. Se escribe así: print("Hola")'],
  ['SyntaxError', /unterminated .*string/, null, 'Abriste comillas y no las cerraste. Todo texto lleva una comilla al comienzo y otra al final.'],
  ['SyntaxError', /was never closed/, null, 'Abriste un paréntesis y no lo cerraste. Cuenta: por cada ( debe haber un ).'],
  ['SyntaxError', /unmatched|does not match/, null, 'Hay un paréntesis de cierre que sobra, o no es del mismo tipo que el que abriste. Cuenta: por cada ( debe haber un ).'],
  ['SyntaxError', /f-string/, null, 'Hay un problema con las llaves { } dentro del texto. Por cada { debe haber una }, y adentro va el nombre de una variable.'],
  ['SyntaxError', /leading zeros/, null, 'Un número no puede empezar por cero. Escribe 8 en vez de 08.'],
  ['SyntaxError', /'break' outside loop|'continue' not properly/, null, 'break y continue solo funcionan adentro de un ciclo (while o for). Revisa los espacios del comienzo de la línea.'],
  ['SyntaxError', /'return' outside function/, null, 'return solo funciona adentro de una función. Revisa los espacios del comienzo de la línea.'],
  ['SyntaxError', /./, /=>|=</, 'El símbolo está al revés. "Mayor o igual" se escribe >= y "menor o igual" se escribe <=. El igual siempre va de segundo.'],
  ['SyntaxError', /./, /&&|\|\|/, 'En Python esos símbolos se escriben con palabras: and (y), or (o).'],
  ['SyntaxError', /./, /\+\+|--\s*$/, 'Python no tiene ++. Para sumar 1 escribe: x = x + 1'],
  ['SyntaxError', /./, /^\s*else\b(?!\s*:)/, 'else va solo, sin condición: se escribe else: y nada más. Si necesitas otra pregunta, usa elif.'],
  ['SyntaxError', /expected ':'/, null, 'Faltan los dos puntos (:) al final de la línea. Los llevan if, elif, else, while, for y def.'],
  ['SyntaxError', /./, /^\s*(else|elif)\b/, 'Este else o elif se quedó sin su if. Debe ir justo después del bloque del if y empezar a su misma altura, sin otras líneas en medio.'],
  ['SyntaxError', /./, re(`^\\s*(${Object.keys(EN_INGLES).join('|')})(?![\\p{L}\\d_])`), (m, l) => `En Python las instrucciones van en inglés. En lugar de "${l[1]}" se usa ${EN_INGLES[l[1].toLowerCase()]}.`],
  ['SyntaxError', /./, /^\s*(if|elif|else|while|for|def|class|return|import|from|and|or|not|in|is|pass|break|continue|True|False|None|try|except|with|as|lambda)\s*=(?!=)/, (m, l) => `"${l[1]}" es una palabra que Python ya usa para otra cosa, así que no sirve como nombre. Ponle otro nombre a tu variable.`],
  ['SyntaxError', /./, /^\s*\d+[\p{L}_][\p{L}\d_]*\s*=/u, 'El nombre de una variable no puede empezar con un número. En vez de 1nota escribe nota1.'],
  ['SyntaxError', /./, re(`^\\s*(?!(?:if|elif|else|while|for|def|return|not|and|or|in|print)\\b)${NOMBRE}\\s+${NOMBRE}(\\s+${NOMBRE})*\\s*=(?!=)`), 'El nombre de una variable no puede llevar espacios. Une las palabras con un guion bajo: mi_nota.'],
  ['SyntaxError', /cannot assign to expression/, re(`^\\s*${NOMBRE}-`), 'El nombre de una variable no puede llevar guion (-), porque Python cree que es una resta. Usa guion bajo: nota_final.'],
  ['SyntaxError', /cannot assign to literal/, /^\s*["'\d]/, 'Está al revés. Primero va el nombre y después el valor: edad = 18'],
  ['SyntaxError', /Maybe you meant '=='|cannot assign to/, null, 'Usaste un solo =. Un = sirve para guardar; para preguntar si dos cosas son iguales se usan dos: =='],
  ['SyntaxError', /Perhaps you forgot a comma/, null, 'Falta algo entre dos valores. Casi siempre es una coma, un signo como + o una comilla.'],
  ['SyntaxError', /./, /^\s*(\p{L}{3,})(?=\s+[^\s=]|\s*:)/u, (m, l) => malEscrita(l[1])],
  ['SyntaxError', /./, null, 'Hay algo mal escrito en esta línea. Mira con calma: ¿cerraste comillas y paréntesis?, ¿falta un número o un signo?, ¿faltan los dos puntos? Si se ve bien, revisa también la línea de arriba.'],

  /* Tipos de datos */
  ['TypeError', /tuple/, null, 'Escribiste un número con coma. En Python los decimales van con punto: 4.5 y no 4,5.'],
  ['TypeError', /can only concatenate str|unsupported operand.*'str'|must be str/, null, 'Estás juntando un texto con un número, y Python no sabe cómo. Si el dato viene de input(), conviértelo con int() o float(). Si solo quieres mostrarlo, sepáralo con una coma: print("Edad:", edad)'],
  ['TypeError', /not supported between/, null, 'Estás comparando un texto con un número. Seguramente falta convertir el dato: int(input(...)) o float(input(...)).'],
  ['TypeError', /'int' object is not iterable|cannot be interpreted as an integer/, null, 'El for necesita saber cuántas vueltas dar. Se escribe con range y un número entero: for i in range(5):'],
  ['TypeError', /not callable/, null, 'Le pusiste paréntesis a algo que no es una instrucción. Puede que falte un * para multiplicar, o que hayas usado un nombre como print o input para una variable. Cámbiale el nombre.'],
  ['TypeError', /missing \d+ required|takes .* positional/, null, 'A la función le llegaron datos de más o de menos. Cuenta cuántos pide en la línea del def y manda esa misma cantidad.'],
  ['TypeError', /None/, null, 'Un dato está vacío (None). Suele pasar cuando a una función le falta el return, o cuando guardas el resultado de print().'],
  ['TypeError', /./, null, 'Esta operación no funciona con ese dato. Lo más común: es un texto y debería ser un número. Conviértelo con int() o float().'],
  ['ValueError', /invalid literal for int\(\).*: '(.*)'/s, null, (m) => (/^\s*$/.test(m[1])
    ? 'No escribiste nada, y el programa esperaba un número entero.'
    : /^\s*-?\d+[.,]\d+\s*$/.test(m[1])
      ? `int() solo acepta números enteros, y recibió ${m[1]}. Si puede tener decimales, usa float() en lugar de int().`
      : `El programa esperaba un número entero y recibió "${m[1]}".`)],
  ['ValueError', /could not convert string to float: '(.*)'/s, null, (m) => (/^\s*-?\d+,\d+\s*$/.test(m[1])
    ? `Escribe los decimales con punto y no con coma: ${m[1].trim().replace(',', '.')}`
    : m[1].trim() ? `El programa esperaba un número y recibió "${m[1]}".` : 'No escribiste nada, y el programa esperaba un número.')],
  ['ValueError', /./, null, 'El dato no sirve para esta operación. Revisa qué valor tiene en ese momento mostrándolo con print().'],

  /* Otros */
  ['UnboundLocalError', /./, null, 'Adentro de la función usas una variable que todavía no tiene valor ahí. Dale un valor antes, o recíbela entre los paréntesis del def.'],
  ['ZeroDivisionError', /./, null, 'No se puede dividir entre cero. Antes de dividir, pregunta con un if si el número es diferente de 0.'],
  ['IndexError', /./, null, 'Pediste un lugar de la lista que no existe. Recuerda que se cuenta desde 0: en una lista de 3 cosas, los lugares son 0, 1 y 2.'],
  ['KeyError', /./, null, (m, l, r) => `El diccionario no tiene ${r.mensaje}. Revisa que esté escrito igual, también en mayúsculas.`],
  ['AttributeError', /./, null, 'Lo que escribiste después del punto no existe para ese dato. Revisa que esté bien escrito. Por ejemplo, .lower() funciona con textos, no con números.'],
  ['EOFError', /./, null, 'Tu programa pide más datos de los que dice el ejercicio. Cuenta tus input(): debe haber uno por cada dato del ejemplo.'],
  ['ModuleNotFoundError|ImportError', /./, null, 'Eso no está disponible aquí. En esta página funciona lo que trae Python, sin instalar nada más.'],
  ['RecursionError', /./, null, 'Una función se llama a sí misma sin parar. Revisa que no uses su nombre adentro de ella.'],
  ['MemoryError', /./, null, 'El programa guardó demasiados datos. Revisa si un ciclo agrega cosas sin detenerse.'],
];

const CONOCIDOS = ['print', 'input', 'int', 'float', 'str', 'len', 'range', 'round', 'True', 'False', 'while', 'for', 'if', 'elif', 'else', 'and', 'or', 'not', 'break', 'append'];

/** Cuántas letras hay que cambiar para pasar de una palabra a otra. */
function distancia(a, b) {
  let fila = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const nueva = [i];
    for (let j = 1; j <= b.length; j++) {
      nueva[j] = Math.min(fila[j] + 1, nueva[j - 1] + 1, fila[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    fila = nueva;
  }
  return fila[b.length];
}

/** "whille" -> while. Devuelve null si no se parece a ninguna instrucción. */
function malEscrita(palabra) {
  const parecida = ['while', 'for', 'elif', 'else', 'print', 'def', 'return', 'try', 'except'].find((n) => n !== palabra && distancia(n, palabra.toLowerCase()) <= 1);
  return parecida ? `Python no conoce la palabra "${palabra}". ¿Quisiste escribir ${parecida}?` : null;
}

function explicarNombre(mensaje, linea, codigo) {
  const nombre = mensaje.match(/'(.+?)'/)?.[1] ?? '';
  if (re(`^\\s*${nombre}\\s*==`).test(linea)) return `Para guardar un valor se usa un solo =. Escribe ${nombre} = y el valor.`;
  const propias = [...codigo.matchAll(/^\s*([\p{L}_][\p{L}\d_]*)\s*=(?!=)/gmu)].map((m) => m[1]);
  const opciones = [...new Set([...propias, ...CONOCIDOS])].filter((n) => n !== nombre);
  const igual = opciones.find((n) => n.toLowerCase() === nombre.toLowerCase());
  if (igual) return `Se escribe ${igual}, no ${nombre}. Para Python las mayúsculas y las minúsculas son diferentes.`;
  const parecida = nombre.length > 3 && opciones.find((n) => n.length > 2 && distancia(n, nombre) <= 2);
  if (parecida) return `Python no sabe qué es ${nombre}. ¿Quisiste escribir ${parecida}?`;
  return `Python no sabe qué es ${nombre}. Si es un texto, ponlo entre comillas: "${nombre}". Si es una variable, créala en una línea de más arriba.`;
}

export function explicarError(r, codigo = '') {
  const linea = codigo.split('\n')[(r.linea ?? 0) - 1] ?? '';
  const mensaje = r.mensaje || ' ';
  if (r.tipo === 'NameError') return explicarNombre(mensaje, linea, codigo);
  for (const [tipos, patron, enLinea, texto] of REGLAS) {
    if (!tipos.split('|').includes(r.tipo)) continue;
    const m = mensaje.match(patron);
    const l = enLinea ? linea.match(enLinea) : true;
    if (!m || !l) continue;
    const respuesta = typeof texto === 'function' ? texto(m, l, r) : texto;
    if (respuesta) return respuesta;
  }
  return 'Algo falló al ejecutar esta línea. Prueba a mostrar tus variables con print() justo antes, para ver qué valor tienen.';
}

/** Título y explicación para cualquier resultado que no sea correcto. */
export function describir(r, codigo = '') {
  switch (r.estado) {
    case 'error':
      return { titulo: r.linea ? `Revisa la línea ${r.linea}` : 'Hay un error', texto: explicarError(r, codigo), tecnico: `${r.tipo}: ${r.mensaje}` };
    case 'tiempo':
      return { titulo: 'Lo detuve: llevaba más de 5 segundos', texto: 'Casi siempre es un ciclo que nunca termina. Mira tu while: ¿hay algo adentro que cambie en cada vuelta, para que algún día pare?' };
    case 'limite':
      return { titulo: 'Lo detuve: no paraba de escribir', texto: 'Tu programa mostró muchísimas líneas. Seguro hay un ciclo que nunca termina: revisa qué debería hacerlo parar.' };
    case 'detenido':
      return { titulo: 'Programa detenido', texto: 'Lo detuviste antes de que terminara.' };
    case 'sin-python':
      return { titulo: 'No se pudo cargar Python', texto: 'La primera vez se necesita internet para descargarlo. Revisa tu conexión y vuelve a intentarlo.', tecnico: r.mensaje };
    case 'ocupado':
      return { titulo: 'Ya hay un programa funcionando', texto: 'Espera a que termine o pulsa Detener.' };
    default:
      return { titulo: 'Python se reinició', texto: 'No fue culpa tuya. Espera un momento y vuelve a intentarlo.', tecnico: r.mensaje };
  }
}
