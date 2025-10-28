document.addEventListener('DOMContentLoaded', () => {
    const lanzamientosInput = document.getElementById('lanzamientos');
    const odsIcons = document.querySelectorAll('.ods-icon');
    let impactChart;
    let missionAccomplished = false;
    
    // Configuración del gráfico
    const ctx = document.getElementById('impact-chart').getContext('2d');
    impactChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['CO₂ Evitado (Toneladas)', 'Árboles Salvados (Equivalente)'],
            datasets: [{
                label: 'Impacto Anual',
                data: [0, 0],
                backgroundColor: [
                    'rgba(0, 255, 171, 0.7)',
                    'rgba(0, 191, 255, 0.7)'
                ],
                borderColor: [
                    '#00FFAB',
                    '#00BFFF'
                ],
                borderWidth: 2
            }]
        },
        options: {
            scales: { y: { beginAtZero: true } },
            plugins: { legend: { labels: { color: '#F4F4F4' } } }
        }
    });

    function updateChart() {
        const numLanzamientos = parseInt(lanzamientosInput.value) || 0;
        const co2Evitado = numLanzamientos * 200; // 200 toneladas por lanzamiento (ejemplo)
        const arbolesSalvados = numLanzamientos * 5000; // 5000 árboles por lanzamiento (ejemplo)

        impactChart.data.datasets[0].data = [co2Evitado, arbolesSalvados];
        impactChart.update();
        
        // Gamificación: si el cálculo es significativo, desbloquear
        if (numLanzamientos > 5 && !missionAccomplished) {
            odsIcons.forEach(icon => icon.classList.add('unlocked'));
            showBadge("Estratega Climático/a");
            missionAccomplished = true;
        }
    }

    lanzamientosInput.addEventListener('input', updateChart);
    updateChart(); // Cargar con el valor inicial

    // Mapa interactivo
    const hotspots = document.querySelectorAll('.hotspot');
    const potentialInfo = document.getElementById('potential-info');

    hotspots.forEach(hotspot => {
        hotspot.addEventListener('click', () => {
            potentialInfo.textContent = hotspot.dataset.potential;
        });
    });
});