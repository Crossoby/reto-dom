const colorDeTarjeta = document.getElementById("color")
const tarjeta = document.getElementById("tarjeta")

colorDeTarjeta.addEventListener("change", function() {
    tarjeta.style.backgroundColor = colorDeTarjeta.value;
} )