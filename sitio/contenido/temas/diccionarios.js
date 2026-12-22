export default {
  id: 'diccionarios',
  titulo: 'Diccionarios',
  resumen: 'Guardar datos con una clave en lugar de una posición.',
  avanzado: true,
  teoria: [
    {
      titulo: 'Como los contactos del celular',
      html: `<p>No recuerdas el número de cada persona: buscas su nombre. En un <b>diccionario</b> cada dato (<b>valor</b>) se guarda con una <b>clave</b> única para encontrarlo.</p>`,
      ejemplo: { codigo: `precios = {"tinto": 1500, "jugo": 4000}
print(precios["jugo"])
print("Hay", len(precios), "productos")` },
    },
    {
      titulo: 'Agregar, cambiar y quitar',
      html: `<p>La misma instrucción sirve para agregar y para cambiar. Si la clave no existe, se crea; si existe, se reemplaza su valor.</p>`,
      ejemplo: { codigo: `precios = {"tinto": 1500}
precios["empanada"] = 2500
precios["tinto"] = 1800
print(precios)
del precios["tinto"]
print(precios)` },
    },
    {
      titulo: 'Buscar sin fallar',
      html: `<p>Pedir una clave que no existe produce un <code>KeyError</code>. Pregunta antes con <code>in</code>, o usa <code>.get()</code> con un valor de respaldo.</p>`,
      ejemplo: { codigo: `precios = {"tinto": 1500}
producto = input("Producto: ")
if producto in precios:
    print("Cuesta", precios[producto])
else:
    print("No lo vendemos")
print(precios.get("té", 0))`, entradas: ['tinto'] },
    },
    {
      titulo: 'Recorrer claves y valores',
      html: `<p><code>.items()</code> entrega la clave y el valor en cada vuelta.</p>`,
      ejemplo: { codigo: `notas = {"Ana": 4.5, "Luis": 2.8}
for nombre, nota in notas.items():
    print(f"{nombre}: {nota}")` },
    },
    {
      titulo: 'Un contador para cada clave',
      html: `<p>Un diccionario puede guardar muchos contadores a la vez. <code>.get(clave, 0)</code> entrega la cuenta actual, o 0 si es la primera vez.</p>`,
      ejemplo: { codigo: `votos = {}
for voto in ["rojo", "azul", "rojo"]:
    votos[voto] = votos.get(voto, 0) + 1
print(votos)` },
    },
  ],
  errores: [
    { titulo: 'Pedir una clave que no existe', explicacion: 'Las claves deben coincidir exactamente, también en mayúsculas.', mal: 'precios = {"tinto": 1500}\nprint(precios["Tinto"])', bien: 'precios = {"tinto": 1500}\nprint(precios.get("Tinto", "No existe"))' },
    { titulo: 'Sumar a una clave nueva', explicacion: 'La primera vez no hay nada a qué sumarle. Usa .get() con 0.', mal: 'votos = {}\nvotos["rojo"] += 1', bien: 'votos = {}\nvotos["rojo"] = votos.get("rojo", 0) + 1' },
    { titulo: 'Confundir clave con valor', explicacion: 'in busca en las claves. Para buscar en los valores usa .values().', mal: 'precios = {"tinto": 1500}\nprint(1500 in precios)', bien: 'precios = {"tinto": 1500}\nprint(1500 in precios.values())' },
  ],
  ejercicios: [
    {
      id: 'diccionarios-precio', titulo: 'Consultar un precio', dificultad: 2,
      enunciado: '<p>Con el diccionario dado, pide un producto y muestra <code>Precio:</code> con su valor, o <code>No disponible</code> si no existe.</p>',
      pistas: ['Pregunta con <code>if producto in precios:</code>.', 'El valor se obtiene con <code>precios[producto]</code>.'],
      inicial: 'precios = {"tinto": 1500, "jugo": 4000, "empanada": 2500}\nproducto = input("Producto: ")\n',
      solucion: 'precios = {"tinto": 1500, "jugo": 4000, "empanada": 2500}\nproducto = input("Producto: ")\nif producto in precios:\n    print("Precio:", precios[producto])\nelse:\n    print("No disponible")',
      explicacion: 'Reemplaza una cadena larga de if y elif. Para vender algo nuevo solo cambia el diccionario, no la lógica.',
      casos: [{ entradas: ['jugo'], salida: 'Precio: 4000' }, { entradas: ['pizza'], salida: 'No disponible' }, { entradas: ['tinto'], salida: 'Precio: 1500' }],
    },
    {
      id: 'diccionarios-pedido', titulo: 'Total del pedido', dificultad: 3,
      enunciado: '<p>Pide productos hasta que escriban <code>fin</code>. Suma los que existan; con los demás muestra <code>No disponible</code>. Al final muestra <code>Total:</code>.</p>',
      pistas: ['Es un <code>while</code> con centinela y un acumulador.', 'Dentro del ciclo, repite la consulta del ejercicio anterior.'],
      inicial: 'precios = {"tinto": 1500, "jugo": 4000, "empanada": 2500}\n',
      solucion: 'precios = {"tinto": 1500, "jugo": 4000, "empanada": 2500}\ntotal = 0\nproducto = input("Producto: ")\nwhile producto != "fin":\n    if producto in precios:\n        total += precios[producto]\n    else:\n        print("No disponible")\n    producto = input("Producto: ")\nprint("Total:", total)',
      explicacion: 'Combina centinela, acumulador y búsqueda en el diccionario.',
      casos: [{ entradas: ['tinto', 'empanada', 'fin'], salida: 'Total: 4000' }, { entradas: ['jugo', 'pizza', 'jugo', 'fin'], salida: 'No disponible\nTotal: 8000' }],
    },
    {
      id: 'diccionarios-votos', titulo: 'Contar votos', dificultad: 3,
      enunciado: '<p>Pide la cantidad de votos y luego cada voto. Muestra cada candidato con sus votos, en el orden en que apareció por primera vez.</p>',
      pistas: ['Empieza con un diccionario vacío.', 'Por cada voto: <code>votos[v] = votos.get(v, 0) + 1</code>.', 'Un diccionario recuerda el orden en que se agregaron las claves.'],
      inicial: 'cantidad = int(input("Cantidad de votos: "))\nvotos = {}\n',
      solucion: 'cantidad = int(input("Cantidad de votos: "))\nvotos = {}\nfor i in range(cantidad):\n    v = input("Voto: ")\n    votos[v] = votos.get(v, 0) + 1\nfor candidato, total in votos.items():\n    print(f"{candidato}: {total}")',
      explicacion: 'No hace falta saber de antemano quiénes son los candidatos: cada uno crea su contador al recibir el primer voto.',
      casos: [{ entradas: ['4', 'Ana', 'Luis', 'Ana', 'Ana'], salida: 'Ana: 3\nLuis: 1' }, { entradas: ['2', 'x', 'y'], salida: 'x: 1\ny: 1' }],
    },
    {
      id: 'diccionarios-mejor', titulo: 'La mejor nota', dificultad: 4,
      enunciado: '<p>Pide la cantidad de aprendices; luego, para cada uno, su nombre y su nota. Guárdalos en un diccionario y muestra quién tiene la nota más alta. No habrá empates.</p>',
      pistas: ['Guarda cada pareja: <code>notas[nombre] = nota</code>.', 'Recorre con <code>.items()</code> y recuerda dos cosas: el nombre y la nota del mejor hasta ahora.'],
      inicial: 'cantidad = int(input("Cantidad: "))\nnotas = {}\n',
      solucion: 'cantidad = int(input("Cantidad: "))\nnotas = {}\nfor i in range(cantidad):\n    nombre = input("Nombre: ")\n    notas[nombre] = float(input("Nota: "))\n\nmejor = ""\nmayor = -1\nfor nombre, nota in notas.items():\n    if nota > mayor:\n        mayor = nota\n        mejor = nombre\nprint(f"{mejor} con {mayor}")',
      explicacion: 'Es la búsqueda del mayor, pero guardando también a quién pertenece.',
      casos: [{ entradas: ['3', 'Ana', '4.0', 'Luis', '4.8', 'Eva', '3.9'], salida: 'Luis con 4.8' }, { entradas: ['1', 'Leo', '2.5'], salida: 'Leo con 2.5' }],
    },
    {
      id: 'diccionarios-inventario', titulo: 'Inventario de la tienda', dificultad: 5,
      enunciado: `<p>Lee una acción y repite hasta que escriban <code>salir</code>:</p>
<ul><li><code>entra</code>: pide producto y cantidad, y los suma al inventario.</li><li><code>sale</code>: pide producto y cantidad. Si no hay suficiente (o no existe), muestra <code>No hay suficiente</code>; si alcanza, los descuenta.</li></ul><p>Al final muestra cada producto con su cantidad, en el orden en que entró.</p>`,
      pistas: ['Es el cajero automático, con un saldo por producto.', '<code>inventario.get(producto, 0)</code> sirve tanto para sumar como para saber cuánto hay.', 'Tanto <code>entra</code> como <code>sale</code> piden los mismos dos datos: puedes leerlos una sola vez.'],
      inicial: 'inventario = {}\naccion = input("Acción (entra/sale/salir): ")\n',
      solucion: 'inventario = {}\naccion = input("Acción (entra/sale/salir): ")\nwhile accion != "salir":\n    producto = input("Producto: ")\n    cantidad = int(input("Cantidad: "))\n    hay = inventario.get(producto, 0)\n    if accion == "entra":\n        inventario[producto] = hay + cantidad\n    elif cantidad > hay:\n        print("No hay suficiente")\n    else:\n        inventario[producto] = hay - cantidad\n    accion = input("Acción (entra/sale/salir): ")\nfor producto, cantidad in inventario.items():\n    print(f"{producto}: {cantidad}")',
      explicacion: 'Con .get(producto, 0), un producto que no existe se trata igual que uno con cero unidades, y desaparece un caso especial.',
      casos: [{ entradas: ['entra', 'arroz', '10', 'sale', 'arroz', '4', 'entra', 'leche', '3', 'salir'], salida: 'arroz: 6\nleche: 3' }, { entradas: ['sale', 'pan', '1', 'entra', 'pan', '5', 'entra', 'pan', '2', 'sale', 'pan', '9', 'salir'], salida: 'No hay suficiente\nNo hay suficiente\npan: 7' }],
    },
  ],
};
