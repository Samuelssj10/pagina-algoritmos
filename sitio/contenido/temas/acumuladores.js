export default {
  id: 'acumuladores',
  titulo: 'Contar y sumar en un ciclo',
  resumen: 'Llevar cuentas mientras el ciclo da vueltas: contadores y acumuladores.',
  teoria: [
    {
      titulo: 'Contar: el portero de la fiesta',
      html: `<p>El portero tiene un aparatico y hace clic cada vez que entra alguien. Empieza en 0 y sube de uno en uno. Una variable que hace eso se llama <b>contador</b>.</p>`,
      ejemplo: {
        codigo: `pares = 0
for i in range(1, 11):
    if i % 2 == 0:
        pares = pares + 1
print("Hay", pares, "pares")`,
        salida: 'Hay 5 pares',
        pasos: ['El contador empieza en 0, <b>antes</b> del ciclo.', 'Recorre del 1 al 10.', '¿Es par?', 'Clic: suma 1 al contador.', 'Ya terminó el ciclo. Muestra cuántos contó.'],
      },
      despues: '<p>Existe un atajo: <code>pares += 1</code> hace lo mismo que <code>pares = pares + 1</code>. Usa el que te parezca más claro.</p>',
    },
    {
      titulo: 'Sumar: la alcancía',
      html: `<p>A la alcancía le echas monedas de distinto valor, y adentro se va juntando todo. Una variable que junta valores se llama <b>acumulador</b>.</p>`,
      ejemplo: {
        codigo: `suma = 0
for i in range(1, 4):
    nota = float(input(f"Nota {i}: "))
    suma = suma + nota
print("Suma:", suma)
print("Promedio:", suma / 3)`,
        entradas: ['4', '3', '5'],
        salida: `Nota 1: 4
Nota 2: 3
Nota 3: 5
Suma: 12.0
Promedio: 4.0`,
        pasos: ['La alcancía empieza vacía.', 'Va a dar 3 vueltas.', 'Pide una nota.', 'La echa en la alcancía: lo que había más la nota nueva.', 'Al final muestra todo lo que juntó.', 'Divide entre 3 para sacar el promedio.'],
      },
    },
    {
      titulo: '¿Empieza en 0 o en 1?',
      html: `<p>Si vas a <b>sumar</b>, empieza en 0. Si vas a <b>multiplicar</b>, empieza en 1. ¿Por qué? Porque todo número multiplicado por 0 da 0, y te quedarías siempre en 0.</p>`,
      ejemplo: {
        codigo: `resultado = 1
for i in range(1, 5):
    resultado = resultado * i
print("1 x 2 x 3 x 4 =", resultado)`,
        salida: '1 x 2 x 3 x 4 = 24',
        pasos: ['Va a multiplicar, así que empieza en 1.', 'Recorre 1, 2, 3 y 4.', 'Va multiplicando: 1, 2, 6, 24.', 'Muestra el resultado.'],
      },
    },
    {
      titulo: 'Parar cuando escriban 0',
      html: `<p>En una tienda no sabes cuántas ventas habrá. Entonces te pones de acuerdo con la persona: "cuando termines, escribe 0". Ese 0 es la señal de parar.</p>`,
      ejemplo: {
        codigo: `total = 0
venta = int(input("Venta (0 para terminar): "))
while venta != 0:
    total = total + venta
    venta = int(input("Venta (0 para terminar): "))
print("Total:", total)`,
        entradas: ['15000', '8000', '0'],
        salida: `Venta (0 para terminar): 15000
Venta (0 para terminar): 8000
Venta (0 para terminar): 0
Total: 23000`,
        pasos: ['La alcancía empieza en 0.', 'Pide la primera venta.', 'Mientras no escriban 0, sigue.', 'Suma la venta.', 'Pide la siguiente y vuelve a la línea 3.', 'Cuando llega el 0 sale del ciclo y muestra el total.'],
      },
    },
    {
      titulo: 'Encontrar el más grande',
      html: `<p>¿Cómo encuentras a la persona más alta de una fila? Miras a la primera y dices "por ahora, es esta". Vas pasando, y si ves a alguien más alto, cambias de opinión. Al final te queda la más alta.</p>`,
      ejemplo: {
        codigo: `mayor = int(input("Número: "))
for i in range(2):
    n = int(input("Número: "))
    if n > mayor:
        mayor = n
print("El más grande es", mayor)`,
        entradas: ['4', '9', '6'],
        salida: `Número: 4
Número: 9
Número: 6
El más grande es 9`,
        pasos: ['El primero es el más grande "por ahora".', 'Faltan 2 números.', 'Pide uno.', '¿Le gana al que tengo guardado?', 'Si le gana, lo cambia.', 'Muestra con cuál se quedó.'],
      },
    },
  ],
  errores: [
    { titulo: 'La suma me da solo el último número', explicacion: 'Pusiste suma = 0 adentro del ciclo, así que en cada vuelta vacías la alcancía. Va antes del ciclo.', mal: 'for i in range(5):\n    suma = 0\n    suma = suma + float(input("Nota: "))', bien: 'suma = 0\nfor i in range(5):\n    suma = suma + float(input("Nota: "))' },
    { titulo: 'Multiplico y siempre da 0', explicacion: 'Empezaste en 0, y cualquier cosa por 0 da 0. Para multiplicar, empieza en 1.', mal: 'resultado = 0\nfor i in range(1, 6):\n    resultado = resultado * i', bien: 'resultado = 1\nfor i in range(1, 6):\n    resultado = resultado * i' },
    { titulo: 'Me muestra el total muchas veces', explicacion: 'El print quedó adentro del ciclo. Quítale los espacios del comienzo para que se haga una sola vez, al final.', mal: 'suma = 0\nfor i in range(1, 6):\n    suma = suma + i\n    print("Total:", suma)', bien: 'suma = 0\nfor i in range(1, 6):\n    suma = suma + i\nprint("Total:", suma)' },
  ],
  enCorto: ['Contador: suma de uno en uno. Acumulador: va juntando valores.', 'Se crean <b>antes</b> del ciclo y se muestran <b>después</b>.', 'Para sumar empieza en 0. Para multiplicar empieza en 1.'],
  ejercicios: [
    {
      id: 'acumuladores-suma', titulo: 'Sumar del 1 al N', dificultad: 1,
      enunciado: '<p>Pide N y muestra la suma de todos los números del 1 al N.</p>',
      pistas: ['Crea <code>suma = 0</code> antes del ciclo.', 'En cada vuelta: <code>suma += i</code>.'],
      inicial: 'n = int(input("N: "))\n',
      solucion: 'n = int(input("N: "))\nsuma = 0\nfor i in range(1, n + 1):\n    suma += i\nprint("Suma:", suma)',
      explicacion: 'El print va afuera del ciclo, sin espacios al comienzo, para que salga solo el resultado final.',
      requiere: [{ patron: '\\b(for|while)\\b', mensaje: 'Usa un ciclo.' }],
      casos: [{ entradas: ['5'], salida: 'Suma: 15' }, { entradas: ['100'], salida: 'Suma: 5050' }],
    },
    {
      id: 'acumuladores-factorial', titulo: 'Factorial', dificultad: 2,
      enunciado: '<p>El factorial de 5 es 1 × 2 × 3 × 4 × 5 = 120. Pide N y muestra su factorial.</p>',
      pistas: ['Es como la suma, pero multiplicando: <code>*=</code>.', '¿Con qué valor debe empezar un producto?'],
      inicial: 'n = int(input("N: "))\n',
      solucion: 'n = int(input("N: "))\nfactorial = 1\nfor i in range(1, n + 1):\n    factorial *= i\nprint("Factorial:", factorial)',
      explicacion: 'Empieza en 1 porque multiplicar por 1 no cambia nada. Así, el factorial de 0 también queda bien: 1.',
      requiere: [{ patron: '\\b(for|while)\\b', mensaje: 'Usa un ciclo.' }],
      casos: [{ entradas: ['5'], salida: 'Factorial: 120' }, { entradas: ['1'], salida: 'Factorial: 1' }, { entradas: ['0'], salida: 'Factorial: 1' }],
    },
    {
      id: 'acumuladores-ventas', titulo: 'Ventas del día', dificultad: 3,
      enunciado: '<p>Pide el valor de cada venta hasta que escriban 0. Muestra el total vendido y la cantidad de ventas. El 0 no cuenta como venta.</p>',
      pistas: ['No sabes cuántas ventas habrá: usa <code>while</code>.', 'Necesitas dos cajas: una alcancía para el total y un contador para las ventas.', 'Pide una venta antes del ciclo y la siguiente al final de cada vuelta.'],
      inicial: 'total = 0\ncantidad = 0\n',
      solucion: 'total = 0\ncantidad = 0\nventa = float(input("Venta (0 para terminar): "))\nwhile venta != 0:\n    total += venta\n    cantidad += 1\n    venta = float(input("Venta (0 para terminar): "))\nprint("Total:", total)\nprint("Ventas:", cantidad)',
      explicacion: 'Cuando llega el 0, el while para antes de sumar y de contar. Por eso el 0 no aparece como una venta.',
      requiere: [{ patron: '\\bwhile\\b', mensaje: 'Usa un ciclo while.' }],
      casos: [{ entradas: ['15000', '32000', '8500', '0'], salida: 'Total: 55500.0\nVentas: 3' }, { entradas: ['0'], salida: 'Total: 0\nVentas: 0' }],
    },
    {
      id: 'acumuladores-ficha', titulo: 'Estadísticas del grupo', dificultad: 4,
      enunciado: '<p>Pide la cantidad de aprendices y luego la nota de cada uno. Muestra cuántos aprobaron (3.0 o más), cuántos reprobaron, el promedio redondeado a 2 decimales y la nota más alta.</p>',
      pistas: ['Necesitas cuatro cajas: aprobados, reprobados, suma y la nota más alta.', 'Las notas nunca son negativas, así que el mayor puede empezar en 0.', 'El promedio se calcula después del ciclo: <code>round(suma / cantidad, 2)</code>.'],
      inicial: 'cantidad = int(input("Cantidad de aprendices: "))\n',
      solucion: 'cantidad = int(input("Cantidad de aprendices: "))\naprobados = 0\nreprobados = 0\nsuma = 0\nmayor = 0\nfor i in range(1, cantidad + 1):\n    nota = float(input(f"Nota {i}: "))\n    suma += nota\n    if nota >= 3:\n        aprobados += 1\n    else:\n        reprobados += 1\n    if nota > mayor:\n        mayor = nota\nprint("Aprobados:", aprobados)\nprint("Reprobados:", reprobados)\nprint("Promedio:", round(suma / cantidad, 2))\nprint("Más alta:", mayor)',
      explicacion: 'Un solo ciclo resuelve las cuatro preguntas. Contar y buscar el mayor son decisiones independientes, por eso son dos if separados.',
      requiere: [{ patron: '\\b(for|while)\\b', mensaje: 'Usa un ciclo.' }],
      casos: [{ entradas: ['4', '3.5', '2.5', '4.6', '3.0'], salida: 'Aprobados: 3\nReprobados: 1\nPromedio: 3.4\nMás alta: 4.6' }, { entradas: ['2', '1.0', '2.0'], salida: 'Aprobados: 0\nReprobados: 2\nPromedio: 1.5\nMás alta: 2.0' }],
    },
    {
      id: 'acumuladores-ahorro', titulo: 'La meta de ahorro', dificultad: 5,
      enunciado: '<p>Alguien ahorra cada mes 10000 más que el mes anterior. Pide el ahorro del primer mes y la meta. Muestra en cuántos meses alcanza la meta y cuánto tendrá en ese momento.</p>',
      pistas: ['No sabes cuántos meses son: <code>while total &lt; meta</code>.', 'Usa tres variables: total, meses y el ahorro del mes.', 'En cada vuelta: suma el ahorro, cuenta el mes y aumenta el ahorro en 10000.'],
      inicial: 'ahorro = int(input("Ahorro del primer mes: "))\nmeta = int(input("Meta: "))\n',
      solucion: 'ahorro = int(input("Ahorro del primer mes: "))\nmeta = int(input("Meta: "))\ntotal = 0\nmeses = 0\nwhile total < meta:\n    total += ahorro\n    meses += 1\n    ahorro += 10000\nprint("Meses:", meses)\nprint("Total:", total)',
      explicacion: 'Con 20000 y meta de 100000: 20000, 50000, 90000 y 140000. Se alcanza en el cuarto mes.',
      requiere: [{ patron: '\\bwhile\\b', mensaje: 'Usa un ciclo while.' }],
      casos: [{ entradas: ['20000', '100000'], salida: 'Meses: 4\nTotal: 140000' }, { entradas: ['50000', '50000'], salida: 'Meses: 1\nTotal: 50000' }, { entradas: ['10000', '60000'], salida: 'Meses: 3\nTotal: 60000' }],
    },
  ],
};
