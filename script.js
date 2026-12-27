// =========================================================
// ANIMACIONES AL HACER SCROLL Y CONTROL DE NAVBAR
// (El carrito se controla únicamente desde carrito.js)
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
    const header = document.getElementById("header");
    const elementos = document.querySelectorAll(".reveal");

    // Sombra dinámica en el header al hacer scroll
    const scroll = () => {
        header?.classList.toggle("scrolled", window.scrollY > 30);
    };

    window.addEventListener("scroll", scroll, { passive: true });
    scroll();

    // Aparición progresiva de elementos con clase .reveal
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        elementos.forEach(elemento => observer.observe(elemento));
    } else {
        elementos.forEach(elemento => elemento.classList.add("visible"));
    }
});

// =========================================================
// CARRUSEL SECCIÓN NOSOTROS
// =========================================================
let slideIndex = 0;
const slides = document.querySelectorAll('.carrusel-nosotros .slide');
const puntos = document.querySelectorAll('.carrusel-puntos .punto');

function mostrarSlide(index) {
    if (slides.length === 0) return;

    // Normalizar índice si supera el total o es menor a 0
    if (index >= slides.length) slideIndex = 0;
    else if (index < 0) slideIndex = slides.length - 1;
    else slideIndex = index;

    // Quitar la clase active de todas las imágenes y puntos
    slides.forEach(slide => slide.classList.remove('active'));
    puntos.forEach(punto => punto.classList.remove('active'));

    // Activar la foto y punto actual
    slides[slideIndex].classList.add('active');
    if (puntos[slideIndex]) {
        puntos[slideIndex].classList.add('active');
    }
}

// Cambio manual al tocar los puntos
function cambiarSlide(index) {
    mostrarSlide(index);
}

// Cambio automático cada 3.5 segundos
setInterval(() => {
    slideIndex++;
    mostrarSlide(slideIndex);
}, 3500);