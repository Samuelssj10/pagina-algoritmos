export default {
  id: 'entrada-datos',
  titulo: 'Entrada de datos',
  resumen: 'Pedir información con input() y convertirla al tipo correcto.',
  teoria: [
    {
      titulo: 'Preguntar con input()',
      html: `<p><code>input()</code> muestra un mensaje, espera a que la persona escriba y entrega lo escrito. Piensa en un mesero: pregunta, espera la respuesta y la anota. Si no la guardas en una variable, se pierde.</p>`,
      ejemplo: { codigo: `nombre = input("¿Cómo te llamas? ")
print(f"Hola, {nombre}")`, entradas: ['Ana'] },
    },
    {
      titulo: 'input() siempre entrega texto',
      html: `<p>Aunque la persona escriba 25, el programa recibe <code>"25"</code>. Para hacer cuentas hay que convertirlo:</p>
<ul><li><code>int()</code> convierte a entero: edades, cantidades, opciones de un menú.</li><li><code>float()</code> convierte a decimal: notas, pesos, estaturas.</li></ul>
<p>Se lee de adentro hacia afuera: primero <code>input()</code> pregunta y después <code>int()</code> convierte.</p>`,
      ejemplo: { codigo: `edad = int(input("Edad: "))
estatura = float(input("Estatura en metros: "))
print("En 10 años tendrás", edad + 10)
print("Mides", estatura * 100, "centímetros")`, entradas: ['18', '1.5'] },
    },
    {
      titulo: 'Entrada, proceso y salida',
      html: `<p>Casi todos los programas de este nivel tienen la misma forma. Sepárala con líneas en blanco para leerla mejor.</p>`,
      ejemplo: { codigo: `# Entrada
fisica = float(input("Nota de física: "))
quimica = float(input("Nota de química: "))

# Proceso
promedio = (fisica + quimica) / 2

# Salida
print("Promedio:", promedio)`, entradas: ['4.0', '3.0'] },
    },
    {
      titulo: 'Emparejar mayúsculas',
      html: `<p>Una persona puede escribir <code>Si</code>, <code>SI</code> o <code>si</code>. Con <code>.lower()</code> todo pasa a minúsculas y solo tienes que considerar un caso. Será muy útil cuando compares respuestas.</p>`,
      ejemplo: { codigo: `respuesta = input("¿Tiene certificado? (si/no): ").lower()
print("Guardé:", respuesta)`, entradas: ['SI'] },
    },
  ],
  errores: [
    { titulo: 'No convertir a número', explicacion: 'Con textos, el signo + los pega: "2" + "3" da "23".', mal: 'a = input("a: ")\nb = input("b: ")\nprint(a + b)', bien: 'a = int(input("a: "))\nb = int(input("b: "))\nprint(a + b)' },
    { titulo: 'Usar int() con decimales', explicacion: 'int("4.5") produce un ValueError. Si el dato puede tener decimales, usa float().', mal: 'nota = int(input("Nota: "))', bien: 'nota = float(input("Nota: "))' },
    { titulo: 'Faltan paréntesis al cerrar', explicacion: 'Hay dos paréntesis abiertos: el de int y el de input. Se cierran los dos.', mal: 'edad = int(input("Edad: ")', bien: 'edad = int(input("Edad: "))' },
  ],
  ejercicios: [
    {
      id: 'entrada-saludo', titulo: 'Saludo personalizado', dificultad: 1,
      enunciado: '<p>Pide un nombre y muestra <code>Bienvenido al sistema,</code> seguido del nombre.</p>',
      pistas: ['Guarda lo que devuelve <code>input()</code> en una variable.', 'Un nombre es texto: no hay que convertirlo.'],
      inicial: 'nombre = input("Nombre: ")\n',
      solucion: 'nombre = input("Nombre: ")\nprint(f"Bienvenido al sistema, {nombre}")',
      explicacion: 'input() entrega el texto y el f-string lo coloca dentro del mensaje.',
      casos: [{ entradas: ['Laura'], salida: 'Bienvenido al sistema, Laura' }, { entradas: ['Pedro'], salida: 'Bienvenido al sistema, Pedro' }],
    },
    {
      id: 'entrada-proxima-edad', titulo: 'El próximo cumpleaños', dificultad: 2,
      enunciado: '<p>Pide la edad de una persona y muestra cuántos años cumplirá en su próximo cumpleaños.</p>',
      pistas: ['La edad es un número entero: usa <code>int()</code>.', 'Súmale 1 antes de mostrarla.'],
      inicial: '# Escribe tu programa aquí\n',
      solucion: 'edad = int(input("Edad: "))\nprint("Cumplirás:", edad + 1)',
      explicacion: 'Sin int(), edad sería un texto y sumarle 1 daría un error.',
      casos: [{ entradas: ['17'], salida: 'Cumplirás: 18' }, { entradas: ['30'], salida: 'Cumplirás: 31' }],
    },
    {
      id: 'entrada-suma', titulo: 'Suma de dos números', dificultad: 2,
      enunciado: '<p>Pide dos números, que pueden tener decimales, y muestra su suma.</p>',
      pistas: ['Si pueden tener decimales, usa <code>float()</code>.', 'Necesitas dos <code>input()</code>, cada uno en su variable.'],
      inicial: '# Escribe tu programa aquí\n',
      solucion: 'num1 = float(input("Primer número: "))\nnum2 = float(input("Segundo número: "))\nsuma = num1 + num2\nprint("Suma:", suma)',
      explicacion: 'Cada input() lee un dato. Se convierten al leerlos y así ya quedan listos para calcular.',
      casos: [{ entradas: ['2.5', '4'], salida: 'Suma: 6.5' }, { entradas: ['10', '-3'], salida: 'Suma: 7.0' }],
    },
    {
      id: 'entrada-promedio', titulo: 'Promedio de tres notas', dificultad: 3,
      enunciado: '<p>Pide las notas de física, química y matemáticas, en ese orden, y muestra el promedio.</p>',
      pistas: ['El promedio es la suma dividida entre la cantidad de notas.', 'La división se hace antes que la suma. Usa paréntesis para sumar primero.'],
      inicial: 'fisica = float(input("Nota de física: "))\n',
      solucion: 'fisica = float(input("Nota de física: "))\nquimica = float(input("Nota de química: "))\nmatematica = float(input("Nota de matemáticas: "))\npromedio = (fisica + quimica + matematica) / 3\nprint("Promedio:", promedio)',
      explicacion: 'Los paréntesis obligan a sumar las tres notas antes de dividir. Sin ellos solo se dividiría la última.',
      casos: [{ entradas: ['4.0', '3.0', '5.0'], salida: 'Promedio: 4.0' }, { entradas: ['3.5', '2.5', '3.0'], salida: 'Promedio: 3.0' }],
    },
    {
      id: 'entrada-cuenta', titulo: 'Dividir la cuenta', dificultad: 4,
      enunciado: '<p>Un grupo de amigos comparte la cuenta de un restaurante. Pide, en este orden, el valor de la cuenta, el valor de la propina y la cantidad de personas. Muestra el total y cuánto paga cada una.</p>',
      pistas: ['El total es la cuenta más la propina.', 'El dinero puede tener decimales; las personas, no.', 'Muestra dos líneas: <code>Total:</code> y <code>Cada persona paga:</code>.'],
      inicial: '# Entrada\n\n# Proceso\n\n# Salida\n',
      solucion: 'cuenta = float(input("Valor de la cuenta: "))\npropina = float(input("Propina: "))\npersonas = int(input("Personas: "))\n\ntotal = cuenta + propina\ncada_una = total / personas\n\nprint("Total:", total)\nprint("Cada persona paga:", cada_una)',
      explicacion: 'Guardar el total en su propia variable permite mostrarlo y también usarlo en la división.',
      casos: [{ entradas: ['90000', '9000', '3'], salida: 'Total: 99000.0\nCada persona paga: 33000.0' }, { entradas: ['50000', '0', '4'], salida: 'Total: 50000.0\nCada persona paga: 12500.0' }],
    },
  ],
};
