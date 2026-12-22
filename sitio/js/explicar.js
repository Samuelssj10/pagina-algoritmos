// Traduce los errores de Python a explicaciones para principiantes.
const REGLAS = [
  ['IndentationError|TabError', /expected an indented block/, 'Falta la sangría. Después de una línea que termina en dos puntos (:), la siguiente debe ir 4 espacios más adentro.'],
  ['IndentationError|TabError', /./, 'La sangría no es pareja. Las líneas de un mismo bloque deben empezar a la misma distancia del borde (usa 4 espacios).'],
  ['SyntaxError', /expected ':'/, 'Faltan los dos puntos (:) al final de la línea. Los llevan if, elif, else, while, for y def.'],
  ['SyntaxError', /was never closed/, 'Abriste un paréntesis, corchete o llave y no lo cerraste.'],
  ['SyntaxError', /unmatched|does not match/, 'Hay un paréntesis, corchete o llave de cierre que no corresponde con ninguno abierto.'],
  ['SyntaxError', /unterminated .*string/, 'Un texto no tiene la comilla de cierre.'],
  ['SyntaxError', /Maybe you meant '=='|cannot assign to/, 'Usaste un solo =, que sirve para guardar. Para comparar se usan dos: ==.'],
  ['SyntaxError', /Perhaps you forgot a comma/, 'Parece que falta una coma o un operador entre dos valores.'],
  ['SyntaxError', /'break' outside loop/, 'break solo puede ir dentro de un ciclo while o for. Revisa la sangría.'],
  ['SyntaxError', /'return' outside function/, 'return solo puede ir dentro de una función. Revisa la sangría.'],
  ['SyntaxError', /./, 'Python no entiende cómo está escrita esta línea. Revisa comillas, paréntesis, dos puntos y también la línea anterior.'],
  ['UnboundLocalError', /./, 'Dentro de la función usas una variable antes de darle un valor.'],
  ['NameError', /./, (m) => `Python no conoce el nombre ${m.match(/'(.+?)'/)?.[1] ?? 'que usaste'}. ¿Lo creaste antes de usarlo? ¿Está escrito igual, con las mismas mayúsculas? Si es un texto, le faltan comillas.`],
  ['TypeError', /can only concatenate str|unsupported operand.*'str'|must be str/, 'Estás mezclando texto y número en una operación. Convierte con int() o float(), o usa un f-string para mostrarlo.'],
  ['TypeError', /not supported between/, 'Estás comparando un texto con un número. Convierte la entrada con int() o float().'],
  ['TypeError', /not callable/, 'Pusiste paréntesis a algo que no es una función. ¿Usaste el nombre de una función (como print o suma) para una variable?'],
  ['TypeError', /positional argument|required/, 'La cantidad de datos que envías a la función no coincide con los que ella espera.'],
  ['TypeError', /./, 'La operación no funciona con ese tipo de dato. Revisa si es texto, número, lista o diccionario.'],
  ['ValueError', /invalid literal for int/, 'int() recibió algo que no es un número entero. Si el dato tiene decimales, usa float().'],
  ['ValueError', /could not convert string to float/, 'float() recibió algo que no es un número. Recuerda que los decimales van con punto, no con coma.'],
  ['ValueError', /./, 'El valor tiene el tipo correcto, pero no sirve para esta operación.'],
  ['ZeroDivisionError', /./, 'Se intentó dividir entre cero. Comprueba con un if que el divisor no sea 0.'],
  ['IndexError', /./, 'Pediste una posición que no existe en la lista. La primera es 0 y la última es len(lista) - 1.'],
  ['KeyError', /./, (m) => `El diccionario no tiene la clave ${m}. Compruébala con in o usa .get().`],
  ['AttributeError', /./, 'Ese tipo de dato no tiene la función que escribiste después del punto. Revisa el nombre y el tipo.'],
  ['EOFError', /./, 'Tu programa pidió más datos con input() de los que indica el enunciado.'],
  ['ModuleNotFoundError|ImportError', /./, 'Ese módulo no está disponible en el laboratorio. Aquí funciona la biblioteca estándar de Python.'],
  ['RecursionError', /./, 'Una función se llama a sí misma sin parar.'],
  ['MemoryError', /./, 'El programa usó demasiada memoria. Revisa si un ciclo agrega datos sin detenerse.'],
];

export function explicarError({ tipo, mensaje = '' }) {
  const regla = REGLAS.find(([tipos, patron]) => tipos.split('|').includes(tipo) && patron.test(mensaje || ' '));
  if (!regla) return 'Ocurrió un error mientras se ejecutaba esta línea.';
  return typeof regla[2] === 'function' ? regla[2](mensaje) : regla[2];
}

/** Título y explicación para cualquier resultado que no sea correcto. */
export function describir(r) {
  switch (r.estado) {
    case 'error':
      return { titulo: `Error${r.linea ? ` en la línea ${r.linea}` : ''}`, texto: explicarError(r), tecnico: `${r.tipo}: ${r.mensaje}` };
    case 'tiempo':
      return { titulo: 'Detenido: tardó más de 5 segundos', texto: 'Lo más probable es un bucle infinito. Revisa que la condición del while llegue a ser falsa, es decir, que algo cambie en cada vuelta.' };
    case 'limite':
      return { titulo: 'Detenido: demasiado texto en pantalla', texto: 'El programa no paraba de imprimir. Revisa si hay un bucle que nunca termina.' };
    case 'detenido':
      return { titulo: 'Programa detenido', texto: 'Lo detuviste antes de que terminara.' };
    case 'sin-python':
      return { titulo: 'No se pudo cargar Python', texto: 'La primera vez se necesita internet para descargarlo. Revisa la conexión y vuelve a intentarlo.', tecnico: r.mensaje };
    case 'ocupado':
      return { titulo: 'Ya hay un programa en ejecución', texto: 'Espera a que termine o detenlo.' };
    default:
      return { titulo: 'Python se reinició', texto: 'El intérprete falló, quizá por falta de memoria. Vuelve a intentarlo.', tecnico: r.mensaje };
  }
}
