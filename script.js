const formulario = document.getElementById("formulario");
const mensaje = document.getElementById("mensaje");

formulario.addEventListener("submit", function (event) {
  event.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const edad = Number(document.getElementById("edad").value);
  const apoderado = document.getElementById("apoderado").value.trim();
  const telefono = document.getElementById("telefono").value.trim();

  if (edad < 5 || edad > 18) {
    mensaje.textContent = "La edad debe estar entre 5 y 18 años.";
    return;
  }

  mensaje.textContent = `¡Inscripción registrada correctamente! Bienvenido, ${nombre}.`;
  console.log({ nombre, edad, apoderado, telefono });

  formulario.reset();
});
