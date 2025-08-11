/**
 * SCAN - Strategic Corporate Analysis Navigator
 * Configurazione e Inizializzazione Grafici per Report Dettagliati
 * Versione 1.0 - ECO LIFE SRL
 */

document.addEventListener('DOMContentLoaded', function() {
    // Determina la pagina corrente in base all'URL
    const currentPath = window.location.pathname;
    const pageName = currentPath.split('/').pop();
    
    // Inizializza i grafici appropriati in base alla pagina corrente
    initPageCharts(pageName);
    
    // Gestisce il ridimensionamento dei grafici quando la finestra cambia dimensione
    window.addEventListener('resize', function() {
        // Distruggi e ricrea i grafici per adattarli alle nuove dimensioni
        if (window.reportCharts) {
            Object.values(window.reportCharts).forEach(chart => {
                if (chart) chart.destroy();
            });
            
            // Ricrea i grafici con le nuove dimensioni
            initPageCharts(pageName);
        }
    });
});

/**
 * Inizializza i grafici appropriati in base alla pagina corrente
 * @param {string} pageName - Il nome del file HTML corrente
 */
function initPageCharts(pageName) {
    // Oggetto per tenere traccia di tutti i grafici creati
    window.reportCharts = window.reportCharts || {};
    
    // Inizializza i grafici in base alla pagina
    switch(pageName) {
        case 'parte1_sintesi.html':
            initParte1Charts();
            break;
        case 'parte2_economico.html':
            initParte2Charts();
            break;
        case 'parte3_patrimoniale.html':
            initParte3Charts();
            break;
        case 'parte4_bancabilita.html':
            initParte4Charts();
            break;
        case 'parte5_circolante_flussi.html':
            initParte5Charts();
            break;
        case 'parte6_rischi-raccomandazioni.html':
            initParte6Charts();
            break;
        default:
            console.log('Nessun grafico specifico da inizializzare per questa pagina');
    }
}

/**
 * Inizializza i grafici per la pagina Parte 1 (Sintesi e Profilo)
 */
function initParte1Charts() {
    initMainMetricsChart();
    initCurrentAssetsLiabilitiesChart();
}

/**
 * Inizializza i grafici per la pagina Parte 2 (Analisi Economica)
 */
function initParte2Charts() {
    initEconomicTrendChart();
    initMarginalityChart();
    initProfitabilityIndicesChart();
    initLeverageChart();
    // Non inizializziamo benchmarkRadarChart perché è già definito inline nella pagina HTML
}

/**
 * Inizializza i grafici per la pagina Parte 3 (Analisi Patrimoniale)
 */
function initParte3Charts() {
    initAssetsChart();
    initLiabilitiesChart();
    initInvestmentsStructureChart();
    initEquityCompositionChart();
    initFinancialDebtSourcesChart();
    initPfnTrendChart();
}

/**
 * Inizializza i grafici per la pagina Parte 4 (Bancabilità)
 */
function initParte4Charts() {
    initDebtSustainabilityChart();
    initDebtCostChart();
}

/**
 * Inizializza i grafici per la pagina Parte 5 (Circolante e Flussi)
 */
function initParte5Charts() {
    initWorkingCapitalCycleChart();
    initCashFlowWaterfallChart();
    initCashFlowTrendChart();
    initCashFlowProjectionChart();
}

/**
 * Inizializza i grafici per la pagina Parte 6 (Rischi e Raccomandazioni)
 */
function initParte6Charts() {
    initZscoreChart();
    initRiskIndicatorsChart();
    initSensitivityChart();
}

/**
 * Funzioni di inizializzazione per i singoli grafici
 */

// Grafici Parte 1
function initMainMetricsChart() {
    const ctx = document.getElementById('mainMetricsChart');
    if (!ctx) return;
    
    // Utilizza i dati dalla funzione getMainMetricsData se disponibile
    let chartData;
    if (typeof getMainMetricsData === 'function') {
        chartData = getMainMetricsData();
    } else {
        // Fallback a dati statici
        chartData = {
            labels: ["2022", "2023", "2024"],
            datasets: [
                { label: "Ricavi (€000)", data: [879, 841, 1151], backgroundColor: "rgba(25, 25, 112, 0.7)" },
                { label: "EBITDA (€000)", data: [23, -385, 184], backgroundColor: "rgba(77, 140, 87, 0.7)" },
                { label: "Patrimonio Netto (€000)", data: [73, 110, 225], backgroundColor: "rgba(217, 140, 0, 0.7)" }
            ]
        };
    }
    
    // Opzioni specifiche per il grafico Main Metrics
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
                            label += new Intl.NumberFormat('it-IT', {
                                minimumFractionDigits: 0,
                                maximumFractionDigits: 0
                            }).format(context.parsed.y);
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
                    font: { size: 11 },
                    callback: function(value) {
                        return value;
                    }
                },
                suggestedMin: -400,
                suggestedMax: 1200
            }
        },
        animation: { duration: 400 }
    };
    
    // Crea il grafico
    window.reportCharts.mainMetrics = new Chart(ctx, {
        type: 'bar',
        data: chartData,
        options: options
    });
}

function initCurrentAssetsLiabilitiesChart() {
    const ctx = document.getElementById('currentAssetsLiabilitiesChart');
    if (!ctx) return;
    
    // Utilizza i dati dalla funzione getCurrentAssetsLiabilitiesData se disponibile
    let chartData;
    if (typeof getCurrentAssetsLiabilitiesData === 'function') {
        chartData = getCurrentAssetsLiabilitiesData();
    } else {
        // Fallback a dati statici
        chartData = {
            labels: ["2023", "2024"],
            datasets: [
                { label: "Attivo Corrente", data: [335024, 971945], backgroundColor: "rgba(25, 25, 112, 0.7)" },
                { label: "Passivo Corrente", data: [229342, 761879], backgroundColor: "rgba(214, 34, 70, 0.7)" },
                { label: "Capitale Circolante Netto", data: [105682, 210066], backgroundColor: "rgba(77, 140, 87, 0.7)" }
            ]
        };
    }
    
    // Opzioni specifiche per il grafico Current Assets & Liabilities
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
                            label += '€' + new Intl.NumberFormat('it-IT', {
                                minimumFractionDigits: 0,
                                maximumFractionDigits: 0
                            }).format(context.parsed.y);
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
                    font: { size: 11 },
                    callback: function(value) {
                        if (Math.abs(value) >= 1000000) {
                            return '€' + (value / 1000000).toFixed(1) + 'M';
                        } else if (Math.abs(value) >= 1000) {
                            return '€' + (value / 1000).toFixed(0) + 'K';
                        } else {
                            return '€' + value;
                        }
                    }
                }
            }
        },
        animation: { duration: 400 }
    };
    
    // Crea il grafico
    window.reportCharts.currentAssetsLiabilities = new Chart(ctx, {
        type: 'bar',
        data: chartData,
        options: options
    });
}

// Grafici Parte 2
function initEconomicTrendChart() {
    const ctx = document.getElementById('economicTrendChart');
    if (!ctx) return;
    
    // Utilizza i dati dalla funzione getEconomicTrendData se disponibile
    let chartData;
    if (typeof getEconomicTrendData === 'function') {
        chartData = getEconomicTrendData();
    } else {
        // Fallback a dati statici basati sul file MD
        chartData = {
            labels: ["2022", "2023", "2024"],
            datasets: [
                {
                    label: "Ricavi (€000)",
                    data: [879, 841, 1151],
                    borderColor: 'rgb(25, 25, 112)',
                    backgroundColor: 'rgba(25, 25, 112, 0.1)',
                    type: 'line', tension: 0.1, yAxisID: 'y', fill: true, pointRadius: 3
                },
                {
                    label: "EBITDA (€000)",
                    data: [23, -385, 184],
                    borderColor: 'rgb(77, 140, 87)',
                    backgroundColor: 'rgba(77, 140, 87, 0.7)',
                    type: 'bar', yAxisID: 'y', barPercentage: 0.6, categoryPercentage: 0.7
                },
                {
                    label: "EBITDA Margin (%)",
                    data: [2.7, -45.7, 16.0],
                    borderColor: 'rgb(217, 140, 0)',
                    backgroundColor: 'transparent',
                    type: 'line', tension: 0.1, yAxisID: 'y1', fill: false, borderDash: [5, 5], pointRadius: 3
                }
            ]
        };
    }
    
    // Opzioni specifiche per il grafico Economic Trend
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
                            if (context.dataset.yAxisID === 'y1') {
                                label += context.parsed.y.toFixed(1) + '%';
                            } else {
                                label += context.parsed.y;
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
                type: 'linear',
                display: true,
                position: 'left',
                grid: { color: '#e0e0e0', borderDash: [2, 3] },
                ticks: { 
                    font: { size: 11 }
                },
                title: {
                    display: true,
                    text: 'Valore (€000)'
                },
                suggestedMin: -400,
                suggestedMax: 1200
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
                },
                suggestedMin: -50,
                suggestedMax: 20
            }
        },
        animation: { duration: 400 }
    };
    
    // Crea il grafico
    window.reportCharts.economicTrend = new Chart(ctx, {
        type: 'bar',
        data: chartData,
        options: options
    });
}

function initMarginalityChart() {
    const ctx = document.getElementById('marginalityChart');
    if (!ctx) return;
    
    // Utilizza i dati dalla funzione getMarginalityData se disponibile
    let chartData;
    if (typeof getMarginalityData === 'function') {
        chartData = getMarginalityData();
    } else {
        // Fallback a dati statici basati sul file MD
        chartData = {
            labels: ["2022", "2023", "2024"],
            datasets: [
                { 
                    label: "Valore Aggiunto %", 
                    data: [77.1, 66.0, 96.5], 
                    borderColor: "rgba(25, 25, 112, 1)", 
                    fill: false,
                    tension: 0.1,
                    borderWidth: 2,
                    pointBackgroundColor: "rgba(25, 25, 112, 1)",
                    pointRadius: 4
                },
                { 
                    label: "Margine di Contribuzione %", 
                    data: [2.7, -45.2, 17.4], 
                    borderColor: "rgba(42, 58, 128, 1)", 
                    fill: false,
                    tension: 0.1,
                    borderWidth: 2,
                    pointBackgroundColor: "rgba(42, 58, 128, 1)",
                    pointRadius: 4
                },
                { 
                    label: "EBITDA %", 
                    data: [2.7, -45.7, 16.0], 
                    borderColor: "rgba(77, 140, 87, 1)", 
                    fill: false,
                    tension: 0.1,
                    borderWidth: 2,
                    pointBackgroundColor: "rgba(77, 140, 87, 1)",
                    pointRadius: 4
                },
                { 
                    label: "EBIT %", 
                    data: [2.6, -45.8, 15.7], 
                    borderColor: "rgba(217, 140, 0, 1)", 
                    fill: false,
                    tension: 0.1,
                    borderWidth: 2,
                    pointBackgroundColor: "rgba(217, 140, 0, 1)",
                    pointRadius: 4
                }
            ]
        };
    }
    
    // Opzioni specifiche per il grafico Marginality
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
                            label += context.parsed.y.toFixed(1) + '%';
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
                    font: { size: 11 },
                    callback: function(value) {
                        return value + '%';
                    }
                },
                suggestedMin: -50,
                suggestedMax: 100
            }
        },
        animation: { duration: 400 }
    };
    
    // Crea il grafico
    window.reportCharts.marginality = new Chart(ctx, {
        type: 'line',
        data: chartData,
        options: options
    });
}

function initProfitabilityIndicesChart() {
    const ctx = document.getElementById('profitabilityIndicesChart');
    if (!ctx) return;
    
    // Utilizza i dati dalla funzione getProfitabilityIndicesData se disponibile
    let chartData;
    if (typeof getProfitabilityIndicesData === 'function') {
        chartData = getProfitabilityIndicesData();
    } else {
        // Fallback a dati statici basati sul file MD
        chartData = {
            labels: ["2022", "2023", "2024"],
            datasets: [
                { 
                    label: "ROE %", 
                    data: [20.63, 33.49, 51.21], 
                    borderColor: "rgba(25, 25, 112, 1)", 
                    backgroundColor: "rgba(25, 25, 112, 0.2)", 
                    fill: true,
                    tension: 0.1,
                    borderWidth: 2,
                    pointBackgroundColor: "rgba(25, 25, 112, 1)",
                    pointRadius: 4
                },
                { 
                    label: "ROI %", 
                    data: [61.86, -2623.05, 175.03], 
                    borderColor: "rgba(77, 140, 87, 1)", 
                    backgroundColor: "rgba(77, 140, 87, 0.2)", 
                    fill: true,
                    tension: 0.1,
                    borderWidth: 2,
                    pointBackgroundColor: "rgba(77, 140, 87, 1)",
                    pointRadius: 4,
                    hidden: true // Nascondiamo ROI 2023 che distorce il grafico
                },
                { 
                    label: "ROS %", 
                    data: [2.64, -45.83, 15.74], 
                    borderColor: "rgba(217, 140, 0, 1)", 
                    backgroundColor: "rgba(217, 140, 0, 0.2)", 
                    fill: true,
                    tension: 0.1,
                    borderWidth: 2,
                    pointBackgroundColor: "rgba(217, 140, 0, 1)",
                    pointRadius: 4
                },
                { 
                    label: "ROI Adjusted %", 
                    data: [61.86, null, 175.03], 
                    borderColor: "rgba(77, 140, 87, 1)", 
                    backgroundColor: "rgba(77, 140, 87, 0.2)", 
                    fill: true,
                    tension: 0.1,
                    borderWidth: 2,
                    pointBackgroundColor: "rgba(77, 140, 87, 1)",
                    pointRadius: 4
                }
            ]
        };
    }
    
    // Opzioni specifiche per il grafico Profitability Indices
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
                            // Gestiamo il caso speciale del ROI nel 2023 che è molto negativo
                            if (context.dataset.label === "ROI %" && context.parsed.y < -100) {
                                label += "Valore anomalo";
                            } else {
                                label += context.parsed.y.toFixed(2) + '%';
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
                    font: { size: 11 },
                    callback: function(value) {
                        return value + '%';
                    }
                },
                suggestedMin: -50,
                suggestedMax: 200
            }
        },
        animation: { duration: 400 }
    };
    
    // Crea il grafico
    window.reportCharts.profitabilityIndices = new Chart(ctx, {
        type: 'line',
        data: chartData,
        options: options
    });
}

function initLeverageChart() {
    const ctx = document.getElementById('leverageChart');
    if (!ctx) return;
    
    // Utilizza i dati dalla funzione getLeverageData se disponibile
    let chartData;
    if (typeof getLeverageData === 'function') {
        chartData = getLeverageData();
    } else {
        // Fallback a dati statici basati sul file MD
        chartData = {
            labels: ["2022", "2023", "2024"],
            datasets: [
                { 
                    label: "ROI (%)", 
                    data: [61.86, null, 175.03], // Omettiamo il 2023 che è molto negativo
                    backgroundColor: "rgba(25, 25, 112, 0.7)",
                    borderColor: "rgba(25, 25, 112, 1)",
                    borderWidth: 1,
                    barPercentage: 0.6,
                    categoryPercentage: 0.7
                },
                { 
                    label: "ROE (%)", 
                    data: [20.63, 33.49, 51.21], 
                    backgroundColor: "rgba(77, 140, 87, 0.7)",
                    borderColor: "rgba(77, 140, 87, 1)",
                    borderWidth: 1,
                    barPercentage: 0.6,
                    categoryPercentage: 0.7
                },
                { 
                    label: "D/E Ratio", 
                    data: [0, 0, 0], 
                    borderColor: "rgba(217, 140, 0, 1)",
                    backgroundColor: "transparent",
                    type: 'line',
                    tension: 0.1,
                    fill: false,
                    borderWidth: 2,
                    pointBackgroundColor: "rgba(217, 140, 0, 1)",
                    pointRadius: 4,
                    yAxisID: 'y1'
                }
            ]
        };
    }
    
    // Opzioni specifiche per il grafico Leverage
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
                            if (context.dataset.label === "D/E Ratio") {
                                label += context.parsed.y.toFixed(2) + 'x';
                            } else {
                                label += context.parsed.y.toFixed(2) + '%';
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
                    font: { size: 11 },
                    callback: function(value) {
                        return value + '%';
                    }
                },
                title: {
                    display: true,
                    text: 'Redditività (%)'
                },
                suggestedMin: 0,
                suggestedMax: 200
            },
            y1: {
                position: 'right',
                grid: {
                    drawOnChartArea: false
                },
                ticks: {
                    font: { size: 11 },
                    callback: function(value) {
                        return value + 'x';
                    }
                },
                title: {
                    display: true,
                    text: 'D/E Ratio'
                },
                suggestedMin: 0,
                suggestedMax: 1
            }
        },
        animation: { duration: 400 }
    };
    
    // Crea il grafico
    window.reportCharts.leverage = new Chart(ctx, {
        type: 'bar',
        data: chartData,
        options: options
    });
}

function initBenchmarkRadarChart() {
    const ctx = document.getElementById('benchmarkRadarChart');
    if (!ctx) return;
    
    // Utilizza i dati dalla funzione getBenchmarkRadarData se disponibile
    let chartData;
    if (typeof getBenchmarkRadarData === 'function') {
        chartData = getBenchmarkRadarData();
    } else {
        // Implementa fallback se necessario
    }
    
    // Implementa la creazione del grafico specifico
    // ...
}

// Grafici Parte 3
function initAssetsChart() {
    const ctx = document.getElementById('assetsChart');
    if (!ctx) return;
    
    // Utilizza i dati dalla funzione getAssetsData se disponibile
    let chartData;
    if (typeof getAssetsData === 'function') {
        chartData = getAssetsData();
    } else {
        // Fallback a dati statici basati sul file MD
        const originalData = [15808, 0, 0, 0, 850433, 121512]; // Immob. Mat, Fin, Immat, Magazzino, Crediti, Liquidità
        const total = originalData.reduce((a, b) => a + b, 0);
        chartData = {
            labels: ["Immob. Materiali", "Immob. Finanziarie", "Immob. Immateriali", "Magazzino", "Crediti", "Liquidità"],
            _originalData: originalData, // Valori originali per tooltip
            datasets: [ {
                data: originalData.map(v => total > 0 ? (v/total)*100 : 0), // Dati %
                backgroundColor: ["#191970", "#4a69bd", "#F44336", "#FFC107", "#4CAF50", "#6c757d"] // Palette definita
            } ]
        };
    }
    
    // Opzioni specifiche per il grafico Assets
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: { 
                    boxWidth: 15, 
                    padding: 15, 
                    font: { size: 11 }
                }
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
                        const label = context.label || '';
                        const value = context.raw || 0; // Usa valore raw (percentuale)
                        const originalValue = chartData._originalData ? chartData._originalData[context.dataIndex] : null;
                        
                        if (originalValue !== null) {
                            const percentage = (value).toFixed(1) + '%';
                            let formattedValue;
                            if (originalValue >= 1000000) {
                                formattedValue = '€' + (originalValue / 1000000).toFixed(2) + 'M';
                            } else if (originalValue >= 1000) {
                                formattedValue = '€' + (originalValue / 1000).toFixed(0) + 'K';
                            } else {
                                formattedValue = '€' + originalValue.toFixed(0);
                            }
                            return `${label}: ${formattedValue} (${percentage})`;
                        }
                        return `${label}: ${value.toFixed(1)}%`;
                    }
                }
            }
        },
        animation: { duration: 400 }
    };
    
    // Crea il grafico
    window.reportCharts.assets = new Chart(ctx, {
        type: 'pie',
        data: chartData,
        options: options
    });
}

function initLiabilitiesChart() {
    const ctx = document.getElementById('liabilitiesChart');
    if (!ctx) return;
    
    // Utilizza i dati dalla funzione getLiabilitiesData se disponibile
    let chartData;
    if (typeof getLiabilitiesData === 'function') {
        chartData = getLiabilitiesData();
    } else {
        // Fallback a dati statici basati sul file MD
        const originalData = [224971, 0, 0, 761879, 903]; // PN, Debt MLT, Debt BT, Debt Comm., Fondi
        const total = originalData.reduce((a, b) => a + b, 0);
        chartData = {
            labels: ["Patrimonio Netto", "Debiti Fin. MLT", "Debiti Fin. BT", "Debiti Comm.", "Fondi"],
            _originalData: originalData,
            datasets: [ {
                data: originalData.map(v => total > 0 ? (v/total)*100 : 0), // Dati %
                backgroundColor: ["#191970", "#4CAF50", "#FFC107", "#4a69bd", "#6c757d"] // Palette coerente
            } ]
        };
    }
    
    // Opzioni specifiche per il grafico Liabilities
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: { 
                    boxWidth: 15, 
                    padding: 15, 
                    font: { size: 11 }
                }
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
                        const label = context.label || '';
                        const value = context.raw || 0; // Usa valore raw (percentuale)
                        const originalValue = chartData._originalData ? chartData._originalData[context.dataIndex] : null;
                        
                        if (originalValue !== null) {
                            const percentage = (value).toFixed(1) + '%';
                            let formattedValue;
                            if (originalValue >= 1000000) {
                                formattedValue = '€' + (originalValue / 1000000).toFixed(2) + 'M';
                            } else if (originalValue >= 1000) {
                                formattedValue = '€' + (originalValue / 1000).toFixed(0) + 'K';
                            } else {
                                formattedValue = '€' + originalValue.toFixed(0);
                            }
                            return `${label}: ${formattedValue} (${percentage})`;
                        }
                        return `${label}: ${value.toFixed(1)}%`;
                    }
                }
            }
        },
        animation: { duration: 400 }
    };
    
    // Crea il grafico
    window.reportCharts.liabilities = new Chart(ctx, {
        type: 'pie',
        data: chartData,
        options: options
    });
}

function initInvestmentsStructureChart() {
    const ctx = document.getElementById('investmentsStructureChart');
    if (!ctx) return;
    
    // Utilizza i dati dalla funzione getInvestmentsStructureData se disponibile
    let chartData;
    if (typeof getInvestmentsStructureData === 'function') {
        chartData = getInvestmentsStructureData();
    } else {
        // Fallback a dati statici basati sul file MD
        chartData = {
            labels: ["2022", "2023", "2024"],
            datasets: [
                { 
                    label: "Immobilizzazioni", 
                    data: [3191, 4149, 15808], 
                    backgroundColor: "rgba(25, 25, 112, 0.7)", 
                    stack: "Stack 0" 
                },
                { 
                    label: "Crediti commerciali", 
                    data: [217055, 7473, 637109], 
                    backgroundColor: "rgba(77, 140, 87, 0.7)", 
                    stack: "Stack 0" 
                },
                { 
                    label: "Rimanenze", 
                    data: [0, 0, 0], 
                    backgroundColor: "rgba(217, 140, 0, 0.7)", 
                    stack: "Stack 0" 
                },
                { 
                    label: "Liquidità", 
                    data: [35529, 95061, 121512], 
                    backgroundColor: "rgba(79, 109, 122, 0.7)", 
                    stack: "Stack 0" 
                }
            ]
        };
    }
    
    // Opzioni specifiche per il grafico Investments Structure
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: { 
                    boxWidth: 15, 
                    padding: 15, 
                    font: { size: 11 }
                }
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
                            if (value >= 1000000) {
                                label += '€' + (value / 1000000).toFixed(2) + 'M';
                            } else if (value >= 1000) {
                                label += '€' + (value / 1000).toFixed(0) + 'K';
                            } else {
                                label += '€' + value.toFixed(0);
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
                stacked: true,
                grid: { color: '#e0e0e0', borderDash: [2, 3] },
                ticks: { 
                    font: { size: 11 },
                    callback: function(value) {
                        if (value >= 1000000) {
                            return '€' + (value / 1000000).toFixed(1) + 'M';
                        } else if (value >= 1000) {
                            return '€' + (value / 1000).toFixed(0) + 'K';
                        }
                        return '€' + value;
                    }
                },
                title: {
                    display: true,
                    text: 'Valore (€)'
                }
            }
        },
        animation: { duration: 400 }
    };
    
    // Crea il grafico
    window.reportCharts.investmentsStructure = new Chart(ctx, {
        type: 'bar',
        data: chartData,
        options: options
    });
}

function initEquityCompositionChart() {
    const ctx = document.getElementById('equityCompositionChart');
    if (!ctx) return;
    
    // Utilizza i dati dalla funzione getEquityCompositionData se disponibile
    let chartData;
    if (typeof getEquityCompositionData === 'function') {
        chartData = getEquityCompositionData();
    } else {
        // Fallback a dati statici basati sul file MD
        const originalData = [50000, 59760, 115211, 0]; // Capitale Sociale, Riserve, Utile, Utili a nuovo
        const total = originalData.reduce((a, b) => a + b, 0);
        chartData = {
            labels: ["Capitale Sociale", "Riserve", "Utile Esercizio", "Utili a Nuovo"],
            _originalData: originalData,
            datasets: [ {
                data: originalData.map(v => total > 0 ? (v/total)*100 : 0), // Dati %
                backgroundColor: ["#191970", "#4CAF50", "#FFC107", "#4a69bd"]
            } ]
        };
    }
    
    // Opzioni specifiche per il grafico Equity Composition
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: { 
                    boxWidth: 15, 
                    padding: 15, 
                    font: { size: 11 }
                }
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
                        const label = context.label || '';
                        const value = context.raw || 0; // Usa valore raw (percentuale)
                        const originalValue = chartData._originalData ? chartData._originalData[context.dataIndex] : null;
                        
                        if (originalValue !== null) {
                            const percentage = (value).toFixed(1) + '%';
                            let formattedValue;
                            if (originalValue >= 1000000) {
                                formattedValue = '€' + (originalValue / 1000000).toFixed(2) + 'M';
                            } else if (originalValue >= 1000) {
                                formattedValue = '€' + (originalValue / 1000).toFixed(0) + 'K';
                            } else {
                                formattedValue = '€' + originalValue.toFixed(0);
                            }
                            return `${label}: ${formattedValue} (${percentage})`;
                        }
                        return `${label}: ${value.toFixed(1)}%`;
                    }
                }
            }
        },
        animation: { duration: 400 }
    };
    
    // Crea il grafico
    window.reportCharts.equityComposition = new Chart(ctx, {
        type: 'doughnut',
        data: chartData,
        options: options
    });
}

function initFinancialDebtSourcesChart() {
    const ctx = document.getElementById('financialDebtSourcesChart');
    if (!ctx) return;
    
    // Utilizza i dati dalla funzione getFinancialDebtSourcesData se disponibile
    let chartData;
    if (typeof getFinancialDebtSourcesData === 'function') {
        chartData = getFinancialDebtSourcesData();
    } else {
        // Fallback a dati statici basati sul file MD
        chartData = {
            labels: ["2022", "2023", "2024"],
            datasets: [
                { 
                    label: "Debiti Finanziari", 
                    data: [0, 0, 0], 
                    backgroundColor: "rgba(214, 34, 70, 0.7)",
                    type: "bar",
                    yAxisID: 'y'
                },
                { 
                    label: "Patrimonio Netto", 
                    data: [72998, 109760, 224971], 
                    backgroundColor: "rgba(25, 25, 112, 0.7)",
                    type: "bar",
                    yAxisID: 'y'
                },
                { 
                    label: "Rapporto D/E", 
                    data: [0, 0, 0], 
                    type: "line",
                    borderColor: "rgba(77, 140, 87, 1)",
                    backgroundColor: "transparent",
                    yAxisID: 'y1',
                    borderWidth: 2,
                    pointBackgroundColor: "rgba(77, 140, 87, 1)",
                    fill: false
                }
            ]
        };
    }
    
    // Opzioni specifiche per il grafico Financial Debt Sources
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: { 
                    boxWidth: 15, 
                    padding: 15, 
                    font: { size: 11 }
                }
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
                            if (context.dataset.yAxisID === 'y1') {
                                label += value.toFixed(2) + 'x';
                            } else {
                                if (value >= 1000000) {
                                    label += '€' + (value / 1000000).toFixed(2) + 'M';
                                } else if (value >= 1000) {
                                    label += '€' + (value / 1000).toFixed(0) + 'K';
                                } else {
                                    label += '€' + value.toFixed(0);
                                }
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
                    font: { size: 11 },
                    callback: function(value) {
                        if (value >= 1000000) {
                            return '€' + (value / 1000000).toFixed(1) + 'M';
                        } else if (value >= 1000) {
                            return '€' + (value / 1000).toFixed(0) + 'K';
                        }
                        return '€' + value;
                    }
                },
                title: {
                    display: true,
                    text: 'Valore (€)'
                }
            },
            y1: {
                position: 'right',
                grid: {
                    drawOnChartArea: false
                },
                ticks: {
                    font: { size: 11 },
                    callback: function(value) {
                        return value.toFixed(2) + 'x';
                    }
                },
                title: {
                    display: true,
                    text: 'Rapporto D/E (x)'
                },
                min: 0,
                max: 1
            }
        },
        animation: { duration: 400 }
    };
    
    // Crea il grafico
    window.reportCharts.financialDebtSources = new Chart(ctx, {
        type: 'bar',
        data: chartData,
        options: options
    });
}

function initPfnTrendChart() {
    const ctx = document.getElementById('pfnTrendChart');
    if (!ctx) return;
    
    // Utilizza i dati dalla funzione getPfnTrendData se disponibile
    let chartData;
    if (typeof getPfnTrendData === 'function') {
        chartData = getPfnTrendData();
    } else {
        // Fallback a dati statici basati sul file MD
        chartData = {
            labels: ["2022", "2023", "2024"],
            datasets: [
                { 
                    label: "Debiti Finanziari Tot.", 
                    data: [0, 0, 0], 
                    type: "bar", 
                    backgroundColor: "rgba(214, 34, 70, 0.7)", 
                    yAxisID: 'y' 
                },
                { 
                    label: "Liquidità", 
                    data: [35529, 95061, 121512], 
                    type: "bar", 
                    backgroundColor: "rgba(77, 140, 87, 0.7)", 
                    yAxisID: 'y'
                },
                { 
                    label: "PFN", 
                    data: [-35529, -95061, -121512], 
                    type: "line", 
                    borderColor: "rgba(25, 25, 112, 1)", 
                    fill: false, 
                    yAxisID: 'y',
                    borderWidth: 2,
                    pointBackgroundColor: "rgba(25, 25, 112, 1)"
                }
            ]
        };
    }
    
    // Opzioni specifiche per il grafico PFN Trend
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: { 
                    boxWidth: 15, 
                    padding: 15, 
                    font: { size: 11 }
                }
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
                            if (value >= 1000000) {
                                label += '€' + (value / 1000000).toFixed(2) + 'M';
                            } else if (value >= 1000) {
                                label += '€' + (value / 1000).toFixed(0) + 'K';
                            } else {
                                label += '€' + value.toFixed(0);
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
                    font: { size: 11 },
                    callback: function(value) {
                        if (value >= 1000000) {
                            return '€' + (value / 1000000).toFixed(1) + 'M';
                        } else if (value >= 1000) {
                            return '€' + (value / 1000).toFixed(0) + 'K';
                        }
                        return '€' + value;
                    }
                },
                title: {
                    display: true,
                    text: 'Valore (€)'
                }
            }
        },
        animation: { duration: 400 }
    };
    
    // Crea il grafico
    window.reportCharts.pfnTrend = new Chart(ctx, {
        type: 'bar',
        data: chartData,
        options: options
    });
}

// Grafici Parte 4
function initDebtSustainabilityChart() {
    const ctx = document.getElementById('debtSustainabilityChart');
    if (!ctx) return;
    
    // Utilizza i dati dalla funzione getDebtSustainabilityData se disponibile
    let chartData;
    if (typeof getDebtSustainabilityData === 'function') {
        chartData = getDebtSustainabilityData();
    } else {
        // Implementa fallback se necessario
    }
    
    // Implementa la creazione del grafico specifico
    // ...
}

function initDebtCostChart() {
    const ctx = document.getElementById('debtCostChart');
    if (!ctx) return;
    
    // Utilizza i dati dalla funzione getDebtCostData se disponibile
    let chartData;
    if (typeof getDebtCostData === 'function') {
        chartData = getDebtCostData();
    } else {
        // Implementa fallback se necessario
    }
    
    // Implementa la creazione del grafico specifico
    // ...
}

// Grafici Parte 5
function initWorkingCapitalCycleChart() {
    const ctx = document.getElementById('workingCapitalCycleChart');
    if (!ctx) return;
    
    // Utilizza i dati dalla funzione getWorkingCapitalCycleData se disponibile
    let chartData;
    if (typeof getWorkingCapitalCycleData === 'function') {
        chartData = getWorkingCapitalCycleData();
    } else {
        // Implementa fallback se necessario
    }
    
    // Implementa la creazione del grafico specifico
    // ...
}

function initCashFlowWaterfallChart() {
    const ctx = document.getElementById('cashFlowWaterfallChart');
    if (!ctx) return;
    
    // Utilizza i dati dalla funzione getCashFlowWaterfallData se disponibile
    let chartData;
    if (typeof getCashFlowWaterfallData === 'function') {
        chartData = getCashFlowWaterfallData();
    } else {
        // Implementa fallback se necessario
    }
    
    // Implementa la creazione del grafico specifico
    // ...
}

function initCashFlowTrendChart() {
    const ctx = document.getElementById('cashFlowTrendChart');
    if (!ctx) return;
    
    // Utilizza i dati dalla funzione getCashFlowTrendData se disponibile
    let chartData;
    if (typeof getCashFlowTrendData === 'function') {
        chartData = getCashFlowTrendData();
    } else {
        // Implementa fallback se necessario
    }
    
    // Implementa la creazione del grafico specifico
    // ...
}

function initCashFlowProjectionChart() {
    const ctx = document.getElementById('cashFlowProjectionChart');
    if (!ctx) return;
    
    // Utilizza i dati dalla funzione getCashFlowProjectionData se disponibile
    let chartData;
    if (typeof getCashFlowProjectionData === 'function') {
        chartData = getCashFlowProjectionData();
    } else {
        // Implementa fallback se necessario
    }
    
    // Implementa la creazione del grafico specifico
    // ...
}

// Grafici Parte 6
function initZscoreChart() {
    const ctx = document.getElementById('zscoreChart');
    if (!ctx) return;
    
    // Utilizza i dati dalla funzione getZscoreData se disponibile
    let chartData;
    if (typeof getZscoreData === 'function') {
        chartData = getZscoreData();
    } else {
        // Implementa fallback se necessario
    }
    
    // Implementa la creazione del grafico specifico
    // ...
}

function initRiskIndicatorsChart() {
    const ctx = document.getElementById('riskIndicatorsChart');
    if (!ctx) return;
    
    // Utilizza i dati dalla funzione getRiskIndicatorsData se disponibile
    let chartData;
    if (typeof getRiskIndicatorsData === 'function') {
        chartData = getRiskIndicatorsData();
    } else {
        // Implementa fallback se necessario
    }
    
    // Implementa la creazione del grafico specifico
    // ...
}

function initSensitivityChart() {
    const ctx = document.getElementById('sensitivityChart');
    if (!ctx) return;
    
    // Utilizza i dati dalla funzione getSensitivityData se disponibile
    let chartData;
    if (typeof getSensitivityData === 'function') {
        chartData = getSensitivityData();
    } else {
        // Implementa fallback se necessario
    }
    
    // Implementa la creazione del grafico specifico
    // ...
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