# Algoritmos paso a paso

Página para estudiar y practicar lógica de programación con Python, pensada para quienes están empezando. Funciona en el navegador, sin instalar nada.

## Qué incluye

- **16 temas** en orden: 12 de clase (de `print()` a los ciclos anidados) y 4 avanzados (listas, diccionarios, funciones y manejo de errores).
- **80 ejercicios** con pistas, corrección automática y solución explicada, que se habilita después del primer intento.
- **Pensada para empezar de cero:** cada ejemplo muestra lo que sale en pantalla y explica qué hace cada línea. Incluye una guía de uso y un diccionario de palabras.
- **5 proyectos guiados** al terminar ciertos temas: los pasos orientan con preguntas, sin dar el código.
- **Práctica libre** con 17 ejercicios de código y 22 retos de lógica.
- **Laboratorio** con Python real, entrada de datos, errores explicados en español y límite de 5 segundos para los bucles infinitos.
- **Progreso** guardado en el navegador, que se puede exportar e importar.
- Modo claro y oscuro, y diseño para celular.

## Usarla en tu computador

Se necesita un servidor local, porque los navegadores bloquean los módulos en archivos abiertos con doble clic:

```
python -m http.server 8123 -d sitio
```

Abre http://localhost:8123. La primera vez se necesita internet para descargar Python (unos 10 MB); después queda en la memoria del navegador.

## Cómo ejecuta Python

Usa [Pyodide](https://pyodide.org), que es Python compilado para el navegador, dentro de un Web Worker. Nada se simula y el código no sale del equipo.

Una particularidad: cuando un programa pide un dato con `input()`, la página lo solicita y vuelve a ejecutar el programa desde el inicio con los datos ya escritos. En los programas de este nivel no se nota. Solo influye en los que dependen de la hora o miden tiempo.

Está disponible la biblioteca estándar de Python, pero no los paquetes que abren ventanas o usan la cámara, como OpenCV.

## Agregar o cambiar contenido

Cada tema es un archivo de datos en `sitio/contenido/temas/`. Para agregar uno, crea el archivo y añádelo en `sitio/contenido/indice.js`. Los proyectos están en `sitio/contenido/proyectos.js` y la práctica en `sitio/contenido/practica/`. El formato está en `CLAUDE.md`. Después comprueba todo:

```
npm run verificar
```

El comando ejecuta cada solución contra sus casos de prueba. Requiere Node 20 o superior y Python 3, sin instalar dependencias.

## Publicación

Netlify publica la carpeta `sitio/` con cada push a `main`, según `netlify.toml`. No hay paso de compilación.
