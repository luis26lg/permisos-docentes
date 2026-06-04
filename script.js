// Mensaje de bienvenida
window.onload = function() {
    alert("Bienvenido al Sistema de Solicitud de Permisos Docentes");
};

// Desplazamiento suave del menú
document.querySelectorAll('nav a').forEach(enlace => {
    enlace.addEventListener('click', function(e) {

        e.preventDefault();

        const destino = document.querySelector(
            this.getAttribute('href')
        );

        destino.scrollIntoView({
            behavior: 'smooth'
        });

    });
});

// Mostrar fecha actual en el footer
const fecha = new Date();

const fechaTexto = fecha.toLocaleDateString('es-PE', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
});

const footer = document.querySelector('footer');

const p = document.createElement('p');
p.innerHTML = "Fecha: " + fechaTexto;

footer.appendChild(p);