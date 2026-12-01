const imagenRojo = document.getElementById("imagen-rojo")
const imagenAmarillo = document.getElementById("imagen-amarillo")
const imagenVerde = document.getElementById("imagen-verde")
const rojo = document.getElementById("rojo")
const amarillo = document.getElementById("amarillo")
const verde = document.getElementById("verde")
const estado = document.getElementById("estado")


rojo.addEventListener("click", function() {
    imagenAmarillo.src = "./img/gris.png"
    imagenVerde.src = "./img/gris.png"
    imagenRojo.src = "./img/rojo.avif"
    estado.textContent = "Detente"
})

amarillo.addEventListener("click", function() {
    imagenRojo.src = "./img/gris.png"
    imagenVerde.src = "./img/gris.png"
    imagenAmarillo.src = "./img/amarillo.png"
    estado.textContent = "Precaución"
})

verde.addEventListener("click", function() {
    imagenRojo.src = "./img/gris.png"
    imagenAmarillo.src = "./img/gris.png"
    imagenVerde.src = "./img/verde.png"
    estado.textContent = "Puedes avanzar"
})