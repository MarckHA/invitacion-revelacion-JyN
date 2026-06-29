// script.js - Lógica de la invitación

const fotosEco = document.querySelectorAll('.foto-eco');
let indiceActual = 0;

setInterval(() => {
    // Oculta la foto actual
    fotosEco[indiceActual].classList.remove('activa');
    
    // Calcula cuál es la siguiente foto (vuelve a 0 si llega al final)
    indiceActual = (indiceActual + 1) % fotosEco.length;
    
    // Muestra la nueva foto
    fotosEco[indiceActual].classList.add('activa');
}, 3000); // 3000 milisegundos = 3 segundos

// --- LÓGICA DE LA MÚSICA DE FONDO ---
const musica = document.getElementById('musicaFondo');
const btnMusica = document.getElementById('btnMusica');
const iconoMusica = document.getElementById('iconoMusica');
let estaReproduciendo = false;

// 1. Función para el control manual (cuando tocan el botón flotante)
function toggleMusica() {
    if (estaReproduciendo) {
        musica.pause();
        iconoMusica.textContent = '🔇';
        estaReproduciendo = false;
    } else {
        musica.play().then(() => {
            iconoMusica.textContent = '🎵';
            estaReproduciendo = true;
        }).catch(error => {
            console.log("El navegador bloqueó la acción manual.");
        });
    }
}

btnMusica.addEventListener('click', (e) => {
    e.stopPropagation(); // Evita que este clic dispare otros eventos
    toggleMusica();
});

// 2. Función para atrapar el primer scroll, toque o clic
function iniciarMusicaAutomatica() {
    if (!estaReproduciendo) {
        // Intentamos reproducir
        musica.play().then(() => {
            // ¡Éxito! El navegador lo permitió.
            estaReproduciendo = true;
            iconoMusica.textContent = '🎵';
            
            // Como ya logramos que suene, eliminamos los escuchadores para no saturar la memoria
            window.removeEventListener('scroll', iniciarMusicaAutomatica);
            window.removeEventListener('touchstart', iniciarMusicaAutomatica);
            window.removeEventListener('click', iniciarMusicaAutomatica);
        }).catch(error => {
            // Si el navegador es muy estricto y bloquea el scroll, fallará silenciosamente 
            // y volverá a intentarlo cuando el usuario finalmente haga 'click' o 'tap'.
        });
    }
}

// 3. Le decimos al navegador que esté alerta a cualquiera de estos tres movimientos
window.addEventListener('scroll', iniciarMusicaAutomatica);
window.addEventListener('touchstart', iniciarMusicaAutomatica); // Detecta cuando el dedo toca la pantalla para bajar
window.addEventListener('click', iniciarMusicaAutomatica);

// 4. Detener la música al ir a WhatsApp
const btnConfirmar = document.querySelector('.btn-confirmar');

btnConfirmar.addEventListener('click', () => {
    // Solo la pausamos si actualmente está sonando
    if (estaReproduciendo) {
        toggleMusica(); 
    }
});