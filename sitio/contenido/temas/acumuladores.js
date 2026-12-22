export default {
  id: 'acumuladores',
  titulo: 'Acumuladores y contadores',
  resumen: 'Sumar, contar y encontrar el mayor mientras un ciclo avanza.',
  teoria: [
    {
      titulo: 'Contador: ¿cuántos?',
      html: `<p>Un <b>contador</b> aumenta de uno en uno, como el portero que hace clic cada vez que alguien entra. Empieza en 0, antes del ciclo.</p>`,
      ejemplo: { codigo: `pares = 0
for i in range(1, 11):
    if i % 2 == 0:
        pares += 1
print("Hay", pares, "pares")` },
      despues: '<p><code>pares += 1</code> es la forma corta de <code>pares = pares + 1</code>.</p>',
    },
    {
      titulo: 'Acumulador: ¿cuánto en total?',
      html: `<p>Un <b>acumulador</b> suma valores que cambian, como una alcancía: cada moneda es distinta y el total crece.</p>`,
      ejemplo: { codigo: `suma = 0
for i in range(1, 4):
    nota = float(input(f"Nota {i}: "))
    suma += nota
print("Suma:", suma)
print("Promedio:", round(suma / 3, 2))`, entradas: ['4', '3.5', '4.5'] },
    },
    {
      titulo: 'Con qué valor empezar',
      html: `<p>Las sumas empiezan en <b>0</b> y los productos en <b>1</b>. Si un producto empezara en 0, el resultado siempre sería 0.</p>`,
      ejemplo: { codigo: `n = 5
suma = 0
factorial = 1
for i in range(1, n + 1):
    suma += i
    factorial *= i
print("Suma:", suma)
print("Factorial:", factorial)` },
    },
    {
      titulo: 'Terminar con un valor especial',
      html: `<p>Cuando no sabes cuántos datos habrá, usa un valor que signifique "ya terminé", como 0. Se llama <b>centinela</b>.</p>`,
      ejemplo: { codigo: `total = 0
cantidad = 0
venta = float(input("Venta (0 para terminar): "))
while venta != 0:
    total += venta
    cantidad += 1
    venta = float(input("Venta (0 para terminar): "))
print("Total:", total)
print("Ventas:", cantidad)`, entradas: ['15000', '8500', '0'] },
    },
    {
      titulo: 'Guardar el mayor',
      html: `<p>Imagina que buscas a la persona más alta de una fila. Recuerdas a la más alta <b>hasta ahora</b> y la cambias cuando aparece otra que la supera. El primer dato es el mejor punto de partida.</p>`,
      ejemplo: { codigo: `mayor = float(input("Nota 1: "))
for i in range(2, 4):
    nota = float(input(f"Nota {i}: "))
    if nota > mayor:
        mayor = nota
print("Más alta:", mayor)`, entradas: ['3', '4.8', '4'] },
    },
  ],
  errores: [
    { titulo: 'Reiniciar dentro del ciclo', explicacion: 'suma vuelve a 0 en cada vuelta, así que al final solo queda la última nota.', mal: 'for i in range(5):\n    suma = 0\n    suma += float(input("Nota: "))', bien: 'suma = 0\nfor i in range(5):\n    suma += float(input("Nota: "))' },
    { titulo: 'Empezar un producto en 0', explicacion: 'Cualquier número por 0 es 0.', mal: 'factorial = 0\nfor i in range(1, 6):\n    factorial *= i', bien: 'factorial = 1\nfor i in range(1, 6):\n    factorial *= i' },
    { titulo: 'Dividir entre cero al promediar', explicacion: 'Si no se registró ningún dato, cantidad vale 0 y la división falla.', mal: 'print("Promedio:", total / cantidad)', bien: 'if cantidad > 0:\n    print("Promedio:", total / cantidad)\nelse:\n    print("No hay datos")' },
  ],
  ejercicios: [
    {
      id: 'acumuladores-suma', titulo: 'Sumar del 1 al N', dificultad: 1,
      enunciado: '<p>Pide N y muestra la suma de todos los números del 1 al N.</p>',
      pistas: ['Crea <code>suma = 0</code> antes del ciclo.', 'En cada vuelta: <code>suma += i</code>.'],
      inicial: 'n = int(input("N: "))\n',
      solucion: 'n = int(input("N: "))\nsuma = 0\nfor i in range(1, n + 1):\n    suma += i\nprint("Suma:", suma)',
      explicacion: 'El print() va sin sangría, para mostrar solo el resultado final y no el de cada vuelta.',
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
      pistas: ['No sabes cuántas ventas habrá: usa <code>while</code>.', 'Necesitas un acumulador y un contador.', 'Pide una venta antes del ciclo y la siguiente al final de cada vuelta.'],
      inicial: 'total = 0\ncantidad = 0\n',
      solucion: 'total = 0\ncantidad = 0\nventa = float(input("Venta (0 para terminar): "))\nwhile venta != 0:\n    total += venta\n    cantidad += 1\n    venta = float(input("Venta (0 para terminar): "))\nprint("Total:", total)\nprint("Ventas:", cantidad)',
      explicacion: 'Cuando llega el 0, la condición es falsa antes de sumar o contar, así que el centinela no altera los resultados.',
      requiere: [{ patron: '\\bwhile\\b', mensaje: 'Usa un ciclo while.' }],
      casos: [{ entradas: ['15000', '32000', '8500', '0'], salida: 'Total: 55500.0\nVentas: 3' }, { entradas: ['0'], salida: 'Total: 0\nVentas: 0' }],
    },
    {
      id: 'acumuladores-ficha', titulo: 'Estadísticas del grupo', dificultad: 4,
      enunciado: '<p>Pide la cantidad de aprendices y luego la nota de cada uno. Muestra cuántos aprobaron (3.0 o más), cuántos reprobaron, el promedio redondeado a 2 decimales y la nota más alta.</p>',
      pistas: ['Son dos contadores, un acumulador y un mayor.', 'Las notas nunca son negativas, así que el mayor puede empezar en 0.', 'El promedio se calcula después del ciclo: <code>round(suma / cantidad, 2)</code>.'],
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
