const campoNombre = document.querySelector('#nombre')

document.querySelector('#formulario').addEventListener('submit', evento => {
  evento.preventDefault()
  const nombre = campoNombre.value.trim()

  if (!nombre) {
    campoNombre.value = ''
    campoNombre.reportValidity()
    return
  }

  nuevaPartida(nombre)
  location.href = 'menu.html'
})
