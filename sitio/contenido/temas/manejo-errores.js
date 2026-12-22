export default {
  id: 'manejo-errores',
  titulo: 'Que el programa no se caiga',
  resumen: 'Manejar errores para que el programa siga cuando algo sale mal.',
  avanzado: true,
  teoria: [
    {
      titulo: 'Una malla de seguridad',
      html: `<p>Pides la edad, alguien escribe "veinte" y tu programa se cierra. Qué rabia. Con <code>try</code> y <code>except</code> le pones una malla debajo, como la de los trapecistas: si algo falla, cae en la malla y el programa sigue.</p>
<ul><li><code>try</code> significa <b>intenta</b> esto.</li><li><code>except</code> significa <b>si falla</b>, haz esto otro.</li></ul>`,
      ejemplo: {
        codigo: `try:
    edad = int(input("Edad: "))
    print("El otro año tendrás", edad + 1)
except ValueError:
    print("Escríbela con números, por favor")`,
        entradas: ['veinte'],
        salida: `Edad: veinte
Escríbela con números, por favor`,
        pasos: ['Intenta lo que sigue.', 'Con "veinte" falla aquí, porque no se puede convertir en número.', 'Como falló antes, se salta esta línea.', 'Cae en la malla. <code>ValueError</code> es el nombre del error "ese dato no sirve".', 'Muestra un mensaje amable en vez de cerrarse.'],
      },
    },
    {
      titulo: 'Los errores tienen nombre',
      html: `<p>No tienes que aprendértelos. Cuando un programa falla, Python te dice cuál fue. Estos son los más comunes:</p>
<table><tr><th>Nombre</th><th>Qué pasó</th></tr><tr><td><code>ValueError</code></td><td>Escribieron letras donde iba un número</td></tr><tr><td><code>ZeroDivisionError</code></td><td>Se dividió entre cero</td></tr><tr><td><code>IndexError</code></td><td>Ese puesto de la lista no existe</td></tr><tr><td><code>KeyError</code></td><td>Ese nombre no está en el diccionario</td></tr></table>
<p>Puedes poner una malla para cada uno:</p>`,
      ejemplo: {
        codigo: `try:
    dulces = int(input("Dulces: "))
    ninos = int(input("Niños: "))
    print("A cada uno:", dulces // ninos)
except ValueError:
    print("Solo números, por favor")
except ZeroDivisionError:
    print("No hay niños para repartir")`,
        entradas: ['8', '0'],
        salida: `Dulces: 8
Niños: 0
No hay niños para repartir`,
        pasos: ['Intenta todo esto.', 'Pide los dulces.', 'Pide los niños. Escribieron 0.', 'Falla: no se puede repartir entre cero.', 'Esta malla es para letras. No es el caso.', 'Se la salta.', 'Esta sí es: división entre cero.', 'Muestra el mensaje que corresponde.'],
      },
    },
    {
      titulo: 'Insistir hasta que lo escriban bien',
      html: `<p>Junta la malla con un ciclo y tendrás un programa muy paciente: pregunta una y otra vez hasta recibir un número.</p>`,
      ejemplo: {
        codigo: `while True:
    try:
        cantidad = int(input("Cantidad: "))
        break
    except ValueError:
        print("Prueba otra vez")
print("Guardé:", cantidad)`,
        entradas: ['x', '5'],
        salida: `Cantidad: x
Prueba otra vez
Cantidad: 5
Guardé: 5`,
        pasos: ['Repite hasta que haya un <code>break</code>.', 'Intenta…', '…pedir un número.', 'Si llegó hasta aquí, todo salió bien: sale del ciclo.', 'Si falló, cae aquí…', '…avisa y vuelve a empezar.', 'Ya tiene un número de verdad.'],
      },
    },
  ],
  errores: [
    { titulo: 'La malla no me sirvió', explicacion: 'Lo que falla está arriba, por fuera del try. La malla solo protege lo que está adentro.', mal: 'n = int(input("Número: "))\ntry:\n    print(n + 1)\nexcept ValueError:\n    print("No es un número")', bien: 'try:\n    n = int(input("Número: "))\n    print(n + 1)\nexcept ValueError:\n    print("No es un número")' },
    { titulo: 'Escribí except solo, sin nombre', explicacion: 'Así atrapa cualquier error, hasta los tuyos al escribir. En el ejemplo, prin está mal escrito, pero el programa le echa la culpa a la persona. Ponle el nombre del error.', mal: 'try:\n    n = int(input("Número: "))\n    prin(n)\nexcept:\n    print("No es un número")', bien: 'try:\n    n = int(input("Número: "))\n    print(n)\nexcept ValueError:\n    print("No es un número")' },
    { titulo: 'Usé la variable después de que falló', explicacion: 'Si la conversión falló, n nunca se creó. Dale un valor también en el except.', mal: 'try:\n    n = int(input("Número: "))\nexcept ValueError:\n    print("No sirve")\nprint(n)', bien: 'try:\n    n = int(input("Número: "))\nexcept ValueError:\n    print("No sirve, uso 0")\n    n = 0\nprint(n)' },
  ],
  enCorto: ['<code>try</code>: intenta. <code>except</code>: si falla, haz esto.', 'Pon adentro del <code>try</code> lo que puede fallar.', 'Escribe el nombre del error: <code>except ValueError:</code>'],
  ejercicios: [
    {
      id: 'errores-doble', titulo: 'El doble, sin caídas', dificultad: 2,
      enunciado: '<p>Pide un número entero y muestra <code>Doble:</code> con el resultado. Si no es un entero, muestra <code>Dato no válido</code>.</p>',
      pistas: ['Lo que puede fallar es el <code>int()</code>. Ponlo adentro del <code>try</code>.', 'El error que produce <code>int("hola")</code> es <code>ValueError</code>.'],
      inicial: 'n = int(input("Número: "))\nprint("Doble:", n * 2)\n',
      solucion: 'try:\n    n = int(input("Número: "))\n    print("Doble:", n * 2)\nexcept ValueError:\n    print("Dato no válido")',
      explicacion: 'Si no es un número, Python se salta el resto del try y va directo al except.',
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
      pistas: ['Usa <code>while True</code> con el <code>try</code> adentro.', 'Pon <code>break</code> justo debajo del <code>int(input())</code>.'],
      inicial: '# Escribe tu programa aquí\n',
      solucion: 'while True:\n    try:\n        edad = int(input("Edad: "))\n        break\n    except ValueError:\n        print("Intenta de nuevo")\nprint("Edad:", edad)',
      explicacion: 'Si int() falla, nunca se llega al break y el ciclo da otra vuelta.',
      requiere: [{ patron: '\\btry\\b', mensaje: 'Usa try y except.' }, { patron: '\\bwhile\\b', mensaje: 'Usa un ciclo while.' }],
      casos: [{ entradas: ['abc', '4.5', '20'], salida: 'Intenta de nuevo\nIntenta de nuevo\nEdad: 20' }, { entradas: ['33'], salida: 'Edad: 33' }],
    },
    {
      id: 'errores-sumar-validos', titulo: 'Sumar solo lo que sirve', dificultad: 4,
      enunciado: '<p>Lee datos hasta que escriban <code>fin</code>. Suma los que sean enteros y cuenta los que no. Muestra <code>Suma:</code> y <code>Ignorados:</code>.</p>',
      pistas: ['Primero pide el dato como texto y mira si es <code>fin</code>. Conviértelo después.', 'Dentro del <code>try</code>: <code>suma += int(dato)</code>. En el <code>except</code>: aumenta el contador.'],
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
      explicacion: 'Aquí usaste casi todo lo que aprendiste. ¡Mira hasta dónde llegaste!',
      requiere: [{ patron: 'def\\s+pedir_nota\\s*\\(', mensaje: 'Define la función pedir_nota.' }, { patron: '\\btry\\b', mensaje: 'Usa try y except.' }],
      casos: [{ entradas: ['4', '3'], salida: 'Promedio: 3.5' }, { entradas: ['hola', '9', '5', '-1', '4'], salida: 'No es un número\nFuera de rango\nFuera de rango\nPromedio: 4.5' }],
    },
  ],
};
