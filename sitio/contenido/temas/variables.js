export default {
  id: 'variables',
  titulo: 'Variables y tipos de datos',
  resumen: 'Guardar datos con un nombre y mostrarlos con f-strings.',
  teoria: [
    {
      titulo: 'Una variable es una caja con etiqueta',
      html: `<p>Una <b>variable</b> guarda un dato para usarlo después. La etiqueta es el nombre y lo de adentro es el valor. El signo <code>=</code> no significa "es igual": significa <b>"guarda esto aquí"</b>.</p>`,
      ejemplo: { codigo: `precio = 25000
print(precio)
precio = 27000
print(precio)` },
      despues: '<p>La caja solo guarda un valor. Al poner 27000, el 25000 desaparece.</p>',
    },
    {
      titulo: 'Tipos de datos',
      html: `<p>El tipo dice qué clase de dato es y qué puedes hacer con él.</p>
<table><tr><th>Tipo</th><th>Qué guarda</th><th>Ejemplo</th></tr>
<tr><td><code>int</code></td><td>Números enteros</td><td><code>edad = 18</code></td></tr>
<tr><td><code>float</code></td><td>Números con decimales (con punto)</td><td><code>nota = 4.5</code></td></tr>
<tr><td><code>str</code></td><td>Texto, entre comillas</td><td><code>saludo = "Hola"</code></td></tr>
<tr><td><code>bool</code></td><td>Verdadero o falso</td><td><code>gano = False</code></td></tr></table>
<p><code>18</code> es un número y <code>"18"</code> es un texto. Se ven parecidos, pero solo con el primero puedes hacer cuentas.</p>`,
    },
    {
      titulo: 'Mezclar texto y variables con f-strings',
      html: `<p>Pon una <code>f</code> antes de las comillas y escribe las variables entre llaves. Es como un formulario con espacios que Python llena por ti. Dentro de las llaves también puedes calcular.</p>`,
      ejemplo: { codigo: `producto = "Cuaderno"
precio = 4500
print(f"{producto}: {precio} pesos")
print(f"Dos cuestan {precio * 2} pesos")` },
    },
    {
      titulo: 'Actualizar una variable',
      html: `<p>Puedes usar el valor actual para calcular el nuevo. Python resuelve primero lo de la derecha y luego guarda el resultado a la izquierda.</p>`,
      ejemplo: { codigo: `precio = 25000
precio = precio + 5000
print("Con borde de queso:", precio)` },
    },
    {
      titulo: 'Buenos nombres',
      html: `<ul><li>Usa nombres que digan qué guardan: <code>salario_neto</code>, no <code>x</code>.</li><li>Sin espacios; separa las palabras con guion bajo.</li><li>No pueden empezar con un número.</li><li>Evita tildes y eñes: funcionan, pero causan confusiones al escribir.</li></ul>`,
    },
  ],
  errores: [
    { titulo: 'Usar una variable antes de crearla', explicacion: 'Python lee de arriba hacia abajo. Cuando llega al print(), total todavía no existe.', mal: 'print(total)\ntotal = 5000', bien: 'total = 5000\nprint(total)' },
    { titulo: 'Olvidar la f del f-string', explicacion: 'Sin la f, las llaves se muestran tal cual en lugar del valor.', mal: 'edad = 20\nprint("Edad: {edad}")', bien: 'edad = 20\nprint(f"Edad: {edad}")' },
    { titulo: 'Cambiar mayúsculas en el nombre', explicacion: 'Total y total son dos variables distintas.', mal: 'Total = 5000\nprint(total)', bien: 'total = 5000\nprint(total)' },
  ],
  ejercicios: [
    {
      id: 'variables-ficha', titulo: 'Ficha de un producto', dificultad: 1,
      enunciado: '<p>Crea las variables <code>producto</code> con el texto <code>Arepa</code> y <code>precio</code> con el número <code>3500</code>. Luego muestra la frase del ejemplo usando esas variables.</p>',
      pistas: ['El texto va entre comillas y el número no.', 'Usa un f-string: <code>f"... {variable} ..."</code>.'],
      inicial: 'producto = \nprecio = \n',
      solucion: 'producto = "Arepa"\nprecio = 3500\nprint(f"{producto} cuesta {precio} pesos")',
      explicacion: 'El f-string reemplaza cada par de llaves por el valor de la variable.',
      requiere: [{ patron: '^producto\\s*=', mensaje: 'Crea la variable producto.' }, { patron: '^precio\\s*=\\s*3500', mensaje: 'Crea la variable precio con el número 3500, sin comillas.' }],
      casos: [{ entradas: [], salida: 'Arepa cuesta 3500 pesos' }],
    },
    {
      id: 'variables-actualizar', titulo: 'El precio que cambia', dificultad: 2,
      enunciado: '<p>Una pizza empieza costando 12000. Súmale 5000 por el borde de queso y muestra el precio. Después súmale 4000 por el domicilio y muéstralo otra vez. Usa siempre la misma variable <code>precio</code>.</p>',
      pistas: ['Para actualizar: <code>precio = precio + ...</code>', 'Alterna: actualizar, mostrar, actualizar, mostrar.'],
      inicial: 'precio = 12000\n',
      solucion: 'precio = 12000\nprecio = precio + 5000\nprint("Con borde:", precio)\nprecio = precio + 4000\nprint("Con domicilio:", precio)',
      explicacion: 'Cada asignación usa el valor que había en la caja y lo reemplaza por el nuevo.',
      requiere: [{ patron: 'precio\\s*(=\\s*precio\\s*\\+|\\+=)', mensaje: 'Actualiza la variable precio a partir de su propio valor.' }],
      casos: [{ entradas: [], salida: 'Con borde: 17000\nCon domicilio: 21000' }],
    },
    {
      id: 'variables-tipo-correcto', titulo: 'Texto disfrazado de número', dificultad: 2,
      enunciado: '<p>Este programa falla porque una variable tiene el tipo equivocado. Corrígelo para que muestre la edad que tendrá la persona el próximo año.</p>',
      pistas: ['Ejecútalo y lee el mensaje de error.', 'Las comillas convierten el 20 en un texto, y a un texto no se le puede sumar 1.'],
      inicial: 'edad = "20"\nproxima = edad + 1\nprint("El próximo año:", proxima)\n',
      solucion: 'edad = 20\nproxima = edad + 1\nprint("El próximo año:", proxima)',
      explicacion: 'Sin comillas, 20 es un int y ya se puede sumar.',
      casos: [{ entradas: [], salida: 'El próximo año: 21' }],
    },
    {
      id: 'variables-recibo', titulo: 'Recibo con f-strings', dificultad: 3,
      enunciado: '<p>Con las variables que ya están creadas, muestra el recibo del ejemplo. El total debe calcularlo el programa.</p>',
      pistas: ['El total es la cantidad por el precio.', 'Crea una variable <code>total</code> antes de mostrar.', 'La primera línea es <code>print(f"{cantidad} x {producto}")</code>.'],
      inicial: 'producto = "Jugo"\ncantidad = 3\nprecio = 4000\n',
      solucion: 'producto = "Jugo"\ncantidad = 3\nprecio = 4000\ntotal = cantidad * precio\nprint(f"{cantidad} x {producto}")\nprint(f"Total: {total} pesos")',
      explicacion: 'Guardar el cálculo en total hace el código más fácil de leer y permite usar el resultado más adelante.',
      requiere: [{ patron: '\\*', mensaje: 'Calcula el total multiplicando.' }],
      casos: [{ entradas: [], salida: '3 x Jugo\nTotal: 12000 pesos' }],
    },
    {
      id: 'variables-intercambio', titulo: 'Intercambiar dos vasos', dificultad: 4,
      enunciado: '<p>El vaso <code>a</code> tiene Jugo y el vaso <code>b</code> tiene Agua. Escribe las instrucciones que intercambien sus contenidos, sin volver a escribir los textos.</p>',
      pistas: ['Si haces <code>a = b</code>, ¿qué pasó con lo que había en <code>a</code>?', 'En la vida real usarías un tercer vaso vacío.', 'Empieza con <code>temporal = a</code>.'],
      inicial: 'a = "Jugo"\nb = "Agua"\n\n# Intercambia aquí\n\nprint("a:", a)\nprint("b:", b)\n',
      solucion: 'a = "Jugo"\nb = "Agua"\n\ntemporal = a\na = b\nb = temporal\n\nprint("a:", a)\nprint("b:", b)',
      explicacion: 'La variable temporal guarda el valor de a antes de perderlo. Python también permite el atajo a, b = b, a.',
      requiere: [{ patron: '=\\s*a\\b|a\\s*,\\s*b\\s*=\\s*b\\s*,\\s*a', mensaje: 'Intercambia usando las variables, sin escribir de nuevo los textos.' }],
      casos: [{ entradas: [], salida: 'a: Agua\nb: Jugo' }],
    },
  ],
};
