const peso = document.getElementById("peso")
const estatura = document.getElementById("estatura")
const boton = document.getElementById("calcular")
const resultado = document.getElementById("resultado")

boton.addEventListener("click", function() {
    if (peso.value == "" && estatura.value == "" ) {
        resultado.textContent = "Ingrese los datos para poder saber su IMC"
    } else if (peso.value == ""){
        resultado.textContent = "Ingrese el peso"
    } else if (estatura.value == "") {
        resultado.textContent = "Ingrese su estatura"
    } else {
    const IMC = peso.value / (estatura.value * estatura.value)
    resultado.textContent = "Su IMC es de: " + IMC.toFixed(2)
    }
} )

