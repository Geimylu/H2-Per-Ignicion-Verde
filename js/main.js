// --- LÓGICA GLOBAL DE GAMIFICACIÓN ---

const badgePopup = document.getElementById('badge-popup');
const badgeNameEl = document.getElementById('badge-name');

/**
 * Muestra un pop-up de insignia.
 * @param {string} name - El nombre de la insignia ganada.
 */
function showBadge(name) {
    badgeNameEl.textContent = name;
    badgePopup.classList.add('show');

    setTimeout(() => {
        badgePopup.classList.remove('show');
    }, 5000); // El pop-up se oculta después de 5 segundos
}

// --- LÓGICA DE INDEX.HTML ---

document.addEventListener('DOMContentLoaded', () => {
    const ignitionButton = document.getElementById('ignitionButton');
    const co2Counter = document.getElementById('co2-counter');
    const rocketImage = document.getElementById('rocket-image');

    if (ignitionButton) {
        ignitionButton.addEventListener('click', (e) => {
            e.preventDefault();
            
            // 1. Cambiar visualmente el cohete
            // (Reemplaza la URL con la de tu cohete limpio)
            rocketImage.src = 'https://via.placeholder.com/500x700.png?text=Cohete+Limpio+(H2V)';
            ignitionButton.textContent = "¡IGNICIÓN INICIADA!";
            ignitionButton.style.pointerEvents = 'none';
            ignitionButton.style.opacity = '0.7';

            // 2. Iniciar el contador de CO2 ahorrado
            let co2Saved = 0;
            const interval = setInterval(() => {
                co2Saved += 173; // Un número al azar para el ejemplo
                co2Counter.textContent = co2Saved.toLocaleString('es-ES');
                
                if (co2Saved > 50000) {
                    clearInterval(interval);
                }
            }, 50);
        });
    }
});