const partida = leerPartida()

if (!partida) {
  location.replace('index.html')
} else {
  mostrarEncabezado(partida)
  document.querySelector('#nombre-menu').textContent = partida.nombre

  const categorias = document.querySelectorAll('.categoria')
  document.querySelector(
    '#avance'
  ).textContent = `Elige una categoría (${partida.jugadas.length} de ${categorias.length} completadas)`

  categorias.forEach(categoria => {
    if (partida.jugadas.includes(categoria.id)) {
      categoria.disabled = true
      categoria.append(etiqueta('✔ Completada'))
    } else if (partida.progreso[categoria.id]) {
      categoria.append(etiqueta('En curso'))
    }

    categoria.addEventListener('click', () => {
      localStorage.setItem('categoria-actual', categoria.id)
      location.href = 'juego.html'
    })
  })
}

function etiqueta (texto) {
  const elemento = document.createElement('small')
  elemento.textContent = texto
  return elemento
}
