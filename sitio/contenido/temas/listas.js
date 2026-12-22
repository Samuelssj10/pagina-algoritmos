export default {
  id: 'listas',
  titulo: 'Listas',
  resumen: 'Guardar muchos datos en una sola variable.',
  avanzado: true,
  teoria: [
    {
      titulo: 'Un casillero numerado',
      html: `<p>Hasta ahora, para guardar cinco notas necesitabas cinco variables. Una <b>lista</b> es un casillero: un solo nombre y muchos espacios numerados. La numeración empieza en <b>0</b>.</p>`,
      ejemplo: { codigo: `notas = [4.5, 3.0, 5.0]
print(notas[0])
print(notas[2])
print("Hay", len(notas), "notas")` },
      despues: '<p>La última posición es siempre <code>len(lista) - 1</code>. También puedes escribir <code>notas[-1]</code>.</p>',
    },
    {
      titulo: 'Agregar y cambiar',
      html: `<p><code>append()</code> agrega al final. Para cambiar un espacio, asígnale un valor nuevo. Una lista vacía se crea con <code>[]</code>.</p>`,
      ejemplo: { codigo: `compras = []
compras.append("arroz")
compras.append("leche")
compras[0] = "pasta"
print(compras)` },
    },
    {
      titulo: 'Recorrer una lista',
      html: `<p>El <code>for</code> puede tomar los elementos directamente, sin <code>range()</code>. En cada vuelta la variable vale el siguiente elemento.</p>`,
      ejemplo: { codigo: `notas = [4.5, 2.0, 3.5]
suma = 0
for nota in notas:
    suma += nota
print("Promedio:", round(suma / len(notas), 2))` },
    },
    {
      titulo: 'Preguntas rápidas',
      html: `<table><tr><th>Escribes</th><th>Obtienes</th></tr><tr><td><code>sum(notas)</code></td><td>La suma</td></tr><tr><td><code>max(notas)</code> y <code>min(notas)</code></td><td>El mayor y el menor</td></tr><tr><td><code>5.0 in notas</code></td><td>True si está</td></tr><tr><td><code>sorted(notas)</code></td><td>Una copia ordenada</td></tr></table>
<p>Ya sabes hacer casi todo eso con acumuladores. Ahora entiendes qué hacen por dentro.</p>`,
    },
  ],
  errores: [
    { titulo: 'Pedir una posición que no existe', explicacion: 'Una lista de 3 elementos tiene las posiciones 0, 1 y 2.', mal: 'notas = [4, 3, 5]\nprint(notas[3])', bien: 'notas = [4, 3, 5]\nprint(notas[2])' },
    { titulo: 'Guardar el resultado de append()', explicacion: 'append() modifica la lista y no devuelve nada. Al asignarlo, la variable queda en None.', mal: 'notas = notas.append(5)', bien: 'notas.append(5)' },
    { titulo: 'Crear la lista dentro del ciclo', explicacion: 'Se vacía en cada vuelta y solo queda el último dato. Es el mismo error de los acumuladores.', mal: 'for i in range(3):\n    notas = []\n    notas.append(i)', bien: 'notas = []\nfor i in range(3):\n    notas.append(i)' },
  ],
  ejercicios: [
    {
      id: 'listas-extremos', titulo: 'El primero y el último', dificultad: 2,
      enunciado: '<p>Lee 4 nombres, guárdalos en una lista y muestra el primero y el último.</p>',
      pistas: ['Empieza con <code>nombres = []</code> y usa <code>append()</code> en un ciclo.', 'El primero está en la posición 0 y el último en la 3 o en la -1.'],
      inicial: 'nombres = []\n',
      solucion: 'nombres = []\nfor i in range(4):\n    nombres.append(input("Nombre: "))\nprint("Primero:", nombres[0])\nprint("Último:", nombres[-1])',
      explicacion: 'La lista conserva el orden en que se agregaron los datos.',
      requiere: [{ patron: '\\.append\\s*\\(|\\[\\s*input', mensaje: 'Guarda los nombres en una lista.' }],
      casos: [{ entradas: ['Ana', 'Luis', 'Marta', 'Juan'], salida: 'Primero: Ana\nÚltimo: Juan' }, { entradas: ['Eva', 'Sara', 'Leo', 'Iván'], salida: 'Primero: Eva\nÚltimo: Iván' }],
    },
    {
      id: 'listas-superan', titulo: 'Por encima del promedio', dificultad: 3,
      enunciado: '<p>Pide la cantidad de notas y luego las notas. Muestra el promedio y cuántas notas lo superan.</p>',
      pistas: ['¿Por qué ahora sí necesitas una lista? Porque el promedio solo se conoce al final.', 'Usa un ciclo para leer y otro para contar.'],
      inicial: 'cantidad = int(input("Cantidad: "))\nnotas = []\n',
      solucion: 'cantidad = int(input("Cantidad: "))\nnotas = []\nfor i in range(cantidad):\n    notas.append(float(input("Nota: ")))\npromedio = sum(notas) / len(notas)\nsuperan = 0\nfor nota in notas:\n    if nota > promedio:\n        superan += 1\nprint("Promedio:", promedio)\nprint("Superan:", superan)',
      explicacion: 'Sin la lista habría que pedir las notas dos veces: una para el promedio y otra para comparar.',
      casos: [{ entradas: ['4', '2', '3', '4', '5'], salida: 'Promedio: 3.5\nSuperan: 2' }, { entradas: ['2', '3', '3'], salida: 'Promedio: 3.0\nSuperan: 0' }],
    },
    {
      id: 'listas-reves', titulo: 'En orden inverso', dificultad: 3,
      enunciado: '<p>Lee palabras hasta que escriban <code>fin</code>. Luego muéstralas de la última a la primera, una por línea. <code>fin</code> no se incluye.</p>',
      pistas: ['Lee con <code>while</code> y guarda con <code>append()</code>.', 'Recorre las posiciones hacia atrás: <code>range(len(palabras) - 1, -1, -1)</code>.', 'También puedes usar <code>reversed(palabras)</code>.'],
      inicial: 'palabras = []\n',
      solucion: 'palabras = []\npalabra = input("Palabra: ")\nwhile palabra != "fin":\n    palabras.append(palabra)\n    palabra = input("Palabra: ")\nfor i in range(len(palabras) - 1, -1, -1):\n    print(palabras[i])',
      explicacion: 'range() empieza en la última posición y termina antes de -1, es decir, en 0.',
      casos: [{ entradas: ['uno', 'dos', 'tres', 'fin'], salida: 'tres\ndos\nuno' }, { entradas: ['sol', 'fin'], salida: 'sol' }],
    },
    {
      id: 'listas-sin-repetir', titulo: 'Lista de invitados', dificultad: 4,
      enunciado: '<p>Lee 5 nombres. Si un nombre ya está en la lista, muestra <code>Repetido:</code> y el nombre, y no lo agregues. Al final muestra <code>Invitados:</code> y la cantidad.</p>',
      pistas: ['<code>nombre in invitados</code> responde si ya está.', 'Pregunta antes de agregar.'],
      inicial: 'invitados = []\n',
      solucion: 'invitados = []\nfor i in range(5):\n    nombre = input("Nombre: ")\n    if nombre in invitados:\n        print("Repetido:", nombre)\n    else:\n        invitados.append(nombre)\nprint("Invitados:", len(invitados))',
      explicacion: 'in recorre la lista por ti. Es la misma búsqueda con bandera que ya aprendiste, en una palabra.',
      casos: [{ entradas: ['Ana', 'Luis', 'Ana', 'Eva', 'Luis'], salida: 'Repetido: Ana\nRepetido: Luis\nInvitados: 3' }, { entradas: ['a', 'b', 'c', 'd', 'e'], salida: 'Invitados: 5' }],
    },
    {
      id: 'listas-podio', titulo: 'El segundo lugar', dificultad: 5,
      enunciado: '<p>Pide la cantidad de puntajes (2 o más) y luego los puntajes, todos diferentes. Muestra el primero y el segundo más altos sin usar <code>sort()</code> ni <code>sorted()</code>.</p>',
      pistas: ['Guarda dos valores: el primero y el segundo.', 'Compara los dos primeros puntajes para saber cuál empieza en cada lugar.', 'Si uno nuevo supera al primero, el que era primero pasa a ser segundo.'],
      inicial: 'cantidad = int(input("Cantidad: "))\npuntajes = []\n',
      solucion: 'cantidad = int(input("Cantidad: "))\npuntajes = []\nfor i in range(cantidad):\n    puntajes.append(int(input("Puntaje: ")))\n\nif puntajes[0] > puntajes[1]:\n    primero = puntajes[0]\n    segundo = puntajes[1]\nelse:\n    primero = puntajes[1]\n    segundo = puntajes[0]\n\nfor i in range(2, cantidad):\n    if puntajes[i] > primero:\n        segundo = primero\n        primero = puntajes[i]\n    elif puntajes[i] > segundo:\n        segundo = puntajes[i]\n\nprint("Primero:", primero)\nprint("Segundo:", segundo)',
      explicacion: 'Un puntaje nuevo puede quedar primero, segundo o en ninguno. El orden de las dos asignaciones importa: primero se baja al anterior y luego se guarda el nuevo.',
      requiere: [{ patron: '\\bsort(ed)?\\s*\\(', prohibido: true, mensaje: 'Resuélvelo sin sort() ni sorted().' }],
      casos: [{ entradas: ['4', '50', '90', '70', '80'], salida: 'Primero: 90\nSegundo: 80' }, { entradas: ['2', '10', '5'], salida: 'Primero: 10\nSegundo: 5' }, { entradas: ['3', '-5', '-9', '-1'], salida: 'Primero: -1\nSegundo: -5' }],
    },
  ],
};
