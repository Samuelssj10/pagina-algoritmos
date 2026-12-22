export default {
  id: 'ciclo-for',
  titulo: 'Repetir con for',
  resumen: 'Repetir cuando ya sabes cuántas veces.',
  teoria: [
    {
      titulo: 'Cuando ya sabes cuántas veces',
      html: `<p>Si vas a subir una escalera de 5 escalones, sabes que son 5 pasos. Para eso está <code>for</code>: repite una cantidad fija de veces y <b>lleva la cuenta solo</b>.</p>`,
      ejemplo: {
        codigo: `for i in range(1, 6):
    print("Escalón", i)
print("Llegué")`,
        salida: `Escalón 1
Escalón 2
Escalón 3
Escalón 4
Escalón 5
Llegué`,
        pasos: ['Repite. En la primera vuelta <code>i</code> vale 1, en la segunda vale 2, y así hasta 5. <code>i</code> es una variable normal: puedes ponerle otro nombre.', 'Esto se hace en cada vuelta.', 'Está afuera del ciclo: pasa una sola vez.'],
      },
    },
    {
      titulo: 'El truco de range: el último no cuenta',
      html: `<p>¿Notaste que dice 6 pero llegó hasta 5? Es una costumbre rara de Python: <b>se detiene justo antes</b> del último número. Si quieres llegar a 10, escribe 11.</p>
<table><tr><th>Escribes</th><th>Cuenta así</th></tr>
<tr><td><code>range(1, 5)</code></td><td>1, 2, 3, 4</td></tr><tr><td><code>range(4)</code></td><td>0, 1, 2, 3 (si no dices dónde empezar, empieza en 0)</td></tr>
<tr><td><code>range(0, 10, 2)</code></td><td>0, 2, 4, 6, 8 (de 2 en 2)</td></tr><tr><td><code>range(5, 0, -1)</code></td><td>5, 4, 3, 2, 1 (hacia atrás)</td></tr></table>`,
      ejemplo: {
        codigo: `n = int(input("¿Hasta cuánto cuento? "))
for i in range(1, n + 1):
    print(i)`,
        entradas: ['3'],
        salida: `¿Hasta cuánto cuento? 3
1
2
3`,
        pasos: ['Pide el número.', 'Cuenta desde 1. Se le pone <code>+ 1</code> para que el último sí salga.', 'Muestra cada número.'],
      },
    },
    {
      titulo: 'La tabla de multiplicar',
      html: `<p>En la tabla del 7 siempre se repite lo mismo, y lo único que cambia es por cuánto multiplicas. Ese número que cambia es la <code>i</code>.</p>`,
      ejemplo: {
        codigo: `for i in range(1, 4):
    print(f"7 x {i} = {7 * i}")`,
        salida: `7 x 1 = 7
7 x 2 = 14
7 x 3 = 21`,
        pasos: ['<code>i</code> va a valer 1, después 2 y después 3.', 'Arma la frase con el valor que tenga <code>i</code> en esa vuelta.'],
      },
    },
    {
      titulo: 'Un if adentro del ciclo',
      html: `<p>También puedes hacer algo solo en <b>algunas</b> vueltas. El <code>if</code> funciona como un colador.</p>`,
      ejemplo: {
        codigo: `for i in range(1, 7):
    if i % 2 == 0:
        print(i, "es par")`,
        salida: `2 es par
4 es par
6 es par`,
        pasos: ['Recorre del 1 al 6.', 'Si al repartir entre 2 no sobra nada, es par.', 'Solo los pares llegan hasta aquí. Tiene 8 espacios porque está adentro del <code>if</code>, que está adentro del <code>for</code>.'],
      },
    },
    {
      titulo: '¿for o while?',
      html: `<p>Pregúntate: ¿sé cuántas veces se va a repetir?</p>
<ul><li><b>Sí</b>, por ejemplo pedir 5 notas: usa <code>for</code>.</li><li><b>No</b>, por ejemplo pedir la clave hasta que acierte: usa <code>while</code>.</li></ul>`,
    },
  ],
  errores: [
    { titulo: 'Me faltó el último número', explicacion: 'range se detiene antes del último. Para llegar a 10 hay que escribir 11.', mal: 'for i in range(1, 10):\n    print(i)  # llega hasta 9', bien: 'for i in range(1, 11):\n    print(i)  # llega hasta 10' },
    { titulo: 'Quise contar hacia atrás y no salió nada', explicacion: 'Python cuenta hacia adelante si no le dices otra cosa. Desde 5 no puede "subir" hasta 0. Agrega el -1.', mal: 'for i in range(5, 0):\n    print(i)', bien: 'for i in range(5, 0, -1):\n    print(i)' },
    { titulo: 'Le sumé 1 a la i', explicacion: 'En el while sí tocaba. En el for no hace falta: la i avanza sola.', mal: 'for i in range(1, 6):\n    print(i)\n    i = i + 1', bien: 'for i in range(1, 6):\n    print(i)' },
  ],
  enCorto: ['<code>for i in range(1, 6)</code> da 5 vueltas: del 1 al 5.', 'El último número del <code>range</code> no se cuenta.', 'Si sabes cuántas veces, usa <code>for</code>. Si no, <code>while</code>.'],
  ejercicios: [
    {
      id: 'for-contar', titulo: 'Contar hasta N', dificultad: 1,
      enunciado: '<p>Pide un número N y muestra los números del 1 al N, uno por línea.</p>',
      pistas: ['Usa <code>for i in range(...)</code>.', 'Como el final no se incluye, escribe <code>n + 1</code>.'],
      inicial: 'n = int(input("N: "))\n',
      solucion: 'n = int(input("N: "))\nfor i in range(1, n + 1):\n    print(i)',
      explicacion: 'range(1, n + 1) empieza en 1 y se detiene justo antes de n + 1, es decir, en n.',
      requiere: [{ patron: '\\bfor\\b', mensaje: 'Usa un ciclo for.' }],
      casos: [{ entradas: ['4'], salida: '1\n2\n3\n4' }, { entradas: ['1'], salida: '1' }],
    },
    {
      id: 'for-tabla', titulo: 'Tabla de multiplicar', dificultad: 2,
      enunciado: '<p>Pide un número y muestra su tabla del 1 al 5, con el formato del ejemplo.</p>',
      pistas: ['En cada vuelta cambia solo el segundo número.', 'Arma la frase así: <code>f"{numero} x {i} = {numero * i}"</code>.'],
      inicial: 'numero = int(input("Tabla del: "))\n',
      solucion: 'numero = int(input("Tabla del: "))\nfor i in range(1, 6):\n    print(f"{numero} x {i} = {numero * i}")',
      explicacion: 'La variable i recorre 1, 2, 3, 4 y 5. Dentro de las llaves se puede calcular directamente.',
      requiere: [{ patron: '\\bfor\\b', mensaje: 'Usa un ciclo for.' }],
      casos: [{ entradas: ['7'], salida: '7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35' }, { entradas: ['3'], salida: '3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15' }],
    },
    {
      id: 'for-pares', titulo: 'Solo los pares', dificultad: 2,
      enunciado: '<p>Pide un número N y muestra los números pares desde 2 hasta N.</p>',
      pistas: ['Puedes avanzar de 2 en 2 con el tercer valor de <code>range()</code>.', 'También puedes recorrerlos todos y mostrar solo si <code>i % 2 == 0</code>.'],
      inicial: 'n = int(input("N: "))\n',
      solucion: 'n = int(input("N: "))\nfor i in range(2, n + 1, 2):\n    print(i)',
      explicacion: 'Con paso 2 el ciclo da la mitad de vueltas y no necesita un if. Las dos formas son correctas.',
      requiere: [{ patron: '\\bfor\\b', mensaje: 'Usa un ciclo for.' }],
      casos: [{ entradas: ['7'], salida: '2\n4\n6' }, { entradas: ['10'], salida: '2\n4\n6\n8\n10' }],
    },
    {
      id: 'for-divisores', titulo: 'Divisores de un número', dificultad: 3,
      enunciado: '<p>Un <b>divisor</b> es un número que divide a otro sin que sobre nada. El 3 es divisor de 12. Pide un número y muestra todos sus divisores, de menor a mayor.</p>',
      pistas: ['Prueba todos los números desde 1 hasta el propio número.', '<code>i</code> es divisor si <code>numero % i == 0</code>.'],
      inicial: 'numero = int(input("Número: "))\n',
      solucion: 'numero = int(input("Número: "))\nfor i in range(1, numero + 1):\n    if numero % i == 0:\n        print(i)',
      explicacion: 'Se empieza en 1 y no en 0, porque numero % 0 sería una división entre cero.',
      requiere: [{ patron: '\\bfor\\b', mensaje: 'Usa un ciclo for.' }],
      casos: [{ entradas: ['12'], salida: '1\n2\n3\n4\n6\n12' }, { entradas: ['7'], salida: '1\n7' }],
    },
    {
      id: 'for-fizzbuzz', titulo: 'Fizz Buzz', dificultad: 4,
      enunciado: '<p>Pide N. Para cada número del 1 al N muestra <code>Fizz</code> si se divide exacto entre 3, <code>Buzz</code> si se divide exacto entre 5 y <code>FizzBuzz</code> si se divide entre los dos. Si no es ninguno, muestra el número. Este ejercicio es famoso: lo preguntan en entrevistas de trabajo.</p>',
      pistas: ['Dentro del <code>for</code> va un <code>if/elif/else</code> con cuatro caminos.', '¿Qué pasa con el 15 si preguntas primero por el 3?', 'Revisa primero el caso de ambos: <code>i % 3 == 0 and i % 5 == 0</code>.'],
      inicial: 'n = int(input("N: "))\n',
      solucion: 'n = int(input("N: "))\nfor i in range(1, n + 1):\n    if i % 3 == 0 and i % 5 == 0:\n        print("FizzBuzz")\n    elif i % 3 == 0:\n        print("Fizz")\n    elif i % 5 == 0:\n        print("Buzz")\n    else:\n        print(i)',
      explicacion: 'Primero va la pregunta más difícil de cumplir. Si no, el 15 entraría en Fizz y nunca llegaría a FizzBuzz.',
      requiere: [{ patron: '\\bfor\\b', mensaje: 'Usa un ciclo for.' }],
      casos: [{ entradas: ['5'], salida: '1\n2\nFizz\n4\nBuzz' }, { entradas: ['15'], salida: '1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz' }],
    },
  ],
};
