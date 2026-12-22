export default {
  id: 'expresiones-logicas',
  titulo: 'Preguntas de sí o no',
  resumen: 'Comparar datos y juntar condiciones con and, or y not. En clase se llaman expresiones lógicas.',
  teoria: [
    {
      titulo: 'El computador también responde',
      html: `<p>¿Tienes 18 o más? ¿La clave es correcta? El computador también puede responder preguntas así. Cuando la respuesta es sí dice <code>True</code> (verdadero) y cuando es no dice <code>False</code> (falso).</p>
<table><tr><th>Pregunta</th><th>Se escribe</th></tr>
<tr><td>¿Son iguales?</td><td><code>a == b</code></td></tr><tr><td>¿Son diferentes?</td><td><code>a != b</code></td></tr>
<tr><td>¿a es mayor?</td><td><code>a &gt; b</code></td></tr><tr><td>¿a es menor?</td><td><code>a &lt; b</code></td></tr>
<tr><td>¿a es mayor o igual?</td><td><code>a &gt;= b</code></td></tr><tr><td>¿a es menor o igual?</td><td><code>a &lt;= b</code></td></tr></table>
<p>Ojo: un solo <code>=</code> <b>guarda</b>. Dos <code>==</code> <b>preguntan</b>.</p>`,
      ejemplo: {
        codigo: `edad = 18
print(edad >= 18)
print(edad == 20)`,
        salida: `True
False`,
        pasos: ['Guarda 18.', '¿18 es mayor o igual que 18? Sí.', '¿18 es igual a 20? No.'],
      },
    },
    {
      titulo: 'Juntar preguntas: and, or y not',
      html: `<ul><li><code>and</code> significa <b>y</b>: se tienen que cumplir todas. "Sales si hiciste la tarea <b>y</b> tendiste la cama." Si falta una, no sales.</li>
<li><code>or</code> significa <b>o</b>: con una basta. "Puedes pagar en efectivo <b>o</b> con tarjeta."</li>
<li><code>not</code> significa <b>no</b>: le da la vuelta a la respuesta. Lo que era sí queda en no.</li></ul>`,
      ejemplo: {
        codigo: `edad = 20
tiene_boleta = False
print(edad >= 18 and tiene_boleta)
print(edad >= 18 or tiene_boleta)
print(not tiene_boleta)`,
        salida: `False
True
True`,
        pasos: ['Tiene 20 años.', 'No tiene boleta.', 'Pide las dos cosas. Falta la boleta, entonces es no.', 'Con una alcanza. Es mayor de edad, entonces es sí.', '"No tiene boleta" es verdad.'],
      },
    },
    {
      titulo: 'Guardar la respuesta',
      html: `<p>La respuesta también se puede guardar en una variable. Fíjate en la segunda línea: pregunta si lo que escribiste es igual a "si", y guarda True o False.</p>`,
      ejemplo: {
        codigo: `asistencia = int(input("Asistencia: "))
proyecto = input("¿Entregó el proyecto? (si/no): ") == "si"
puede = asistencia >= 80 and proyecto
print("¿Puede presentar?", puede)`,
        entradas: ['85', 'si'],
        salida: `Asistencia: 85
¿Entregó el proyecto? (si/no): si
¿Puede presentar? True`,
        pasos: ['Pide la asistencia como número.', 'Si escribiste <b>si</b>, guarda True. Si escribiste otra cosa, guarda False.', 'Junta las dos condiciones con <code>and</code> y guarda la respuesta.', 'La muestra.'],
      },
    },
    {
      titulo: '¿Está entre dos números?',
      html: `<p>Para saber si una nota está entre 0 y 5 haces dos preguntas: ¿es 0 o más? <b>y</b> ¿es 5 o menos? Las dos se tienen que cumplir.</p>`,
      ejemplo: {
        codigo: `nota = 7
print("Dentro:", nota >= 0 and nota <= 5)
print("Fuera:", nota < 0 or nota > 5)`,
        salida: `Dentro: False
Fuera: True`,
        pasos: ['Una nota de 7.', 'Es 0 o más, pero no es 5 o menos. Falla una, entonces no está dentro.', 'Para estar fuera basta con pasarse por <b>un</b> lado. Por eso aquí va <code>or</code>.'],
      },
    },
  ],
  errores: [
    { titulo: 'Pregunté algo imposible', explicacion: '¿Quién puede tener menos de 18 y más de 75 años al mismo tiempo? Nadie. Para "está por fuera" se usa or.', mal: 'fuera = edad < 18 and edad > 75', bien: 'fuera = edad < 18 or edad > 75' },
    { titulo: 'Dejé una pregunta a medias', explicacion: 'Python no entiende "entre 600 y 679" escrito así. Cada lado del and necesita su pregunta completa, repitiendo la variable.', mal: 'medio = puntaje >= 600 and 679', bien: 'medio = puntaje >= 600 and puntaje <= 679' },
    { titulo: 'Escribí Si y no me lo aceptó', explicacion: 'Para Python "Si" y "si" son diferentes. Agrega .lower() para pasar la respuesta a minúsculas antes de comparar.', mal: 'tiene = input("¿Tiene? (si/no) ") == "si"', bien: 'tiene = input("¿Tiene? (si/no) ").lower() == "si"' },
  ],
  enCorto: ['Una comparación responde <code>True</code> (sí) o <code>False</code> (no).', '<code>==</code> pregunta si son iguales. <code>=</code> guarda.', '<code>and</code>: todas. <code>or</code>: con una basta. <code>not</code>: al revés.'],
  ejercicios: [
    {
      id: 'logicas-mayor-edad', titulo: '¿Es mayor de edad?', dificultad: 1,
      enunciado: '<p>Pide una edad y muestra <code>True</code> si es de 18 o más, o <code>False</code> si no.</p>',
      pistas: ['Cuando comparas dos cosas, Python responde solo True o False.', 'Pon la pregunta dentro del print: <code>print("Mayor de edad:", edad &gt;= ...)</code>'],
      inicial: 'edad = int(input("Edad: "))\n',
      solucion: 'edad = int(input("Edad: "))\nprint("Mayor de edad:", edad >= 18)',
      explicacion: 'Se usa >= y no > porque quien tiene exactamente 18 también es mayor de edad.',
      requiere: [{ patron: '\\bif\\b', prohibido: true, mensaje: 'Aquí todavía no hace falta if: la pregunta ya da la respuesta.' }],
      casos: [{ entradas: ['20'], salida: 'Mayor de edad: True' }, { entradas: ['18'], salida: 'Mayor de edad: True' }, { entradas: ['17'], salida: 'Mayor de edad: False' }],
    },
    {
      id: 'logicas-evaluacion', titulo: 'Permiso para la evaluación', dificultad: 2,
      enunciado: '<p>Un aprendiz puede presentar la evaluación si su asistencia es de 80 o más <b>y</b> entregó el proyecto. Pide la asistencia y luego <code>si</code> o <code>no</code>. Muestra True o False.</p>',
      pistas: ['Se tienen que cumplir las dos cosas. ¿Es <code>and</code> o es <code>or</code>?', 'Para saber si entregó el proyecto pregunta: <code>proyecto == "si"</code>.'],
      inicial: 'asistencia = int(input("Asistencia: "))\nproyecto = input("¿Entregó el proyecto? (si/no): ")\n',
      solucion: 'asistencia = int(input("Asistencia: "))\nproyecto = input("¿Entregó el proyecto? (si/no): ") == "si"\npuede = asistencia >= 80 and proyecto\nprint("Puede presentar:", puede)',
      explicacion: 'Son dos preguntas unidas con and: ¿80 o más de asistencia? y ¿entregó? Si una falla, la respuesta es False.',
      requiere: [{ patron: '\\band\\b', mensaje: 'Une las dos condiciones con and.' }, { patron: '\\bif\\b', prohibido: true, mensaje: 'Aquí todavía no hace falta if: muestra directamente la respuesta de la pregunta.' }],
      casos: [{ entradas: ['85', 'si'], salida: 'Puede presentar: True' }, { entradas: ['85', 'no'], salida: 'Puede presentar: False' }, { entradas: ['79', 'si'], salida: 'Puede presentar: False' }],
    },
    {
      id: 'logicas-nota-valida', titulo: 'Nota dentro del rango', dificultad: 3,
      enunciado: '<p>Una nota es válida si está entre 0.0 y 5.0, incluidos los extremos. Pide una nota y muestra si es válida (True o False).</p>',
      pistas: ['Son dos comparaciones: una para cada extremo.', 'Ambas deben cumplirse. Incluir los extremos significa usar <code>&gt;=</code> y <code>&lt;=</code>.'],
      inicial: 'nota = float(input("Nota: "))\n',
      solucion: 'nota = float(input("Nota: "))\nprint("Válida:", nota >= 0 and nota <= 5)',
      explicacion: 'También sirve 0 <= nota <= 5. Con or siempre daría True, porque todo número cumple al menos una de las dos.',
      requiere: [{ patron: '\\bif\\b', prohibido: true, mensaje: 'Aquí todavía no hace falta if: muestra directamente la respuesta de la pregunta.' }],
      casos: [{ entradas: ['4.2'], salida: 'Válida: True' }, { entradas: ['5.0'], salida: 'Válida: True' }, { entradas: ['-1'], salida: 'Válida: False' }, { entradas: ['7'], salida: 'Válida: False' }],
    },
    {
      id: 'logicas-contrasena', titulo: 'Contraseña segura', dificultad: 3,
      enunciado: '<p>Una contraseña es válida si tiene 8 caracteres o más y es diferente del usuario. Pide el usuario y la contraseña, y muestra True o False.</p>',
      pistas: ['<code>len(texto)</code> dice cuántos caracteres tiene un texto.', '"Diferente de" se escribe <code>!=</code>.'],
      inicial: 'usuario = input("Usuario: ")\nclave = input("Contraseña: ")\n',
      solucion: 'usuario = input("Usuario: ")\nclave = input("Contraseña: ")\nprint("Válida:", len(clave) >= 8 and clave != usuario)',
      explicacion: 'len cuenta las letras y se pregunta si son 8 o más. Con and se tienen que cumplir las dos reglas.',
      requiere: [{ patron: '\\bif\\b', prohibido: true, mensaje: 'Aquí todavía no hace falta if: muestra directamente la respuesta de la pregunta.' }],
      casos: [{ entradas: ['ana', 'ana12345'], salida: 'Válida: True' }, { entradas: ['ana', 'corta'], salida: 'Válida: False' }, { entradas: ['anamaria', 'anamaria'], salida: 'Válida: False' }],
    },
    {
      id: 'logicas-bisiesto', titulo: 'Año bisiesto', dificultad: 5,
      enunciado: '<p>Los años bisiestos tienen un día más en febrero. Un año es bisiesto si se puede dividir exacto entre 4 pero no entre 100. También lo es si se puede dividir exacto entre 400. Pide un año y muestra True o False. Es un reto: tómalo con calma.</p>',
      pistas: ['"Se divide exacto entre 4" quiere decir que no sobra nada: <code>anio % 4 == 0</code>.', '"No se divide exacto entre 100" es <code>anio % 100 != 0</code>.', 'Agrupa con paréntesis: <code>(... and ...) or ...</code>'],
      inicial: 'anio = int(input("Año: "))\n',
      solucion: 'anio = int(input("Año: "))\nbisiesto = (anio % 4 == 0 and anio % 100 != 0) or anio % 400 == 0\nprint("Bisiesto:", bisiesto)',
      explicacion: 'Hay dos caminos para ser bisiesto, unidos con or. 1900 no cumple ninguno: se divide entre 100, pero no entre 400.',
      requiere: [{ patron: '\\bif\\b', prohibido: true, mensaje: 'Aquí todavía no hace falta if: muestra directamente la respuesta de la pregunta.' }],
      casos: [{ entradas: ['2024'], salida: 'Bisiesto: True' }, { entradas: ['2023'], salida: 'Bisiesto: False' }, { entradas: ['1900'], salida: 'Bisiesto: False' }, { entradas: ['2000'], salida: 'Bisiesto: True' }],
    },
  ],
};
