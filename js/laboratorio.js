document.addEventListener('DOMContentLoaded', () => {
    const sliders = document.querySelectorAll('#controls-panel input[type="range"]');
    const resultsContainer = document.getElementById('results-container');
    let missionAccomplished = false;

    sliders.forEach(slider => {
        slider.addEventListener('input', checkCombination);
    });

    function checkCombination() {
        if (missionAccomplished) return;

        const temp = document.getElementById('temperatura').value;
        const pressure = document.getElementById('presion').value;
        const current = document.getElementById('corriente').value;
        
        // Lógica de gamificación: define la combinación "óptima"
        const isOptimal = temp > 80 && pressure > 40 && current > 90;

        if (isOptimal) {
            missionAccomplished = true;
            resultsContainer.classList.remove('hidden');
            
            // Desbloquear recompensa
            showBadge("Maestro/a de la Molécula Limpia");
            
            // Aquí podrías inicializar el gráfico o el módulo AR
        }
    }
});