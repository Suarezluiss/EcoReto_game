# EcoReto

Juego de preguntas de selección múltiple sobre el cuidado del medio ambiente, hecho con HTML, CSS y JavaScript.

**Esta versión fue mejorada con ayuda de inteligencia artificial (Claude, de Anthropic)**, a partir del juego original.

## Cómo se juega

1. Escribe tu nombre.
2. Elige una categoría: General, Mar, Aire, Industrias, Clasificación o Bosques.
3. Responde sus 5 preguntas. Cada acierto suma 100 puntos.
4. Completa las 6 categorías para ver tu resultado.

## Mejoras de esta versión

- Nuevo nombre: EcoReto.
- Las respuestas correctas e incorrectas ahora se ven en color y con un símbolo.
- Las preguntas y las opciones aparecen en orden aleatorio.
- Barra de progreso y mensaje después de cada respuesta.
- Es obligatorio escribir un nombre y responder antes de avanzar.
- Recargar la página ya no permite sumar puntos dos veces en la misma pregunta.
- Una categoría solo se marca como completada al terminarla.
- Las categorías completadas se ven deshabilitadas.
- Diseño adaptable a celulares y mejor manejo con teclado.
- Mensaje final según el desempeño.
- Código reorganizado: preguntas y funciones comunes en archivos separados.



## Estructura

| Archivo | Contenido |
| --- | --- |
| `index.html`, `index.js` | Pantalla de inicio |
| `menu.html`, `menu.js` | Menú de categorías |
| `juego.html`, `juego.js` | Preguntas |
| `final.html`, `final.js` | Resultado |
| `preguntas.js` | Banco de preguntas |
| `comun.js` | Datos de la partida y encabezado |
| `estilo.css` | Estilos |
