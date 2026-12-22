export default {
  id: 'ciclo-while',
  titulo: 'Ciclo while',
  resumen: 'Repetir mientras se cumpla una condición.',
  teoria: [
    {
      titulo: 'Repetir mientras…',
      html: `<p><code>while</code> repite un bloque <b>mientras</b> su condición sea verdadera. Es como revolver el azúcar: mientras no se haya disuelto, sigues revolviendo. No sabes cuántas vueltas darás, pero sí cuándo parar.</p>`,
      ejemplo: { codigo: `cuenta = 3
while cuenta > 0:
    print(cuenta)
    cuenta = cuenta - 1
print("¡Despegue!")` },
    },
    {
      titulo: 'Las tres piezas de un while',
      html: `<ol><li><b>Inicio:</b> la variable tiene un valor antes del ciclo.</li><li><b>Condición:</b> la pregunta que se hace antes de cada vuelta.</li><li><b>Cambio:</b> algo dentro del ciclo que, tarde o temprano, hará falsa la condición.</li></ol>
<p>Si falta el cambio, el ciclo no termina nunca: es un <b>bucle infinito</b>. En esta página se detiene solo a los 5 segundos.</p>`,
    },
    {
      titulo: 'Validar un dato',
      html: `<p>Es el uso más común: volver a preguntar hasta recibir algo correcto. La condición describe el dato <b>malo</b>, porque se repite mientras esté mal.</p>`,
      ejemplo: { codigo: `nota = float(input("Nota: "))
while nota < 0 or nota > 5:
    print("Nota inválida")
    nota = float(input("Nota: "))
print("Nota registrada:", nota)`, entradas: ['7', '4.2'] },
      despues: '<p>Hay dos <code>input()</code>: el primero hace la pregunta inicial y el segundo la repite dentro del ciclo.</p>',
    },
    {
      titulo: 'Un menú que se repite',
      html: `<p>Un cajero automático muestra opciones hasta que eliges salir. La opción de salida es la que rompe la condición.</p>`,
      ejemplo: { codigo: `opcion = int(input("1. Saludar  2. Salir: "))
while opcion != 2:
    if opcion == 1:
        print("¡Hola!")
    else:
        print("Opción no válida")
    opcion = int(input("1. Saludar  2. Salir: "))
print("Hasta pronto")`, entradas: ['1', '5', '2'] },
    },
  ],
  errores: [
    { titulo: 'Olvidar el cambio', explicacion: 'n nunca cambia, así que n <= 5 siempre es verdadero y el ciclo no termina.', mal: 'n = 1\nwhile n <= 5:\n    print(n)', bien: 'n = 1\nwhile n <= 5:\n    print(n)\n    n = n + 1' },
    { titulo: 'El cambio quedó fuera del ciclo', explicacion: 'Por la sangría, la última línea no pertenece al while y nunca se alcanza.', mal: 'n = 1\nwhile n <= 5:\n    print(n)\nn = n + 1', bien: 'n = 1\nwhile n <= 5:\n    print(n)\n    n = n + 1' },
    { titulo: 'Describir el dato bueno', explicacion: 'El ciclo se repite mientras la condición sea verdadera. Así escrito, insiste justo cuando la nota ya es correcta.', mal: 'while nota >= 0 and nota <= 5:\n    nota = float(input("Nota: "))', bien: 'while nota < 0 or nota > 5:\n    nota = float(input("Nota: "))' },
  ],
  ejercicios: [
    {
      id: 'while-regresiva', titulo: 'Cuenta regresiva', dificultad: 1,
      enunciado: '<p>Pide un número y cuenta hacia atrás hasta 1, uno por línea. Al final muestra <code>¡Despegue!</code></p>',
      pistas: ['Repite mientras el número sea mayor que 0.', 'Dentro del ciclo: muestra el número y luego réstale 1.'],
      inicial: 'n = int(input("Inicio: "))\n',
      solucion: 'n = int(input("Inicio: "))\nwhile n > 0:\n    print(n)\n    n = n - 1\nprint("¡Despegue!")',
      explicacion: 'El último print() no tiene sangría, por eso se ejecuta una sola vez, cuando termina el ciclo.',
      requiere: [{ patron: '\\bwhile\\b', mensaje: 'Usa un ciclo while.' }],
      casos: [{ entradas: ['3'], salida: '3\n2\n1\n¡Despegue!' }, { entradas: ['1'], salida: '1\n¡Despegue!' }],
    },
    {
      id: 'while-validar-nota', titulo: 'Validar una nota', dificultad: 2,
      enunciado: '<p>Pide una nota. Mientras no esté entre 0 y 5, muestra <code>Nota inválida</code> y vuelve a pedirla. Al final muestra <code>Nota registrada:</code> con el valor.</p>',
      pistas: ['La condición describe la nota incorrecta: menor que 0 <b>o</b> mayor que 5.', 'Dentro del ciclo van el mensaje y otro <code>input()</code>.'],
      inicial: 'nota = float(input("Nota: "))\n',
      solucion: 'nota = float(input("Nota: "))\nwhile nota < 0 or nota > 5:\n    print("Nota inválida")\n    nota = float(input("Nota: "))\nprint("Nota registrada:", nota)',
      explicacion: 'Si la primera nota es correcta, la condición es falsa desde el inicio y el ciclo no se ejecuta ni una vez.',
      requiere: [{ patron: '\\bwhile\\b', mensaje: 'Usa un ciclo while.' }],
      casos: [{ entradas: ['7', '-1', '4.2'], salida: 'Nota inválida\nNota inválida\nNota registrada: 4.2' }, { entradas: ['5'], salida: 'Nota registrada: 5.0' }],
    },
    {
      id: 'while-clave', titulo: 'Hasta acertar la clave', dificultad: 2,
      enunciado: '<p>La clave es <code>python</code>. Pídela hasta que la escriban bien. Por cada error muestra <code>Clave incorrecta</code>. Al acertar muestra <code>Acceso permitido</code>.</p>',
      pistas: ['Repite mientras la clave sea diferente (<code>!=</code>) de la correcta.', 'Es la misma forma del ejercicio anterior, con texto en lugar de número.'],
      inicial: 'clave = input("Clave: ")\n',
      solucion: 'clave = input("Clave: ")\nwhile clave != "python":\n    print("Clave incorrecta")\n    clave = input("Clave: ")\nprint("Acceso permitido")',
      explicacion: 'Al salir del while sabemos con seguridad que la clave es correcta, así que no hace falta otro if.',
      requiere: [{ patron: '\\bwhile\\b', mensaje: 'Usa un ciclo while.' }],
      casos: [{ entradas: ['hola', '1234', 'python'], salida: 'Clave incorrecta\nClave incorrecta\nAcceso permitido' }, { entradas: ['python'], salida: 'Acceso permitido' }],
    },
    {
      id: 'while-cifras', titulo: 'Número al revés', dificultad: 4,
      enunciado: '<p>Pide un número entero positivo y muestra sus cifras de la última a la primera, una por línea. Usa <code>//</code> y <code>%</code>.</p>',
      pistas: ['La última cifra es <code>n % 10</code>.', 'Para quitar esa cifra: <code>n = n // 10</code>.', 'Repite mientras queden cifras, es decir, mientras <code>n &gt; 0</code>.'],
      inicial: 'n = int(input("Número: "))\n',
      solucion: 'n = int(input("Número: "))\nwhile n > 0:\n    print(n % 10)\n    n = n // 10',
      explicacion: 'Con 472: muestra 2 y queda 47; muestra 7 y queda 4; muestra 4 y queda 0. Ahí termina.',
      requiere: [{ patron: '\\bwhile\\b', mensaje: 'Usa un ciclo while.' }, { patron: '%', mensaje: 'Obtén cada cifra con %.' }],
      casos: [{ entradas: ['472'], salida: '2\n7\n4' }, { entradas: ['9'], salida: '9' }, { entradas: ['1050'], salida: '0\n5\n0\n1' }],
    },
    {
      id: 'while-cajero', titulo: 'Cajero automático', dificultad: 5,
      enunciado: `<p>El saldo empieza en 0. Pide una opción y repite hasta que elijan 4:</p>
<ul><li><code>1</code>: pide un valor y lo deposita.</li><li><code>2</code>: pide un valor y lo retira. Si no alcanza, muestra <code>Saldo insuficiente</code>.</li><li><code>3</code>: muestra <code>Saldo:</code> con el valor.</li><li><code>4</code>: muestra <code>Gracias por usar el cajero</code> y termina.</li><li>Otra: muestra <code>Opción no válida</code>.</li></ul>`,
      pistas: ['La estructura es <code>while opcion != 4:</code> con un <code>if/elif/else</code> adentro.', 'Pide la opción antes del ciclo y otra vez como última línea del ciclo.', 'En el retiro compara <code>valor &gt; saldo</code> antes de restar.'],
      inicial: 'saldo = 0\nopcion = int(input("1. Depositar  2. Retirar  3. Saldo  4. Salir: "))\n',
      solucion: 'saldo = 0\nopcion = int(input("1. Depositar  2. Retirar  3. Saldo  4. Salir: "))\nwhile opcion != 4:\n    if opcion == 1:\n        valor = int(input("Valor a depositar: "))\n        saldo = saldo + valor\n    elif opcion == 2:\n        valor = int(input("Valor a retirar: "))\n        if valor > saldo:\n            print("Saldo insuficiente")\n        else:\n            saldo = saldo - valor\n    elif opcion == 3:\n        print("Saldo:", saldo)\n    else:\n        print("Opción no válida")\n    opcion = int(input("Opción: "))\nprint("Gracias por usar el cajero")',
      explicacion: 'Combina lo visto: un ciclo que controla el menú, un condicional que elige la acción y otro anidado que protege el saldo.',
      requiere: [{ patron: '\\bwhile\\b', mensaje: 'Usa un ciclo while.' }],
      casos: [{ entradas: ['1', '50000', '2', '80000', '3', '4'], salida: 'Saldo insuficiente\nSaldo: 50000\nGracias por usar el cajero' }, { entradas: ['1', '20000', '2', '20000', '3', '7', '4'], salida: 'Saldo: 0\nOpción no válida\nGracias por usar el cajero' }, { entradas: ['4'], salida: 'Gracias por usar el cajero' }],
    },
  ],
};
