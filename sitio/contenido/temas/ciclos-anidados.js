export default {
  id: 'ciclos-anidados',
  titulo: 'Ciclos dentro de ciclos',
  resumen: 'Dibujar figuras, hacer tablas y más. En clase se llaman ciclos anidados.',
  teoria: [
    {
      titulo: 'Un ciclo dentro de otro',
      html: `<p>Piensa en los pisos de un edificio. En <b>cada piso</b> tocas <b>todas las puertas</b>, y después subes al siguiente. Eso son dos ciclos: uno para los pisos y otro, adentro, para las puertas.</p>`,
      ejemplo: {
        codigo: `for piso in range(1, 3):
    for puerta in range(1, 4):
        print("Piso", piso, "puerta", puerta)`,
        salida: `Piso 1 puerta 1
Piso 1 puerta 2
Piso 1 puerta 3
Piso 2 puerta 1
Piso 2 puerta 2
Piso 2 puerta 3`,
        pasos: ['Recorre 2 pisos. Es el ciclo de afuera.', 'En cada piso recorre 3 puertas. Es el ciclo de adentro, y empieza otra vez desde 1 en cada piso.', 'Son 2 pisos por 3 puertas: se hace 6 veces.'],
      },
    },
    {
      titulo: 'Escribir en la misma línea',
      html: `<p>Normalmente <code>print</code> baja a la línea siguiente. Si le agregas <code>end=" "</code>, se queda en la misma línea y pone un espacio. Un <code>print()</code> vacío sirve para bajar cuando tú quieras.</p>`,
      ejemplo: {
        codigo: `for fila in range(3):
    for i in range(4):
        print("*", end=" ")
    print()`,
        salida: `* * * *
* * * *
* * * *`,
        pasos: ['Va a hacer 3 filas.', 'En cada fila pone 4 asteriscos.', 'Los pone uno al lado del otro.', 'Terminó la fila: baja de línea. Mira que está a la altura del segundo <code>for</code>, no adentro de él.'],
      },
    },
    {
      titulo: 'Hacer una escalera',
      html: `<p>¿Y si la primera fila tiene 1 asterisco, la segunda 2 y la tercera 3? La cantidad de asteriscos es <b>el número de la fila</b>. Entonces el ciclo de adentro usa la variable del de afuera.</p>`,
      ejemplo: {
        codigo: `for fila in range(1, 4):
    for i in range(fila):
        print("*", end=" ")
    print()`,
        salida: `*
* *
* * *`,
        pasos: ['Filas 1, 2 y 3.', 'En la fila 1 da una vuelta, en la 2 da dos y en la 3 da tres.', 'Pone un asterisco.', 'Baja de línea.'],
      },
    },
    {
      titulo: 'Volver a empezar en cada fila',
      html: `<p>Si quieres el promedio de <b>cada</b> aprendiz, la alcancía se tiene que vaciar antes de empezar con el siguiente. Por eso <code>suma = 0</code> va adentro del primer ciclo, pero antes del segundo.</p>`,
      ejemplo: {
        codigo: `for aprendiz in range(1, 3):
    suma = 0
    for i in range(2):
        suma = suma + float(input("Nota: "))
    print("Aprendiz", aprendiz, "promedio", suma / 2)`,
        entradas: ['4', '5', '3', '2'],
        salida: `Nota: 4
Nota: 5
Aprendiz 1 promedio 4.5
Nota: 3
Nota: 2
Aprendiz 2 promedio 2.5`,
        pasos: ['Recorre a los 2 aprendices.', 'Vacía la alcancía para este aprendiz.', 'Pide sus 2 notas.', 'Las va juntando.', 'Muestra el promedio de este aprendiz y pasa al siguiente.'],
      },
    },
    {
      titulo: '¿Te mareaste? Es normal',
      html: `<p>Es uno de los temas que más cuesta. No trates de imaginarlo todo de una vez. Toma un papel, haz una columna para cada variable y anota cuánto vale en cada vuelta. En la cuarta línea ya vas a ver el patrón.</p>`,
    },
  ],
  errores: [
    { titulo: 'Usé i en los dos ciclos', explicacion: 'El ciclo de adentro le cambia el valor a la i del de afuera, y ya no sabes en qué fila vas. Usa dos nombres diferentes.', mal: 'for i in range(3):\n    for i in range(2):\n        print(i)', bien: 'for fila in range(3):\n    for i in range(2):\n        print(fila, i)' },
    { titulo: 'La figura me sale en una sola columna', explicacion: 'El print() vacío quedó adentro del segundo ciclo, y baja de línea después de cada asterisco. Quítale 4 espacios.', mal: 'for fila in range(3):\n    for i in range(4):\n        print("*", end="")\n        print()', bien: 'for fila in range(3):\n    for i in range(4):\n        print("*", end="")\n    print()' },
    { titulo: 'Al segundo aprendiz se le suman las notas del primero', explicacion: 'suma = 0 está afuera de todo, entonces la alcancía nunca se vacía. Ponla adentro del primer ciclo.', mal: 'suma = 0\nfor a in range(2):\n    for i in range(3):\n        suma = suma + float(input("Nota: "))\n    print(suma / 3)', bien: 'for a in range(2):\n    suma = 0\n    for i in range(3):\n        suma = suma + float(input("Nota: "))\n    print(suma / 3)' },
  ],
  enCorto: ['Por cada vuelta del ciclo de afuera, el de adentro se hace completo.', '<code>end=" "</code> sigue en la misma línea. <code>print()</code> vacío baja.', 'Si te mareas, haz la tabla en papel.'],
  ejercicios: [
    {
      id: 'ciclos-anidados-rectangulo', titulo: 'Rectángulo de asteriscos', dificultad: 2,
      enunciado: '<p>Pide la cantidad de filas y de columnas, y dibuja un rectángulo de asteriscos. Usa dos ciclos.</p>',
      pistas: ['El ciclo de afuera va por las filas y el de adentro por las columnas.', 'Usa <code>print("*", end="")</code> adentro y <code>print()</code> al terminar cada fila.'],
      inicial: 'filas = int(input("Filas: "))\ncolumnas = int(input("Columnas: "))\n',
      solucion: 'filas = int(input("Filas: "))\ncolumnas = int(input("Columnas: "))\nfor f in range(filas):\n    for c in range(columnas):\n        print("*", end="")\n    print()',
      explicacion: 'El ciclo de adentro dibuja una fila completa. El print() vacío baja a la siguiente.',
      requiere: [{ patron: '\\b(for|while)\\b[\\s\\S]*\\b(for|while)\\b', mensaje: 'Usa dos ciclos, uno dentro del otro.' }],
      casos: [{ entradas: ['3', '5'], salida: '*****\n*****\n*****' }, { entradas: ['2', '1'], salida: '*\n*' }],
    },
    {
      id: 'ciclos-anidados-triangulo', titulo: 'Escalera de números', dificultad: 3,
      enunciado: '<p>Pide N y dibuja una escalera: la fila 1 tiene el 1, la fila 2 tiene 1 2, y así hasta N. Separa los números con espacios.</p>',
      pistas: ['La cantidad de números de cada fila es igual al número de la fila.', 'El ciclo de adentro llega hasta el número de la fila: <code>range(1, fila + 1)</code>.'],
      inicial: 'n = int(input("Filas: "))\n',
      solucion: 'n = int(input("Filas: "))\nfor fila in range(1, n + 1):\n    for i in range(1, fila + 1):\n        print(i, end=" ")\n    print()',
      explicacion: 'El ciclo de adentro usa el número de la fila para saber hasta dónde llegar. Por eso cada fila es más larga.',
      requiere: [{ patron: '\\b(for|while)\\b[\\s\\S]*\\b(for|while)\\b', mensaje: 'Usa dos ciclos, uno dentro del otro.' }],
      casos: [{ entradas: ['4'], salida: '1\n1 2\n1 2 3\n1 2 3 4' }, { entradas: ['2'], salida: '1\n1 2' }],
    },
    {
      id: 'ciclos-anidados-tablas', titulo: 'Varias tablas de multiplicar', dificultad: 3,
      enunciado: '<p>Pide N y muestra las tablas del 1 al N, cada una multiplicada solo por 1, 2 y 3. Antes de cada tabla muestra un título.</p>',
      pistas: ['El ciclo de afuera va por las tablas y el de adentro por los números 1, 2 y 3.', 'El título va adentro del primer ciclo, pero antes del segundo.'],
      inicial: 'n = int(input("Tablas hasta: "))\n',
      solucion: 'n = int(input("Tablas hasta: "))\nfor tabla in range(1, n + 1):\n    print("Tabla del", tabla)\n    for i in range(1, 4):\n        print(f"{tabla} x {i} = {tabla * i}")',
      explicacion: 'El título sale una vez por tabla. Las multiplicaciones salen tres veces por tabla.',
      requiere: [{ patron: '\\b(for|while)\\b[\\s\\S]*\\b(for|while)\\b', mensaje: 'Usa dos ciclos, uno dentro del otro.' }],
      casos: [{ entradas: ['2'], salida: 'Tabla del 1\n1 x 1 = 1\n1 x 2 = 2\n1 x 3 = 3\nTabla del 2\n2 x 1 = 2\n2 x 2 = 4\n2 x 3 = 6' }, { entradas: ['1'], salida: 'Tabla del 1\n1 x 1 = 1\n1 x 2 = 2\n1 x 3 = 3' }],
    },
    {
      id: 'ciclos-anidados-promedios', titulo: 'Promedio de cada aprendiz', dificultad: 4,
      enunciado: '<p>Pide la cantidad de aprendices y la cantidad de notas por aprendiz. Luego lee las notas de cada uno y muestra su promedio.</p>',
      pistas: ['El ciclo de afuera va por los aprendices y el de adentro por sus notas.', 'La suma vuelve a empezar en 0 con <b>cada</b> aprendiz.', 'El promedio se muestra cuando ya leíste todas las notas de ese aprendiz.'],
      inicial: 'aprendices = int(input("Aprendices: "))\nnotas = int(input("Notas por aprendiz: "))\n',
      solucion: 'aprendices = int(input("Aprendices: "))\nnotas = int(input("Notas por aprendiz: "))\nfor a in range(1, aprendices + 1):\n    suma = 0\n    for n in range(1, notas + 1):\n        suma += float(input(f"Aprendiz {a}, nota {n}: "))\n    print(f"Aprendiz {a}: {round(suma / notas, 2)}")',
      explicacion: 'La alcancía se vacía con cada aprendiz. Si no, al segundo se le sumarían las notas del primero.',
      requiere: [{ patron: '\\b(for|while)\\b[\\s\\S]*\\b(for|while)\\b', mensaje: 'Usa dos ciclos, uno dentro del otro.' }],
      casos: [{ entradas: ['2', '3', '4', '5', '3', '2', '3', '4'], salida: 'Aprendiz 1: 4.0\nAprendiz 2: 3.0' }, { entradas: ['1', '2', '3.5', '4.5'], salida: 'Aprendiz 1: 4.0' }],
    },
    {
      id: 'ciclos-anidados-primos', titulo: 'Primos hasta N', dificultad: 5,
      enunciado: '<p>Pide N y muestra en una sola línea los números primos desde 2 hasta N, separados por espacios. En la línea siguiente muestra cuántos son.</p>',
      pistas: ['Un número primo solo se divide exacto entre 1 y entre él mismo: tiene dos divisores.', 'El ciclo de afuera va por los números. El de adentro cuenta cuántos divisores tiene cada uno.', 'Reinicia <code>divisores = 0</code> al empezar cada número.'],
      inicial: 'n = int(input("Primos hasta: "))\n',
      solucion: 'n = int(input("Primos hasta: "))\ncantidad = 0\nfor numero in range(2, n + 1):\n    divisores = 0\n    for d in range(1, numero + 1):\n        if numero % d == 0:\n            divisores += 1\n    if divisores == 2:\n        print(numero, end=" ")\n        cantidad += 1\nprint()\nprint("Cantidad:", cantidad)',
      explicacion: 'Hay dos contadores: divisores vuelve a 0 con cada número, y cantidad sigue sumando hasta el final.',
      requiere: [{ patron: '\\b(for|while)\\b[\\s\\S]*\\b(for|while)\\b', mensaje: 'Usa dos ciclos, uno dentro del otro.' }],
      casos: [{ entradas: ['10'], salida: '2 3 5 7\nCantidad: 4' }, { entradas: ['2'], salida: '2\nCantidad: 1' }, { entradas: ['30'], salida: '2 3 5 7 11 13 17 19 23 29\nCantidad: 10' }],
    },
  ],
};
