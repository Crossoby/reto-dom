const tarea = document.getElementById("tarea")
const agregar = document.getElementById("agregar")
const listaTareas = document.getElementById("lista-tareas")

agregar.addEventListener("click", function() {
    if (tarea.value === "" || tarea.value === " ") {
        tarea.value = "Ingrese una tarea porfavor"
    }else {
    const tareaActual = document.createElement("li")
    tareaActual.textContent = " - Nueva tarea: " + tarea.value
    listaTareas.appendChild(tareaActual)
    tarea.value = ""}
})