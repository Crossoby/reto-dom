const texto = document.getElementById("texto")
const espejo = document.getElementById("espejo")

texto.addEventListener("input", function() {
    espejo.textContent = texto.value
})
x