const partida = leerPartida()

if (!partida || !partida.respondidas) {
  location.replace('index.html')
} else {
  const { nombre, aciertos, respondidas } = partida
  const porcentaje = aciertos / respondidas

  mostrarEncabezado(partida)
  document.querySelector('#nombre-final').textContent = nombre
  document.querySelector('#puntaje-final').textContent = `${
    aciertos * PUNTOS_POR_ACIERTO
  } puntos`
  document.querySelector('#total-acertadas').textContent = aciertos
  document.querySelector('#total-incorrectas').textContent =
    respondidas - aciertos
  document.querySelector('#valoracion').textContent =
    porcentaje >= 0.8
      ? '¡Eres un guardián del planeta!'
      : porcentaje >= 0.5
      ? '¡Buen trabajo! Vas por buen camino.'
      : 'Sigue aprendiendo, el planeta te necesita.'
}

document.querySelector('#btn-comenzar').addEventListener('click', () => {
  localStorage.removeItem(CLAVE)
  location.href = 'index.html'
})
