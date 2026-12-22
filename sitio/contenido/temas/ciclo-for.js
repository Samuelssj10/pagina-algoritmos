export default {
  id: 'ciclo-for',
  titulo: 'Ciclo for y range()',
  resumen: 'Repetir una cantidad conocida de veces.',
  teoria: [
    {
      titulo: 'Cuando sabes cuántas vueltas son',
      html: `<p>Subir una escalera de 10 escalones es un <code>for</code>: sabes desde el inicio cuántos pasos darás. La variable del ciclo (casi siempre <code>i</code>) te dice en qué escalón vas, y avanza sola.</p>`,
      ejemplo: { codigo: `for i in range(1, 6):
    print("Escalón", i)` },
    },
    {
      titulo: 'range(): inicio, fin y paso',
      html: `<p>El número final <b>no se incluye</b>. Para llegar hasta 10 hay que escribir 11.</p>
<table><tr><th>Escribes</th><th>Obtienes</th></tr>
<tr><td><code>range(4)</code></td><td>0, 1, 2, 3</td></tr><tr><td><code>range(1, 5)</code></td><td>1, 2, 3, 4</td></tr>
<tr><td><code>range(0, 10, 2)</code></td><td>0, 2, 4, 6, 8</td></tr><tr><td><code>range(5, 0, -1)</code></td><td>5, 4, 3, 2, 1</td></tr></table>`,
      ejemplo: { codigo: `n = 4
for i in range(1, n + 1):
    print(i)` },
    },
    {
      titulo: 'Usar la variable del ciclo',
      html: `<p>La tabla de multiplicar es el ejemplo perfecto: en cada vuelta solo cambia un número.</p>`,
      ejemplo: { codigo: `numero = int(input("Tabla del: "))
for i in range(1, 11):
    print(f"{numero} x {i} = {numero * i}")`, entradas: ['7'] },
    },
    {
      titulo: 'Decidir dentro del ciclo',
      html: `<p>Puedes poner un <code>if</code> dentro del <code>for</code> para actuar solo en algunas vueltas.</p>`,
      ejemplo: { codigo: `for i in range(1, 11):
    if i % 3 == 0:
        print(i, "es múltiplo de 3")` },
    },
    {
      titulo: '¿for o while?',
      html: `<ul><li><b>for:</b> sabes cuántas veces se repite, como leer 5 notas.</li><li><b>while:</b> depende de lo que pase, como pedir un dato hasta que sea correcto.</li></ul>`,
    },
  ],
  errores: [
    { titulo: 'Quedarse corto por uno', explicacion: 'El final del range() no se incluye: range(1, 10) llega hasta 9.', mal: 'for i in range(1, 10):\n    print(i)  # llega a 9', bien: 'for i in range(1, 11):\n    print(i)  # llega a 10' },
    { titulo: 'Contar hacia atrás sin el paso', explicacion: 'Sin -1, range(5, 0) está vacío y el ciclo no hace nada ni muestra error.', mal: 'for i in range(5, 0):\n    print(i)', bien: 'for i in range(5, 0, -1):\n    print(i)' },
    { titulo: 'Aumentar i a mano', explicacion: 'El for ya avanza solo. Cambiar i dentro del ciclo no altera la siguiente vuelta.', mal: 'for i in range(1, 6):\n    print(i)\n    i = i + 1', bien: 'for i in range(1, 6):\n    print(i)' },
  ],
  ejercicios: [
    {
      id: 'for-contar', titulo: 'Contar hasta N', dificultad: 1,
      enunciado: '<p>Pide un número N y muestra los números del 1 al N, uno por línea.</p>',
      pistas: ['Usa <code>for i in range(...)</code>.', 'Como el final no se incluye, escribe <code>n + 1</code>.'],
      inicial: 'n = int(input("N: "))\n',
      solucion: 'n = int(input("N: "))\nfor i in range(1, n + 1):\n    print(i)',
      explicacion: 'range(1, n + 1) empieza en 1 y se detiene justo antes de n + 1, es decir, en n.',
      requiere: [{ patron: '\\bfor\\b', mensaje: 'Usa un ciclo for.' }],
      casos: [{ entradas: ['4'], salida: '1\n2\n3\n4' }, { entradas: ['1'], salida: '1' }],
    },
    {
      id: 'for-tabla', titulo: 'Tabla de multiplicar', dificultad: 2,
      enunciado: '<p>Pide un número y muestra su tabla del 1 al 5, con el formato del ejemplo.</p>',
      pistas: ['En cada vuelta cambia solo el segundo número.', 'Usa un f-string: <code>f"{numero} x {i} = ..."</code>.'],
      inicial: 'numero = int(input("Tabla del: "))\n',
      solucion: 'numero = int(input("Tabla del: "))\nfor i in range(1, 6):\n    print(f"{numero} x {i} = {numero * i}")',
      explicacion: 'La variable i recorre 1, 2, 3, 4 y 5. Dentro de las llaves se puede calcular directamente.',
      requiere: [{ patron: '\\bfor\\b', mensaje: 'Usa un ciclo for.' }],
      casos: [{ entradas: ['7'], salida: '7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35' }, { entradas: ['3'], salida: '3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15' }],
    },
    {
      id: 'for-pares', titulo: 'Solo los pares', dificultad: 2,
      enunciado: '<p>Pide un número N y muestra los números pares desde 2 hasta N.</p>',
      pistas: ['Puedes avanzar de 2 en 2 con el tercer valor de <code>range()</code>.', 'También puedes recorrerlos todos y mostrar solo si <code>i % 2 == 0</code>.'],
      inicial: 'n = int(input("N: "))\n',
      solucion: 'n = int(input("N: "))\nfor i in range(2, n + 1, 2):\n    print(i)',
      explicacion: 'Con paso 2 el ciclo da la mitad de vueltas y no necesita un if. Las dos formas son correctas.',
      requiere: [{ patron: '\\bfor\\b', mensaje: 'Usa un ciclo for.' }],
      casos: [{ entradas: ['7'], salida: '2\n4\n6' }, { entradas: ['10'], salida: '2\n4\n6\n8\n10' }],
    },
    {
      id: 'for-divisores', titulo: 'Divisores de un número', dificultad: 3,
      enunciado: '<p>Pide un número y muestra todos sus divisores, de menor a mayor.</p>',
      pistas: ['Prueba todos los números desde 1 hasta el propio número.', '<code>i</code> es divisor si <code>numero % i == 0</code>.'],
      inicial: 'numero = int(input("Número: "))\n',
      solucion: 'numero = int(input("Número: "))\nfor i in range(1, numero + 1):\n    if numero % i == 0:\n        print(i)',
      explicacion: 'Se empieza en 1 y no en 0, porque numero % 0 sería una división entre cero.',
      requiere: [{ patron: '\\bfor\\b', mensaje: 'Usa un ciclo for.' }],
      casos: [{ entradas: ['12'], salida: '1\n2\n3\n4\n6\n12' }, { entradas: ['7'], salida: '1\n7' }],
    },
    {
      id: 'for-fizzbuzz', titulo: 'Fizz Buzz', dificultad: 4,
      enunciado: '<p>Pide N. Para cada número del 1 al N muestra <code>Fizz</code> si es múltiplo de 3, <code>Buzz</code> si es múltiplo de 5, <code>FizzBuzz</code> si es múltiplo de ambos, o el número en los demás casos. Es un ejercicio clásico de las entrevistas de trabajo.</p>',
      pistas: ['Dentro del <code>for</code> va un <code>if/elif/else</code> con cuatro caminos.', '¿Qué pasa con el 15 si preguntas primero por el 3?', 'Revisa primero el caso de ambos: <code>i % 3 == 0 and i % 5 == 0</code>.'],
      inicial: 'n = int(input("N: "))\n',
      solucion: 'n = int(input("N: "))\nfor i in range(1, n + 1):\n    if i % 3 == 0 and i % 5 == 0:\n        print("FizzBuzz")\n    elif i % 3 == 0:\n        print("Fizz")\n    elif i % 5 == 0:\n        print("Buzz")\n    else:\n        print(i)',
      explicacion: 'El caso más específico va primero. Si no, el 15 entraría en Fizz y nunca llegaría a FizzBuzz.',
      requiere: [{ patron: '\\bfor\\b', mensaje: 'Usa un ciclo for.' }],
      casos: [{ entradas: ['5'], salida: '1\n2\nFizz\n4\nBuzz' }, { entradas: ['15'], salida: '1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz' }],
    },
  ],
};
