const urlFoto = document.getElementById("url-foto")
const nombre = document.getElementById("nombre")
const profesion = document.getElementById("profesion")
const nombreTarjeta = document.getElementById("nombre-tarjeta")
const profesionTarjeta = document.getElementById("profesion-tarjeta")
const imagenTarjeta = document.getElementById("imagen-tarjeta")

nombre.addEventListener("input", function() {
    nombreTarjeta.textContent = nombre.value
})

profesion.addEventListener("input", function() {
    profesionTarjeta.textContent = profesion.value
})

urlFoto.addEventListener("input", function() {
    imagenTarjeta.src = urlFoto.value
})
