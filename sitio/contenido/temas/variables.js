export default {
  id: 'variables',
  titulo: 'Variables y tipos de datos',
  resumen: 'Guardar datos en cajas con nombre para usarlos después.',
  teoria: [
    {
      titulo: 'Una caja con nombre',
      html: `<p>Imagina una caja con una etiqueta. Adentro guardas algo, y cuando lo necesitas lo buscas por la etiqueta. En programación esa caja se llama <b>variable</b>.</p>
<p>Para guardar se usa el signo <code>=</code>. Aquí no significa "es igual a": significa <b>"guarda esto en la caja"</b>.</p>`,
      ejemplo: {
        codigo: `precio = 25000
print(precio)
precio = 27000
print(precio)`,
        salida: `25000
27000`,
        pasos: ['Crea una caja llamada <code>precio</code> y guarda 25000.', 'Muestra lo que hay en la caja. No lleva comillas, porque queremos lo de adentro y no la palabra "precio".', 'Guarda 27000 en la misma caja. El 25000 se pierde: en cada caja cabe un solo dato.', 'Muestra lo que hay ahora.'],
      },
    },
    {
      titulo: 'Qué se puede guardar',
      html: `<p>Hay cuatro clases de datos que vas a usar todo el tiempo:</p>
<table><tr><th>Qué es</th><th>Ejemplo</th><th>Python lo llama</th></tr>
<tr><td>Número entero</td><td><code>edad = 18</code></td><td><code>int</code></td></tr>
<tr><td>Número con decimales</td><td><code>nota = 4.5</code></td><td><code>float</code></td></tr>
<tr><td>Texto</td><td><code>nombre = "Ana"</code></td><td><code>str</code></td></tr>
<tr><td>Sí o no</td><td><code>gano = True</code></td><td><code>bool</code></td></tr></table>
<p>Dos cosas para recordar:</p>
<ul><li>Los decimales van con <b>punto</b>: 4.5 y no 4,5.</li><li><code>18</code> es un número y <code>"18"</code> es un texto. Con el texto no se pueden hacer cuentas.</li></ul>`,
    },
    {
      titulo: 'Meter variables dentro de una frase',
      html: `<p>Escribe una <code>f</code> pegada antes de las comillas y pon el nombre de la variable entre llaves <code>{ }</code>. Python cambia cada llave por lo que hay en la caja. Es como llenar los espacios en blanco de un formulario.</p>`,
      ejemplo: {
        codigo: `producto = "Cuaderno"
precio = 4500
print(f"{producto} cuesta {precio} pesos")`,
        salida: 'Cuaderno cuesta 4500 pesos',
        pasos: ['Guarda un texto. Lleva comillas.', 'Guarda un número. No lleva comillas.', 'Muestra la frase con los dos datos en su lugar.'],
      },
    },
    {
      titulo: 'Cambiar lo que hay en la caja',
      html: `<p>Puedes usar lo que ya está guardado para calcular lo nuevo. Python primero hace la cuenta de la <b>derecha</b> y después guarda el resultado en la caja de la <b>izquierda</b>.</p>`,
      ejemplo: {
        codigo: `precio = 25000
precio = precio + 5000
print("Con borde de queso:", precio)`,
        salida: 'Con borde de queso: 30000',
        pasos: ['En la caja hay 25000.', 'Toma los 25000, les suma 5000 y guarda 30000 en la misma caja.', 'Muestra el precio nuevo.'],
      },
    },
    {
      titulo: 'Cómo ponerles nombre',
      html: `<ul><li>Que diga qué guarda: <code>precio</code> es mejor que <code>x</code>.</li><li>Sin espacios. Une las palabras con guion bajo: <code>nota_final</code>.</li><li>Que no empiece con un número: <code>nota1</code> sí, <code>1nota</code> no.</li></ul>`,
    },
  ],
  errores: [
    { titulo: 'Usé la variable antes de crearla', explicacion: 'Python lee de arriba hacia abajo. En la primera línea busca la caja total, pero todavía no existe.', mal: 'print(total)\ntotal = 5000', bien: 'total = 5000\nprint(total)' },
    { titulo: 'Se me olvidó la f', explicacion: 'Sin la f, Python no llena los espacios: muestra las llaves tal como las escribiste.', mal: 'edad = 20\nprint("Edad: {edad}")', bien: 'edad = 20\nprint(f"Edad: {edad}")' },
    { titulo: 'Escribí el nombre diferente', explicacion: 'Total y total son dos cajas distintas para Python. Escribe el nombre siempre igual.', mal: 'Total = 5000\nprint(total)', bien: 'total = 5000\nprint(total)' },
  ],
  enCorto: ['Una variable es una caja con nombre que guarda un dato.', 'El signo <code>=</code> guarda. Lo nuevo reemplaza a lo viejo.', '<code>print(f"Hola {nombre}")</code> mete lo guardado dentro de una frase.'],
  ejercicios: [
    {
      id: 'variables-ficha', titulo: 'Ficha de un producto', dificultad: 1,
      enunciado: '<p>Crea las variables <code>producto</code> con el texto <code>Arepa</code> y <code>precio</code> con el número <code>3500</code>. Luego muestra la frase del ejemplo usando esas variables.</p>',
      pistas: ['El texto va entre comillas y el número no.', 'Para meter las variables en la frase: <code>print(f"{producto} cuesta ...")</code>. No olvides la <code>f</code>.'],
      inicial: 'producto = \nprecio = \n',
      solucion: 'producto = "Arepa"\nprecio = 3500\nprint(f"{producto} cuesta {precio} pesos")',
      explicacion: 'Donde pusiste llaves, Python escribe lo que hay en la caja.',
      requiere: [{ patron: '^producto\\s*=', mensaje: 'Crea la variable producto.' }, { patron: '^precio\\s*=\\s*3500', mensaje: 'Crea la variable precio con el número 3500, sin comillas.' }],
      casos: [{ entradas: [], salida: 'Arepa cuesta 3500 pesos' }],
    },
    {
      id: 'variables-actualizar', titulo: 'El precio que cambia', dificultad: 2,
      enunciado: '<p>Una pizza empieza costando 12000. Súmale 5000 por el borde de queso y muestra el precio. Después súmale 4000 por el domicilio y muéstralo otra vez. Usa siempre la misma variable <code>precio</code>.</p>',
      pistas: ['Para actualizar: <code>precio = precio + ...</code>', 'Alterna: actualizar, mostrar, actualizar, mostrar.'],
      inicial: 'precio = 12000\n',
      solucion: 'precio = 12000\nprecio = precio + 5000\nprint("Con borde:", precio)\nprecio = precio + 4000\nprint("Con domicilio:", precio)',
      explicacion: 'Cada vez toma lo que había en la caja, le suma y guarda el resultado en la misma caja.',
      requiere: [{ patron: 'precio\\s*(=\\s*precio\\s*\\+|\\+=)', mensaje: 'Actualiza la variable precio a partir de su propio valor.' }],
      casos: [{ entradas: [], salida: 'Con borde: 17000\nCon domicilio: 21000' }],
    },
    {
      id: 'variables-tipo-correcto', titulo: 'Un número disfrazado', dificultad: 2,
      enunciado: '<p>Este programa debería decir la edad del próximo año, pero falla. Encuentra qué sobra y corrígelo.</p>',
      pistas: ['Ejecútalo y lee el mensaje de error.', 'Mira el 20: tiene comillas. Entonces es un texto, y a un texto no se le puede sumar 1.'],
      inicial: 'edad = "20"\nproxima = edad + 1\nprint("El próximo año:", proxima)\n',
      solucion: 'edad = 20\nproxima = edad + 1\nprint("El próximo año:", proxima)',
      explicacion: 'Sin comillas, 20 es un número y ya se puede sumar.',
      casos: [{ entradas: [], salida: 'El próximo año: 21' }],
    },
    {
      id: 'variables-recibo', titulo: 'Recibo con f-strings', dificultad: 3,
      enunciado: '<p>Con las variables que ya están creadas, muestra el recibo del ejemplo. El total debe calcularlo el programa.</p>',
      pistas: ['El total es la cantidad por el precio. Para multiplicar se usa <code>*</code>.', 'Crea una variable <code>total</code> antes de mostrar.', 'La primera línea es <code>print(f"{cantidad} x {producto}")</code>.'],
      inicial: 'producto = "Jugo"\ncantidad = 3\nprecio = 4000\n',
      solucion: 'producto = "Jugo"\ncantidad = 3\nprecio = 4000\ntotal = cantidad * precio\nprint(f"{cantidad} x {producto}")\nprint(f"Total: {total} pesos")',
      explicacion: 'Guardar la cuenta en una caja llamada total hace que se entienda mejor, y puedes usarla después.',
      requiere: [{ patron: '\\*', mensaje: 'Calcula el total multiplicando.' }],
      casos: [{ entradas: [], salida: '3 x Jugo\nTotal: 12000 pesos' }],
    },
    {
      id: 'variables-intercambio', titulo: 'Intercambiar dos vasos', dificultad: 4,
      enunciado: '<p>El vaso <code>a</code> tiene Jugo y el vaso <code>b</code> tiene Agua. Escribe las instrucciones que intercambien sus contenidos, sin volver a escribir los textos.</p>',
      pistas: ['Si haces <code>a = b</code>, ¿qué pasó con lo que había en <code>a</code>?', 'En la vida real usarías un tercer vaso vacío.', 'Empieza con <code>temporal = a</code>.'],
      inicial: 'a = "Jugo"\nb = "Agua"\n\n# Intercambia aquí\n\nprint("a:", a)\nprint("b:", b)\n',
      solucion: 'a = "Jugo"\nb = "Agua"\n\ntemporal = a\na = b\nb = temporal\n\nprint("a:", a)\nprint("b:", b)',
      explicacion: 'temporal es el vaso vacío: guarda lo de a para que no se pierda cuando le eches lo de b.',
      requiere: [{ patron: '=\\s*a\\b|a\\s*,\\s*b\\s*=\\s*b\\s*,\\s*a', mensaje: 'Intercambia usando las variables, sin escribir de nuevo los textos.' }],
      casos: [{ entradas: [], salida: 'a: Agua\nb: Jugo' }],
    },
  ],
};
