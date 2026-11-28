const boton = document.getElementById("boton")
const botonReiniciar = document.getElementById("botonReinicio")
let contador = 0
boton.addEventListener("click", function() {
    contador += 1 
    boton.textContent = contador
})

botonReiniciar.addEventListener("click", function() {
    boton.textContent = 0 
    contador = 0
})