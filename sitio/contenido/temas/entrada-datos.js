export default {
  id: 'entrada-datos',
  titulo: 'Entrada de datos',
  resumen: 'Hacerle preguntas a la persona y usar sus respuestas.',
  teoria: [
    {
      titulo: 'Hacerle una pregunta a la persona',
      html: `<p>Hasta ahora tus programas hablaban solos. Con <code>input</code> pueden <b>preguntar</b> y esperar la respuesta.</p>
<p>Es como un mesero: pregunta "¿qué va a pedir?", espera y lo anota. Si no lo anota, se le olvida. Por eso la respuesta se guarda en una variable.</p>`,
      ejemplo: {
        codigo: `nombre = input("¿Cómo te llamas? ")
print(f"Hola, {nombre}")`,
        entradas: ['Ana'],
        salida: `¿Cómo te llamas? Ana
Hola, Ana`,
        pasos: ['Muestra la pregunta, espera a que escribas y guarda tu respuesta en <code>nombre</code>.', 'Saluda usando lo que escribiste.'],
      },
    },
    {
      titulo: 'Lo que llega siempre es texto',
      html: `<p>Esta parte confunde a casi todo el mundo, así que va despacio. Si escribes 18, <code>input</code> no entrega el número 18: entrega el <b>texto</b> "18". Y con textos no se pueden hacer cuentas.</p>
<p>Para convertirlo en número, envuelves el <code>input</code>:</p>
<ul><li><code>int( )</code> si es un número <b>entero</b>: edades, cantidades de personas.</li><li><code>float( )</code> si puede tener <b>decimales</b>: notas, pesos, dinero.</li></ul>`,
      ejemplo: {
        codigo: `edad = int(input("¿Cuántos años tienes? "))
print("En 10 años tendrás", edad + 10)`,
        entradas: ['18'],
        salida: `¿Cuántos años tienes? 18
En 10 años tendrás 28`,
        pasos: ['Se lee de adentro hacia afuera: <code>input</code> pregunta, <code>int</code> convierte la respuesta en número y se guarda en <code>edad</code>.', 'Como ya es un número, se le puede sumar 10.'],
      },
      despues: '<p>Mira que al final hay <b>dos</b> paréntesis de cierre: uno es de <code>input</code> y el otro de <code>int</code>.</p>',
    },
    {
      titulo: 'La forma de casi todos los programas',
      html: `<p>Piensa en una licuadora: le echas la fruta, ella licúa y sale el jugo. Los programas son iguales:</p>
<ol><li><b>Entrada:</b> pides los datos.</li><li><b>Proceso:</b> haces las cuentas.</li><li><b>Salida:</b> muestras el resultado.</li></ol>
<p>Cuando no sepas por dónde empezar, hazte tres preguntas: ¿qué datos me dan?, ¿qué hago con ellos?, ¿qué tengo que mostrar?</p>`,
      ejemplo: {
        codigo: `nota1 = float(input("Primera nota: "))
nota2 = float(input("Segunda nota: "))
promedio = (nota1 + nota2) / 2
print("Promedio:", promedio)`,
        entradas: ['4.0', '3.0'],
        salida: `Primera nota: 4.0
Segunda nota: 3.0
Promedio: 3.5`,
        pasos: ['Entrada: pide una nota. Usa <code>float</code> porque puede tener decimales.', 'Entrada: pide la otra nota y la guarda en otra caja.', 'Proceso: suma las dos y divide entre 2. El signo <code>/</code> es dividir.', 'Salida: muestra el resultado.'],
      },
    },
  ],
  errores: [
    { titulo: 'Me pega los números en vez de sumarlos', explicacion: 'Con 2 y 3 muestra 23. Sin int, Python tiene dos textos, y sumar textos es pegarlos. Conviértelos primero.', mal: 'a = input("Número: ")\nb = input("Otro número: ")\nprint(a + b)', bien: 'a = int(input("Número: "))\nb = int(input("Otro número: "))\nprint(a + b)' },
    { titulo: 'Escribí 4.5 y el programa se cerró', explicacion: 'int solo acepta números enteros. Si el dato puede tener decimales, usa float.', mal: 'nota = int(input("Nota: "))', bien: 'nota = float(input("Nota: "))' },
    { titulo: 'Me faltó un paréntesis al final', explicacion: 'Abriste dos: el de int y el de input. Entonces hay que cerrar dos.', mal: 'edad = int(input("Edad: ")', bien: 'edad = int(input("Edad: "))' },
  ],
  enCorto: ['<code>input("pregunta")</code> pregunta y espera la respuesta. Guárdala en una variable.', 'Para hacer cuentas, conviértela: <code>int(input())</code> o <code>float(input())</code>.', 'Pide los datos, haz la cuenta y muestra el resultado. En ese orden.'],
  ejercicios: [
    {
      id: 'entrada-saludo', titulo: 'Saludo personalizado', dificultad: 1,
      enunciado: '<p>Pide un nombre y muestra <code>Bienvenido al sistema,</code> seguido del nombre.</p>',
      pistas: ['El nombre ya está guardado en la variable <code>nombre</code>. Solo falta mostrarlo.', 'Puedes usar <code>print(f"... {nombre}")</code>.'],
      inicial: 'nombre = input("Nombre: ")\n',
      solucion: 'nombre = input("Nombre: ")\nprint(f"Bienvenido al sistema, {nombre}")',
      explicacion: 'input guarda lo que escribieron, y las llaves lo ponen dentro de la frase.',
      casos: [{ entradas: ['Laura'], salida: 'Bienvenido al sistema, Laura' }, { entradas: ['Pedro'], salida: 'Bienvenido al sistema, Pedro' }],
    },
    {
      id: 'entrada-proxima-edad', titulo: 'El próximo cumpleaños', dificultad: 2,
      enunciado: '<p>Pide la edad de una persona y muestra cuántos años cumplirá en su próximo cumpleaños.</p>',
      pistas: ['La edad es un número entero: usa <code>int()</code>.', 'Súmale 1 antes de mostrarla.'],
      inicial: '# Escribe tu programa aquí\n',
      solucion: 'edad = int(input("Edad: "))\nprint("Cumplirás:", edad + 1)',
      explicacion: 'Sin int la edad sería un texto, y a un texto no se le puede sumar 1.',
      casos: [{ entradas: ['17'], salida: 'Cumplirás: 18' }, { entradas: ['30'], salida: 'Cumplirás: 31' }],
    },
    {
      id: 'entrada-suma', titulo: 'Suma de dos números', dificultad: 2,
      enunciado: '<p>Pide dos números, que pueden tener decimales, y muestra su suma.</p>',
      pistas: ['Si pueden tener decimales, usa <code>float()</code>.', 'Necesitas dos <code>input()</code>, cada uno en su variable.'],
      inicial: '# Escribe tu programa aquí\n',
      solucion: 'num1 = float(input("Primer número: "))\nnum2 = float(input("Segundo número: "))\nsuma = num1 + num2\nprint("Suma:", suma)',
      explicacion: 'Un input por cada dato. Con float quedan convertidos en números, listos para sumar.',
      casos: [{ entradas: ['2.5', '4'], salida: 'Suma: 6.5' }, { entradas: ['10', '-3'], salida: 'Suma: 7.0' }],
    },
    {
      id: 'entrada-promedio', titulo: 'Promedio de tres notas', dificultad: 3,
      enunciado: '<p>Pide las notas de física, química y matemáticas, en ese orden, y muestra el promedio.</p>',
      pistas: ['El promedio es sumar las tres notas y dividir entre 3. Para dividir se usa <code>/</code>.', 'Encierra la suma entre paréntesis, para que se haga primero.'],
      inicial: 'fisica = float(input("Nota de física: "))\n',
      solucion: 'fisica = float(input("Nota de física: "))\nquimica = float(input("Nota de química: "))\nmatematica = float(input("Nota de matemáticas: "))\npromedio = (fisica + quimica + matematica) / 3\nprint("Promedio:", promedio)',
      explicacion: 'Los paréntesis hacen que primero se sumen las tres notas. Sin ellos solo se dividiría la última.',
      casos: [{ entradas: ['4.0', '3.0', '5.0'], salida: 'Promedio: 4.0' }, { entradas: ['3.5', '2.5', '3.0'], salida: 'Promedio: 3.0' }],
    },
    {
      id: 'entrada-cuenta', titulo: 'Dividir la cuenta', dificultad: 4,
      enunciado: '<p>Un grupo de amigos comparte la cuenta de un restaurante. Pide, en este orden, el valor de la cuenta, el valor de la propina y la cantidad de personas. Muestra el total y cuánto paga cada una.</p>',
      pistas: ['El total es la cuenta más la propina.', 'El dinero puede tener decimales; las personas, no.', 'Muestra dos líneas: <code>Total:</code> y <code>Cada persona paga:</code>.'],
      inicial: '# Entrada\n\n# Proceso\n\n# Salida\n',
      solucion: 'cuenta = float(input("Valor de la cuenta: "))\npropina = float(input("Propina: "))\npersonas = int(input("Personas: "))\n\ntotal = cuenta + propina\ncada_una = total / personas\n\nprint("Total:", total)\nprint("Cada persona paga:", cada_una)',
      explicacion: 'El total se guarda porque se usa dos veces: para mostrarlo y para dividirlo.',
      casos: [{ entradas: ['90000', '9000', '3'], salida: 'Total: 99000.0\nCada persona paga: 33000.0' }, { entradas: ['50000', '0', '4'], salida: 'Total: 50000.0\nCada persona paga: 12500.0' }],
    },
  ],
};
