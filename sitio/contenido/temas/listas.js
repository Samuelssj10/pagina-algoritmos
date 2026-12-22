export default {
  id: 'listas',
  titulo: 'Listas',
  resumen: 'Guardar muchos datos en una sola variable.',
  avanzado: true,
  teoria: [
    {
      titulo: 'Muchos datos en una sola variable',
      html: `<p>¿Y si tienes 30 notas? No vas a crear 30 variables. Una <b>lista</b> es como un casillero: un solo mueble con muchos puestos en fila.</p>
<p>Se escribe con corchetes <code>[ ]</code> y los datos separados por comas. Ojo con esto: los puestos se cuentan <b>desde 0</b>, no desde 1.</p>`,
      ejemplo: {
        codigo: `notas = [4.5, 3.0, 5.0]
print(notas[0])
print(notas[2])
print("Hay", len(notas), "notas")`,
        salida: `4.5
5.0
Hay 3 notas`,
        pasos: ['Guarda tres notas: en el puesto 0, en el 1 y en el 2.', 'Muestra la del puesto 0, que es la primera.', 'Muestra la del puesto 2, que es la última.', '<code>len</code> cuenta cuántas hay.'],
      },
    },
    {
      titulo: 'Agregar cosas a la lista',
      html: `<p>Es como la lista del mercado: empieza vacía y vas anotando. <code>append</code> quiere decir "agrega esto al final".</p>`,
      ejemplo: {
        codigo: `mercado = []
mercado.append("arroz")
mercado.append("leche")
print(mercado)`,
        salida: `['arroz', 'leche']`,
        pasos: ['Una lista vacía.', 'Anota arroz.', 'Anota leche, después del arroz.', 'Muestra la lista completa.'],
      },
    },
    {
      titulo: 'Pasar por todos, uno por uno',
      html: `<p>El <code>for</code> también sirve para recorrer una lista. No necesitas <code>range</code>: en cada vuelta, la variable vale el siguiente dato.</p>`,
      ejemplo: {
        codigo: `notas = [4.0, 2.0, 3.0]
suma = 0
for nota in notas:
    suma = suma + nota
print("Promedio:", suma / len(notas))`,
        salida: 'Promedio: 3.0',
        pasos: ['Tres notas.', 'La alcancía vacía.', '<code>nota</code> va a valer 4.0, después 2.0 y después 3.0.', 'Suma cada una.', 'Divide entre la cantidad de notas que haya.'],
      },
    },
    {
      titulo: 'Atajos que trae Python',
      html: `<table><tr><th>Escribes</th><th>Te dice</th></tr><tr><td><code>sum(notas)</code></td><td>Cuánto suman</td></tr><tr><td><code>max(notas)</code></td><td>Cuál es la más grande</td></tr><tr><td><code>min(notas)</code></td><td>Cuál es la más pequeña</td></tr><tr><td><code>5.0 in notas</code></td><td>Si está o no está</td></tr><tr><td><code>notas[-1]</code></td><td>La última</td></tr></table>
<p>Tú ya sabes hacer varias de estas cosas con un ciclo. Esto solo es más corto. Y para cambiar un dato, guarda otro en su puesto: <code>notas[0] = 4.0</code>.</p>`,
    },
  ],
  errores: [
    { titulo: 'Pedí un puesto que no existe', explicacion: 'Si hay 3 datos, los puestos son 0, 1 y 2. El 3 no existe. El último siempre es la cantidad menos 1.', mal: 'notas = [4, 3, 5]\nprint(notas[3])', bien: 'notas = [4, 3, 5]\nprint(notas[2])' },
    { titulo: 'Mi lista desapareció después del append', explicacion: 'append cambia la lista directamente, y no devuelve nada. Si escribes notas = …, estás guardando "nada" encima de tu lista.', mal: 'notas = [4, 3]\nnotas = notas.append(5)', bien: 'notas = [4, 3]\nnotas.append(5)' },
    { titulo: 'En la lista solo queda el último dato', explicacion: 'Creaste la lista adentro del ciclo, así que en cada vuelta empieza vacía. Créala antes.', mal: 'for i in range(3):\n    nombres = []\n    nombres.append(input("Nombre: "))', bien: 'nombres = []\nfor i in range(3):\n    nombres.append(input("Nombre: "))' },
  ],
  enCorto: ['Una lista guarda muchos datos en orden: <code>[4, 3, 5]</code>.', 'Los puestos se cuentan desde 0.', '<code>append</code> agrega al final. <code>for nota in notas</code> pasa por todos.'],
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
      explicacion: 'range empieza en el último puesto y va bajando de 1 en 1 hasta el puesto 0.',
      casos: [{ entradas: ['uno', 'dos', 'tres', 'fin'], salida: 'tres\ndos\nuno' }, { entradas: ['sol', 'fin'], salida: 'sol' }],
    },
    {
      id: 'listas-sin-repetir', titulo: 'Lista de invitados', dificultad: 4,
      enunciado: '<p>Lee 5 nombres. Si un nombre ya está en la lista, muestra <code>Repetido:</code> y el nombre, y no lo agregues. Al final muestra <code>Invitados:</code> y la cantidad.</p>',
      pistas: ['<code>nombre in invitados</code> responde si ya está.', 'Pregunta antes de agregar.'],
      inicial: 'invitados = []\n',
      solucion: 'invitados = []\nfor i in range(5):\n    nombre = input("Nombre: ")\n    if nombre in invitados:\n        print("Repetido:", nombre)\n    else:\n        invitados.append(nombre)\nprint("Invitados:", len(invitados))',
      explicacion: 'in busca en toda la lista por ti. Es lo mismo que hacías con una bandera, pero en una palabra.',
      casos: [{ entradas: ['Ana', 'Luis', 'Ana', 'Eva', 'Luis'], salida: 'Repetido: Ana\nRepetido: Luis\nInvitados: 3' }, { entradas: ['a', 'b', 'c', 'd', 'e'], salida: 'Invitados: 5' }],
    },
    {
      id: 'listas-podio', titulo: 'El segundo lugar', dificultad: 5,
      enunciado: '<p>Pide la cantidad de puntajes (2 o más) y luego los puntajes, todos diferentes. Muestra el primero y el segundo más altos sin usar <code>sort()</code> ni <code>sorted()</code>.</p>',
      pistas: ['Guarda dos valores: el primero y el segundo.', 'Compara los dos primeros puntajes para saber cuál empieza en cada lugar.', 'Si uno nuevo supera al primero, el que era primero pasa a ser segundo.'],
      inicial: 'cantidad = int(input("Cantidad: "))\npuntajes = []\n',
      solucion: 'cantidad = int(input("Cantidad: "))\npuntajes = []\nfor i in range(cantidad):\n    puntajes.append(int(input("Puntaje: ")))\n\nif puntajes[0] > puntajes[1]:\n    primero = puntajes[0]\n    segundo = puntajes[1]\nelse:\n    primero = puntajes[1]\n    segundo = puntajes[0]\n\nfor i in range(2, cantidad):\n    if puntajes[i] > primero:\n        segundo = primero\n        primero = puntajes[i]\n    elif puntajes[i] > segundo:\n        segundo = puntajes[i]\n\nprint("Primero:", primero)\nprint("Segundo:", segundo)',
      explicacion: 'Si llega uno mejor, el que iba primero baja a segundo. Fíjate en el orden: primero se baja el viejo y después se guarda el nuevo, o lo perderías.',
      requiere: [{ patron: '\\bsort(ed)?\\s*\\(', prohibido: true, mensaje: 'Resuélvelo sin sort() ni sorted().' }],
      casos: [{ entradas: ['4', '50', '90', '70', '80'], salida: 'Primero: 90\nSegundo: 80' }, { entradas: ['2', '10', '5'], salida: 'Primero: 10\nSegundo: 5' }, { entradas: ['3', '-5', '-9', '-1'], salida: 'Primero: -1\nSegundo: -5' }],
    },
  ],
};
