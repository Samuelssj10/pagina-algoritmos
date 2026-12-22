export default {
  id: 'condicionales-anidados',
  titulo: 'Decisiones dentro de decisiones',
  resumen: 'Cuando una pregunta depende de otra. En clase se llaman condicionales anidados.',
  teoria: [
    {
      titulo: 'Una pregunta dentro de otra',
      html: `<p>En la fila de una montaña rusa primero te piden la boleta. Solo si la tienes, miran cuánto mides. Si no tienes boleta, tu estatura ya no importa.</p>
<p>En Python eso es poner un <code>if</code> <b>adentro</b> de otro <code>if</code>. A eso se le llama <b>anidar</b>.</p>`,
      ejemplo: {
        codigo: `boleta = input("¿Tiene boleta? (si/no): ")
estatura = int(input("Estatura en cm: "))
if boleta == "si":
    if estatura >= 140:
        print("Puede subir")
    else:
        print("Le falta estatura")
else:
    print("Primero compre la boleta")`,
        entradas: ['si', '130'],
        salida: `¿Tiene boleta? (si/no): si
Estatura en cm: 130
Le falta estatura`,
        pasos: ['Pregunta por la boleta.', 'Pregunta la estatura.', 'Primera pregunta: ¿tiene boleta? Sí, entonces entra.', 'Segunda pregunta, ya adentro: ¿mide 140 o más?', 'Con 130 se lo salta.', 'Este <code>else</code> es de la segunda pregunta, porque está a su misma altura.', 'Muestra que le falta estatura.', 'Este <code>else</code> es de la primera pregunta. No se usa, porque sí tenía boleta.', 'Se lo salta.'],
      },
      despues: '<p>¿Cómo saber de quién es cada <code>else</code>? Mira cuál <code>if</code> empieza <b>a la misma altura</b>.</p>',
    },
    {
      titulo: 'Un truco: primero saca a los que no pasan',
      html: `<p>Muchos <code>if</code> uno dentro de otro marean. Casi siempre es más fácil hacer como el portero de una fiesta: primero devuelve a los que no pueden entrar. El que llega al final, pasa.</p>`,
      ejemplo: {
        codigo: `peso = float(input("Peso del paquete: "))
if peso <= 0:
    print("Ese peso no existe")
elif peso > 70:
    print("Muy pesado, no lo llevamos")
else:
    print("Aceptado")`,
        entradas: ['12'],
        salida: `Peso del paquete: 12
Aceptado`,
        pasos: ['Pide el peso.', '¿Es 0 o menos? No.', 'Se lo salta.', '¿Pesa más de 70? No.', 'Se lo salta.', 'Pasó todos los filtros…', '…entonces se acepta.'],
      },
    },
    {
      titulo: 'Un atajo para no repetir: in',
      html: `<p>Para preguntar si el estrato es 1 o 2 puedes escribir <code>estrato == 1 or estrato == 2</code>. También puedes preguntar si <b>está en</b> un grupo, con <code>in</code>. Hace lo mismo y es más corto.</p>`,
      ejemplo: {
        codigo: `estrato = 2
if estrato in (1, 2):
    print("Tiene subsidio")
else:
    print("No tiene subsidio")`,
        salida: 'Tiene subsidio',
        pasos: ['Estrato 2.', '¿El 2 está en el grupo (1, 2)? Sí.', 'Muestra que tiene subsidio.', 'No llega aquí.', 'Se lo salta.'],
      },
    },
  ],
  errores: [
    { titulo: 'El else quedó con el if que no era', explicacion: 'Mira a qué altura empieza cada else. En el primero está pegado a la pregunta del promedio, y por eso muestra el mensaje equivocado.', mal: 'if asistencia >= 80:\n    if promedio >= 3:\n        print("Aprobó")\n    else:\n        print("Faltó mucho a clase")', bien: 'if asistencia >= 80:\n    if promedio >= 3:\n        print("Aprobó")\nelse:\n    print("Faltó mucho a clase")' },
    { titulo: 'Escribí "si es 1 o 2" y siempre entra', explicacion: 'Python lo lee como dos cosas: "¿el estrato es 1?" y "2". Un número suelto cuenta como un sí. Hay que repetir la pregunta completa.', mal: 'if estrato == 1 or 2:\n    print("Subsidio")', bien: 'if estrato == 1 or estrato == 2:\n    print("Subsidio")' },
    { titulo: 'Copié lo mismo en todos los caminos', explicacion: 'Si vas a revisar la edad siempre, revísala una sola vez al comienzo. Menos código es menos sitio para equivocarse.', mal: 'if beca == "si":\n    if edad < 16:\n        print("Muy joven")\nelse:\n    if edad < 16:\n        print("Muy joven")', bien: 'if edad < 16:\n    print("Muy joven")\nelif beca == "si":\n    print("Con beca")\nelse:\n    print("Sin beca")' },
  ],
  enCorto: ['Anidar es poner un <code>if</code> adentro de otro.', 'Cada <code>else</code> es del <code>if</code> que está a su misma altura.', 'Primero saca a los que no pasan. Queda más fácil de leer.'],
  ejercicios: [
    {
      id: 'anidados-cine', titulo: 'Entradas al cine', dificultad: 2,
      enunciado: '<p>La entrada cuesta 8000 para menores de 12 años, 10000 desde los 60 y 15000 para los demás. Los miércoles se descuentan 2000. Pide la edad y luego el día (<code>1</code> normal, <code>2</code> miércoles). Muestra el valor.</p>',
      pistas: ['Son dos decisiones separadas: primero el precio, luego el descuento.', 'Guarda el precio en una variable y réstale si es miércoles.'],
      inicial: 'edad = int(input("Edad: "))\ndia = int(input("Día (1 normal, 2 miércoles): "))\n',
      solucion: 'edad = int(input("Edad: "))\ndia = int(input("Día (1 normal, 2 miércoles): "))\nif edad < 12:\n    precio = 8000\nelif edad >= 60:\n    precio = 10000\nelse:\n    precio = 15000\nif dia == 2:\n    precio = precio - 2000\nprint("Valor:", precio)',
      explicacion: 'No siempre hay que anidar: como el descuento es igual para todos, basta un if independiente al final.',
      casos: [{ entradas: ['10', '1'], salida: 'Valor: 8000' }, { entradas: ['60', '2'], salida: 'Valor: 8000' }, { entradas: ['30', '2'], salida: 'Valor: 13000' }, { entradas: ['12', '1'], salida: 'Valor: 15000' }],
    },
    {
      id: 'anidados-asistencia', titulo: 'Notas y asistencia', dificultad: 3,
      enunciado: '<p>Pide la asistencia y el promedio. Si la asistencia es menor que 80, muestra <code>No aprobó por asistencia</code>. Si alcanza, muestra <code>Excelente</code> con promedio de 4.5 o más, <code>Aprobó</code> con 3.0 o más, y <code>No aprobó por promedio</code> en otro caso.</p>',
      pistas: ['La primera pregunta es la asistencia.', 'Dentro de ese <code>if</code> van otras preguntas, con tres caminos.'],
      inicial: 'asistencia = float(input("Asistencia: "))\npromedio = float(input("Promedio: "))\n',
      solucion: 'asistencia = float(input("Asistencia: "))\npromedio = float(input("Promedio: "))\nif asistencia >= 80:\n    if promedio >= 4.5:\n        print("Excelente")\n    elif promedio >= 3:\n        print("Aprobó")\n    else:\n        print("No aprobó por promedio")\nelse:\n    print("No aprobó por asistencia")',
      explicacion: 'El promedio solo se revisa cuando la asistencia alcanza, por eso está dentro del primer if.',
      casos: [{ entradas: ['90', '4.8'], salida: 'Excelente' }, { entradas: ['80', '3'], salida: 'Aprobó' }, { entradas: ['95', '2'], salida: 'No aprobó por promedio' }, { entradas: ['70', '5'], salida: 'No aprobó por asistencia' }],
    },
    {
      id: 'anidados-pizzeria', titulo: 'Pedido en la pizzería', dificultad: 3,
      enunciado: '<p>Tamaños: <code>1</code> cuesta 12000, <code>2</code> cuesta 25000 y <code>3</code> cuesta 40000. Pide el tamaño, si quiere borde de queso (<code>si</code>/<code>no</code>, 5000 más) y si es a domicilio (<code>si</code>/<code>no</code>, 4000 más). Si la suma llega a 45000 o más, descuenta 5000. Muestra el total. Si el tamaño no existe, muestra solo <code>Tamaño no válido</code>.</p>',
      pistas: ['Lee los tres datos al principio.', 'Pon el precio en 0 cuando el tamaño no exista y úsalo como señal.', 'Los extras son <code>if</code> independientes, y el descuento va al final.'],
      inicial: 'tamano = int(input("Tamaño (1, 2 o 3): "))\nborde = input("¿Borde de queso? (si/no): ")\ndomicilio = input("¿Domicilio? (si/no): ")\n',
      solucion: 'tamano = int(input("Tamaño (1, 2 o 3): "))\nborde = input("¿Borde de queso? (si/no): ")\ndomicilio = input("¿Domicilio? (si/no): ")\n\nif tamano == 1:\n    precio = 12000\nelif tamano == 2:\n    precio = 25000\nelif tamano == 3:\n    precio = 40000\nelse:\n    precio = 0\n\nif precio == 0:\n    print("Tamaño no válido")\nelse:\n    if borde == "si":\n        precio = precio + 5000\n    if domicilio == "si":\n        precio = precio + 4000\n    if precio >= 45000:\n        precio = precio - 5000\n    print("Total:", precio)',
      explicacion: 'El orden cambia el resultado: el descuento se revisa cuando ya se sumaron los extras.',
      casos: [{ entradas: ['2', 'si', 'no'], salida: 'Total: 30000' }, { entradas: ['3', 'si', 'no'], salida: 'Total: 40000' }, { entradas: ['3', 'no', 'si'], salida: 'Total: 44000' }, { entradas: ['3', 'si', 'si'], salida: 'Total: 44000' }, { entradas: ['9', 'si', 'si'], salida: 'Tamaño no válido' }],
    },
    {
      id: 'anidados-agua', titulo: 'Factura del agua por tramos', dificultad: 4,
      enunciado: '<p>Los primeros 10 metros cúbicos cuestan 1200 cada uno, los siguientes 10 cuestan 1500 y los demás 1800. El estrato 1 tiene 20 % de descuento y el 2 tiene 10 %. Pide el consumo y el estrato, y muestra el total.</p>',
      pistas: ['Cada tramo se cobra a su propio precio. Con 12 metros: 10 a 1200 y 2 a 1500.', 'Para el segundo tramo: <code>10 * 1200 + (consumo - 10) * 1500</code>.', 'Para el tercero, los dos primeros tramos van completos: <code>10 * 1200 + 10 * 1500 + (consumo - 20) * 1800</code>.'],
      inicial: 'consumo = float(input("Consumo en metros cúbicos: "))\nestrato = int(input("Estrato: "))\n',
      solucion: 'consumo = float(input("Consumo en metros cúbicos: "))\nestrato = int(input("Estrato: "))\n\nif consumo <= 10:\n    factura = consumo * 1200\nelif consumo <= 20:\n    factura = 10 * 1200 + (consumo - 10) * 1500\nelse:\n    factura = 10 * 1200 + 10 * 1500 + (consumo - 20) * 1800\n\nif estrato == 1:\n    descuento = factura * 0.20\nelif estrato == 2:\n    descuento = factura * 0.10\nelse:\n    descuento = 0\n\nprint("Total:", factura - descuento)',
      explicacion: 'Primero se calcula la factura completa y después se aplica el descuento. Son dos decisiones independientes.',
      casos: [{ entradas: ['12', '3'], salida: 'Total: 15000.0' }, { entradas: ['10', '1'], salida: 'Total: 9600.0' }, { entradas: ['25', '2'], salida: 'Total: 32400.0' }, { entradas: ['20', '4'], salida: 'Total: 27000.0' }],
    },
    {
      id: 'anidados-beca', titulo: 'Admisión y beca', dificultad: 5,
      enunciado: `<p>Pide, en este orden, la nota del examen (0 a 100), el estrato, si es deportista (<code>si</code>/<code>no</code>) y la edad. Aplica las reglas:</p>
<ol><li>Nota menor que 60: <code>No admitido por nota</code>.</li><li>Edad menor que 16 o mayor que 30: <code>No admitido por edad</code>.</li><li>Estrato 1 o 2, o deportista con nota de 85 o más: <code>Beca completa</code>.</li><li>Estrato 3, o nota de 75 o más: <code>Media beca</code>.</li><li>Los demás: <code>Admitido sin beca</code>.</li></ol>`,
      pistas: ['Descarta primero: nota y luego edad.', 'En la regla 3 usa paréntesis: <code>estrato in (1, 2) or (deportista == "si" and nota &gt;= 85)</code>.', 'Con el orden correcto basta una sola cadena de <code>if</code> y <code>elif</code>.'],
      inicial: 'nota = float(input("Nota del examen: "))\nestrato = int(input("Estrato: "))\ndeportista = input("¿Deportista? (si/no): ")\nedad = int(input("Edad: "))\n',
      solucion: 'nota = float(input("Nota del examen: "))\nestrato = int(input("Estrato: "))\ndeportista = input("¿Deportista? (si/no): ")\nedad = int(input("Edad: "))\n\nif nota < 60:\n    print("No admitido por nota")\nelif edad < 16 or edad > 30:\n    print("No admitido por edad")\nelif estrato in (1, 2) or (deportista == "si" and nota >= 85):\n    print("Beca completa")\nelif estrato == 3 or nota >= 75:\n    print("Media beca")\nelse:\n    print("Admitido sin beca")',
      explicacion: 'Al revisar la edad una sola vez al principio, no hay que repetirla en cada tipo de beca. Queda una sola lista de preguntas, fácil de leer.',
      casos: [{ entradas: ['50', '1', 'si', '20'], salida: 'No admitido por nota' }, { entradas: ['90', '1', 'si', '31'], salida: 'No admitido por edad' }, { entradas: ['65', '2', 'no', '18'], salida: 'Beca completa' }, { entradas: ['85', '5', 'si', '16'], salida: 'Beca completa' }, { entradas: ['80', '5', 'si', '22'], salida: 'Media beca' }, { entradas: ['60', '3', 'no', '30'], salida: 'Media beca' }, { entradas: ['70', '4', 'si', '25'], salida: 'Admitido sin beca' }],
    },
  ],
};
