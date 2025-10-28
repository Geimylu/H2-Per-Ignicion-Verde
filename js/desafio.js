document.addEventListener('DOMContentLoaded', () => {
    const items = document.querySelectorAll('.inventory-item');
    const dropZone = document.getElementById('drop-zone');
    const meter = document.getElementById('boil-off-meter');
    
    const correctOrder = ['tanque', 'aislamiento', 'mli', 'espuma'];
    let droppedItems = [];
    let missionAccomplished = false;

    items.forEach(item => {
        item.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', item.dataset.part);
        });
    });

    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('hover');
    });

    dropZone.addEventListener('dragleave', () => {
        dropZone.classList.remove('hover');
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        if (missionAccomplished) return;
        
        dropZone.classList.remove('hover');
        const part = e.dataTransfer.getData('text/plain');
        
        // Simulación simple: verifica si la parte es la siguiente correcta en la secuencia
        if (part === correctOrder[droppedItems.length]) {
            droppedItems.push(part);
            dropZone.textContent = `Capas añadidas: ${droppedItems.join(', ')}`;
            
            if (droppedItems.length === correctOrder.length) {
                // ¡Éxito!
                meter.textContent = "-253.1°C - ESTABLE";
                meter.className = "tech-font boil-off-good";
                missionAccomplished = true;
                showBadge("Ingeniero/a Criogénico/a");
            }
        } else {
            // ¡Error!
            meter.textContent = "-150°C - ¡FUGA CRÍTICA!";
            meter.className = "tech-font boil-off-bad";
            droppedItems = []; // Reiniciar
            setTimeout(() => {
                 meter.textContent = "-253°C";
                 meter.className = "tech-font";
                 dropZone.textContent = "Orden incorrecto. Inténtalo de nuevo.";
            }, 2000);
        }
    });
});