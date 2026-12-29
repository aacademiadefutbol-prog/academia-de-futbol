// Inicializar iconos de Lucide
if (typeof lucide !== 'undefined') {
    lucide.createIcons();
}

// Función principal para navegar entre secciones
function mostrarPagina(idPagina) {
    const paginaActiva = document.getElementById(idPagina);
    if (!paginaActiva) {
        console.error('No se encontró la sección con id:', idPagina);
        return;
    }

    // Ocultar todas las secciones
    document.querySelectorAll('.page-section').forEach(sec => {
        sec.classList.remove('active');
    });

    // Mostrar solo la sección elegida
    paginaActiva.classList.add('active');

    // Marcar el botón activo en el menú
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.target === idPagina);
    });

    // Cerrar menú móvil si está abierto
    const menuMovil = document.getElementById('menu-movil');
    if (menuMovil) {
        menuMovil.classList.add('hidden');
    }

    // Subir al inicio de la pantalla
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Preseleccionar categoría y llevar al formulario
function inscribirCategoria(nombreCategoria) {
    const select = document.getElementById('categoria-select');
    if (select) {
        const existe = Array.from(select.options).some(opt => opt.value === nombreCategoria);
        if (existe) select.value = nombreCategoria;
    }
    mostrarPagina('inscripciones');
}

// Mostrar/ocultar menú en celulares
function toggleMenuMovil() {
    const menu = document.getElementById('menu-movil');
    if (menu) menu.classList.toggle('hidden');
}

// Manejar el envío del formulario
function enviarFormulario(event) {
    event.preventDefault();
    const mensaje = document.getElementById('mensaje-exito');
    const form = document.getElementById('form-inscripcion');
    if (mensaje) mensaje.classList.remove('hidden');
    if (form) form.reset();
    setTimeout(() => {
        if (mensaje) mensaje.classList.add('hidden');
    }, 5000);
}
