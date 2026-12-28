// Inicializar iconos de Lucide
lucide.createIcons();

// Función principal para navegar entre secciones
function mostrarPagina(idPagina) {
    const secciones = document.querySelectorAll('.page-section');
    secciones.forEach(sec => sec.classList.remove('active'));

    const paginaActiva = document.getElementById(idPagina);
    if (paginaActiva) {
        paginaActiva.classList.add('active');
    }

    const botones = document.querySelectorAll('.nav-btn');
    botones.forEach(btn => {
        if (btn.dataset.target === idPagina) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    document.getElementById('menu-movil').classList.add('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Preseleccionar categoría y llevar al formulario
function inscribirCategoria(nombreCategoria) {
    document.getElementById('categoria-select').value = nombreCategoria;
    mostrarPagina('inscripciones');
}

// Mostrar/ocultar menú en celulares
function toggleMenuMovil() {
    const menu = document.getElementById('menu-movil');
    menu.classList.toggle('hidden');
}

// Manejar el envío del formulario
function enviarFormulario(event) {
    event.preventDefault();
    document.getElementById('mensaje-exito').classList.remove('hidden');
    document.getElementById('form-inscripcion').reset();
    setTimeout(() => {
        document.getElementById('mensaje-exito').classList.add('hidden');
    }, 5000);
}