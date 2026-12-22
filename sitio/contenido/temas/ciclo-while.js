export default {
  id: 'ciclo-while',
  titulo: 'Repetir con while',
  resumen: 'Repetir mientras algo siga pasando.',
  teoria: [
    {
      titulo: 'Repetir sin copiar y pegar',
      html: `<p>¿Y si quieres mostrar algo 100 veces? No vas a escribir 100 <code>print</code>. Para eso están los <b>ciclos</b>: repiten instrucciones por ti.</p>
<p><code>while</code> significa <b>mientras</b>. Mientras tengas hambre, sigues comiendo. Antes de cada bocado te preguntas "¿todavía tengo hambre?". Cuando la respuesta es no, paras.</p>`,
      ejemplo: {
        codigo: `cuenta = 3
while cuenta > 0:
    print(cuenta)
    cuenta = cuenta - 1
print("¡Despegue!")`,
        salida: `3
2
1
¡Despegue!`,
        pasos: ['Empieza en 3.', 'Pregunta: ¿es mayor que 0? Si es sí, hace lo de adentro. Si es no, sale del ciclo.', 'Muestra el número.', 'Le quita 1 y <b>vuelve a la línea 2</b> a preguntar otra vez.', 'Esto no tiene espacios al comienzo, así que está afuera: pasa una sola vez, al final.'],
      },
    },
    {
      titulo: 'Mira qué pasa en cada vuelta',
      html: `<p>Cuando un ciclo te enrede, haz esta tabla en un papel. Es el mejor truco que existe para entenderlos:</p>
<table><tr><th>Vuelta</th><th>cuenta vale</th><th>¿Es mayor que 0?</th><th>Muestra</th></tr>
<tr><td>1</td><td>3</td><td>Sí</td><td>3</td></tr><tr><td>2</td><td>2</td><td>Sí</td><td>2</td></tr><tr><td>3</td><td>1</td><td>Sí</td><td>1</td></tr><tr><td>—</td><td>0</td><td>No: se sale</td><td>¡Despegue!</td></tr></table>`,
    },
    {
      titulo: 'Cuidado con el ciclo que nunca termina',
      html: `<p>Si borras la línea <code>cuenta = cuenta - 1</code>, la cuenta se queda en 3 para siempre. La pregunta siempre da sí, y el programa no para nunca.</p>
<p>Por eso, adentro de un <code>while</code> <b>algo tiene que cambiar</b>. Si te pasa, tranquilo: esta página lo detiene sola a los 5 segundos.</p>`,
    },
    {
      titulo: 'Volver a preguntar hasta que esté bien',
      html: `<p>Alguien escribe una nota de 7, que no existe. ¿Qué haces? Se la vuelves a pedir <b>mientras esté mal</b>. Fíjate en que el <code>while</code> pregunta por lo <b>malo</b>, no por lo bueno.</p>`,
      ejemplo: {
        codigo: `nota = float(input("Nota: "))
while nota < 0 or nota > 5:
    print("Esa nota no existe")
    nota = float(input("Nota: "))
print("Nota guardada:", nota)`,
        entradas: ['7', '4.2'],
        salida: `Nota: 7
Esa nota no existe
Nota: 4.2
Nota guardada: 4.2`,
        pasos: ['Pide la nota por primera vez.', '¿Está mal? (menos de 0 o más de 5). Con 7, sí: entra.', 'Avisa.', 'La vuelve a pedir y regresa a la línea 2 a revisar. Con 4.2 ya no está mal, y sale.', 'Aquí la nota seguro está bien.'],
      },
    },
  ],
  errores: [
    { titulo: 'Mi ciclo no termina', explicacion: 'n siempre vale 1, entonces nunca pasa de 5. Falta la línea que lo cambia.', mal: 'n = 1\nwhile n <= 5:\n    print(n)', bien: 'n = 1\nwhile n <= 5:\n    print(n)\n    n = n + 1' },
    { titulo: 'Puse el cambio, pero igual no termina', explicacion: 'La última línea no tiene espacios al comienzo, así que quedó afuera del ciclo. Nunca llega a ejecutarse.', mal: 'n = 1\nwhile n <= 5:\n    print(n)\nn = n + 1', bien: 'n = 1\nwhile n <= 5:\n    print(n)\n    n = n + 1' },
    { titulo: 'Repite cuando el dato está bien', explicacion: 'El while repite mientras la respuesta sea sí. Si preguntas "¿está bien?", va a repetir justo cuando está bien. Pregunta "¿está mal?".', mal: 'while nota >= 0 and nota <= 5:\n    nota = float(input("Nota: "))', bien: 'while nota < 0 or nota > 5:\n    nota = float(input("Nota: "))' },
  ],
  enCorto: ['<code>while</code> repite <b>mientras</b> la respuesta sea sí.', 'Adentro, algo tiene que cambiar para que algún día pare.', 'Si te enredas, haz la tabla vuelta por vuelta.'],
  ejercicios: [
    {
      id: 'while-regresiva', titulo: 'Cuenta regresiva', dificultad: 1,
      enunciado: '<p>Pide un número y cuenta hacia atrás hasta 1, uno por línea. Al final muestra <code>¡Despegue!</code></p>',
      pistas: ['Repite mientras el número sea mayor que 0.', 'Dentro del ciclo: muestra el número y luego réstale 1.'],
      inicial: 'n = int(input("Inicio: "))\n',
      solucion: 'n = int(input("Inicio: "))\nwhile n > 0:\n    print(n)\n    n = n - 1\nprint("¡Despegue!")',
      explicacion: 'El último print no tiene espacios al comienzo: está afuera del ciclo y pasa una sola vez.',
      requiere: [{ patron: '\\bwhile\\b', mensaje: 'Usa un ciclo while.' }],
      casos: [{ entradas: ['3'], salida: '3\n2\n1\n¡Despegue!' }, { entradas: ['1'], salida: '1\n¡Despegue!' }],
    },
    {
      id: 'while-validar-nota', titulo: 'Validar una nota', dificultad: 2,
      enunciado: '<p>Pide una nota. Mientras no esté entre 0 y 5, muestra <code>Nota inválida</code> y vuelve a pedirla. Al final muestra <code>Nota registrada:</code> con el valor.</p>',
      pistas: ['Pregunta por la nota <b>mala</b>: menor que 0 <b>o</b> mayor que 5.', 'Dentro del ciclo van el mensaje y otro <code>input()</code>.'],
      inicial: 'nota = float(input("Nota: "))\n',
      solucion: 'nota = float(input("Nota: "))\nwhile nota < 0 or nota > 5:\n    print("Nota inválida")\n    nota = float(input("Nota: "))\nprint("Nota registrada:", nota)',
      explicacion: 'Si la primera nota ya está bien, el ciclo no da ni una vuelta.',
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
      pistas: ['Empieza así: <code>while opcion != 4:</code>. Adentro van las decisiones con <code>if</code>, <code>elif</code> y <code>else</code>.', 'Pide la opción antes del ciclo y otra vez como última línea del ciclo.', 'En el retiro compara <code>valor &gt; saldo</code> antes de restar.'],
      inicial: 'saldo = 0\nopcion = int(input("1. Depositar  2. Retirar  3. Saldo  4. Salir: "))\n',
      solucion: 'saldo = 0\nopcion = int(input("1. Depositar  2. Retirar  3. Saldo  4. Salir: "))\nwhile opcion != 4:\n    if opcion == 1:\n        valor = int(input("Valor a depositar: "))\n        saldo = saldo + valor\n    elif opcion == 2:\n        valor = int(input("Valor a retirar: "))\n        if valor > saldo:\n            print("Saldo insuficiente")\n        else:\n            saldo = saldo - valor\n    elif opcion == 3:\n        print("Saldo:", saldo)\n    else:\n        print("Opción no válida")\n    opcion = int(input("Opción: "))\nprint("Gracias por usar el cajero")',
      explicacion: 'Tres ideas que ya conoces, juntas: un ciclo que repite el menú, un if que mira qué opción fue y otro if que cuida que alcance el saldo.',
      requiere: [{ patron: '\\bwhile\\b', mensaje: 'Usa un ciclo while.' }],
      casos: [{ entradas: ['1', '50000', '2', '80000', '3', '4'], salida: 'Saldo insuficiente\nSaldo: 50000\nGracias por usar el cajero' }, { entradas: ['1', '20000', '2', '20000', '3', '7', '4'], salida: 'Saldo: 0\nOpción no válida\nGracias por usar el cajero' }, { entradas: ['4'], salida: 'Gracias por usar el cajero' }],
    },
  ],
};
