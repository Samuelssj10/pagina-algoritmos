export default {
  id: 'ciclos-anidados',
  titulo: 'Ciclos anidados',
  resumen: 'Un ciclo dentro de otro: tablas, figuras y números primos.',
  teoria: [
    {
      titulo: 'Como las agujas de un reloj',
      html: `<p>Por cada hora, el minutero da una vuelta completa. En un ciclo anidado, por <b>cada vuelta del ciclo externo</b>, el <b>interno se ejecuta completo</b>.</p>`,
      ejemplo: { codigo: `for hora in range(1, 3):
    for minuto in range(0, 60, 20):
        print("Hora", hora, "minuto", minuto)` },
      despues: '<p>El externo da 2 vueltas y el interno 3 en cada una: en total se muestran 2 × 3 = 6 líneas.</p>',
    },
    {
      titulo: 'Escribir en la misma línea',
      html: `<p><code>print()</code> salta de línea al terminar. Con <code>end=" "</code> termina en un espacio y sigue en la misma línea. Un <code>print()</code> vacío hace el salto cuando la fila está lista.</p>`,
      ejemplo: { codigo: `for fila in range(1, 4):
    for columna in range(1, 5):
        print(fila * columna, end=" ")
    print()` },
      despues: '<p>El externo recorre las filas y el interno las columnas. Mira la sangría del último <code>print()</code>: se ejecuta una vez por fila.</p>',
    },
    {
      titulo: 'El interno puede depender del externo',
      html: `<p>Si el límite del ciclo interno usa la variable del externo, cada fila tiene un tamaño distinto.</p>`,
      ejemplo: { codigo: `for fila in range(1, 5):
    for i in range(fila):
        print("*", end="")
    print()` },
    },
    {
      titulo: 'Un contador por cada vuelta',
      html: `<p>Para saber qué números son primos, contamos los divisores <b>de cada uno</b>. El contador se reinicia dentro del ciclo externo, porque cada número empieza su cuenta desde cero.</p>`,
      ejemplo: { codigo: `n = int(input("Primos hasta: "))
for numero in range(2, n + 1):
    divisores = 0
    for d in range(1, numero + 1):
        if numero % d == 0:
            divisores += 1
    if divisores == 2:
        print(numero, end=" ")
print()`, entradas: ['20'] },
    },
    {
      titulo: 'Sigue el código a mano',
      html: `<p>Cuando un ciclo anidado confunda, haz una <b>prueba de escritorio</b>: una tabla en papel con una columna por variable y una fila por vuelta. Es lenta, pero muestra exactamente dónde se pierde la idea.</p>`,
    },
  ],
  errores: [
    { titulo: 'Usar la misma variable en los dos ciclos', explicacion: 'El ciclo interno cambia el valor de i y ya no sabes en qué fila vas.', mal: 'for i in range(3):\n    for i in range(2):\n        print(i)', bien: 'for i in range(3):\n    for j in range(2):\n        print(i, j)' },
    { titulo: 'Contador reiniciado en el lugar equivocado', explicacion: 'Si divisores se crea antes de los dos ciclos, acumula los divisores de todos los números.', mal: 'divisores = 0\nfor n in range(2, 10):\n    for d in range(1, n + 1):\n        if n % d == 0:\n            divisores += 1', bien: 'for n in range(2, 10):\n    divisores = 0\n    for d in range(1, n + 1):\n        if n % d == 0:\n            divisores += 1' },
    { titulo: 'El print() vacío muy adentro', explicacion: 'Con esa sangría salta de línea después de cada asterisco y la figura sale en vertical.', mal: 'for f in range(3):\n    for c in range(4):\n        print("*", end="")\n        print()', bien: 'for f in range(3):\n    for c in range(4):\n        print("*", end="")\n    print()' },
  ],
  ejercicios: [
    {
      id: 'ciclos-anidados-rectangulo', titulo: 'Rectángulo de asteriscos', dificultad: 2,
      enunciado: '<p>Pide la cantidad de filas y de columnas, y dibuja un rectángulo de asteriscos. Usa dos ciclos.</p>',
      pistas: ['El ciclo externo recorre las filas y el interno las columnas.', 'Usa <code>print("*", end="")</code> adentro y <code>print()</code> al terminar cada fila.'],
      inicial: 'filas = int(input("Filas: "))\ncolumnas = int(input("Columnas: "))\n',
      solucion: 'filas = int(input("Filas: "))\ncolumnas = int(input("Columnas: "))\nfor f in range(filas):\n    for c in range(columnas):\n        print("*", end="")\n    print()',
      explicacion: 'El interno dibuja una fila completa sin saltar de línea; el print() vacío pasa a la siguiente.',
      requiere: [{ patron: '\\b(for|while)\\b[\\s\\S]*\\b(for|while)\\b', mensaje: 'Usa dos ciclos, uno dentro del otro.' }],
      casos: [{ entradas: ['3', '5'], salida: '*****\n*****\n*****' }, { entradas: ['2', '1'], salida: '*\n*' }],
    },
    {
      id: 'ciclos-anidados-triangulo', titulo: 'Escalera de números', dificultad: 3,
      enunciado: '<p>Pide N y dibuja una escalera: la fila 1 tiene el 1, la fila 2 tiene 1 2, y así hasta N. Separa los números con espacios.</p>',
      pistas: ['La cantidad de números de cada fila es igual al número de la fila.', 'El ciclo interno llega hasta la fila actual: <code>range(1, fila + 1)</code>.'],
      inicial: 'n = int(input("Filas: "))\n',
      solucion: 'n = int(input("Filas: "))\nfor fila in range(1, n + 1):\n    for i in range(1, fila + 1):\n        print(i, end=" ")\n    print()',
      explicacion: 'El límite del ciclo interno depende del externo. Por eso cada fila tiene un número más que la anterior.',
      requiere: [{ patron: '\\b(for|while)\\b[\\s\\S]*\\b(for|while)\\b', mensaje: 'Usa dos ciclos, uno dentro del otro.' }],
      casos: [{ entradas: ['4'], salida: '1\n1 2\n1 2 3\n1 2 3 4' }, { entradas: ['2'], salida: '1\n1 2' }],
    },
    {
      id: 'ciclos-anidados-tablas', titulo: 'Varias tablas de multiplicar', dificultad: 3,
      enunciado: '<p>Pide N y muestra las tablas del 1 al N, cada una multiplicada solo por 1, 2 y 3. Antes de cada tabla muestra un título.</p>',
      pistas: ['El externo recorre las tablas y el interno los números 1, 2 y 3.', 'El título va dentro del externo, pero antes del interno.'],
      inicial: 'n = int(input("Tablas hasta: "))\n',
      solucion: 'n = int(input("Tablas hasta: "))\nfor tabla in range(1, n + 1):\n    print("Tabla del", tabla)\n    for i in range(1, 4):\n        print(f"{tabla} x {i} = {tabla * i}")',
      explicacion: 'Lo que está en el ciclo externo ocurre una vez por tabla. Lo que está en el interno ocurre tres veces por tabla.',
      requiere: [{ patron: '\\b(for|while)\\b[\\s\\S]*\\b(for|while)\\b', mensaje: 'Usa dos ciclos, uno dentro del otro.' }],
      casos: [{ entradas: ['2'], salida: 'Tabla del 1\n1 x 1 = 1\n1 x 2 = 2\n1 x 3 = 3\nTabla del 2\n2 x 1 = 2\n2 x 2 = 4\n2 x 3 = 6' }, { entradas: ['1'], salida: 'Tabla del 1\n1 x 1 = 1\n1 x 2 = 2\n1 x 3 = 3' }],
    },
    {
      id: 'ciclos-anidados-promedios', titulo: 'Promedio de cada aprendiz', dificultad: 4,
      enunciado: '<p>Pide la cantidad de aprendices y la cantidad de notas por aprendiz. Luego lee las notas de cada uno y muestra su promedio.</p>',
      pistas: ['El externo recorre aprendices y el interno sus notas.', 'El acumulador empieza en 0 para <b>cada</b> aprendiz.', 'El promedio se muestra al terminar el ciclo interno, todavía dentro del externo.'],
      inicial: 'aprendices = int(input("Aprendices: "))\nnotas = int(input("Notas por aprendiz: "))\n',
      solucion: 'aprendices = int(input("Aprendices: "))\nnotas = int(input("Notas por aprendiz: "))\nfor a in range(1, aprendices + 1):\n    suma = 0\n    for n in range(1, notas + 1):\n        suma += float(input(f"Aprendiz {a}, nota {n}: "))\n    print(f"Aprendiz {a}: {round(suma / notas, 2)}")',
      explicacion: 'Si suma se creara antes del ciclo externo, el segundo aprendiz arrastraría las notas del primero.',
      requiere: [{ patron: '\\b(for|while)\\b[\\s\\S]*\\b(for|while)\\b', mensaje: 'Usa dos ciclos, uno dentro del otro.' }],
      casos: [{ entradas: ['2', '3', '4', '5', '3', '2', '3', '4'], salida: 'Aprendiz 1: 4.0\nAprendiz 2: 3.0' }, { entradas: ['1', '2', '3.5', '4.5'], salida: 'Aprendiz 1: 4.0' }],
    },
    {
      id: 'ciclos-anidados-primos', titulo: 'Primos hasta N', dificultad: 5,
      enunciado: '<p>Pide N y muestra en una sola línea los números primos desde 2 hasta N, separados por espacios. En la línea siguiente muestra cuántos son.</p>',
      pistas: ['Un primo tiene exactamente dos divisores.', 'El externo recorre los números; el interno cuenta los divisores de cada uno.', 'Reinicia <code>divisores = 0</code> al empezar cada número.'],
      inicial: 'n = int(input("Primos hasta: "))\n',
      solucion: 'n = int(input("Primos hasta: "))\ncantidad = 0\nfor numero in range(2, n + 1):\n    divisores = 0\n    for d in range(1, numero + 1):\n        if numero % d == 0:\n            divisores += 1\n    if divisores == 2:\n        print(numero, end=" ")\n        cantidad += 1\nprint()\nprint("Cantidad:", cantidad)',
      explicacion: 'Hay dos contadores con vidas distintas: divisores se reinicia con cada número y cantidad dura todo el programa.',
      requiere: [{ patron: '\\b(for|while)\\b[\\s\\S]*\\b(for|while)\\b', mensaje: 'Usa dos ciclos, uno dentro del otro.' }],
      casos: [{ entradas: ['10'], salida: '2 3 5 7\nCantidad: 4' }, { entradas: ['2'], salida: '2\nCantidad: 1' }, { entradas: ['30'], salida: '2 3 5 7 11 13 17 19 23 29\nCantidad: 10' }],
    },
  ],
};
