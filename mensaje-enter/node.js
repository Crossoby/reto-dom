const tarea = document.getElementById("tarea")
const agregar = document.getElementById("agregar")
const listaTareas = document.getElementById("lista-tareas")

function agregarTarea() {
    if (tarea.value === "" || tarea.value === " ") {
        tarea.value = "Ingrese una tarea porfavor"
    }else {
    const tareaActual = document.createElement("li")
    tareaActual.textContent = " - Nueva tarea: " + tarea.value
    listaTareas.appendChild(tareaActual)
    tarea.value = ""}
}

agregar.addEventListener("click", agregarTarea);

tarea.addEventListener("keydown", function (evento) {
    if (evento.key === "Enter") {
        agregarTarea();
    }
});