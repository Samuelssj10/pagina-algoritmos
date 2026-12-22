export default {
  id: 'condicionales',
  titulo: 'Condicionales: if, elif y else',
  resumen: 'Si pasa esto, haz aquello. El programa empieza a tomar decisiones.',
  teoria: [
    {
      titulo: 'El programa toma decisiones',
      html: `<p>En la vida decides a cada rato: <b>si</b> llueve, llevas paraguas; <b>si no</b>, llevas gafas de sol. En Python "si" es <code>if</code> y "si no" es <code>else</code>. El programa hace una cosa o la otra, nunca las dos.</p>`,
      ejemplo: {
        codigo: `edad = int(input("Edad: "))
if edad >= 18:
    print("Eres mayor de edad")
else:
    print("Eres menor de edad")`,
        entradas: ['15'],
        salida: `Edad: 15
Eres menor de edad`,
        pasos: ['Pide la edad.', 'Pregunta: ¿es 18 o más?', 'Esto pasa solo si la respuesta es sí. Con 15 se lo salta.', 'Si la respuesta fue no…', '…hace esto.'],
      },
      despues: `<p>Dos detalles que no se te pueden olvidar:</p>
<ul><li>Los <b>dos puntos</b> <code>:</code> al final de <code>if</code> y de <code>else</code>.</li><li>Los <b>espacios</b> al comienzo de la línea de abajo. Le dicen a Python "esto va adentro del if". Se ponen con la tecla Tab, y el editor los agrega solo cuando pulsas Enter después de los dos puntos.</li></ul>`,
    },
    {
      titulo: 'Cuando hay más de dos caminos',
      html: `<p><code>elif</code> quiere decir "si no, pero si…". Python va preguntando de arriba hacia abajo. En cuanto una respuesta es sí, hace eso y <b>se salta todo lo demás</b>. El <code>else</code> del final es para cuando ninguna se cumplió.</p>`,
      ejemplo: {
        codigo: `numero = int(input("Número: "))
if numero > 0:
    print("Es positivo")
elif numero < 0:
    print("Es negativo")
else:
    print("Es cero")`,
        entradas: ['-3'],
        salida: `Número: -3
Es negativo`,
        pasos: ['Pide un número.', '¿Es mayor que 0? Con -3, no. Sigue.', 'Se lo salta.', '¿Es menor que 0? Sí. Entra aquí.', 'Muestra "Es negativo" y ya no mira lo demás.', 'No llega hasta aquí.', 'Se lo salta.'],
      },
    },
    {
      titulo: 'El orden de las preguntas importa',
      html: `<p>Imagina que clasificas notas y primero preguntas "¿es 3 o más?". Un 5 responde que sí y queda como "Aprobado". Nunca llega a la pregunta de "Excelente". Por eso se empieza por la <b>más difícil de cumplir</b>.</p>`,
      ejemplo: {
        codigo: `nota = 4.8
if nota >= 4.5:
    print("Excelente")
elif nota >= 3:
    print("Aprobado")
else:
    print("Reprobado")`,
        salida: 'Excelente',
        pasos: ['Una nota de 4.8.', '¿Es 4.5 o más? Sí.', 'Muestra "Excelente" y termina.', 'Ya no pregunta esto.', 'Se lo salta.', 'Tampoco llega aquí.', 'Se lo salta.'],
      },
    },
    {
      titulo: 'Decisiones que no dependen una de otra',
      html: `<p>Si pides una pizza puedes querer borde de queso, domicilio, las dos cosas o ninguna. Son decisiones separadas, así que cada una lleva su propio <code>if</code>. Python las revisa <b>todas</b>.</p>`,
      ejemplo: {
        codigo: `precio = 25000
borde = "si"
domicilio = "si"
if borde == "si":
    precio = precio + 5000
if domicilio == "si":
    precio = precio + 4000
print("Total:", precio)`,
        salida: 'Total: 34000',
        pasos: ['La pizza cuesta 25000.', 'Quiere borde de queso.', 'La quiere a domicilio.', '¿Quiere borde? Sí.', 'Suma 5000. Va en 30000.', '¿Quiere domicilio? También se pregunta. Sí.', 'Suma 4000. Va en 34000.', 'Muestra el total.'],
      },
    },
  ],
  errores: [
    { titulo: 'Usé un solo = en el if', explicacion: 'Un = guarda. Para preguntar si son iguales se necesitan dos.', mal: 'if opcion = 1:\n    print("Suma")', bien: 'if opcion == 1:\n    print("Suma")' },
    { titulo: 'Olvidé los dos puntos o los espacios', explicacion: 'El if termina en dos puntos, y lo que va adentro empieza con 4 espacios. Sin eso Python no sabe qué va adentro.', mal: 'if edad >= 18\nprint("Mayor")', bien: 'if edad >= 18:\n    print("Mayor")' },
    { titulo: 'Le puse una condición al else', explicacion: 'else es "para todo lo demás", así que no lleva pregunta. Si necesitas otra pregunta, usa elif.', mal: 'if edad >= 18:\n    print("Mayor")\nelse edad < 18:\n    print("Menor")', bien: 'if edad >= 18:\n    print("Mayor")\nelse:\n    print("Menor")' },
  ],
  enCorto: ['<code>if</code> = si. <code>elif</code> = si no, pero si. <code>else</code> = si no.', 'Dos puntos al final, y 4 espacios en lo que va adentro.', 'Empieza por la pregunta más difícil de cumplir.'],
  ejercicios: [
    {
      id: 'condicionales-par', titulo: 'Par o impar', dificultad: 1,
      enunciado: '<p>Pide un número entero y muestra <code>Par</code> o <code>Impar</code>.</p>',
      pistas: ['Un número es par si al dividirlo entre 2 no sobra nada.', 'Para preguntar si no sobra nada: <code>numero % 2 == 0</code>.'],
      inicial: 'numero = int(input("Número: "))\n',
      solucion: 'numero = int(input("Número: "))\nif numero % 2 == 0:\n    print("Par")\nelse:\n    print("Impar")',
      explicacion: 'Al repartir entre 2 solo pueden pasar dos cosas: no sobra nada (par) o sobra 1 (impar).',
      casos: [{ entradas: ['8'], salida: 'Par' }, { entradas: ['7'], salida: 'Impar' }, { entradas: ['0'], salida: 'Par' }],
    },
    {
      id: 'condicionales-sesion', titulo: 'Inicio de sesión', dificultad: 2,
      enunciado: '<p>El usuario correcto es <code>admin</code> y la contraseña es <code>python</code>. Pide ambos y muestra <code>Bienvenido al sistema</code> o <code>Datos incorrectos</code>.</p>',
      pistas: ['Los dos datos deben ser correctos a la vez.', 'Une las comparaciones con <code>and</code>.'],
      inicial: 'usuario = input("Usuario: ")\nclave = input("Contraseña: ")\n',
      solucion: 'usuario = input("Usuario: ")\nclave = input("Contraseña: ")\nif usuario == "admin" and clave == "python":\n    print("Bienvenido al sistema")\nelse:\n    print("Datos incorrectos")',
      explicacion: 'Con and basta que uno de los datos falle para ir al else. Un sistema real nunca guarda la contraseña escrita en el código.',
      casos: [{ entradas: ['admin', 'python'], salida: 'Bienvenido al sistema' }, { entradas: ['admin', '1234'], salida: 'Datos incorrectos' }, { entradas: ['ana', 'python'], salida: 'Datos incorrectos' }],
    },
    {
      id: 'condicionales-nota', titulo: 'Clasificar una nota', dificultad: 2,
      enunciado: '<p>Pide una nota y muestra <code>Excelente</code> si es 4.5 o más, <code>Aprobado</code> si es 3.0 o más, y <code>Reprobado</code> en otro caso.</p>',
      pistas: ['Son tres caminos: <code>if</code>, <code>elif</code> y <code>else</code>.', 'Empieza por la más difícil: ¿es 4.5 o más?'],
      inicial: 'nota = float(input("Nota: "))\n',
      solucion: 'nota = float(input("Nota: "))\nif nota >= 4.5:\n    print("Excelente")\nelif nota >= 3.0:\n    print("Aprobado")\nelse:\n    print("Reprobado")',
      explicacion: 'Si preguntaras primero por nota >= 3.0, un 4.8 entraría ahí y nunca llegaría a Excelente.',
      casos: [{ entradas: ['4.5'], salida: 'Excelente' }, { entradas: ['3.0'], salida: 'Aprobado' }, { entradas: ['2.9'], salida: 'Reprobado' }],
    },
    {
      id: 'condicionales-mayor-tres', titulo: 'El mayor de tres', dificultad: 3,
      enunciado: '<p>Pide tres números y muestra el mayor. Puede haber números repetidos.</p>',
      pistas: ['El primero es el mayor si es mayor o igual que los otros dos.', 'Si el primero no fue, compara solo el segundo con el tercero.', 'Prueba con 5, 5 y 2: usa <code>&gt;=</code> para que los empates funcionen.'],
      inicial: 'a = int(input("a: "))\nb = int(input("b: "))\nc = int(input("c: "))\n',
      solucion: 'a = int(input("a: "))\nb = int(input("b: "))\nc = int(input("c: "))\nif a >= b and a >= c:\n    print("Mayor:", a)\nelif b >= c:\n    print("Mayor:", b)\nelse:\n    print("Mayor:", c)',
      explicacion: '¿Por qué >= y no >? Prueba con 5, 5 y 2. Con > ningún 5 le gana al otro, y el programa diría que el mayor es 2.',
      requiere: [{ patron: '\\bmax\\s*\\(', prohibido: true, mensaje: 'Resuélvelo sin max().' }],
      casos: [{ entradas: ['12', '45', '7'], salida: 'Mayor: 45' }, { entradas: ['5', '5', '2'], salida: 'Mayor: 5' }, { entradas: ['1', '2', '9'], salida: 'Mayor: 9' }, { entradas: ['30', '4', '30'], salida: 'Mayor: 30' }],
    },
    {
      id: 'condicionales-calculadora', titulo: 'Calculadora completa', dificultad: 4,
      enunciado: '<p>Pide dos números y luego el signo de la cuenta (<code>+</code>, <code>-</code>, <code>*</code> o <code>/</code>). Muestra <code>Resultado:</code> y el valor. Si se intenta dividir entre cero, muestra <code>No se puede dividir entre cero</code>. Si escriben otro signo, muestra <code>Operador no válido</code>.</p>',
      pistas: ['El signo es un texto. Se pregunta así: <code>operador == "+"</code>.', 'En la división puede haber un problema. Pregunta primero por él: <code>operador == "/" and num2 == 0</code>.', 'Deja el <code>else</code> para cuando escriban cualquier otro signo.'],
      inicial: 'num1 = float(input("Primer número: "))\nnum2 = float(input("Segundo número: "))\noperador = input("Operador: ")\n',
      solucion: 'num1 = float(input("Primer número: "))\nnum2 = float(input("Segundo número: "))\noperador = input("Operador: ")\n\nif operador == "+":\n    print("Resultado:", num1 + num2)\nelif operador == "-":\n    print("Resultado:", num1 - num2)\nelif operador == "*":\n    print("Resultado:", num1 * num2)\nelif operador == "/" and num2 == 0:\n    print("No se puede dividir entre cero")\nelif operador == "/":\n    print("Resultado:", num1 / num2)\nelse:\n    print("Operador no válido")',
      explicacion: 'Primero se pregunta por la división entre cero. Si no es ese el caso, ya se puede dividir tranquilo.',
      casos: [{ entradas: ['10', '4', '-'], salida: 'Resultado: 6.0' }, { entradas: ['10', '0', '/'], salida: 'No se puede dividir entre cero' }, { entradas: ['9', '2', '/'], salida: 'Resultado: 4.5' }, { entradas: ['9', '0', 'x'], salida: 'Operador no válido' }, { entradas: ['3', '5', '*'], salida: 'Resultado: 15.0' }, { entradas: ['3', '5', '+'], salida: 'Resultado: 8.0' }],
    },
  ],
};
