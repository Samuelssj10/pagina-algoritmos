export default {
  id: 'manejo-errores',
  titulo: 'Manejo de errores',
  resumen: 'Evitar que el programa se cierre cuando algo sale mal.',
  avanzado: true,
  teoria: [
    {
      titulo: 'Una red de seguridad',
      html: `<p>Si pides una edad y escriben "veinte", <code>int()</code> falla y el programa se cierra. Con <code>try</code> y <code>except</code> pones una red, como en el circo: <b>intenta</b> esto y, <b>si falla</b>, haz esto otro.</p>`,
      ejemplo: { codigo: `try:
    edad = int(input("Edad: "))
    print("El próximo año:", edad + 1)
except ValueError:
    print("Eso no es un número entero")`, entradas: ['veinte'] },
      despues: '<p>Cuando una línea del <code>try</code> falla, las siguientes se saltan y Python va directo al <code>except</code>.</p>',
    },
    {
      titulo: 'Cada error tiene nombre',
      html: `<table><tr><th>Error</th><th>Cuándo ocurre</th></tr><tr><td><code>ValueError</code></td><td>Convertir un texto que no es número</td></tr><tr><td><code>ZeroDivisionError</code></td><td>Dividir entre cero</td></tr><tr><td><code>IndexError</code></td><td>Posición que no existe en una lista</td></tr><tr><td><code>KeyError</code></td><td>Clave que no existe en un diccionario</td></tr></table>
<p>Puedes poner varios <code>except</code>, uno por cada problema que esperas.</p>`,
      ejemplo: { codigo: `try:
    a = int(input("Dividendo: "))
    b = int(input("Divisor: "))
    print("Resultado:", a / b)
except ValueError:
    print("Escribe solo números")
except ZeroDivisionError:
    print("No se puede dividir entre cero")`, entradas: ['8', '0'] },
    },
    {
      titulo: 'Preguntar hasta que esté bien',
      html: `<p>Une la red con un ciclo y tendrás una entrada de datos a prueba de equivocaciones. El <code>break</code> solo se alcanza si la conversión funcionó.</p>`,
      ejemplo: { codigo: `while True:
    try:
        cantidad = int(input("Cantidad: "))
        break
    except ValueError:
        print("Intenta de nuevo")
print("Cantidad guardada:", cantidad)`, entradas: ['x', '5'] },
    },
    {
      titulo: '¿if o try?',
      html: `<p>Si puedes revisar antes con una pregunta sencilla, como si el divisor es 0, usa <code>if</code>. Usa <code>try</code> cuando la forma más clara de saber si algo funciona es intentarlo, como convertir un texto en número.</p>`,
    },
  ],
  errores: [
    { titulo: 'except sin nombre', explicacion: 'Atrapa todo, hasta tus errores de escritura, y te oculta el verdadero problema. Nombra el error que esperas.', mal: 'try:\n    n = int(input("N: "))\n    prin(n)\nexcept:\n    print("No es un número")', bien: 'try:\n    n = int(input("N: "))\n    print(n)\nexcept ValueError:\n    print("No es un número")' },
    { titulo: 'La conversión quedó fuera del try', explicacion: 'La red solo protege lo que está dentro de ella.', mal: 'n = int(input("N: "))\ntry:\n    print(n + 1)\nexcept ValueError:\n    print("No es un número")', bien: 'try:\n    n = int(input("N: "))\n    print(n + 1)\nexcept ValueError:\n    print("No es un número")' },
    { titulo: 'Callar el error con pass', explicacion: 'El programa sigue como si nada y falla más adelante, donde cuesta más entenderlo.', mal: 'try:\n    n = int(input("N: "))\nexcept ValueError:\n    pass\nprint(n)', bien: 'try:\n    n = int(input("N: "))\nexcept ValueError:\n    print("Usaré 0")\n    n = 0\nprint(n)' },
  ],
  ejercicios: [
    {
      id: 'errores-doble', titulo: 'El doble, sin caídas', dificultad: 2,
      enunciado: '<p>Pide un número entero y muestra <code>Doble:</code> con el resultado. Si no es un entero, muestra <code>Dato no válido</code>.</p>',
      pistas: ['La conversión con <code>int()</code> debe estar dentro del <code>try</code>.', 'El error que produce <code>int("hola")</code> es <code>ValueError</code>.'],
      inicial: 'n = int(input("Número: "))\nprint("Doble:", n * 2)\n',
      solucion: 'try:\n    n = int(input("Número: "))\n    print("Doble:", n * 2)\nexcept ValueError:\n    print("Dato no válido")',
      explicacion: 'Si la conversión falla, el print() del resultado se salta y se ejecuta el except.',
      requiere: [{ patron: '\\btry\\b', mensaje: 'Usa try y except.' }],
      casos: [{ entradas: ['hola'], salida: 'Dato no válido' }, { entradas: ['21'], salida: 'Doble: 42' }],
    },
    {
      id: 'errores-division', titulo: 'División protegida', dificultad: 3,
      enunciado: '<p>Pide dos números y muestra <code>Resultado:</code> con la división. Si alguno no es número, muestra <code>Escribe solo números</code>. Si el segundo es 0, muestra <code>No se puede dividir entre cero</code>.</p>',
      pistas: ['Puedes poner dos <code>except</code> seguidos.', 'Los errores son <code>ValueError</code> y <code>ZeroDivisionError</code>.'],
      inicial: '# Escribe tu programa aquí\n',
      solucion: 'try:\n    a = float(input("Primer número: "))\n    b = float(input("Segundo número: "))\n    print("Resultado:", a / b)\nexcept ValueError:\n    print("Escribe solo números")\nexcept ZeroDivisionError:\n    print("No se puede dividir entre cero")',
      explicacion: 'Python busca el except que coincide con el error ocurrido y ejecuta solo ese.',
      requiere: [{ patron: '\\btry\\b', mensaje: 'Usa try y except.' }],
      casos: [{ entradas: ['9', '2'], salida: 'Resultado: 4.5' }, { entradas: ['9', '0'], salida: 'No se puede dividir entre cero' }, { entradas: ['9', 'dos'], salida: 'Escribe solo números' }],
    },
    {
      id: 'errores-insistir', titulo: 'Insistir hasta lograrlo', dificultad: 3,
      enunciado: '<p>Pide una edad hasta que escriban un entero. Por cada error muestra <code>Intenta de nuevo</code>. Al final muestra <code>Edad:</code> con el valor.</p>',
      pistas: ['Usa <code>while True</code> con el <code>try</code> adentro.', 'Pon <code>break</code> justo después de la conversión.'],
      inicial: '# Escribe tu programa aquí\n',
      solucion: 'while True:\n    try:\n        edad = int(input("Edad: "))\n        break\n    except ValueError:\n        print("Intenta de nuevo")\nprint("Edad:", edad)',
      explicacion: 'Si int() falla, nunca se llega al break y el ciclo da otra vuelta.',
      requiere: [{ patron: '\\btry\\b', mensaje: 'Usa try y except.' }, { patron: '\\bwhile\\b', mensaje: 'Usa un ciclo while.' }],
      casos: [{ entradas: ['abc', '4.5', '20'], salida: 'Intenta de nuevo\nIntenta de nuevo\nEdad: 20' }, { entradas: ['33'], salida: 'Edad: 33' }],
    },
    {
      id: 'errores-sumar-validos', titulo: 'Sumar solo lo que sirve', dificultad: 4,
      enunciado: '<p>Lee datos hasta que escriban <code>fin</code>. Suma los que sean enteros y cuenta los que no. Muestra <code>Suma:</code> y <code>Ignorados:</code>.</p>',
      pistas: ['Lee como texto y compara con <code>fin</code> antes de convertir.', 'Dentro del <code>try</code>: <code>suma += int(dato)</code>. En el <code>except</code>: aumenta el contador.'],
      inicial: 'suma = 0\nignorados = 0\n',
      solucion: 'suma = 0\nignorados = 0\ndato = input("Dato: ")\nwhile dato != "fin":\n    try:\n        suma += int(dato)\n    except ValueError:\n        ignorados += 1\n    dato = input("Dato: ")\nprint("Suma:", suma)\nprint("Ignorados:", ignorados)',
      explicacion: 'El try está dentro del ciclo. Si estuviera por fuera, el primer dato malo terminaría toda la lectura.',
      requiere: [{ patron: '\\btry\\b', mensaje: 'Usa try y except.' }],
      casos: [{ entradas: ['10', 'x', '5', '-3', 'fin'], salida: 'Suma: 12\nIgnorados: 1' }, { entradas: ['a', 'b', 'fin'], salida: 'Suma: 0\nIgnorados: 2' }],
    },
    {
      id: 'errores-pedir-nota', titulo: 'Una función a prueba de todo', dificultad: 5,
      enunciado: '<p>Crea <code>pedir_nota()</code>, que pida una nota hasta recibir un número entre 0 y 5 y la devuelva. Si no es número, muestra <code>No es un número</code>. Si está fuera del rango, muestra <code>Fuera de rango</code>. Úsala para leer 2 notas y mostrar su promedio.</p>',
      pistas: ['Dentro de la función: <code>while True</code>, <code>try</code> y un <code>if</code>.', 'Cuando la nota sea correcta, <code>return nota</code> termina el ciclo y la función.'],
      inicial: '# Escribe tu programa aquí\n',
      solucion: 'def pedir_nota():\n    while True:\n        try:\n            nota = float(input("Nota: "))\n            if 0 <= nota <= 5:\n                return nota\n            print("Fuera de rango")\n        except ValueError:\n            print("No es un número")\n\n\na = pedir_nota()\nb = pedir_nota()\nprint("Promedio:", (a + b) / 2)',
      explicacion: 'Reúne casi toda la ruta: función, ciclo, condicional y manejo de errores. El programa principal queda en tres líneas.',
      requiere: [{ patron: 'def\\s+pedir_nota\\s*\\(', mensaje: 'Define la función pedir_nota.' }, { patron: '\\btry\\b', mensaje: 'Usa try y except.' }],
      casos: [{ entradas: ['4', '3'], salida: 'Promedio: 3.5' }, { entradas: ['hola', '9', '5', '-1', '4'], salida: 'No es un número\nFuera de rango\nFuera de rango\nPromedio: 4.5' }],
    },
  ],
};
