export default {
  id: 'primeros-pasos',
  titulo: 'Primeros pasos',
  resumen: 'Qué es programar y cómo mostrar tu primer mensaje.',
  teoria: [
    {
      titulo: '¿Qué es programar?',
      html: `<p>Programar es <b>darle instrucciones al computador</b>. El computador es muy rápido, pero no adivina nada: hace exactamente lo que le escribes, en el orden en que lo escribes.</p>
<p>Es como explicarle a alguien por teléfono cómo hacer un huevo frito. Si se te olvida decirle "prende la estufa", el huevo queda crudo. No porque la persona sea torpe, sino porque faltó un paso.</p>
<p>A esa lista de pasos en orden se le llama <b>algoritmo</b>. Una receta es un algoritmo. Las indicaciones para llegar a tu casa, también.</p>`,
    },
    {
      titulo: 'Tu primer programa',
      html: `<p>Vamos a escribir en <b>Python</b>, un idioma que el computador entiende. La primera instrucción es <code>print</code>, que quiere decir "muestra esto en la pantalla".</p>`,
      ejemplo: {
        codigo: `print("Hola mundo!")
print("Estoy aprendiendo a programar")`,
        salida: `Hola mundo!
Estoy aprendiendo a programar`,
        pasos: ['Muestra <b>Hola mundo!</b>. Lo que quieres mostrar va entre paréntesis y entre comillas.', 'Muestra otra frase. Cada <code>print</code> empieza una línea nueva.'],
      },
      despues: '<p>Pulsa el botón, cambia el texto por tu nombre y ejecútalo. No puedes dañar nada.</p>',
    },
    {
      titulo: 'Con comillas o sin comillas',
      html: `<p>Las comillas le dicen a Python: "esto es un texto, muéstralo igualito". Si no pones comillas, Python hace la cuenta.</p>`,
      ejemplo: {
        codigo: `print("2 + 3")
print(2 + 3)
print("El total es:", 2 + 3)`,
        salida: `2 + 3
5
El total es: 5`,
        pasos: ['Tiene comillas: lo muestra igual, sin sumar.', 'No tiene comillas: suma y muestra 5.', 'Las dos cosas juntas. La <b>coma</b> separa el texto de la cuenta, y Python pone un espacio en medio.'],
      },
    },
    {
      titulo: 'Notas para ti',
      html: `<p>Si una línea empieza con <code>#</code>, Python no le hace caso. Es una nota para ti o para quien lea tu programa, como un papelito pegado en el cuaderno.</p>`,
      ejemplo: {
        codigo: `# Pizza mediana más el domicilio
print("Total:", 25000 + 4000)`,
        salida: 'Total: 29000',
        pasos: ['Es una nota. Python se la salta.', 'Suma y muestra el total.'],
      },
    },
    {
      titulo: '¿Ya usaste PSeInt?',
      html: `<p>Si nunca lo has usado, sáltate esta parte. Si lo viste en clase, es lo mismo con otras palabras:</p>
<table><tr><th>En PSeInt</th><th>En Python</th></tr>
<tr><td><code>Escribir "Hola"</code></td><td><code>print("Hola")</code></td></tr>
<tr><td><code>Leer nombre</code></td><td><code>nombre = input()</code></td></tr>
<tr><td><code>Si … Entonces</code></td><td><code>if …:</code></td></tr>
<tr><td><code>SiNo</code></td><td><code>else:</code></td></tr></table>`,
    },
  ],
  errores: [
    { titulo: 'Se me olvidaron las comillas', explicacion: 'Sin comillas, Python cree que Hola es algo que tú ya habías creado. Lo busca, no lo encuentra y se detiene.', mal: 'print(Hola)', bien: 'print("Hola")' },
    { titulo: 'Escribí Print con mayúscula', explicacion: 'Para Python, Print y print son palabras diferentes. Las instrucciones van en minúscula.', mal: 'Print("Hola")', bien: 'print("Hola")' },
    { titulo: 'No cerré el paréntesis', explicacion: 'Todo paréntesis que se abre se tiene que cerrar, igual que una puerta. A veces Python te señala la línea de abajo, aunque el error esté en la de arriba.', mal: 'print("Hola"\nprint("Adiós")', bien: 'print("Hola")\nprint("Adiós")' },
  ],
  enCorto: ['Un programa es una lista de instrucciones en orden.', '<code>print("texto")</code> muestra algo en la pantalla.', 'Con comillas es texto. Sin comillas, Python hace la cuenta.'],
  ejercicios: [
    {
      id: 'pasos-hola-mundo', titulo: 'Hola mundo', dificultad: 1,
      enunciado: '<p>Es el primer programa que hace todo el mundo. Muestra en la pantalla el mensaje <code>Hola mundo!</code></p>',
      pistas: ['La instrucción para mostrar algo es <code>print()</code>.', 'El mensaje va dentro de los paréntesis y entre comillas.'],
      inicial: '# Escribe tu programa aquí\n',
      solucion: 'print("Hola mundo!")',
      explicacion: 'print muestra lo que pongas entre los paréntesis. Como es un texto, lleva comillas. ¡Ya hiciste tu primer programa!',
      casos: [{ entradas: [], salida: 'Hola mundo!' }],
    },
    {
      id: 'pasos-menu', titulo: 'El menú de la cafetería', dificultad: 1,
      enunciado: '<p>Muestra el menú del ejemplo, con cada opción en su propia línea.</p>',
      pistas: ['Cada <code>print()</code> escribe una línea nueva.', 'Necesitas cuatro <code>print()</code>, en el mismo orden del ejemplo.'],
      inicial: 'print("Menú")\n',
      solucion: 'print("Menú")\nprint("1. Tinto")\nprint("2. Jugo")\nprint("3. Empanada")',
      explicacion: 'Python lee de arriba hacia abajo. Lo que escribas primero sale primero.',
      casos: [{ entradas: [], salida: 'Menú\n1. Tinto\n2. Jugo\n3. Empanada' }],
    },
    {
      id: 'pasos-ordenar', titulo: 'Pasos en desorden', dificultad: 2,
      enunciado: '<p>Estos son los pasos para hacer café, pero están revueltos. Acomoda las líneas en el orden correcto. No cambies los textos, solo muévelos.</p>',
      pistas: ['¿Qué necesitas tener antes de poder servir?', 'Primero se calienta el agua, después se agrega el café, luego se cuela y al final se sirve.'],
      inicial: 'print("Servir en la taza")\nprint("Agregar el café")\nprint("Calentar el agua")\nprint("Colar")\n',
      solucion: 'print("Calentar el agua")\nprint("Agregar el café")\nprint("Colar")\nprint("Servir en la taza")',
      explicacion: 'El orden importa: si sirves antes de calentar el agua, no hay café. En los programas pasa igual.',
      casos: [{ entradas: [], salida: 'Calentar el agua\nAgregar el café\nColar\nServir en la taza' }],
    },
    {
      id: 'pasos-reparar', titulo: 'Repara el programa', dificultad: 2,
      enunciado: '<p>El programa tiene <b>tres errores</b> de escritura. Encuéntralos y corrígelos para que muestre lo del ejemplo.</p>',
      pistas: ['Ejecútalo: Python te dice en qué línea se detuvo.', 'Revisa una cosa por línea: mayúsculas, paréntesis y comillas.', 'En la línea 1, <code>print</code> va en minúscula. En la 2 falta cerrar el paréntesis. En la 3 faltan las comillas.'],
      inicial: 'Print("Bienvenido")\nprint("Taller de algoritmos"\nprint(Hasta pronto)\n',
      solucion: 'print("Bienvenido")\nprint("Taller de algoritmos")\nprint("Hasta pronto")',
      explicacion: 'Python te avisa de un error a la vez. Corriges uno, ejecutas otra vez y sigues con el siguiente. Así trabajan también los programadores con experiencia.',
      casos: [{ entradas: [], salida: 'Bienvenido\nTaller de algoritmos\nHasta pronto' }],
    },
    {
      id: 'pasos-recibo', titulo: 'Que calcule Python', dificultad: 3,
      enunciado: '<p>Una pizza mediana cuesta 25000, el borde de queso 5000 y el domicilio 4000. Muestra <code>Total:</code> seguido del resultado, haciendo que <b>Python sume</b> los tres valores.</p>',
      pistas: ['Con una coma puedes mostrar un texto y un cálculo en el mismo <code>print()</code>.', 'La suma va fuera de las comillas.', 'La forma es <code>print("Texto", a + b + c)</code>.'],
      inicial: '# Escribe tu programa aquí\n',
      solucion: 'print("Total:", 25000 + 5000 + 4000)',
      explicacion: 'Lo que no tiene comillas se calcula. La coma separa el texto del resultado.',
      requiere: [{ patron: '\\+', mensaje: 'Deja que Python haga la suma con el signo +, fuera de las comillas.' }],
      casos: [{ entradas: [], salida: 'Total: 34000' }],
    },
  ],
};
