export default {
  id: 'operaciones',
  titulo: 'Operaciones aritméticas',
  resumen: 'Calcular con +, -, *, /, //, % y **, y redondear resultados.',
  teoria: [
    {
      titulo: 'Los operadores',
      html: `<table><tr><th>Operador</th><th>Qué hace</th><th>Ejemplo</th><th>Resultado</th></tr>
<tr><td><code>+ - *</code></td><td>Suma, resta y multiplicación</td><td><code>4 * 3</code></td><td>12</td></tr>
<tr><td><code>/</code></td><td>División (siempre con decimales)</td><td><code>7 / 2</code></td><td>3.5</td></tr>
<tr><td><code>//</code></td><td>División entera: cuántas veces cabe</td><td><code>7 // 2</code></td><td>3</td></tr>
<tr><td><code>%</code></td><td>Módulo: lo que sobra</td><td><code>7 % 2</code></td><td>1</td></tr>
<tr><td><code>**</code></td><td>Potencia</td><td><code>3 ** 2</code></td><td>9</td></tr></table>`,
    },
    {
      titulo: 'Repartir dulces: // y %',
      html: `<p>Tienes 17 dulces para 5 niños. A cada uno le tocan 3 (<code>17 // 5</code>) y sobran 2 (<code>17 % 5</code>). Los dos operadores trabajan juntos: uno dice cuánto cabe y el otro cuánto queda.</p>`,
      ejemplo: { codigo: `dulces = 17
ninos = 5
print("A cada uno:", dulces // ninos)
print("Sobran:", dulces % ninos)` },
    },
    {
      titulo: 'Separar las cifras de un número',
      html: `<p>Dividir entre 10 quita la última cifra. El módulo 10 entrega esa última cifra. Con eso puedes desarmar cualquier número.</p>`,
      ejemplo: { codigo: `numero = 472
print("Unidades:", numero % 10)
print("Decenas:", (numero // 10) % 10)
print("Centenas:", numero // 100)` },
    },
    {
      titulo: 'El orden de las operaciones',
      html: `<p>Python sigue el orden de las matemáticas: paréntesis, potencias, multiplicaciones y divisiones, y al final sumas y restas. Si dudas, usa paréntesis.</p>`,
      ejemplo: { codigo: `print(2 + 3 * 4)
print((2 + 3) * 4)` },
    },
    {
      titulo: 'Porcentajes y redondeo',
      html: `<p>El 19 % de un valor es <code>valor * 19 / 100</code>, o lo que es igual, <code>valor * 0.19</code>. Para mostrar menos decimales usa <code>round(numero, decimales)</code>.</p>`,
      ejemplo: { codigo: `pesos = 100000
tasa_euro = 4400
euros = pesos / tasa_euro
print("Sin redondear:", euros)
print("Redondeado:", round(euros, 2))` },
    },
  ],
  errores: [
    { titulo: 'Olvidar los paréntesis en un promedio', explicacion: 'Sin paréntesis solo se divide el último número.', mal: 'promedio = 4 + 3 + 5 / 3', bien: 'promedio = (4 + 3 + 5) / 3' },
    { titulo: 'Usar ^ para elevar', explicacion: 'En Python la potencia es **. El símbolo ^ hace otra operación y no avisa.', mal: 'area = lado ^ 2', bien: 'area = lado ** 2' },
    { titulo: 'Restar el porcentaje como si fuera dinero', explicacion: 'Restar 10 quita 10 pesos. Primero hay que calcular cuánto es el 10 %.', mal: 'total = precio - 10', bien: 'descuento = precio * 10 / 100\ntotal = precio - descuento' },
  ],
  ejercicios: [
    {
      id: 'operaciones-rectangulo', titulo: 'Área y perímetro', dificultad: 1,
      enunciado: '<p>Pide la base y la altura de un rectángulo. Muestra su área y su perímetro.</p>',
      pistas: ['Área: base por altura.', 'Perímetro: dos veces la suma de base y altura.'],
      inicial: 'base = float(input("Base: "))\naltura = float(input("Altura: "))\n',
      solucion: 'base = float(input("Base: "))\naltura = float(input("Altura: "))\narea = base * altura\nperimetro = 2 * (base + altura)\nprint("Área:", area)\nprint("Perímetro:", perimetro)',
      explicacion: 'En el perímetro los paréntesis son necesarios: primero se suman los lados y luego se duplica.',
      casos: [{ entradas: ['5', '3'], salida: 'Área: 15.0\nPerímetro: 16.0' }, { entradas: ['2.5', '4'], salida: 'Área: 10.0\nPerímetro: 13.0' }],
    },
    {
      id: 'operaciones-factura', titulo: 'Factura con IVA', dificultad: 2,
      enunciado: '<p>Pide el precio unitario de un producto y la cantidad. Muestra el subtotal, el IVA (19 %) y el total.</p>',
      pistas: ['El subtotal es precio por cantidad.', 'El IVA se calcula sobre el subtotal: <code>subtotal * 19 / 100</code>.'],
      inicial: 'precio = int(input("Precio unitario: "))\ncantidad = int(input("Cantidad: "))\n',
      solucion: 'precio = int(input("Precio unitario: "))\ncantidad = int(input("Cantidad: "))\nsubtotal = precio * cantidad\niva = subtotal * 19 / 100\ntotal = subtotal + iva\nprint("Subtotal:", subtotal)\nprint("IVA:", iva)\nprint("Total:", total)',
      explicacion: 'Cada resultado se guarda en una variable porque el siguiente cálculo lo necesita.',
      casos: [{ entradas: ['25000', '3'], salida: 'Subtotal: 75000\nIVA: 14250.0\nTotal: 89250.0' }, { entradas: ['1000', '1'], salida: 'Subtotal: 1000\nIVA: 190.0\nTotal: 1190.0' }],
    },
    {
      id: 'operaciones-salario', titulo: 'Liquidación de salario', dificultad: 3,
      enunciado: '<p>Pide las horas trabajadas y el valor de la hora. Descuenta 4 % de salud y 4 % de pensión, ambos sobre el salario bruto. Muestra el bruto, el total de descuentos y el neto.</p>',
      pistas: ['Bruto: horas por valor de la hora.', 'Los dos descuentos se calculan sobre el bruto, no uno después del otro.', 'Neto: bruto menos los dos descuentos.'],
      inicial: '# Escribe tu programa aquí\n',
      solucion: 'horas = int(input("Horas: "))\nvalor_hora = float(input("Valor de la hora: "))\nbruto = horas * valor_hora\nsalud = bruto * 4 / 100\npension = bruto * 4 / 100\ndescuentos = salud + pension\nneto = bruto - descuentos\nprint("Salario bruto:", bruto)\nprint("Descuentos:", descuentos)\nprint("Salario neto:", neto)',
      explicacion: 'Separar salud y pensión en variables deja claro de dónde sale cada valor, aunque aquí el porcentaje sea el mismo.',
      casos: [{ entradas: ['160', '10000'], salida: 'Salario bruto: 1600000.0\nDescuentos: 128000.0\nSalario neto: 1472000.0' }, { entradas: ['10', '5000'], salida: 'Salario bruto: 50000.0\nDescuentos: 4000.0\nSalario neto: 46000.0' }],
    },
    {
      id: 'operaciones-digitos', titulo: 'Suma de cifras', dificultad: 4,
      enunciado: '<p>Pide un número de tres cifras y muestra la suma de sus cifras. Usa solo <code>//</code> y <code>%</code>.</p>',
      pistas: ['La última cifra es <code>numero % 10</code>.', 'La primera cifra es <code>numero // 100</code>.', 'La del medio: quita la última con <code>// 10</code> y toma la que queda al final con <code>% 10</code>.'],
      inicial: 'numero = int(input("Número de tres cifras: "))\n',
      solucion: 'numero = int(input("Número de tres cifras: "))\ncentenas = numero // 100\ndecenas = (numero // 10) % 10\nunidades = numero % 10\nprint("Suma:", centenas + decenas + unidades)',
      explicacion: 'Con 472: 472 // 100 es 4; 472 // 10 es 47 y 47 % 10 es 7; 472 % 10 es 2. La suma es 13.',
      requiere: [{ patron: '//', mensaje: 'Usa la división entera //.' }, { patron: '%', mensaje: 'Usa el módulo %.' }],
      casos: [{ entradas: ['472'], salida: 'Suma: 13' }, { entradas: ['905'], salida: 'Suma: 14' }, { entradas: ['100'], salida: 'Suma: 1' }],
    },
    {
      id: 'operaciones-tiempo', titulo: 'De segundos a reloj', dificultad: 5,
      enunciado: '<p>Pide una cantidad de segundos y muéstrala en horas, minutos y segundos. Una hora tiene 3600 segundos.</p>',
      pistas: ['¿Cuántas veces cabe 3600 en el total? Esas son las horas.', 'Lo que sobra después de sacar las horas es <code>total % 3600</code>.', 'Con lo que sobra, repite la idea usando 60.'],
      inicial: 'total = int(input("Segundos: "))\n',
      solucion: 'total = int(input("Segundos: "))\nhoras = total // 3600\nresto = total % 3600\nminutos = resto // 60\nsegundos = resto % 60\nprint(f"{horas} h {minutos} min {segundos} s")',
      explicacion: 'Es el reparto de dulces dos veces: primero se sacan las horas completas y con lo que sobra se sacan los minutos.',
      casos: [{ entradas: ['3725'], salida: '1 h 2 min 5 s' }, { entradas: ['59'], salida: '0 h 0 min 59 s' }, { entradas: ['7200'], salida: '2 h 0 min 0 s' }],
    },
  ],
};
