
const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    let nombre = document.getElementById("nombre").value;
    let edad = document.getElementById("edad").value;
    let apoderado = document.getElementById("apoderado").value;
    let telefono = document.getElementById("telefono").value;

    let mensaje = document.getElementById("mensaje");

    mensaje.textContent =
        "¡Inscripción registrada correctamente! Bienvenido " + nombre;

    console.log("Nombre:", nombre);
    console.log("Edad:", edad);
    console.log("Apoderado:", apoderado);
    console.log("Teléfono:", telefono);

    formulario.reset();
});
