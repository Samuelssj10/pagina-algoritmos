export default {
  id: 'expresiones-logicas',
  titulo: 'Expresiones lógicas',
  resumen: 'Preguntas que se responden con True o False: comparaciones, and, or y not.',
  teoria: [
    {
      titulo: 'Preguntas de sí o no',
      html: `<p>Una comparación es una pregunta que Python responde con <code>True</code> (verdadero) o <code>False</code> (falso).</p>
<table><tr><th>Operador</th><th>Pregunta</th></tr>
<tr><td><code>==</code></td><td>¿Son iguales?</td></tr><tr><td><code>!=</code></td><td>¿Son diferentes?</td></tr>
<tr><td><code>&gt;</code> y <code>&lt;</code></td><td>¿Es mayor? ¿Es menor?</td></tr><tr><td><code>&gt;=</code> y <code>&lt;=</code></td><td>¿Es mayor o igual? ¿Es menor o igual?</td></tr></table>
<p>Un <code>=</code> guarda. Dos <code>==</code> comparan.</p>`,
      ejemplo: { codigo: `edad = 18
print(edad >= 18)
print(edad == 20)` },
    },
    {
      titulo: 'and, or y not',
      html: `<ul><li><code>and</code>: todas deben cumplirse. Para entrar al cine necesitas boleta <b>y</b> tener la edad.</li>
<li><code>or</code>: basta con una. Puedes pagar con efectivo <b>o</b> con tarjeta.</li>
<li><code>not</code>: invierte. <b>No</b> está lloviendo.</li></ul>
<table><tr><th>A</th><th>B</th><th>A and B</th><th>A or B</th></tr>
<tr><td>True</td><td>True</td><td>True</td><td>True</td></tr><tr><td>True</td><td>False</td><td>False</td><td>True</td></tr>
<tr><td>False</td><td>True</td><td>False</td><td>True</td></tr><tr><td>False</td><td>False</td><td>False</td><td>False</td></tr></table>`,
      ejemplo: { codigo: `a = 8
b = 5
c = 2
print(a > b and b > c)
print(a == b or b == c)
print(not (a > c))` },
    },
    {
      titulo: 'Guardar la respuesta en una variable',
      html: `<p>El resultado se puede guardar como cualquier otro dato. Un buen nombre hace que el código se lea casi como una frase. También puedes guardar la respuesta de un sí o no.</p>`,
      ejemplo: { codigo: `asistencia = int(input("Asistencia: "))
proyecto = input("¿Entregó el proyecto? (si/no): ").lower() == "si"
puede_presentar = asistencia >= 80 and proyecto
print("¿Puede presentar?", puede_presentar)`, entradas: ['85', 'si'] },
    },
    {
      titulo: 'Rangos',
      html: `<p>Para saber si un número está <b>dentro</b> de un rango usa <code>and</code>. Para saber si está <b>fuera</b> usa <code>or</code>. Python también permite escribirlo como en matemáticas.</p>`,
      ejemplo: { codigo: `nota = 4.2
print(nota >= 0 and nota <= 5)
print(0 <= nota <= 5)
print(nota < 0 or nota > 5)` },
    },
  ],
  errores: [
    { titulo: 'Un rango imposible', explicacion: 'Ningún número es menor que 18 y mayor que 75 a la vez, así que siempre da False. Para "fuera del rango" se usa or.', mal: 'fuera = edad < 18 and edad > 75', bien: 'fuera = edad < 18 or edad > 75' },
    { titulo: 'Comparación incompleta', explicacion: 'Cada lado del and necesita su propia comparación. Un número suelto como 679 cuenta como verdadero y no limita nada.', mal: 'medio = puntaje >= 600 and 679', bien: 'medio = puntaje >= 600 and puntaje <= 679' },
    { titulo: 'Comparar sin igualar mayúsculas', explicacion: '"Si" y "si" son textos distintos. Pasa la respuesta a minúsculas y compara con minúsculas.', mal: 'tiene = input("¿Certificado? (Si/No) ") == "si"', bien: 'tiene = input("¿Certificado? (Si/No) ").lower() == "si"' },
  ],
  ejercicios: [
    {
      id: 'logicas-mayor-edad', titulo: '¿Es mayor de edad?', dificultad: 1,
      enunciado: '<p>Pide una edad y muestra <code>True</code> si es de 18 o más, o <code>False</code> si no. No uses <code>if</code>.</p>',
      pistas: ['Una comparación ya da True o False.', 'Puedes poner la comparación dentro del <code>print()</code>.'],
      inicial: 'edad = int(input("Edad: "))\n',
      solucion: 'edad = int(input("Edad: "))\nprint("Mayor de edad:", edad >= 18)',
      explicacion: 'Se usa >= y no > porque quien tiene exactamente 18 también es mayor de edad.',
      requiere: [{ patron: '\\bif\\b', prohibido: true, mensaje: 'Resuélvelo sin if: la comparación ya da la respuesta.' }],
      casos: [{ entradas: ['20'], salida: 'Mayor de edad: True' }, { entradas: ['18'], salida: 'Mayor de edad: True' }, { entradas: ['17'], salida: 'Mayor de edad: False' }],
    },
    {
      id: 'logicas-evaluacion', titulo: 'Permiso para la evaluación', dificultad: 2,
      enunciado: '<p>Un aprendiz puede presentar la evaluación si su asistencia es de 80 o más <b>y</b> entregó el proyecto. Pide la asistencia y luego <code>si</code> o <code>no</code>. Muestra True o False, sin usar <code>if</code>.</p>',
      pistas: ['Deben cumplirse las dos condiciones: <code>and</code>.', 'Convierte la respuesta en True o False con <code>== "si"</code>.'],
      inicial: 'asistencia = int(input("Asistencia: "))\nproyecto = input("¿Entregó el proyecto? (si/no): ")\n',
      solucion: 'asistencia = int(input("Asistencia: "))\nproyecto = input("¿Entregó el proyecto? (si/no): ") == "si"\npuede = asistencia >= 80 and proyecto\nprint("Puede presentar:", puede)',
      explicacion: 'proyecto ya guarda True o False, así que no hace falta compararlo otra vez con True.',
      requiere: [{ patron: '\\band\\b', mensaje: 'Une las dos condiciones con and.' }, { patron: '\\bif\\b', prohibido: true, mensaje: 'Resuélvelo sin if.' }],
      casos: [{ entradas: ['85', 'si'], salida: 'Puede presentar: True' }, { entradas: ['85', 'no'], salida: 'Puede presentar: False' }, { entradas: ['79', 'si'], salida: 'Puede presentar: False' }],
    },
    {
      id: 'logicas-nota-valida', titulo: 'Nota dentro del rango', dificultad: 3,
      enunciado: '<p>Una nota es válida si está entre 0.0 y 5.0, incluidos los extremos. Pide una nota y muestra si es válida (True o False), sin usar <code>if</code>.</p>',
      pistas: ['Son dos comparaciones: una para cada extremo.', 'Ambas deben cumplirse. Incluir los extremos significa usar <code>&gt;=</code> y <code>&lt;=</code>.'],
      inicial: 'nota = float(input("Nota: "))\n',
      solucion: 'nota = float(input("Nota: "))\nprint("Válida:", nota >= 0 and nota <= 5)',
      explicacion: 'También sirve 0 <= nota <= 5. Con or siempre daría True, porque todo número cumple al menos una de las dos.',
      requiere: [{ patron: '\\bif\\b', prohibido: true, mensaje: 'Resuélvelo sin if.' }],
      casos: [{ entradas: ['4.2'], salida: 'Válida: True' }, { entradas: ['5.0'], salida: 'Válida: True' }, { entradas: ['-1'], salida: 'Válida: False' }, { entradas: ['7'], salida: 'Válida: False' }],
    },
    {
      id: 'logicas-contrasena', titulo: 'Contraseña segura', dificultad: 3,
      enunciado: '<p>Una contraseña es válida si tiene 8 caracteres o más y es diferente del usuario. Pide el usuario y la contraseña, y muestra True o False, sin usar <code>if</code>.</p>',
      pistas: ['<code>len(texto)</code> dice cuántos caracteres tiene un texto.', '"Diferente de" se escribe <code>!=</code>.'],
      inicial: 'usuario = input("Usuario: ")\nclave = input("Contraseña: ")\n',
      solucion: 'usuario = input("Usuario: ")\nclave = input("Contraseña: ")\nprint("Válida:", len(clave) >= 8 and clave != usuario)',
      explicacion: 'len() entrega un número que se compara con 8. El and exige que se cumplan las dos reglas.',
      requiere: [{ patron: '\\bif\\b', prohibido: true, mensaje: 'Resuélvelo sin if.' }],
      casos: [{ entradas: ['ana', 'ana12345'], salida: 'Válida: True' }, { entradas: ['ana', 'corta'], salida: 'Válida: False' }, { entradas: ['anamaria', 'anamaria'], salida: 'Válida: False' }],
    },
    {
      id: 'logicas-bisiesto', titulo: 'Año bisiesto', dificultad: 5,
      enunciado: '<p>Un año es bisiesto si es divisible entre 4 pero no entre 100, o si es divisible entre 400. Pide un año y muestra True o False con una sola expresión, sin <code>if</code>.</p>',
      pistas: ['Un número es divisible entre 4 si <code>numero % 4 == 0</code>.', '"No divisible entre 100" es <code>anio % 100 != 0</code>.', 'Agrupa con paréntesis: <code>(... and ...) or ...</code>'],
      inicial: 'anio = int(input("Año: "))\n',
      solucion: 'anio = int(input("Año: "))\nbisiesto = (anio % 4 == 0 and anio % 100 != 0) or anio % 400 == 0\nprint("Bisiesto:", bisiesto)',
      explicacion: 'Los paréntesis separan los dos caminos. 1900 falla en ambos: es divisible entre 100, pero no entre 400.',
      requiere: [{ patron: '\\bif\\b', prohibido: true, mensaje: 'Resuélvelo sin if.' }],
      casos: [{ entradas: ['2024'], salida: 'Bisiesto: True' }, { entradas: ['2023'], salida: 'Bisiesto: False' }, { entradas: ['1900'], salida: 'Bisiesto: False' }, { entradas: ['2000'], salida: 'Bisiesto: True' }],
    },
  ],
};
