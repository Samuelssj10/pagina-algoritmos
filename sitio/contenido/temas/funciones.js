export default {
  id: 'funciones',
  titulo: 'Funciones',
  resumen: 'Crear tus propias instrucciones con def y return.',
  avanzado: true,
  teoria: [
    {
      titulo: 'Una máquina con entrada y salida',
      html: `<p>Una licuadora recibe fruta y entrega jugo, sin que pienses en el motor cada vez. Una <b>función</b> es igual: recibe datos (<b>parámetros</b>), hace su trabajo y entrega un resultado con <code>return</code>. Ya usabas funciones hechas por otros: <code>print()</code>, <code>len()</code>, <code>round()</code>.</p>`,
      ejemplo: { codigo: `def calcular_iva(precio):
    return precio * 19 / 100

print(calcular_iva(10000))
print(calcular_iva(50000))` },
      despues: '<p><code>def</code> solo <b>define</b> la máquina. No trabaja hasta que la <b>llamas</b> por su nombre con paréntesis.</p>',
    },
    {
      titulo: 'return no es print',
      html: `<p><code>print()</code> muestra algo a la persona. <code>return</code> entrega el valor al programa para que siga usándolo. Al llegar a un <code>return</code>, la función termina.</p>`,
      ejemplo: { codigo: `def promedio(a, b, c):
    return (a + b + c) / 3

nota = promedio(4, 3, 5)
if nota >= 3:
    print("Aprobó con", nota)` },
    },
    {
      titulo: 'Lo que pasa en la función se queda en ella',
      html: `<p>Las variables creadas dentro de una función no existen afuera. Es una ventaja: puedes usar nombres simples sin dañar el resto del programa. Lo que necesites afuera, entrégalo con <code>return</code>.</p>`,
    },
    {
      titulo: 'Dividir un problema',
      html: `<p>Las funciones evitan copiar y pegar, y convierten un problema grande en varios pequeños con nombre. Compara este código con los ciclos anidados de los números primos.</p>`,
      ejemplo: { codigo: `def es_primo(n):
    if n < 2:
        return False
    for d in range(2, n):
        if n % d == 0:
            return False
    return True

for numero in range(1, 20):
    if es_primo(numero):
        print(numero, end=" ")
print()` },
    },
  ],
  errores: [
    { titulo: 'Olvidar el return', explicacion: 'Sin return, la función entrega None y el resultado se pierde.', mal: 'def doble(n):\n    n * 2\n\nprint(doble(4))', bien: 'def doble(n):\n    return n * 2\n\nprint(doble(4))' },
    { titulo: 'Definirla y nunca llamarla', explicacion: 'El programa termina sin mostrar nada, porque nadie encendió la máquina.', mal: 'def saludar():\n    print("Hola")', bien: 'def saludar():\n    print("Hola")\n\nsaludar()' },
    { titulo: 'return dentro del ciclo antes de tiempo', explicacion: 'Con esa sangría la función termina en la primera vuelta.', mal: 'def sumar(lista):\n    total = 0\n    for n in lista:\n        total += n\n        return total', bien: 'def sumar(lista):\n    total = 0\n    for n in lista:\n        total += n\n    return total' },
  ],
  ejercicios: [
    {
      id: 'funciones-area', titulo: 'Tu primera función', dificultad: 2,
      enunciado: '<p>Crea la función <code>area(base, altura)</code> que devuelva el área de un rectángulo. El resto del programa ya está escrito.</p>',
      pistas: ['La función va arriba, antes de usarla.', 'Usa <code>return</code>, no <code>print()</code>.'],
      inicial: '# Define aquí la función area\n\n\nb = float(input("Base: "))\nh = float(input("Altura: "))\nprint("Área:", area(b, h))\n',
      solucion: 'def area(base, altura):\n    return base * altura\n\n\nb = float(input("Base: "))\nh = float(input("Altura: "))\nprint("Área:", area(b, h))',
      explicacion: 'Los valores de b y h entran como base y altura. Los nombres no tienen que coincidir: importa el orden.',
      requiere: [{ patron: 'def\\s+area\\s*\\(', mensaje: 'Define la función area.' }],
      casos: [{ entradas: ['5', '3'], salida: 'Área: 15.0' }, { entradas: ['2.5', '2'], salida: 'Área: 5.0' }],
    },
    {
      id: 'funciones-clasificar', titulo: 'Clasificar con una función', dificultad: 3,
      enunciado: '<p>Crea <code>clasificar(nota)</code>, que devuelva <code>Excelente</code> (4.5 o más), <code>Aprobado</code> (3.0 o más) o <code>Reprobado</code>. Luego pide 2 notas y muestra la clasificación de cada una.</p>',
      pistas: ['Pon un <code>return</code> en cada camino del condicional.', 'Llama a la función dentro de un <code>for</code> de 2 vueltas.'],
      inicial: '# Escribe tu programa aquí\n',
      solucion: 'def clasificar(nota):\n    if nota >= 4.5:\n        return "Excelente"\n    if nota >= 3:\n        return "Aprobado"\n    return "Reprobado"\n\n\nfor i in range(2):\n    print(clasificar(float(input("Nota: "))))',
      explicacion: 'Como return termina la función, no hace falta elif: si llegó a la segunda pregunta es porque la primera falló.',
      requiere: [{ patron: 'def\\s+clasificar\\s*\\(', mensaje: 'Define la función clasificar.' }, { patron: '\\breturn\\b', mensaje: 'Devuelve el resultado con return.' }],
      casos: [{ entradas: ['4.5', '2'], salida: 'Excelente\nReprobado' }, { entradas: ['3', '4.4'], salida: 'Aprobado\nAprobado' }],
    },
    {
      id: 'funciones-parqueadero', titulo: 'Tarifa de parqueadero', dificultad: 3,
      enunciado: '<p>Crea <code>tarifa(tipo, horas)</code>. El <code>carro</code> paga 3000 por hora y la <code>moto</code> 1500. Con más de 5 horas hay 10 % de descuento. Pide el tipo y las horas, y muestra <code>Total:</code>.</p>',
      pistas: ['Primero elige el valor de la hora según el tipo.', 'Calcula el total, aplica el descuento si corresponde y devuélvelo.'],
      inicial: '# Escribe tu programa aquí\n',
      solucion: 'def tarifa(tipo, horas):\n    if tipo == "carro":\n        valor_hora = 3000\n    else:\n        valor_hora = 1500\n    total = valor_hora * horas\n    if horas > 5:\n        total = total - total * 10 / 100\n    return total\n\n\ntipo = input("Tipo (carro/moto): ")\nhoras = int(input("Horas: "))\nprint("Total:", tarifa(tipo, horas))',
      explicacion: 'La función solo calcula; pedir y mostrar datos queda afuera. Así podrías reutilizarla en otro programa.',
      requiere: [{ patron: 'def\\s+tarifa\\s*\\(', mensaje: 'Define la función tarifa.' }],
      casos: [{ entradas: ['carro', '6'], salida: 'Total: 16200.0' }, { entradas: ['moto', '5'], salida: 'Total: 7500' }, { entradas: ['carro', '1'], salida: 'Total: 3000' }],
    },
    {
      id: 'funciones-primos', titulo: 'Primos en un rango', dificultad: 4,
      enunciado: '<p>Crea <code>es_primo(n)</code>, que devuelva True o False. Pide un inicio y un final, y muestra los primos entre ambos (incluidos), uno por línea.</p>',
      pistas: ['Los números menores que 2 no son primos.', 'Si encuentras un divisor, <code>return False</code>. Si termina el ciclo sin encontrar ninguno, <code>return True</code>.', 'El último <code>return</code> va fuera del <code>for</code>.'],
      inicial: '# Escribe tu programa aquí\n',
      solucion: 'def es_primo(n):\n    if n < 2:\n        return False\n    for d in range(2, n):\n        if n % d == 0:\n            return False\n    return True\n\n\ninicio = int(input("Inicio: "))\nfinal = int(input("Final: "))\nfor numero in range(inicio, final + 1):\n    if es_primo(numero):\n        print(numero)',
      explicacion: 'return reemplaza a la bandera y al break: apenas se sabe la respuesta, la función termina.',
      requiere: [{ patron: 'def\\s+es_primo\\s*\\(', mensaje: 'Define la función es_primo.' }],
      casos: [{ entradas: ['10', '20'], salida: '11\n13\n17\n19' }, { entradas: ['0', '3'], salida: '2\n3' }],
    },
    {
      id: 'funciones-envio', titulo: 'Cotizar un envío', dificultad: 5,
      enunciado: `<p>Una empresa cobra según el mayor entre el peso real y el volumétrico (largo × ancho × alto / 5000). Crea dos funciones:</p>
<ul><li><code>peso_facturable(peso, largo, ancho, alto)</code>: devuelve el mayor de los dos pesos.</li><li><code>cotizar(peso, urgente)</code>: devuelve <code>Rechazado</code> si el peso supera 70. Si no, devuelve el costo: peso por 8 si es urgente, o por 2.5 si no.</li></ul>
<p>Pide peso, largo, ancho, alto y si es urgente (<code>si</code>/<code>no</code>). Muestra el peso facturable y el costo.</p>`,
      pistas: ['Resuelve y prueba la primera función antes de escribir la segunda.', 'Lo que devuelve la primera es lo que recibe la segunda.', '<code>urgente</code> puede ser True o False: <code>input(...) == "si"</code>.'],
      inicial: '# Escribe tu programa aquí\n',
      solucion: 'def peso_facturable(peso, largo, ancho, alto):\n    volumetrico = largo * ancho * alto / 5000\n    if volumetrico > peso:\n        return volumetrico\n    return peso\n\n\ndef cotizar(peso, urgente):\n    if peso > 70:\n        return "Rechazado"\n    if urgente:\n        return peso * 8\n    return peso * 2.5\n\n\npeso = float(input("Peso (kg): "))\nlargo = float(input("Largo (cm): "))\nancho = float(input("Ancho (cm): "))\nalto = float(input("Alto (cm): "))\nurgente = input("¿Urgente? (si/no): ") == "si"\n\nfacturable = peso_facturable(peso, largo, ancho, alto)\nprint("Peso facturable:", facturable)\nprint("Costo:", cotizar(facturable, urgente))',
      explicacion: 'Cada función resuelve una sola pregunta. El programa principal queda corto y se lee como una lista de pasos.',
      requiere: [{ patron: 'def\\s+peso_facturable\\s*\\(', mensaje: 'Define la función peso_facturable.' }, { patron: 'def\\s+cotizar\\s*\\(', mensaje: 'Define la función cotizar.' }],
      casos: [{ entradas: ['2', '60', '50', '40', 'no'], salida: 'Peso facturable: 24.0\nCosto: 60.0' }, { entradas: ['10', '20', '20', '20', 'si'], salida: 'Peso facturable: 10.0\nCosto: 80.0' }, { entradas: ['80', '10', '10', '10', 'si'], salida: 'Peso facturable: 80.0\nCosto: Rechazado' }],
    },
  ],
};
