const contraseña = document.getElementById("contraseña")
const indicador = document.getElementById("indicador")

contraseña.addEventListener("input", function() {
    const cantidad = contraseña.value.length;
    indicador.classList.toggle("bg-red-600", cantidad < 6);
    indicador.classList.toggle("bg-yellow-600", cantidad >= 6 && cantidad <= 9);
    indicador.classList.toggle("bg-green-600", cantidad >= 10);
    if (cantidad == 0) {
        indicador.textContent = "Ingrese caracteres"
    }
    else if (cantidad < 6) {
        indicador.textContent = "Contraseña muy corta"
    }else if (cantidad >= 6 && cantidad <= 9) {
        indicador.textContent = "Contraseña aceptable"
    }else if (cantidad > 9) {
        indicador.textContent = "Contraseña fuerte"
    }
})