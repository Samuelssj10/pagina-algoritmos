export default {
  id: 'break-banderas',
  titulo: 'Banderas, break y continue',
  resumen: 'Salir antes de un ciclo, saltar vueltas y recordar si algo pasó.',
  teoria: [
    {
      titulo: 'break: salir ya',
      html: `<p>Si buscas tus llaves en cinco cajones y aparecen en el segundo, no abres los otros tres. <code>break</code> termina el ciclo de inmediato.</p>`,
      ejemplo: { codigo: `for cajon in range(1, 6):
    print("Abro el cajón", cajon)
    if cajon == 2:
        print("¡Aquí están las llaves!")
        break
print("Dejo de buscar")` },
    },
    {
      titulo: 'Banderas: recordar si pasó',
      html: `<p>Una <b>bandera</b> es una variable con <code>True</code> o <code>False</code> que recuerda si algo ocurrió. Empieza abajo (<code>False</code>), se levanta cuando ocurre (<code>True</code>) y se consulta <b>después</b> del ciclo.</p>`,
      ejemplo: { codigo: `secreto = 7
gano = False
for intento in range(1, 4):
    numero = int(input("Adivina: "))
    if numero == secreto:
        gano = True
        break
    elif numero < secreto:
        print("Es mayor")
    else:
        print("Es menor")

if gano:
    print(f"¡Ganaste en {intento} intentos!")
else:
    print(f"Perdiste. Era {secreto}")`, entradas: ['5', '7'] },
      despues: '<p>Para consultar la bandera basta <code>if gano:</code>. No hace falta escribir <code>if gano == True:</code>.</p>',
    },
    {
      titulo: 'continue: saltar esta vuelta',
      html: `<p><code>continue</code> abandona solo la vuelta actual y pasa a la siguiente. Es como saltarte una canción: la lista sigue sonando.</p>`,
      ejemplo: { codigo: `for i in range(1, 7):
    if i % 2 == 0:
        continue
    print(i, "es impar")` },
    },
    {
      titulo: 'while True con salida',
      html: `<p>A veces es más claro un ciclo "para siempre" que se rompe por dentro. Así preguntas en un solo lugar. Asegúrate de que el <code>break</code> se pueda alcanzar.</p>`,
      ejemplo: { codigo: `while True:
    edad = int(input("Edad: "))
    if edad > 0:
        break
    print("La edad debe ser positiva")
print("Edad guardada:", edad)`, entradas: ['-4', '20'] },
    },
  ],
  errores: [
    { titulo: 'Dar la respuesta demasiado pronto', explicacion: 'Un else dentro del ciclo responde "No está" con el primer dato que no coincide. Eso solo se sabe al final: usa una bandera.', mal: 'for i in range(3):\n    n = int(input("Número: "))\n    if n == 7:\n        print("Está")\n    else:\n        print("No está")', bien: 'encontrado = False\nfor i in range(3):\n    n = int(input("Número: "))\n    if n == 7:\n        encontrado = True\nif encontrado:\n    print("Está")\nelse:\n    print("No está")' },
    { titulo: 'break fuera del if', explicacion: 'Con esa sangría, el break se ejecuta en la primera vuelta, pase lo que pase.', mal: 'for i in range(5):\n    if i == 3:\n        print("Encontrado")\n    break', bien: 'for i in range(5):\n    if i == 3:\n        print("Encontrado")\n        break' },
    { titulo: 'continue antes del cambio en un while', explicacion: 'Cuando i vale 3, salta a la siguiente vuelta sin aumentar y queda en un bucle infinito.', mal: 'i = 0\nwhile i < 5:\n    if i == 3:\n        continue\n    i += 1', bien: 'i = 0\nwhile i < 5:\n    i += 1\n    if i == 3:\n        continue\n    print(i)' },
  ],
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
      explicacion: 'Si agregaras un else que ponga la bandera en False, un número positivo posterior borraría lo que ya habías encontrado.',
      requiere: [{ patron: '\\b(for|while)\\b', mensaje: 'Usa un ciclo.' }],
      casos: [{ entradas: ['3', '-1', '5', '2'], salida: 'Hubo negativos' }, { entradas: ['0', '1', '2', '3'], salida: 'Todos positivos o cero' }, { entradas: ['1', '2', '3', '-9'], salida: 'Hubo negativos' }],
    },
    {
      id: 'banderas-tres-intentos', titulo: 'Tres intentos', dificultad: 3,
      enunciado: '<p>La clave es <code>python</code>. Da máximo 3 intentos. Por cada error muestra <code>Incorrecta</code>. Al acertar muestra <code>Acceso permitido</code> y no pidas más. Si se acaban los intentos, muestra <code>Cuenta bloqueada</code>.</p>',
      pistas: ['Sabes el máximo de vueltas: <code>for</code> con <code>range(3)</code>.', 'Al acertar, levanta una bandera y usa <code>break</code>.', 'Después del ciclo, la bandera dice cuál mensaje final mostrar.'],
      inicial: 'acceso = False\n',
      solucion: 'acceso = False\nfor intento in range(3):\n    clave = input("Clave: ")\n    if clave == "python":\n        acceso = True\n        break\n    print("Incorrecta")\nif acceso:\n    print("Acceso permitido")\nelse:\n    print("Cuenta bloqueada")',
      explicacion: 'El ciclo puede terminar por dos razones: acertó o se agotaron los intentos. La bandera permite distinguirlas.',
      requiere: [{ patron: '\\b(for|while)\\b', mensaje: 'Usa un ciclo.' }],
      casos: [{ entradas: ['hola', 'python'], salida: 'Incorrecta\nAcceso permitido' }, { entradas: ['a', 'b', 'c'], salida: 'Incorrecta\nIncorrecta\nIncorrecta\nCuenta bloqueada' }, { entradas: ['python'], salida: 'Acceso permitido' }],
    },
    {
      id: 'banderas-primo', titulo: '¿Es primo?', dificultad: 4,
      enunciado: '<p>Un número primo es mayor que 1 y solo se divide exactamente entre 1 y él mismo. Pide un número y muestra <code>Es primo</code> o <code>No es primo</code>.</p>',
      pistas: ['Supón que es primo y busca una prueba de lo contrario.', 'Busca divisores desde 2 hasta uno antes del número: <code>range(2, n)</code>.', 'El 1 y el 0 no son primos. Puedes empezar con <code>primo = n &gt; 1</code>.'],
      inicial: 'n = int(input("Número: "))\n',
      solucion: 'n = int(input("Número: "))\nprimo = n > 1\nfor i in range(2, n):\n    if n % i == 0:\n        primo = False\n        break\nif primo:\n    print("Es primo")\nelse:\n    print("No es primo")',
      explicacion: 'Basta un divisor para descartarlo, por eso se usa break. Con 2, range(2, 2) está vacío y la bandera queda en True.',
      requiere: [{ patron: '\\b(for|while)\\b', mensaje: 'Usa un ciclo.' }],
      casos: [{ entradas: ['7'], salida: 'Es primo' }, { entradas: ['9'], salida: 'No es primo' }, { entradas: ['2'], salida: 'Es primo' }, { entradas: ['1'], salida: 'No es primo' }],
    },
    {
      id: 'banderas-ascensor', titulo: 'El ascensor', dificultad: 5,
      enunciado: '<p>Un ascensor soporta 300 kg. Pide el peso de cada persona que quiere subir, hasta que escriban 0. Si un peso es negativo, muestra <code>Peso no válido</code> e ignóralo. Si alguien haría superar el límite, muestra <code>Sobrecarga</code> y no pidas más datos. Al final muestra cuántas personas subieron y el peso total.</p>',
      pistas: ['Un <code>while True</code> con dos salidas es una buena estructura.', 'Orden de las preguntas: ¿es 0?, ¿es negativo?, ¿se pasa del límite?', 'Usa <code>continue</code> para ignorar el negativo y <code>break</code> para las dos salidas.'],
      inicial: 'total = 0\npersonas = 0\n',
      solucion: 'total = 0\npersonas = 0\nwhile True:\n    peso = int(input("Peso (0 para terminar): "))\n    if peso == 0:\n        break\n    if peso < 0:\n        print("Peso no válido")\n        continue\n    if total + peso > 300:\n        print("Sobrecarga")\n        break\n    total += peso\n    personas += 1\nprint("Personas:", personas)\nprint("Peso total:", total)',
      explicacion: 'La sobrecarga se revisa antes de sumar, para que la persona que no pudo subir no quede contada.',
      requiere: [{ patron: '\\b(for|while)\\b', mensaje: 'Usa un ciclo.' }],
      casos: [{ entradas: ['80', '-5', '70', '0'], salida: 'Peso no válido\nPersonas: 2\nPeso total: 150' }, { entradas: ['100', '120', '90'], salida: 'Sobrecarga\nPersonas: 2\nPeso total: 220' }, { entradas: ['150', '150', '0'], salida: 'Personas: 2\nPeso total: 300' }],
    },
  ],
};
