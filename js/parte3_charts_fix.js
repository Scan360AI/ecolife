/**
 * Script di correzione per i grafici nella pagina parte3_patrimoniale.html
 * Questo script reinizializza i grafici che potrebbero non essere stati caricati correttamente
 */

document.addEventListener('DOMContentLoaded', function() {
    // Attendiamo un attimo per essere sicuri che gli altri script siano stati caricati
    setTimeout(function() {
        console.log("Verificando stato dei grafici in parte3_patrimoniale.html...");
        
        // Verifica se siamo nella pagina corretta
        const currentPath = window.location.pathname;
        if (!currentPath.includes('parte3_patrimoniale.html')) {
            return;
        }
        
        // Verifica quali grafici devono essere reinizializzati
        const graphsToCheck = [
            { id: 'assetsChart', initFunction: initAssetsChart },
            { id: 'liabilitiesChart', initFunction: initLiabilitiesChart },
            { id: 'investmentsStructureChart', initFunction: initInvestmentsStructureChart },
            { id: 'equityCompositionChart', initFunction: initEquityCompositionChart },
            { id: 'pfnTrendChart', initFunction: initPfnTrendChart }
        ];
        
        // Controlla e reinizializza se necessario
        graphsToCheck.forEach(graph => {
            const canvas = document.getElementById(graph.id);
            if (!canvas) return;
            
            const existingChart = Chart.getChart(canvas);
            const isEmpty = isCanvasEmpty(canvas);
            
            if ((!existingChart || isEmpty) && typeof graph.initFunction === 'function') {
                console.log(`Reinizializzazione grafico: ${graph.id}`);
                
                // Se esiste già un grafico, lo distruggiamo prima
                if (existingChart) {
                    existingChart.destroy();
                }
                
                // Reinizializziamo il grafico
                graph.initFunction();
            }
        });
        
        // Gestiamo anche il grafico financialDebtChart che è definito inline
        const financialDebtChart = document.getElementById('financialDebtChart');
        if (financialDebtChart && isCanvasEmpty(financialDebtChart)) {
            console.log("Reinizializzazione financialDebtChart");
            
            const existingChart = Chart.getChart(financialDebtChart);
            if (existingChart) existingChart.destroy();
            
            initFinancialDebtChart();
        }
    }, 500); // Attendi 500ms per essere sicuro che tutti gli script siano caricati
});

/**
 * Verifica se un canvas è vuoto
 * @param {HTMLCanvasElement} canvas - Il canvas da verificare
 * @returns {boolean} - True se il canvas è vuoto, false altrimenti
 */
function isCanvasEmpty(canvas) {
    const context = canvas.getContext('2d');
    const pixelBuffer = new Uint32Array(
        context.getImageData(0, 0, canvas.width, canvas.height).data.buffer
    );
    return !pixelBuffer.some(color => color !== 0);
}

/**
 * Inizializza il grafico financialDebtChart che è definito inline nella pagina
 */
function initFinancialDebtChart() {
    const ctx = document.getElementById('financialDebtChart').getContext('2d');
    if (!ctx) return;
    
    try {
        // Dati per il grafico
        const data = {
            labels: ["2022", "2023", "2024"],
            datasets: [
                { 
                    label: "Debiti Finanziari", 
                    data: [0, 0, 0], 
                    backgroundColor: "rgba(220, 53, 69, 0.7)",
                    type: "bar",
                    yAxisID: 'y'
                },
                { 
                    label: "Liquidità", 
                    data: [35529, 95061, 121512], 
                    backgroundColor: "rgba(34, 139, 34, 0.7)",
                    type: "bar",
                    yAxisID: 'y'
                },
                { 
                    label: "PFN", 
                    data: [-35529, -95061, -121512], 
                    type: "line",
                    borderColor: "rgba(255, 140, 0, 1)",
                    backgroundColor: "transparent",
                    yAxisID: 'y',
                    borderWidth: 2,
                    pointBackgroundColor: "rgba(255, 140, 0, 1)",
                    fill: false
                }
            ]
        };
        
        // Opzioni per il grafico
        const options = {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { boxWidth: 12, padding: 15, font: { size: 11 } }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleFont: { weight: 'bold', size: 13 },
                    bodyFont: { size: 12 },
                    padding: 10,
                    cornerRadius: 4,
                    displayColors: true,
                    boxPadding: 4,
                    callbacks: {
                        label: function(context) {
                            let label = context.dataset.label || '';
                            if (label) label += ': ';
                            let value = context.parsed.y;
                            return label + '€' + value.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: { display: false },
                    ticks: { font: { size: 11 } }
                },
                y: {
                    grid: { color: '#e0e0e0', borderDash: [2, 3] },
                    ticks: { 
                        font: { size: 11 },
                        callback: function(value) {
                            return '€' + (value/1000).toFixed(0) + 'K';
                        }
                    },
                    title: {
                        display: true,
                        text: 'Valori in €000',
                        font: { size: 10 }
                    }
                }
            },
            animation: { duration: 400 }
        };
        
        // Creazione del grafico
        new Chart(ctx, {
            type: 'bar',
            data: data,
            options: options
        });
        
        console.log("Grafico financialDebtChart reinizializzato con successo.");
    } catch (error) {
        console.error("Errore reinizializzazione grafico financialDebtChart:", error);
    }
}