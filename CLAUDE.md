# Algoritmos paso a paso

Sitio estático en español para que principiantes estudien lógica de programación con Python. HTML, CSS y JavaScript sin frameworks ni compilación. Netlify publica la carpeta `sitio/` con cada push a `main`.

## Estructura

- `sitio/index.html`, `sitio/css/estilos.css`: página única y estilos (variables de color para los dos modos).
- `sitio/contenido/indice.js`: orden de la ruta. `sitio/contenido/temas/<id>.js`: un archivo por tema, **solo datos**.
- `sitio/contenido/proyectos.js`: proyectos guiados que siguen a un tema. `sitio/contenido/practica/codigo.js` y `logica.js`: práctica libre, que no cuenta en el avance de la ruta.
- Secciones, cada una en su página: `#/` (inicio, solo las opciones), `#/ruta`, `#/programacion`, `#/logica`, `#/laboratorio` y `#/ayuda`. El menú lateral de temas solo aparece dentro de la ruta.
- `sitio/contenido/ayuda.js`: guía para empezar y diccionario de palabras (`#/ayuda`).
- `sitio/js/logica.js`: retos de lógica (responder, elegir, ordenar).
- `sitio/js/app.js`: navegación y vistas. `editor.js`, `resaltar.js`: editor. `progreso.js`: localStorage.
- `sitio/js/motor.js` (hilo principal) → `trabajador.js` (Web Worker con Pyodide) → `motor.py` (ejecuta el código).
- `sitio/js/comparar.js`: juzga las respuestas. `explicar.js`: traduce los errores de Python.
- `herramientas/verificar.mjs`: revisa el contenido y ejecuta cada solución. `detectar.mjs`: compara los códigos de clase con `registro.json`. `privacidad.mjs`: busca datos personales.

## Comandos

- `npm run verificar`: obligatorio después de tocar contenido, `motor.py` o `comparar.js`.
- `npm run detectar`: códigos de clase nuevos o modificados.
- `npm run privacidad`: obligatorio antes de cada push.
- `npm run servir`: abre el sitio en http://localhost:8123.

No hay dependencias que instalar. Se necesitan Node 20 o superior y Python 3.

## Reglas

1. **Los códigos de clase son de solo lectura.** Están en `../Semestre 1/Algoritmos` (o en `ALGORITMOS_DIR`). No se modifican ni se copian tal cual: se usan sus conceptos.
2. **El repositorio es público.** Sin nombres, documentos, correos, rutas personales ni credenciales. `registro.json` solo guarda rutas relativas.
3. **Los identificadores no cambian nunca.** El progreso de los estudiantes se guarda por `id` de tema y de ejercicio. Se pueden cambiar textos y orden, pero no renombrar ni reutilizar un `id`.
4. **Agregar un tema no toca la lógica**: archivo nuevo en `temas/` y su línea en `indice.js`. Los temas de clase van antes que los avanzados.
5. Un ejercicio solo usa conceptos de su tema o de los anteriores.

## Formato de un tema

```js
export default {
  id: 'ciclo-for',            // igual al nombre del archivo; minúsculas y guiones
  titulo: '…', resumen: '…',
  avanzado: true,             // solo si todavía no se ha visto en clase
  teoria: [{ titulo, html, ejemplo: { codigo, entradas: ['5'], salida, pasos: ['…'] }, despues }],  // ejemplo y despues son opcionales
  errores: [{ titulo, explicacion, mal, bien }],  // titulo en primera persona: "Se me olvidó la f"
  enCorto: ['…', '…'],         // 2 o 3 frases para llevarse del tema
  ejercicios: [{
    id: 'for-tabla',          // único en todo el sitio
    titulo, dificultad,       // 1 a 5, sin bajar dentro del tema
    enunciado,                // HTML
    pistas: ['…', '…'],       // de menos a más reveladoras (HTML)
    inicial, solucion, explicacion,
    requiere: [{ patron: '\\bfor\\b', mensaje: '…', prohibido: true }],  // opcional; expresión regular sobre el código sin textos ni comentarios
    casos: [{ entradas: ['7'], salida: '…' }],  // el primero se muestra como ejemplo
  }],
};
```

- Mínimos: 2 secciones de teoría, 2 errores comunes, 5 ejercicios, 2 pistas y, si pide datos, 2 casos (incluye los límites).
- La salida esperada se escribe a mano, no se copia de lo que imprime la solución: así la prueba detecta errores.
- Los mensajes de `input()` no cuentan como salida. Se ignoran mayúsculas, tildes, puntuación, espacios repetidos y líneas vacías, y `20` equivale a `20.0`.
- Dentro de una plantilla con comillas invertidas, `${` y `\` necesitan escape.
- `ejemplo.salida` es lo que se ve en pantalla, con las preguntas y las respuestas escritas. `ejemplo.pasos` explica **una línea de código por elemento**, también las vacías. El verificador comprueba las dos cosas.

## Cómo se escribe para este sitio

Lo leen personas que nunca han programado. Si dudas, elige la versión más sencilla.

- Frases cortas y trato de "tú". Primero una situación de la vida diaria y después el código.
- Una idea nueva a la vez. No uses una palabra técnica sin explicarla antes con palabras comunes; si es importante, agrégala a `palabras` en `sitio/contenido/ayuda.js`.
- Di "los espacios del comienzo" y no "sangría"; "el ciclo de adentro" y no "el ciclo interno"; "pregunta" antes que "condición".
- No menciones instrucciones de temas que aún no se han visto, ni para prohibirlas en el enunciado.
- Anima sin exagerar. Equivocarse es normal: los mensajes dicen qué hacer, no solo qué está mal.
- Los errores de Python se explican en `explicar.js`. Al agregar una regla, agrega su prueba en `verificar.mjs`.

## Proyectos y práctica

- **Proyecto** (`proyectos.js`): como un ejercicio, pero con `despuesDe: '<id de tema>'` y `pasos: [{ titulo, guia }]` (mínimo 4) en lugar de `pistas`. Máximo uno por tema. La `guia` orienta con preguntas: **no nombra la instrucción ni da el código**. La solución se habilita al resolverlo o tras 3 intentos.
- **Práctica de código** (`practica/codigo.js`): un ejercicio normal con `tema: '<id>'`, el último tema que se necesita para resolverlo. Va en un grupo. Lleva además `indicaciones: ['…']` (mínimo 3): los pasos en palabras, sin código. Las indicaciones, las pistas y la solución están ocultas hasta que la persona enciende "Mostrar indicaciones"; la elección se guarda por ejercicio.
- **Reto de lógica** (`practica/logica.js`): `tipo` es `respuesta`, `opcion` u `ordenar`; el formato está al inicio del archivo. Si un reto `respuesta` tiene `codigo`, el verificador lo ejecuta y compara.

## Cómo funciona input()

Pyodide no puede pausar un programa en todos los navegadores. Cuando falta un dato, `motor.py` detiene el programa, la página lo pide y vuelve a ejecutar **desde el inicio** con todos los datos escritos. La semilla de `random` se conserva entre esas repeticiones. Un bucle infinito se corta a los 5 segundos (`LIMITE_MS`) terminando el Worker.
