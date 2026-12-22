export default {
  id: 'primeros-pasos',
  titulo: 'Primeros pasos',
  resumen: 'Qué es un algoritmo y cómo mostrar mensajes con print().',
  teoria: [
    {
      titulo: '¿Qué es un algoritmo?',
      html: `<p>Un <b>algoritmo</b> es una lista ordenada de pasos para resolver un problema. Una receta de cocina lo es: dice qué ingredientes necesitas, qué hacer con ellos y en qué orden.</p>
<p>Casi todos los programas tienen tres partes:</p>
<ul><li><b>Entrada:</b> los datos que recibe (los ingredientes).</li><li><b>Proceso:</b> lo que hace con ellos (la preparación).</li><li><b>Salida:</b> el resultado que muestra (el plato servido).</li></ul>
<p>Antes de escribir código, responde esas tres preguntas en una hoja. Es la mitad del trabajo.</p>`,
    },
    {
      titulo: 'Tu primer programa',
      html: `<p>En Python, <code>print()</code> muestra algo en pantalla. El texto va entre comillas. El computador lee las instrucciones de arriba hacia abajo, una por una.</p>`,
      ejemplo: { codigo: `print("Hola mundo!")
print("Estoy aprendiendo a programar")` },
    },
    {
      titulo: 'Mostrar varias cosas y hacer cuentas',
      html: `<p>Separa con comas lo que quieras mostrar en la misma línea: Python pone un espacio entre cada parte. Lo que va <b>entre comillas</b> se muestra tal cual. Lo que va <b>sin comillas</b> se calcula primero.</p>`,
      ejemplo: { codigo: `print("2 + 3")
print(2 + 3)
print("El total es:", 2 + 3)` },
      despues: '<p>La primera línea muestra <code>2 + 3</code>, la segunda <code>5</code> y la tercera <code>El total es: 5</code>.</p>',
    },
    {
      titulo: 'Comentarios',
      html: `<p>Lo que escribas después de <code>#</code> es una nota para personas: Python la ignora. Sirve para explicar el porqué de una parte del código.</p>`,
      ejemplo: { codigo: `# Precio de una pizza mediana con domicilio
print("Total:", 25000 + 4000)` },
    },
    {
      titulo: 'Si vienes de PSeInt',
      html: `<p>La lógica es la misma; cambia la forma de escribirla.</p>
<table><tr><th>PSeInt</th><th>Python</th></tr>
<tr><td><code>Escribir "Hola"</code></td><td><code>print("Hola")</code></td></tr>
<tr><td><code>Leer edad</code></td><td><code>edad = int(input())</code></td></tr>
<tr><td><code>Si … Entonces / SiNo</code></td><td><code>if …: / else:</code></td></tr>
<tr><td><code>Y, O, NO</code></td><td><code>and, or, not</code></td></tr></table>`,
    },
  ],
  errores: [
    { titulo: 'Olvidar las comillas', explicacion: 'Sin comillas, Python cree que Hola es el nombre de algo que ya creaste y no lo encuentra.', mal: 'print(Hola)', bien: 'print("Hola")' },
    { titulo: 'Escribir Print con mayúscula', explicacion: 'Python distingue mayúsculas de minúsculas. La instrucción es print, todo en minúscula.', mal: 'Print("Hola")', bien: 'print("Hola")' },
    { titulo: 'No cerrar el paréntesis', explicacion: 'Todo paréntesis que se abre se cierra. El error a veces aparece señalado en la línea siguiente.', mal: 'print("Hola"\nprint("Adiós")', bien: 'print("Hola")\nprint("Adiós")' },
  ],
  ejercicios: [
    {
      id: 'pasos-hola-mundo', titulo: 'Hola mundo', dificultad: 1,
      enunciado: '<p>Haz que el programa muestre exactamente el mensaje <code>Hola mundo!</code></p>',
      pistas: ['La instrucción para mostrar algo es <code>print()</code>.', 'El mensaje va dentro de los paréntesis y entre comillas.'],
      inicial: '# Escribe tu programa aquí\n',
      solucion: 'print("Hola mundo!")',
      explicacion: 'print() muestra lo que recibe. Como es un texto, va entre comillas.',
      casos: [{ entradas: [], salida: 'Hola mundo!' }],
    },
    {
      id: 'pasos-menu', titulo: 'El menú de la cafetería', dificultad: 1,
      enunciado: '<p>Muestra el menú del ejemplo, con cada opción en su propia línea.</p>',
      pistas: ['Cada <code>print()</code> escribe una línea nueva.', 'Necesitas cuatro <code>print()</code>, en el mismo orden del ejemplo.'],
      inicial: 'print("Menú")\n',
      solucion: 'print("Menú")\nprint("1. Tinto")\nprint("2. Jugo")\nprint("3. Empanada")',
      explicacion: 'Las instrucciones se ejecutan de arriba hacia abajo, así que el orden de los print() es el orden en pantalla.',
      casos: [{ entradas: [], salida: 'Menú\n1. Tinto\n2. Jugo\n3. Empanada' }],
    },
    {
      id: 'pasos-ordenar', titulo: 'Pasos en desorden', dificultad: 2,
      enunciado: '<p>Este algoritmo para preparar café tiene los pasos revueltos. Mueve las líneas hasta que el orden tenga sentido. No cambies los textos.</p>',
      pistas: ['¿Qué necesitas tener antes de poder servir?', 'Primero se calienta el agua, después se agrega el café, luego se cuela y al final se sirve.'],
      inicial: 'print("Servir en la taza")\nprint("Agregar el café")\nprint("Calentar el agua")\nprint("Colar")\n',
      solucion: 'print("Calentar el agua")\nprint("Agregar el café")\nprint("Colar")\nprint("Servir en la taza")',
      explicacion: 'En un algoritmo el orden importa: los mismos pasos en otro orden dan un resultado distinto, o ninguno.',
      casos: [{ entradas: [], salida: 'Calentar el agua\nAgregar el café\nColar\nServir en la taza' }],
    },
    {
      id: 'pasos-reparar', titulo: 'Repara el programa', dificultad: 2,
      enunciado: '<p>El programa tiene <b>tres errores</b> de escritura. Encuéntralos y corrígelos para que muestre lo del ejemplo.</p>',
      pistas: ['Ejecútalo: Python te dice en qué línea se detuvo.', 'Revisa una cosa por línea: mayúsculas, paréntesis y comillas.', 'Línea 1: <code>print</code> va en minúscula. Línea 2: falta un paréntesis. Línea 3: faltan comillas.'],
      inicial: 'Print("Bienvenido")\nprint("Taller de algoritmos"\nprint(Hasta pronto)\n',
      solucion: 'print("Bienvenido")\nprint("Taller de algoritmos")\nprint("Hasta pronto")',
      explicacion: 'Python solo reporta un error a la vez. Corrige, vuelve a ejecutar y sigue con el siguiente.',
      casos: [{ entradas: [], salida: 'Bienvenido\nTaller de algoritmos\nHasta pronto' }],
    },
    {
      id: 'pasos-recibo', titulo: 'Que calcule Python', dificultad: 3,
      enunciado: '<p>Una pizza mediana cuesta 25000, el borde de queso 5000 y el domicilio 4000. Muestra <code>Total:</code> seguido del resultado, haciendo que <b>Python sume</b> los tres valores.</p>',
      pistas: ['Con una coma puedes mostrar un texto y un cálculo en el mismo <code>print()</code>.', 'La suma va fuera de las comillas.', 'La forma es <code>print("Texto", a + b + c)</code>.'],
      inicial: '# Escribe tu programa aquí\n',
      solucion: 'print("Total:", 25000 + 5000 + 4000)',
      explicacion: 'Lo que está fuera de las comillas se calcula antes de mostrarse. La coma separa el texto del resultado y agrega un espacio.',
      requiere: [{ patron: '\\+', mensaje: 'Deja que Python haga la suma con el signo +, fuera de las comillas.' }],
      casos: [{ entradas: [], salida: 'Total: 34000' }],
    },
  ],
};
