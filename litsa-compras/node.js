const producto = document.getElementById("producto")
const lista = document.getElementById("lista")
const boton = document.getElementById("boton")

boton.addEventListener("click", function() {
    const elemento = document.createElement("li")
    elemento.textContent = "- " + producto.value
    lista.appendChild(elemento)
    producto.value = ""
})