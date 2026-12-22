const LETRAS = ['A', 'B', 'C', 'D']

const partida = leerPartida()
const categoria = localStorage.getItem('categoria-actual')
const preguntasCategoria = preguntas.filter(
  pregunta => pregunta.categoria === categoria
)

const contenedorOpciones = document.querySelector('#opciones')
const mensaje = document.querySelector('#mensaje')
const btnSiguiente = document.querySelector('#siguiente')

let progreso

if (!partida) {
  location.replace('index.html')
} else if (!preguntasCategoria.length || partida.jugadas.includes(categoria)) {
  location.replace('menu.html')
} else {
  progreso = partida.progreso[categoria] ??= {
    orden: mezclar(preguntasCategoria).map(pregunta => ({
      id: pregunta.id,
      opciones: mezclar(LETRAS)
    })),
    indice: 0,
    elegida: null
  }
  guardarPartida(partida)
  mostrarPregunta()
  btnSiguiente.addEventListener('click', avanzar)
}

function mezclar (lista) {
  const copia = [...lista]
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copia[i], copia[j]] = [copia[j], copia[i]]
  }
  return copia
}

function preguntaActual () {
  return preguntasCategoria.find(
    pregunta => pregunta.id === progreso.orden[progreso.indice].id
  )
}

function mostrarPregunta () {
  const pregunta = preguntaActual()
  const total = progreso.orden.length

  mostrarEncabezado(partida)
  document.querySelector('#num-pregunta').textContent = progreso.indice + 1
  document.querySelector('#total-preguntas').textContent = total
  document.querySelector('#txt-pregunta').textContent = pregunta.titulo

  const barra = document.querySelector('#barra')
  barra.max = total
  barra.value = progreso.indice + 1

  contenedorOpciones.replaceChildren(
    ...progreso.orden[progreso.indice].opciones.map(letra => {
      const boton = document.createElement('button')
      boton.className = 'opcion'
      boton.dataset.letra = letra
      boton.textContent = pregunta['opcion' + letra]
      boton.addEventListener('click', () => responder(letra))
      return boton
    })
  )

  mensaje.textContent = ''
  btnSiguiente.disabled = true
  btnSiguiente.textContent =
    progreso.indice === total - 1 ? 'Terminar' : 'Siguiente'

  if (progreso.elegida) marcarRespuesta()
}

function responder (letra) {
  if (progreso.elegida) return

  progreso.elegida = letra
  partida.respondidas++
  const acerto = letra === preguntaActual().correcta
  if (acerto) partida.aciertos++
  guardarPartida(partida)

  mostrarEncabezado(partida)
  if (acerto) document.querySelector('#puntos').classList.add('efecto')
  marcarRespuesta()
}

function marcarRespuesta () {
  const { correcta } = preguntaActual()

  contenedorOpciones.querySelectorAll('.opcion').forEach(boton => {
    const { letra } = boton.dataset
    boton.disabled = true
    if (letra === correcta) {
      boton.classList.add('correcta')
      boton.prepend('✔ ')
    } else if (letra === progreso.elegida) {
      boton.classList.add('incorrecta')
      boton.prepend('✘ ')
    }
  })

  mensaje.textContent =
    progreso.elegida === correcta
      ? `¡Correcto! +${PUNTOS_POR_ACIERTO} puntos`
      : 'Casi. Mira la respuesta correcta.'
  btnSiguiente.disabled = false
}

function avanzar () {
  document.querySelector('#puntos').classList.remove('efecto')
  progreso.indice++
  progreso.elegida = null

  if (progreso.indice < progreso.orden.length) {
    guardarPartida(partida)
    mostrarPregunta()
    return
  }

  partida.jugadas.push(categoria)
  delete partida.progreso[categoria]
  guardarPartida(partida)

  const totalCategorias = new Set(preguntas.map(pregunta => pregunta.categoria))
    .size
  location.replace(
    partida.jugadas.length < totalCategorias ? 'menu.html' : 'final.html'
  )
}
