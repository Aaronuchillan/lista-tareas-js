function agregarTarea(){
    
    //Obtenemos el valor del campo tarea
    let nuevaTareaTexto = document.getElementById("nuevaTarea").value;

    //validamos que el valor no sea null
    if(nuevaTareaTexto === ""){
        alert("Ingresa un Tarea");
        return;
    }

    //Crear elemento en la lista
    let nuevaTarea = document.createElement("li");
    nuevaTarea.textContent = nuevaTareaTexto + " ";

    //Crear el botón eliminar
    let btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";
    btnEliminar.onclick = function(){nuevaTarea.remove();}

    //Agregar el botón eliminar al elemento lista
    nuevaTarea.appendChild(btnEliminar);

    //Agregar el elemento lista
    document.getElementById("listaTareas").appendChild(nuevaTarea);

    //Limpiar el cuadro de texto "AGREGAR NUEVA TAREA"
    document.getElementById("nuevaTarea").value = "";
}