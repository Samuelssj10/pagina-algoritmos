export default {
  id: 'break-banderas',
  titulo: 'Parar antes y recordar',
  resumen: 'Salir de un ciclo con break, saltar una vuelta y usar banderas.',
  teoria: [
    {
      titulo: 'break: ya encontré, paro de buscar',
      html: `<p>Buscas las llaves en 5 cajones y aparecen en el segundo. ¿Abres los otros tres? No. <code>break</code> hace eso: <b>sale del ciclo de una vez</b>, aunque falten vueltas.</p>`,
      ejemplo: {
        codigo: `for cajon in range(1, 6):
    print("Abro el cajón", cajon)
    if cajon == 2:
        print("¡Aquí están!")
        break
print("Dejo de buscar")`,
        salida: `Abro el cajón 1
Abro el cajón 2
¡Aquí están!
Dejo de buscar`,
        pasos: ['Piensa abrir 5 cajones.', 'Dice cuál abre.', '¿Es el cajón de las llaves?', 'Avisa que las encontró.', 'Sale del ciclo. Los cajones 3, 4 y 5 ya no se abren.', 'Sigue con lo que hay después del ciclo.'],
      },
    },
    {
      titulo: 'La bandera: acordarse de si pasó algo',
      html: `<p>Piensa en la banderita de un buzón. Empieza abajo. Si llega una carta, la levantas. Más tarde miras la banderita y sabes si llegó algo.</p>
<p>En un programa, la <b>bandera</b> es una variable que empieza en <code>False</code> (no ha pasado) y cambia a <code>True</code> (sí pasó). La miras <b>después</b> del ciclo.</p>`,
      ejemplo: {
        codigo: `gano = False
for intento in range(3):
    numero = int(input("Adivina el número: "))
    if numero == 7:
        gano = True
        break
if gano:
    print("¡Ganaste!")
else:
    print("Perdiste. Era el 7")`,
        entradas: ['5', '7'],
        salida: `Adivina el número: 5
Adivina el número: 7
¡Ganaste!`,
        pasos: ['La bandera empieza abajo: todavía no gana.', 'Da máximo 3 intentos.', 'Pide un número.', '¿Adivinó?', 'Levanta la bandera.', 'Ya no hacen falta más intentos.', 'Mira la bandera. <code>if gano:</code> se lee "si ganó".', 'Está arriba: ganó.', 'Si se quedó abajo…', '…es porque nunca adivinó.'],
      },
    },
    {
      titulo: 'continue: esta no, la siguiente',
      html: `<p>Vas oyendo música y sale una canción que no te gusta. No apagas todo: pasas a la siguiente. <code>continue</code> se salta <b>solo esa vuelta</b> y sigue con la próxima.</p>`,
      ejemplo: {
        codigo: `for cancion in range(1, 5):
    if cancion == 3:
        continue
    print("Suena la canción", cancion)`,
        salida: `Suena la canción 1
Suena la canción 2
Suena la canción 4`,
        pasos: ['Hay 4 canciones.', '¿Es la tercera?', 'Se la salta y pasa a la cuarta.', 'Las demás sí suenan.'],
      },
    },
    {
      titulo: 'Repetir "para siempre" y salir con break',
      html: `<p><code>while True:</code> significa "repite siempre". Suena peligroso, pero sirve si adentro hay un <code>break</code> que lo detenga. La ventaja es que haces la pregunta en un solo lugar.</p>`,
      ejemplo: {
        codigo: `while True:
    edad = int(input("Edad: "))
    if edad > 0:
        break
    print("Escribe una edad de verdad")
print("Guardé:", edad)`,
        entradas: ['-4', '20'],
        salida: `Edad: -4
Escribe una edad de verdad
Edad: 20
Guardé: 20`,
        pasos: ['Repite sin parar…', 'Pide la edad.', '¿Está bien?', '…hasta que la edad esté bien. Ahí sale.', 'Si llega aquí es porque estaba mal. Avisa y vuelve a pedirla.', 'Ya salió del ciclo.'],
      },
    },
  ],
  errores: [
    { titulo: 'Dice "No está" un montón de veces', explicacion: 'Con el primer número todavía no puedes decir "no está", porque faltan otros. Usa una bandera y responde al final.', mal: 'for i in range(3):\n    n = int(input("Número: "))\n    if n == 7:\n        print("Está")\n    else:\n        print("No está")', bien: 'esta = False\nfor i in range(3):\n    n = int(input("Número: "))\n    if n == 7:\n        esta = True\nif esta:\n    print("Está")\nelse:\n    print("No está")' },
    { titulo: 'Mi ciclo solo da una vuelta', explicacion: 'El break está a la altura del if, no adentro. Entonces se sale siempre en la primera vuelta. Dale 4 espacios más.', mal: 'for i in range(5):\n    if i == 3:\n        print("Encontrado")\n    break', bien: 'for i in range(5):\n    if i == 3:\n        print("Encontrado")\n        break' },
    { titulo: 'Volví a bajar la bandera', explicacion: 'Si apareció el 7 y después llega un 2, el else la baja y se te olvida que sí estaba. La bandera se levanta y se deja arriba.', mal: 'esta = False\nfor i in range(3):\n    n = int(input("Número: "))\n    if n == 7:\n        esta = True\n    else:\n        esta = False', bien: 'esta = False\nfor i in range(3):\n    n = int(input("Número: "))\n    if n == 7:\n        esta = True' },
  ],
  enCorto: ['<code>break</code> sale del ciclo. <code>continue</code> se salta solo esa vuelta.', 'Una bandera recuerda si algo pasó: empieza en <code>False</code> y cambia a <code>True</code>.', 'La bandera se mira después del ciclo, no adentro.'],
  ejercicios: [
    {
      id: 'banderas-divisor', titulo: 'El primer divisor', dificultad: 2,
      enunciado: '<p>Pide un número mayor que 1 y muestra su divisor más pequeño sin contar el 1. Detén la búsqueda cuando lo encuentres.</p>',
      pistas: ['Recorre desde 2 hasta el número.', 'Al encontrar el primero, muéstralo y usa <code>break</code>.'],
      inicial: 'n = int(input("Número: "))\n',
      solucion: 'n = int(input("Número: "))\nfor i in range(2, n + 1):\n    if n % i == 0:\n        print("Divisor:", i)\n        break',
      explicacion: 'Sin break se mostrarían todos los divisores. Como se recorre de menor a mayor, el primero que aparece es el más pequeño.',
      requiere: [{ patron: '\\bbreak\\b', mensaje: 'Detén el ciclo con break.' }],
      casos: [{ entradas: ['15'], salida: 'Divisor: 3' }, { entradas: ['12'], salida: 'Divisor: 2' }, { entradas: ['13'], salida: 'Divisor: 13' }],
    },
    {
      id: 'banderas-negativos', titulo: '¿Hubo algún negativo?', dificultad: 2,
      enunciado: '<p>Pide 4 números. Al final muestra <code>Hubo negativos</code> si al menos uno era menor que 0, o <code>Todos positivos o cero</code> si no. Lee siempre los 4.</p>',
      pistas: ['Crea la bandera en <code>False</code> antes del ciclo.', 'Levántala cuando veas un negativo y no la bajes nunca.', 'Muestra el resultado después del ciclo.'],
      inicial: 'hubo = False\n',
      solucion: 'hubo = False\nfor i in range(4):\n    n = int(input("Número: "))\n    if n < 0:\n        hubo = True\nif hubo:\n    print("Hubo negativos")\nelse:\n    print("Todos positivos o cero")',
      explicacion: 'La bandera se levanta y se deja arriba. Si la bajaras con cada número positivo, se te olvidaría que ya hubo un negativo.',
      requiere: [{ patron: '\\b(for|while)\\b', mensaje: 'Usa un ciclo.' }],
      casos: [{ entradas: ['3', '-1', '5', '2'], salida: 'Hubo negativos' }, { entradas: ['0', '1', '2', '3'], salida: 'Todos positivos o cero' }, { entradas: ['1', '2', '3', '-9'], salida: 'Hubo negativos' }],
    },
    {
      id: 'banderas-tres-intentos', titulo: 'Tres intentos', dificultad: 3,
      enunciado: '<p>La clave es <code>python</code>. Da máximo 3 intentos. Por cada error muestra <code>Incorrecta</code>. Al acertar muestra <code>Acceso permitido</code> y no pidas más. Si se acaban los intentos, muestra <code>Cuenta bloqueada</code>.</p>',
      pistas: ['Sabes el máximo de vueltas: <code>for</code> con <code>range(3)</code>.', 'Al acertar, levanta una bandera y usa <code>break</code>.', 'Después del ciclo, la bandera dice cuál mensaje final mostrar.'],
      inicial: 'acceso = False\n',
      solucion: 'acceso = False\nfor intento in range(3):\n    clave = input("Clave: ")\n    if clave == "python":\n        acceso = True\n        break\n    print("Incorrecta")\nif acceso:\n    print("Acceso permitido")\nelse:\n    print("Cuenta bloqueada")',
      explicacion: 'El ciclo puede terminar por dos razones: acertó o se agotaron los intentos. La bandera te dice cuál de las dos fue.',
      requiere: [{ patron: '\\b(for|while)\\b', mensaje: 'Usa un ciclo.' }],
      casos: [{ entradas: ['hola', 'python'], salida: 'Incorrecta\nAcceso permitido' }, { entradas: ['a', 'b', 'c'], salida: 'Incorrecta\nIncorrecta\nIncorrecta\nCuenta bloqueada' }, { entradas: ['python'], salida: 'Acceso permitido' }],
    },
    {
      id: 'banderas-primo', titulo: '¿Es primo?', dificultad: 4,
      enunciado: '<p>Un número primo es mayor que 1 y solo se divide exactamente entre 1 y él mismo. Pide un número y muestra <code>Es primo</code> o <code>No es primo</code>.</p>',
      pistas: ['Supón que es primo y busca una prueba de lo contrario.', 'Busca divisores desde 2 hasta uno antes del número: <code>range(2, n)</code>.', 'El 1 y el 0 no son primos. Puedes empezar con <code>primo = n &gt; 1</code>.'],
      inicial: 'n = int(input("Número: "))\n',
      solucion: 'n = int(input("Número: "))\nprimo = n > 1\nfor i in range(2, n):\n    if n % i == 0:\n        primo = False\n        break\nif primo:\n    print("Es primo")\nelse:\n    print("No es primo")',
      explicacion: 'Con un solo número que lo divida ya sabes que no es primo, y no hace falta seguir buscando. Por eso el break.',
      requiere: [{ patron: '\\b(for|while)\\b', mensaje: 'Usa un ciclo.' }],
      casos: [{ entradas: ['7'], salida: 'Es primo' }, { entradas: ['9'], salida: 'No es primo' }, { entradas: ['2'], salida: 'Es primo' }, { entradas: ['1'], salida: 'No es primo' }],
    },
    {
      id: 'banderas-ascensor', titulo: 'El ascensor', dificultad: 5,
      enunciado: '<p>Un ascensor soporta 300 kg. Pide el peso de cada persona que quiere subir, hasta que escriban 0. Si un peso es negativo, muestra <code>Peso no válido</code> e ignóralo. Si alguien haría superar el límite, muestra <code>Sobrecarga</code> y no pidas más datos. Al final muestra cuántas personas subieron y el peso total.</p>',
      pistas: ['Usa <code>while True:</code> y dos <code>break</code>: uno para el 0 y otro para la sobrecarga.', 'Orden de las preguntas: ¿es 0?, ¿es negativo?, ¿se pasa del límite?', 'Usa <code>continue</code> para ignorar el negativo y <code>break</code> para las dos salidas.'],
      inicial: 'total = 0\npersonas = 0\n',
      solucion: 'total = 0\npersonas = 0\nwhile True:\n    peso = int(input("Peso (0 para terminar): "))\n    if peso == 0:\n        break\n    if peso < 0:\n        print("Peso no válido")\n        continue\n    if total + peso > 300:\n        print("Sobrecarga")\n        break\n    total += peso\n    personas += 1\nprint("Personas:", personas)\nprint("Peso total:", total)',
      explicacion: 'La sobrecarga se revisa antes de sumar, para que la persona que no pudo subir no quede contada.',
      requiere: [{ patron: '\\b(for|while)\\b', mensaje: 'Usa un ciclo.' }],
      casos: [{ entradas: ['80', '-5', '70', '0'], salida: 'Peso no válido\nPersonas: 2\nPeso total: 150' }, { entradas: ['100', '120', '90'], salida: 'Sobrecarga\nPersonas: 2\nPeso total: 220' }, { entradas: ['150', '150', '0'], salida: 'Personas: 2\nPeso total: 300' }],
    },
  ],
};
