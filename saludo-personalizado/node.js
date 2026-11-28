const ubicacionNombre = document.getElementById("nombre");
const boton = document.getElementById("saludar");
const parrafo = document.getElementById("resultado")
boton.addEventListener("click", function () {
    const nombre =  ubicacionNombre.value
    if (nombre ===  ""){
        parrafo.textContent = "Ingrese un nombre perrota"
    }else{
        parrafo.textContent = `!Hola, ${nombre}¡ Bienvenid@`;
        }
})
