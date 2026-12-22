// Proyectos guiados: aparecen después del tema indicado en "despuesDe".
// Los pasos orientan con preguntas; no dicen qué instrucción escribir.
export const proyectos = [
  {
    id: 'proyecto-viaje', titulo: 'Presupuesto de un viaje', despuesDe: 'operaciones', dificultad: 3,
    enunciado: `<p>Un grupo de amigos viaja en carro y quiere saber cuánto pone cada uno. Haz un programa que lo calcule.</p>
<p><b>Datos, en este orden:</b> distancia en kilómetros, kilómetros que rinde un galón, precio del galón, total de peajes y cantidad de personas.</p>
<p><b>Debe mostrar</b>, redondeado a 2 decimales: los galones, el costo de la gasolina, el total del viaje y lo que paga cada persona.</p>`,
    pasos: [
      { titulo: 'Entiende el problema', guia: 'Resuelve el ejemplo con calculadora y papel. ¿Qué cuentas hiciste y en qué orden?' },
      { titulo: 'Reconoce los datos', guia: '¿Cuáles pueden tener decimales y cuáles no? ¿Qué nombre le pondrías a cada uno para entenderlo dentro de un mes?' },
      { titulo: 'Encuentra los galones', guia: 'Si un galón alcanza para 40 kilómetros, ¿cuántos necesitas para 300? ¿Qué operación hiciste?' },
      { titulo: 'Calcula los costos', guia: '¿Qué resultado anterior necesitas para saber el costo de la gasolina? ¿Qué más se suma para tener el total?' },
      { titulo: 'Reparte y muestra', guia: '¿En qué momento conviene redondear: antes de seguir calculando o solo al mostrar? Prueba ambas formas y compara.' },
      { titulo: 'Ponlo a prueba', guia: 'Inventa un viaje cuyo resultado ya conozcas. ¿Tu programa dice lo mismo?' },
    ],
    inicial: '# Entrada\n\n# Proceso\n\n# Salida\n',
    solucion: `distancia = float(input("Distancia (km): "))
rendimiento = float(input("Kilómetros por galón: "))
precio_galon = float(input("Precio del galón: "))
peajes = float(input("Total de peajes: "))
personas = int(input("Personas: "))

galones = distancia / rendimiento
gasolina = galones * precio_galon
total = gasolina + peajes
cada_uno = total / personas

print("Galones:", round(galones, 2))
print("Gasolina:", round(gasolina, 2))
print("Total:", round(total, 2))
print("Cada persona paga:", round(cada_uno, 2))`,
    explicacion: 'Cada cálculo usa el resultado del anterior. Se redondea solo al mostrar: si redondeas los galones antes, el error se multiplica por el precio.',
    casos: [
      { entradas: ['300', '40', '15000', '60000', '4'], salida: 'Galones: 7.5\nGasolina: 112500.0\nTotal: 172500.0\nCada persona paga: 43125.0' },
      { entradas: ['100', '30', '15000', '0', '3'], salida: 'Galones: 3.33\nGasolina: 50000.0\nTotal: 50000.0\nCada persona paga: 16666.67' },
    ],
  },
  {
    id: 'proyecto-parque', titulo: 'Taquilla del parque', despuesDe: 'condicionales-anidados', dificultad: 4,
    enunciado: `<p>Un parque de diversiones quiere una taquilla automática.</p>
<p><b>Datos, en este orden:</b> edad, estatura en centímetros, pase (<code>basico</code> o <code>premium</code>) y día (<code>semana</code> o <code>finde</code>).</p>
<ul><li>Los menores de 3 años entran gratis: solo se muestra <code>Entrada gratis</code>.</li>
<li>El pase básico cuesta 30000 y el premium 55000. Con otro pase solo se muestra <code>Pase no válido</code>.</li>
<li>Los menores de 12 y quienes tienen 60 o más pagan la mitad.</li>
<li>El fin de semana se suman 5000, que no tienen descuento.</li>
<li>Después del total, indica si <code>Puede subir a la montaña rusa</code>: se necesita pase premium y medir 140 o más. Si no, muestra <code>Montaña rusa no incluida</code>.</li></ul>`,
    pasos: [
      { titulo: 'Dibuja las decisiones', guia: 'Haz un árbol en papel. ¿Cuál es la primera pregunta que haría la persona de la taquilla?' },
      { titulo: 'Atiende los casos que terminan pronto', guia: '¿En qué situaciones no hace falta calcular ningún precio? ¿Cómo evitas que el programa siga preguntando por ellas?' },
      { titulo: 'Decide el precio base', guia: '¿De qué dato depende? ¿Qué pasa si escriben un pase que no existe?' },
      { titulo: 'Aplica descuento y recargo', guia: '¿El orden cambia el resultado? Calcula a mano el caso de un niño en fin de semana de las dos formas.' },
      { titulo: 'Resuelve la montaña rusa', guia: '¿Cuántas condiciones deben cumplirse a la vez? ¿Tiene algo que ver con el precio?' },
      { titulo: 'Prueba los límites', guia: '¿Qué debe pasar con exactamente 3, 12 y 60 años? ¿Y con 140 centímetros? Ahí se esconden casi todos los errores.' },
    ],
    inicial: '# Escribe tu programa aquí\n',
    solucion: `edad = int(input("Edad: "))
estatura = int(input("Estatura (cm): "))
pase = input("Pase (basico/premium): ")
dia = input("Día (semana/finde): ")

if edad < 3:
    print("Entrada gratis")
elif pase != "basico" and pase != "premium":
    print("Pase no válido")
else:
    if pase == "basico":
        precio = 30000
    else:
        precio = 55000

    if edad < 12 or edad >= 60:
        precio = precio / 2
    if dia == "finde":
        precio = precio + 5000
    print("Total:", precio)

    if pase == "premium" and estatura >= 140:
        print("Puede subir a la montaña rusa")
    else:
        print("Montaña rusa no incluida")`,
    explicacion: 'Primero se descartan los casos que terminan pronto. Dentro del else ya sabemos que la persona paga y que el pase existe, así que cada decisión queda corta.',
    casos: [
      { entradas: ['25', '170', 'premium', 'finde'], salida: 'Total: 60000\nPuede subir a la montaña rusa' },
      { entradas: ['10', '145', 'premium', 'semana'], salida: 'Total: 27500.0\nPuede subir a la montaña rusa' },
      { entradas: ['3', '95', 'premium', 'finde'], salida: 'Total: 32500.0\nMontaña rusa no incluida' },
      { entradas: ['60', '165', 'basico', 'finde'], salida: 'Total: 20000.0\nMontaña rusa no incluida' },
      { entradas: ['12', '140', 'premium', 'semana'], salida: 'Total: 55000\nPuede subir a la montaña rusa' },
      { entradas: ['2', '90', 'basico', 'semana'], salida: 'Entrada gratis' },
      { entradas: ['30', '170', 'oro', 'semana'], salida: 'Pase no válido' },
    ],
  },
  {
    id: 'proyecto-caja', titulo: 'La caja de la tienda', despuesDe: 'acumuladores', dificultad: 4,
    enunciado: `<p>Programa la caja registradora de una tienda.</p>
<ul><li>Pide el precio de un producto y luego la cantidad, hasta que el precio sea 0.</li>
<li>Si el precio es negativo, muestra <code>Precio no válido</code> y no pide la cantidad.</li>
<li>Si no se registró ningún producto, muestra solo <code>No hubo compra</code>.</li>
<li>Al terminar muestra las unidades, el producto más caro, el subtotal, el descuento y el total. Hay 10 % de descuento desde 100000.</li>
<li>Pide el dinero entregado. Mientras no alcance, muestra <code>Dinero insuficiente</code> y vuelve a pedirlo. Al final muestra el cambio.</li></ul>`,
    pasos: [
      { titulo: 'Simula una compra', guia: 'Sigue el ejemplo con papel y lápiz. ¿Qué números fuiste actualizando con cada producto?' },
      { titulo: 'Elige tus variables', guia: '¿Cuáles cuentan, cuáles suman y cuál recuerda el mayor? ¿Con qué valor empieza cada una?' },
      { titulo: 'Construye el ciclo principal', guia: '¿Sabes de antemano cuántos productos habrá? ¿Qué dato avisa que terminaste? Haz que funcione antes de agregar nada más.' },
      { titulo: 'Protege la entrada', guia: 'Cuando el precio es negativo, ¿qué partes del ciclo no deben ocurrir? ¿Cuál sí debe ocurrir siempre?' },
      { titulo: 'Cierra la cuenta', guia: '¿Qué se calcula una sola vez, cuando ya no hay más productos? ¿Qué pasa si no hubo ninguno?' },
      { titulo: 'Recibe el pago', guia: '¿A qué ejercicio anterior se parece pedir un dato hasta que sirva?' },
    ],
    inicial: '# Escribe tu programa aquí\n',
    solucion: `unidades = 0
subtotal = 0
mas_caro = 0

precio = int(input("Precio (0 para terminar): "))
while precio != 0:
    if precio < 0:
        print("Precio no válido")
    else:
        cantidad = int(input("Cantidad: "))
        unidades += cantidad
        subtotal += precio * cantidad
        if precio > mas_caro:
            mas_caro = precio
    precio = int(input("Precio (0 para terminar): "))

if unidades == 0:
    print("No hubo compra")
else:
    descuento = 0
    if subtotal >= 100000:
        descuento = subtotal * 10 / 100
    total = subtotal - descuento
    print("Unidades:", unidades)
    print("Más caro:", mas_caro)
    print("Subtotal:", subtotal)
    print("Descuento:", descuento)
    print("Total:", total)

    pago = int(input("Dinero entregado: "))
    while pago < total:
        print("Dinero insuficiente")
        pago = int(input("Dinero entregado: "))
    print("Cambio:", pago - total)`,
    explicacion: 'Son dos ciclos, uno después del otro: el primero acumula y el segundo valida. La última línea del primero pide el siguiente precio siempre, sea o no válido el anterior.',
    requiere: [{ patron: '\\bwhile\\b', mensaje: 'No sabes cuántas veces se repetirá: necesitas un ciclo while.' }],
    casos: [
      { entradas: ['20000', '2', '35000', '2', '0', '90000', '100000'], salida: 'Unidades: 4\nMás caro: 35000\nSubtotal: 110000\nDescuento: 11000.0\nTotal: 99000.0\nDinero insuficiente\nCambio: 1000.0' },
      { entradas: ['-5', '3000', '3', '0', '10000'], salida: 'Precio no válido\nUnidades: 3\nMás caro: 3000\nSubtotal: 9000\nDescuento: 0\nTotal: 9000\nCambio: 1000' },
      { entradas: ['0'], salida: 'No hubo compra' },
    ],
  },
  {
    id: 'proyecto-torneo', titulo: 'Tablero del torneo', despuesDe: 'ciclos-anidados', dificultad: 5,
    enunciado: `<p>Haz el tablero de un torneo de fútbol.</p>
<ul><li>Pide la cantidad de equipos y la cantidad de partidos que jugó cada uno.</li>
<li>Para cada partido de cada equipo pide los goles a favor y luego los goles en contra.</li>
<li>Ganar da 3 puntos, empatar 1 y perder 0.</li>
<li>Al terminar cada equipo, muestra su número y un asterisco por cada punto.</li>
<li>Al final muestra el campeón con sus puntos. Si hay empate, gana el que apareció primero.</li>
<li>Muestra <code>Hubo equipos invictos</code> si alguno no perdió ningún partido, o <code>Ningún equipo invicto</code>.</li></ul>`,
    pasos: [
      { titulo: 'Empieza por un solo equipo', guia: 'Olvida el torneo por ahora. ¿Puedes calcular los puntos de un equipo que jugó varios partidos?' },
      { titulo: 'Repite para todos', guia: '¿Qué parte de lo que ya tienes debe ocurrir una vez por equipo? ¿Qué variables deben volver a empezar con cada uno?' },
      { titulo: 'Dibuja la barra', guia: '¿Cómo muestras varios asteriscos en la misma línea que el número del equipo? ¿Cuándo saltas de línea?' },
      { titulo: 'Recuerda al campeón', guia: 'Necesitas recordar dos cosas de él. ¿Con qué valor empiezan los puntos del mejor, si todos podrían terminar en 0?' },
      { titulo: 'Busca invictos', guia: 'Hay dos preguntas distintas: "¿este equipo perdió?" y "¿hubo algún invicto?". ¿Cuál se reinicia con cada equipo y cuál no?' },
      { titulo: 'Síguelo con papel y lápiz', guia: 'Con 2 equipos y 1 partido, escribe en una tabla el valor de cada variable después de cada vuelta.' },
    ],
    inicial: 'equipos = int(input("Equipos: "))\npartidos = int(input("Partidos por equipo: "))\n',
    solucion: `equipos = int(input("Equipos: "))
partidos = int(input("Partidos por equipo: "))
campeon = 0
mejor = -1
hubo_invicto = False

for equipo in range(1, equipos + 1):
    puntos = 0
    perdio = False
    for partido in range(partidos):
        favor = int(input("Goles a favor: "))
        contra = int(input("Goles en contra: "))
        if favor > contra:
            puntos += 3
        elif favor == contra:
            puntos += 1
        else:
            perdio = True

    print(f"Equipo {equipo}: ", end="")
    for i in range(puntos):
        print("*", end="")
    print()

    if puntos > mejor:
        mejor = puntos
        campeon = equipo
    if not perdio:
        hubo_invicto = True

print(f"Campeón: equipo {campeon} con {mejor} puntos")
if hubo_invicto:
    print("Hubo equipos invictos")
else:
    print("Ningún equipo invicto")`,
    explicacion: 'puntos y perdio se reinician con cada equipo; mejor, campeon y hubo_invicto duran todo el programa. El mejor empieza en -1 para que un equipo con 0 puntos también pueda ser campeón.',
    requiere: [{ patron: '\\b(for|while)\\b[\\s\\S]*\\b(for|while)\\b', mensaje: 'Necesitas un ciclo dentro de otro.' }],
    casos: [
      { entradas: ['2', '2', '2', '1', '1', '1', '0', '1', '3', '0'], salida: 'Equipo 1: ****\nEquipo 2: ***\nCampeón: equipo 1 con 4 puntos\nHubo equipos invictos' },
      { entradas: ['2', '1', '0', '2', '1', '3'], salida: 'Equipo 1:\nEquipo 2:\nCampeón: equipo 1 con 0 puntos\nNingún equipo invicto' },
      { entradas: ['3', '1', '1', '1', '2', '0', '4', '0'], salida: 'Equipo 1: *\nEquipo 2: ***\nEquipo 3: ***\nCampeón: equipo 2 con 3 puntos\nHubo equipos invictos' },
    ],
  },
  {
    id: 'proyecto-biblioteca', titulo: 'Sistema de biblioteca', despuesDe: 'manejo-errores', dificultad: 5,
    enunciado: `<p>El proyecto final reúne toda la ruta. Lee una acción y repite hasta que escriban <code>salir</code>:</p>
<ul><li><code>agregar</code>: pide el título y la cantidad de ejemplares, y los suma a los que haya. Si la cantidad no es un entero mayor que 0, muestra <code>Cantidad no válida</code>.</li>
<li><code>prestar</code>: pide el título. Muestra <code>No existe</code>, <code>Agotado</code> o <code>Prestado</code>.</li>
<li><code>devolver</code>: pide el título. Muestra <code>No existe</code> o <code>Devuelto</code>.</li>
<li><code>reporte</code>: muestra cada título con sus ejemplares, en el orden en que se agregaron.</li>
<li>Otra: muestra <code>Acción no válida</code>.</li></ul>
<p>Al salir muestra el total de ejemplares disponibles. Usa al menos una función propia.</p>`,
    pasos: [
      { titulo: 'Elige cómo guardar los datos', guia: '¿Qué necesitas buscar rápido: una posición o un título? ¿Qué se guarda junto a cada título?' },
      { titulo: 'Arma solo el menú', guia: 'Haz que el programa lea acciones y termine con salir, aunque todavía no hagan nada. ¿Qué ejercicio anterior tenía esa forma?' },
      { titulo: 'Agrega libros', guia: '¿Qué dos cosas pueden salir mal con la cantidad? ¿Las dos se detectan de la misma forma?' },
      { titulo: 'Presta y devuelve', guia: '¿Cuántas respuestas posibles tiene cada acción? ¿Cuál pregunta debe ir primero para que el programa no falle?' },
      { titulo: 'Divide en funciones', guia: 'Mira tu código: ¿qué parte podrías nombrar con un verbo? ¿Qué datos necesita recibir y qué debería devolver?' },
      { titulo: 'Reporte y cierre', guia: '¿Cómo recorres títulos y cantidades a la vez? ¿Qué acumulador hace falta al final?' },
      { titulo: 'Intenta romperlo', guia: 'Escribe letras donde van números, presta un libro que no existe, agrega el mismo dos veces. ¿Sigue en pie?' },
    ],
    inicial: '# Escribe tu programa aquí\n',
    solucion: `def leer_cantidad():
    try:
        cantidad = int(input("Ejemplares: "))
    except ValueError:
        return 0
    if cantidad < 0:
        return 0
    return cantidad


def prestar(libros, titulo):
    if titulo not in libros:
        return "No existe"
    if libros[titulo] == 0:
        return "Agotado"
    libros[titulo] -= 1
    return "Prestado"


def devolver(libros, titulo):
    if titulo not in libros:
        return "No existe"
    libros[titulo] += 1
    return "Devuelto"


libros = {}
accion = input("Acción: ")
while accion != "salir":
    if accion == "agregar":
        titulo = input("Título: ")
        cantidad = leer_cantidad()
        if cantidad == 0:
            print("Cantidad no válida")
        else:
            libros[titulo] = libros.get(titulo, 0) + cantidad
    elif accion == "prestar":
        print(prestar(libros, input("Título: ")))
    elif accion == "devolver":
        print(devolver(libros, input("Título: ")))
    elif accion == "reporte":
        for titulo, cantidad in libros.items():
            print(f"{titulo}: {cantidad}")
    else:
        print("Acción no válida")
    accion = input("Acción: ")

total = 0
for titulo, cantidad in libros.items():
    total += cantidad
print("Total de ejemplares:", total)`,
    explicacion: 'Las funciones guardan las reglas de la biblioteca y el programa principal solo dirige. leer_cantidad devuelve 0 como señal de "no sirve", porque 0 nunca es una cantidad válida.',
    requiere: [{ patron: '\\bdef\\b', mensaje: 'Crea al menos una función propia.' }, { patron: '\\btry\\b', mensaje: 'Protege la entrada de la cantidad con try y except.' }],
    casos: [
      { entradas: ['agregar', 'Cien años', '2', 'prestar', 'Cien años', 'prestar', 'Cien años', 'prestar', 'Cien años', 'reporte', 'salir'], salida: 'Prestado\nPrestado\nAgotado\nCien años: 0\nTotal de ejemplares: 0' },
      { entradas: ['agregar', 'Rayuela', 'dos', 'prestar', 'Rayuela', 'agregar', 'Rayuela', '1', 'devolver', 'Rayuela', 'volar', 'salir'], salida: 'Cantidad no válida\nNo existe\nDevuelto\nAcción no válida\nTotal de ejemplares: 2' },
      { entradas: ['agregar', 'Momo', '0', 'agregar', 'Momo', '3', 'agregar', 'Emma', '1', 'agregar', 'Momo', '2', 'reporte', 'salir'], salida: 'Cantidad no válida\nMomo: 5\nEmma: 1\nTotal de ejemplares: 6' },
      { entradas: ['agregar', 'Momo', '-4', 'devolver', 'Momo', 'salir'], salida: 'Cantidad no válida\nNo existe\nTotal de ejemplares: 0' },
    ],
  },
];
