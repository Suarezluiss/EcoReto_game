const CLAVE = 'ecoreto'
const PUNTOS_POR_ACIERTO = 100

function leerPartida () {
  try {
    return JSON.parse(localStorage.getItem(CLAVE))
  } catch {
    return null
  }
}

function guardarPartida (partida) {
  localStorage.setItem(CLAVE, JSON.stringify(partida))
}

function nuevaPartida (nombre) {
  guardarPartida({
    nombre,
    aciertos: 0,
    respondidas: 0,
    jugadas: [],
    progreso: {}
  })
}

function mostrarEncabezado (partida) {
  document.querySelector('#puntos').textContent =
    partida.aciertos * PUNTOS_POR_ACIERTO
  document.querySelector('#nombre-encabezado').textContent = partida.nombre
}

window.addEventListener('pageshow', evento => {
  if (evento.persisted) location.reload()
})
