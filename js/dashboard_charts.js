/**
 * SCAN - Strategic Corporate Analysis Navigator
 * Configurazione e Inizializzazione Grafici per la Dashboard
 * Versione 1.0 - ECO LIFE SRL
 */

document.addEventListener('DOMContentLoaded', function() {
    // Inizializza i grafici della dashboard principale
    initDashboardCharts();
    
    // Gestisce il ridimensionamento dei grafici quando la finestra cambia dimensione
    window.addEventListener('resize', function() {
        // Distruggi e ricrea i grafici per adattarli alle nuove dimensioni
        if (window.dashboardCharts) {
            Object.values(window.dashboardCharts).forEach(chart => {
                if (chart) chart.destroy();
            });
            
            // Ricrea i grafici con le nuove dimensioni
            initDashboardCharts();
        }
    });
});

/**
 * Inizializza tutti i grafici della dashboard
 */
function initDashboardCharts() {
    // Oggetto per tenere traccia di tutti i grafici creati
    window.dashboardCharts = {};
    
    // Inizializza i singoli grafici
    initRicaviEbitdaChart();
    initPfnEbitdaChart();
}

/**
 * Inizializza il grafico Trend Ricavi e EBITDA
 */
function initRicaviEbitdaChart() {
    const ctx = document.getElementById('trendRicaviEbitdaChart');
    if (!ctx) return;
    
    // Utilizza i dati dalla funzione getTrendRicaviEbitdaData_Dashboard se disponibile
    // altrimenti usa i dati definiti in chartData
    let chartData;
    if (typeof getTrendRicaviEbitdaData_Dashboard === 'function') {
        chartData = getTrendRicaviEbitdaData_Dashboard();
    } else {
        // Fallback ai dati definiti in dashboard.html
        chartData = {
            labels: chartData.trendRicaviEbitda.labels,
            datasets: [
                {
                    label: "Ricavi (M€)",
                    data: chartData.trendRicaviEbitda.ricavi,
                    borderColor: 'rgb(25, 25, 112)',
                    backgroundColor: 'rgba(25, 25, 112, 0.1)',
                    type: 'line', 
                    tension: 0.1, 
                    yAxisID: 'y', 
                    fill: true, 
                    pointRadius: 3
                },
                {
                    label: "EBITDA (M€)",
                    data: chartData.trendRicaviEbitda.ebitda,
                    borderColor: 'rgb(77, 140, 87)',
                    backgroundColor: 'rgba(77, 140, 87, 0.7)',
                    type: 'bar', 
                    yAxisID: 'y', 
                    barPercentage: 0.6, 
                    categoryPercentage: 0.7
                }
            ]
        };
    }
    
    // Opzioni specifiche per il grafico Ricavi/EBITDA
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
                boxPadding: 4
            }
        },
        scales: {
            x: {
                grid: { display: false },
                ticks: { font: { size: 11 } }
            },
            y: {
                type: 'linear',
                display: true,
                position: 'left',
                grid: { color: '#e0e0e0', borderDash: [2, 3] },
                ticks: { 
                    font: { size: 11 },
                    callback: function(value) {
                        if (Math.abs(value) >= 1000000) {
                            return (value / 1000000).toFixed(1) + 'M';
                        } else if (Math.abs(value) >= 1000) {
                            return (value / 1000).toFixed(0) + 'K';
                        } else {
                            return value;
                        }
                    }
                },
                title: {
                    display: true,
                    text: 'Valore (€)'
                }
            },
            y1: {
                type: 'linear',
                display: true,
                position: 'right',
                grid: { drawOnChartArea: false },
                ticks: { 
                    font: { size: 11 },
                    callback: function(value) {
                        return value + '%';
                    }
                },
                title: {
                    display: true,
                    text: 'Margine (%)'
                }
            }
        },
        animation: { duration: 400 }
    };
    
    // Crea il grafico
    window.dashboardCharts.ricaviEbitda = new Chart(ctx, {
        type: 'bar',  // Tipo base, poi i dataset singoli possono sovrascriverlo
        data: chartData,
        options: options
    });
}

/**
 * Inizializza il grafico PFN/EBITDA
 */
function initPfnEbitdaChart() {
    const ctx = document.getElementById('trendPfnEbitdaChart');
    if (!ctx) return;
    
    // Utilizza i dati dalla funzione getTrendPfnEbitdaData_Dashboard se disponibile
    // altrimenti usa i dati definiti in chartData
    let chartData;
    if (typeof getTrendPfnEbitdaData_Dashboard === 'function') {
        chartData = getTrendPfnEbitdaData_Dashboard();
    } else {
        // Fallback ai dati definiti in dashboard.html
        chartData = {
            labels: chartData.trendPfnEbitda.labels,
            datasets: [
                {
                    label: "PFN/EBITDA",
                    data: chartData.trendPfnEbitda.pfnEbitda,
                    borderColor: 'rgb(77, 140, 87)',
                    backgroundColor: 'rgba(77, 140, 87, 0.2)',
                    tension: 0.1, 
                    fill: true, 
                    pointRadius: 5, 
                    pointHoverRadius: 7,
                    pointBackgroundColor: 'rgb(77, 140, 87)'
                },
                {
                    label: 'Soglia Attenzione (<3x)',
                    data: [3, 3, 3],
                    borderColor: 'rgb(255, 193, 7)',
                    borderDash: [5, 5], 
                    fill: false, 
                    pointRadius: 0, 
                    borderWidth: 2
                }
            ]
        };
    }
    
    // Opzioni specifiche per il grafico PFN/EBITDA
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
                        if (context.parsed.y !== null) {
                            const value = context.parsed.y;
                            if (value < 0) {
                                label += value.toFixed(2) + 'x (cassa netta)';
                            } else {
                                label += value.toFixed(2) + 'x';
                            }
                        }
                        return label;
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
                    font: { size: 11 }
                },
                title: {
                    display: true,
                    text: 'PFN/EBITDA (x)'
                },
                suggestedMin: -2,
                suggestedMax: 4
            }
        },
        animation: { duration: 400 }
    };
    
    // Crea il grafico
    window.dashboardCharts.pfnEbitda = new Chart(ctx, {
        type: 'line',
        data: chartData,
        options: options
    });
}

/**
 * Funzioni di utilità per la formattazione dei valori
 */
function formatCurrency(value, decimals = 0) {
    return new Intl.NumberFormat('it-IT', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
    }).format(value);
}

function formatPercentage(value) {
    return new Intl.NumberFormat('it-IT', {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
        style: 'percent',
        signDisplay: 'exceptZero'
    }).format(value / 100);
}