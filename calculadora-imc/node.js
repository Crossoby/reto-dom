const peso = document.getElementById("peso")
const estatura = document.getElementById("estatura")
const boton = document.getElementById("calcular")
const resultado = document.getElementById("resultado")

boton.addEventListener("click", function() {
    const IMC = peso.value / (estatura.value * estatura.value)
    resultado.textContent = "Su IMC es de: " + IMC.toFixed(2)
} )

