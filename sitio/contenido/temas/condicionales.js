export default {
  id: 'condicionales',
  titulo: 'Condicionales: if, elif y else',
  resumen: 'Hacer que el programa tome decisiones según los datos.',
  teoria: [
    {
      titulo: 'Un cruce en el camino',
      html: `<p>Hasta ahora el programa siempre hacía lo mismo. Con <code>if</code> elige: <b>si</b> la condición es verdadera hace una cosa; <b>si no</b> (<code>else</code>), hace otra. Solo se recorre uno de los dos caminos.</p>`,
      ejemplo: { codigo: `edad = int(input("Edad: "))

if edad >= 18:
    print("Eres mayor de edad")
else:
    print("Eres menor de edad")`, entradas: ['18'] },
      despues: '<p>Fíjate en dos detalles: los <b>dos puntos</b> al final de la condición y la <b>sangría</b> de 4 espacios. La sangría le dice a Python qué líneas pertenecen a cada camino.</p>',
    },
    {
      titulo: 'Más de dos opciones: elif',
      html: `<p><code>elif</code> significa "si no, pero si…". Python revisa las condiciones de arriba hacia abajo, entra en la <b>primera</b> que se cumpla y se salta las demás. El <code>else</code> recoge todo lo que no entró en ninguna.</p>`,
      ejemplo: { codigo: `num = float(input("Número: "))

if num > 0:
    print("Positivo")
elif num < 0:
    print("Negativo")
else:
    print("Cero")`, entradas: ['-3'] },
    },
    {
      titulo: 'El orden importa',
      html: `<p>Al clasificar por rangos, ve de un extremo al otro. Como cada <code>elif</code> solo se revisa si los anteriores fallaron, no necesitas repetir el límite anterior.</p>`,
      ejemplo: { codigo: `imc = 27
if imc < 18.5:
    print("Bajo peso")
elif imc < 25:
    print("Peso normal")
elif imc < 30:
    print("Sobrepeso")
else:
    print("Obesidad")` },
    },
    {
      titulo: 'Varios if seguidos no son lo mismo que elif',
      html: `<p>Con <code>if</code> separados se revisan <b>todos</b>. Úsalos cuando las decisiones son independientes, como los extras de un pedido. Usa <code>elif</code> cuando solo puede cumplirse una opción.</p>`,
      ejemplo: { codigo: `precio = 25000
borde = "si"
domicilio = "si"
if borde == "si":
    precio = precio + 5000
if domicilio == "si":
    precio = precio + 4000
print("Total:", precio)` },
    },
  ],
  errores: [
    { titulo: 'Usar = en la condición', explicacion: 'Un = guarda un valor; para comparar se usan dos.', mal: 'if opcion = 1:\n    print("Suma")', bien: 'if opcion == 1:\n    print("Suma")' },
    { titulo: 'Olvidar los dos puntos o la sangría', explicacion: 'Toda línea con if, elif o else termina en dos puntos y su contenido va 4 espacios adentro.', mal: 'if edad >= 18\nprint("Mayor")', bien: 'if edad >= 18:\n    print("Mayor")' },
    { titulo: 'Un else que supone demasiado', explicacion: 'El else atrapa todo lo demás. Aquí, si alguien escribe el operador "x", el mensaje habla de dividir entre 0, que no es lo que pasó.', mal: 'if operador == "/" and num2 != 0:\n    print(num1 / num2)\nelse:\n    print("No se puede dividir entre 0")', bien: 'if operador != "/":\n    print("Operador no válido")\nelif num2 == 0:\n    print("No se puede dividir entre 0")\nelse:\n    print(num1 / num2)' },
  ],
  ejercicios: [
    {
      id: 'condicionales-par', titulo: 'Par o impar', dificultad: 1,
      enunciado: '<p>Pide un número entero y muestra <code>Par</code> o <code>Impar</code>.</p>',
      pistas: ['Un número es par si al dividirlo entre 2 no sobra nada.', 'La condición es <code>numero % 2 == 0</code>.'],
      inicial: 'numero = int(input("Número: "))\n',
      solucion: 'numero = int(input("Número: "))\nif numero % 2 == 0:\n    print("Par")\nelse:\n    print("Impar")',
      explicacion: 'El módulo % 2 solo puede dar 0 o 1, así que if y else cubren todos los casos.',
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
      pistas: ['Son tres caminos: <code>if</code>, <code>elif</code> y <code>else</code>.', 'Empieza por la condición más exigente.'],
      inicial: 'nota = float(input("Nota: "))\n',
      solucion: 'nota = float(input("Nota: "))\nif nota >= 4.5:\n    print("Excelente")\nelif nota >= 3.0:\n    print("Aprobado")\nelse:\n    print("Reprobado")',
      explicacion: 'Si preguntaras primero por nota >= 3.0, un 4.8 entraría ahí y nunca llegaría a Excelente.',
      casos: [{ entradas: ['4.5'], salida: 'Excelente' }, { entradas: ['3.0'], salida: 'Aprobado' }, { entradas: ['2.9'], salida: 'Reprobado' }],
    },
    {
      id: 'condicionales-mayor-tres', titulo: 'El mayor de tres', dificultad: 3,
      enunciado: '<p>Pide tres números y muestra el mayor. Pueden repetirse. No uses <code>max()</code>.</p>',
      pistas: ['El primero es el mayor si es mayor o igual que los otros dos.', 'Si el primero no fue, compara solo el segundo con el tercero.', 'Prueba con 5, 5 y 2: usa <code>&gt;=</code> para que los empates funcionen.'],
      inicial: 'a = int(input("a: "))\nb = int(input("b: "))\nc = int(input("c: "))\n',
      solucion: 'a = int(input("a: "))\nb = int(input("b: "))\nc = int(input("c: "))\nif a >= b and a >= c:\n    print("Mayor:", a)\nelif b >= c:\n    print("Mayor:", b)\nelse:\n    print("Mayor:", c)',
      explicacion: 'Con > en lugar de >=, los números 5, 5 y 2 terminarían en el else y el programa diría que el mayor es 2.',
      requiere: [{ patron: '\\bmax\\s*\\(', prohibido: true, mensaje: 'Resuélvelo sin max().' }],
      casos: [{ entradas: ['12', '45', '7'], salida: 'Mayor: 45' }, { entradas: ['5', '5', '2'], salida: 'Mayor: 5' }, { entradas: ['1', '2', '9'], salida: 'Mayor: 9' }, { entradas: ['30', '4', '30'], salida: 'Mayor: 30' }],
    },
    {
      id: 'condicionales-calculadora', titulo: 'Calculadora completa', dificultad: 4,
      enunciado: '<p>Pide dos números y un operador (<code>+</code>, <code>-</code>, <code>*</code> o <code>/</code>). Muestra <code>Resultado:</code> y el valor. Si se intenta dividir entre cero, muestra <code>No se puede dividir entre cero</code>. Si el operador es otro, muestra <code>Operador no válido</code>.</p>',
      pistas: ['El operador es un texto: compáralo con <code>"+"</code>, <code>"-"</code>, etc.', 'La división tiene dos situaciones. Revisa primero la peligrosa: <code>operador == "/" and num2 == 0</code>.', 'Deja el <code>else</code> solo para los operadores desconocidos.'],
      inicial: 'num1 = float(input("Primer número: "))\nnum2 = float(input("Segundo número: "))\noperador = input("Operador: ")\n',
      solucion: 'num1 = float(input("Primer número: "))\nnum2 = float(input("Segundo número: "))\noperador = input("Operador: ")\n\nif operador == "+":\n    print("Resultado:", num1 + num2)\nelif operador == "-":\n    print("Resultado:", num1 - num2)\nelif operador == "*":\n    print("Resultado:", num1 * num2)\nelif operador == "/" and num2 == 0:\n    print("No se puede dividir entre cero")\nelif operador == "/":\n    print("Resultado:", num1 / num2)\nelse:\n    print("Operador no válido")',
      explicacion: 'Al revisar primero la división entre cero, la siguiente condición ya puede dividir con seguridad.',
      casos: [{ entradas: ['10', '4', '-'], salida: 'Resultado: 6.0' }, { entradas: ['10', '0', '/'], salida: 'No se puede dividir entre cero' }, { entradas: ['9', '2', '/'], salida: 'Resultado: 4.5' }, { entradas: ['9', '0', 'x'], salida: 'Operador no válido' }, { entradas: ['3', '5', '*'], salida: 'Resultado: 15.0' }, { entradas: ['3', '5', '+'], salida: 'Resultado: 8.0' }],
    },
  ],
};
