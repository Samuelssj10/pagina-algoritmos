export default {
  id: 'operaciones',
  titulo: 'Operaciones aritméticas',
  resumen: 'Hacer cuentas con Python: sumar, dividir, repartir y sacar porcentajes.',
  teoria: [
    {
      titulo: 'Python también es calculadora',
      html: `<p>Las cuentas de siempre, con estos signos:</p>
<table><tr><th>Para</th><th>Se escribe</th><th>Da</th></tr>
<tr><td>Sumar</td><td><code>5 + 3</code></td><td>8</td></tr>
<tr><td>Restar</td><td><code>5 - 3</code></td><td>2</td></tr>
<tr><td>Multiplicar</td><td><code>5 * 3</code></td><td>15</td></tr>
<tr><td>Dividir</td><td><code>7 / 2</code></td><td>3.5</td></tr>
<tr><td>Elevar (3 al cuadrado)</td><td><code>3 ** 2</code></td><td>9</td></tr></table>
<p>¿Por qué a veces sale <code>8.0</code> y no <code>8</code>? Porque al dividir, Python siempre deja decimales. Es el mismo número. En los ejercicios te valen los dos.</p>`,
    },
    {
      titulo: 'Repartir dulces: // y %',
      html: `<p>Tienes 17 dulces para 5 niños. A cada uno le tocan 3 y te sobran 2. Python tiene un signo para cada respuesta:</p>
<ul><li><code>17 // 5</code> dice <b>cuántos le tocan</b> a cada uno: 3.</li><li><code>17 % 5</code> dice <b>cuántos sobran</b>: 2. Aquí el % no tiene nada que ver con porcentajes.</li></ul>`,
      ejemplo: {
        codigo: `dulces = 17
ninos = 5
print("A cada uno:", dulces // ninos)
print("Sobran:", dulces % ninos)`,
        salida: `A cada uno: 3
Sobran: 2`,
        pasos: ['Hay 17 dulces.', 'Hay 5 niños.', 'Reparte: el 5 cabe 3 veces en 17.', 'Muestra lo que sobró después de repartir.'],
      },
    },
    {
      titulo: 'Un truco: sacar las cifras de un número',
      html: `<p>Si repartes cualquier número entre 10, lo que sobra es su <b>última cifra</b>. Y lo que toca a cada uno es el número <b>sin</b> esa cifra. Pruébalo con 47: 47 entre 10 da 4 y sobran 7.</p>`,
      ejemplo: {
        codigo: `numero = 47
print("Última cifra:", numero % 10)
print("Sin la última:", numero // 10)`,
        salida: `Última cifra: 7
Sin la última: 4`,
        pasos: ['Guarda el 47.', 'Lo que sobra al repartir entre 10: el 7.', 'Lo que queda al quitar esa cifra: el 4.'],
      },
    },
    {
      titulo: '¿Qué cuenta se hace primero?',
      html: `<p>Igual que en el colegio: primero se multiplica y se divide, y después se suma y se resta. Lo que pongas entre <b>paréntesis</b> va antes que todo. Si tienes dudas, pon paréntesis.</p>`,
      ejemplo: {
        codigo: `print(2 + 3 * 4)
print((2 + 3) * 4)`,
        salida: `14
20`,
        pasos: ['Primero 3 por 4, que da 12. Después le suma 2.', 'Primero lo del paréntesis, 2 más 3, que da 5. Después lo multiplica por 4.'],
      },
    },
    {
      titulo: 'Porcentajes y decimales larguísimos',
      html: `<p>Para sacar un porcentaje, multiplica por el número y divide entre 100. El 19 % de un precio es <code>precio * 19 / 100</code>.</p>
<p>Si el resultado sale con muchos decimales, <code>round</code> lo recorta. El 2 dice cuántos decimales dejar.</p>`,
      ejemplo: {
        codigo: `precio = 9990
iva = precio * 19 / 100
print("IVA:", iva)
print("Dividido en 7:", round(precio / 7, 2))`,
        salida: `IVA: 1898.1
Dividido en 7: 1427.14`,
        pasos: ['Guarda el precio.', 'Calcula cuánto es el 19 %.', 'Muestra el IVA.', 'Divide entre 7 y deja solo 2 decimales. Sin <code>round</code> saldría 1427.142857142857.'],
      },
    },
  ],
  errores: [
    { titulo: 'El promedio me da mal', explicacion: 'Sin paréntesis solo se divide el último número. Primero hay que sumar todo, y para eso son los paréntesis.', mal: 'promedio = 4 + 3 + 5 / 3', bien: 'promedio = (4 + 3 + 5) / 3' },
    { titulo: 'Usé una x para multiplicar', explicacion: 'Python cree que x es una variable. Para multiplicar se usa el asterisco *.', mal: 'total = 3 x 5', bien: 'total = 3 * 5' },
    { titulo: 'Le resté 10 en vez del 10 %', explicacion: 'Restar 10 quita diez pesos. Primero calcula cuánta plata es el 10 % y después réstala.', mal: 'total = precio - 10', bien: 'descuento = precio * 10 / 100\ntotal = precio - descuento' },
  ],
  enCorto: ['<code>*</code> multiplica, <code>/</code> divide y <code>**</code> eleva.', '<code>//</code> dice cuántas veces cabe y <code>%</code> dice cuánto sobra.', 'Lo que va entre paréntesis se hace primero.'],
  ejercicios: [
    {
      id: 'operaciones-rectangulo', titulo: 'Área y perímetro', dificultad: 1,
      enunciado: '<p>Pide la base y la altura de un rectángulo. Muestra su área (lo que mide por dentro) y su perímetro (lo que mide el borde).</p>',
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
      explicacion: 'Se guarda cada resultado porque la siguiente cuenta lo necesita.',
      casos: [{ entradas: ['25000', '3'], salida: 'Subtotal: 75000\nIVA: 14250.0\nTotal: 89250.0' }, { entradas: ['1000', '1'], salida: 'Subtotal: 1000\nIVA: 190.0\nTotal: 1190.0' }],
    },
    {
      id: 'operaciones-salario', titulo: 'Liquidación de salario', dificultad: 3,
      enunciado: '<p>Pide las horas trabajadas y el valor de la hora. El <b>salario bruto</b> es lo que ganó en total. A eso se le quita 4 % de salud y 4 % de pensión, y lo que queda es el <b>salario neto</b>. Muestra el bruto, cuánto se descontó y el neto.</p>',
      pistas: ['Bruto: horas por valor de la hora.', 'Los dos descuentos se calculan sobre el bruto, no uno después del otro.', 'Neto: bruto menos los dos descuentos.'],
      inicial: '# Escribe tu programa aquí\n',
      solucion: 'horas = int(input("Horas: "))\nvalor_hora = float(input("Valor de la hora: "))\nbruto = horas * valor_hora\nsalud = bruto * 4 / 100\npension = bruto * 4 / 100\ndescuentos = salud + pension\nneto = bruto - descuentos\nprint("Salario bruto:", bruto)\nprint("Descuentos:", descuentos)\nprint("Salario neto:", neto)',
      explicacion: 'Primero lo que ganó, después lo que se le quita y al final lo que le queda. Una caja para cada cosa y no te enredas.',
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
