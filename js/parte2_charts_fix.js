/**
 * Script di correzione per i grafici nella pagina parte2_economico.html
 * Questo script reinizializza i grafici che potrebbero non essere stati caricati correttamente
 */

document.addEventListener('DOMContentLoaded', function() {
    // Attendiamo un attimo per essere sicuri che gli altri script siano stati caricati
    setTimeout(function() {
        console.log("Verificando stato dei grafici in parte2_economico.html...");
        
        // Verifica se siamo nella pagina corretta
        const currentPath = window.location.pathname;
        if (!currentPath.includes('parte2_economico.html')) {
            return;
        }
        
        // Verifica quali grafici devono essere reinizializzati
        const graphsToCheck = [
            { id: 'economicTrendChart', initFunction: initEconomicTrendChart },
            { id: 'marginalityChart', initFunction: initMarginalityChart },
            { id: 'profitabilityIndicesChart', initFunction: initProfitabilityIndicesChart },
            { id: 'leverageChart', initFunction: initLeverageChart }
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
        
        // Assicuriamoci che benchmarkRadarChart sia inizializzato correttamente
        // Questo grafico è definito inline nella pagina HTML, quindi lo gestiamo separatamente
        const benchmarkRadarCanvas = document.getElementById('benchmarkRadarChart');
        if (benchmarkRadarCanvas && isCanvasEmpty(benchmarkRadarCanvas)) {
            console.log("Reinizializzazione benchmarkRadarChart");
            
            const existingChart = Chart.getChart(benchmarkRadarCanvas);
            if (existingChart) existingChart.destroy();
            
            initBenchmarkRadarChart();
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
 * Inizializza il grafico benchmarkRadarChart
 * Questa funzione rispecchia quella definita inline nella pagina HTML
 */
function initBenchmarkRadarChart() {
    const ctxBenchmarkRadar = document.getElementById('benchmarkRadarChart');
    if (!ctxBenchmarkRadar) return;
    
    try {
        const benchmarkRadarData = {
            labels: ["Crescita Ricavi", "EBITDA Margin", "ROI", "Turnover", "Costo Personale (inv)", "PFN/EBITDA (inv)", "D/E (inv)"],
            datasets: [
                {
                    label: "ECO LIFE SRL",
                    data: [367, 160, 875, 371, 0, 200, 200],
                    backgroundColor: "rgba(25, 25, 112, 0.3)",
                    borderColor: "rgba(25, 25, 112, 1)",
                    borderWidth: 2, pointBackgroundColor: "rgba(25, 25, 112, 1)", pointBorderColor: "#fff",
                    pointHoverBackgroundColor: "#fff", pointHoverBorderColor: "rgba(25, 25, 112, 1)"
                },
                {
                    label: "Media Settore",
                    data: [100, 100, 100, 100, 100, 100, 100],
                    backgroundColor: "rgba(217, 140, 0, 0.3)",
                    borderColor: "rgba(217, 140, 0, 1)",
                    borderWidth: 2, pointBackgroundColor: "rgba(217, 140, 0, 1)", pointBorderColor: "#fff",
                    pointHoverBackgroundColor: "#fff", pointHoverBorderColor: "rgba(217, 140, 0, 1)"
                }
            ]
        };

        const benchmarkRadarOptions = {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    angleLines: { color: '#e0e0e0' }, grid: { color: '#e0e0e0' },
                    pointLabels: { font: { size: 10 } },
                    ticks: {
                        backdropColor: 'rgba(255, 255, 255, 0.75)', font: { size: 9 },
                        maxTicksLimit: 5,
                    },
                    suggestedMin: 0,
                }
            },
            plugins: {
                legend: { position: 'bottom', labels: { boxWidth: 12, padding: 15, font: { size: 11 } } },
                title: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)', titleFont: { weight: 'bold', size: 13 },
                    bodyFont: { size: 12 }, padding: 10, cornerRadius: 4, displayColors: true, boxPadding: 4,
                    callbacks: {
                        label: function(context) {
                            let label = context.dataset.label || '';
                            if (label) label += ': ';
                            if (context.parsed.r !== null) { label += context.parsed.r.toFixed(1); }
                            else { label += 'N/D'; }
                            return label;
                        }
                    }
                }
            },
            animation: { duration: 400 }
        };

        new Chart(ctxBenchmarkRadar, {
            type: 'radar',
            data: benchmarkRadarData,
            options: benchmarkRadarOptions
        });
        
        console.log("Grafico benchmarkRadarChart reinizializzato con successo.");
    } catch (error) {
        console.error("Errore reinizializzazione grafico benchmarkRadarChart:", error);
    }
}