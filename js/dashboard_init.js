// /js/charts_config.js

/**
 * Configurazione e dati per i grafici dell'applicazione
 * Versione: 1.0.0
 * Data ultimo aggiornamento: 08/08/2025
 */

// Configurazioni comuni per tutti i grafici
const commonChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
            titleFont: { size: 13 },
            bodyFont: { size: 12 },
            padding: 10,
            cornerRadius: 4,
            displayColors: true
        },
        legend: {
            position: 'bottom',
            labels: {
                padding: 15,
                usePointStyle: true
            }
        }
    }
};

// Funzione per formattare valori monetari
function formatCurrency(value, decimals = 2) {
    if (value === null || value === undefined) return 'N/D';
    
    // Gestione numeri negativi
    const isNegative = value < 0;
    const absValue = Math.abs(value);
    
    // Formattazione in base alla grandezza
    let formattedValue;
    if (absValue >= 1000000) {
        formattedValue = (absValue / 1000000).toFixed(decimals) + ' M€';
    } else if (absValue >= 1000) {
        formattedValue = (absValue / 1000).toFixed(decimals) + ' K€';
    } else {
        formattedValue = absValue.toFixed(decimals) + ' €';
    }
    
    return isNegative ? '-' + formattedValue : formattedValue;
}

// Funzione per formattare percentuali
function formatPercentage(value, decimals = 1) {
    if (value === null || value === undefined) return 'N/D';
    return value.toFixed(decimals) + '%';
}

// Funzione per formattare giorni
function formatDays(value) {
    if (value === null || value === undefined) return 'N/D';
    return Math.round(value) + ' gg';
}

// Funzione per formattare rapporti (es. PFN/EBITDA)
function formatRatio(value, decimals = 2) {
    if (value === null || value === undefined) return 'N/D';
    return value.toFixed(decimals) + 'x';
}

// Colori predefiniti per i grafici
const chartColors = {
    primary: '#4e73df',
    success: '#1cc88a',
    info: '#36b9cc',
    warning: '#f6c23e',
    danger: '#e74a3b',
    secondary: '#858796',
    light: '#f8f9fc',
    dark: '#5a5c69',
    primaryLight: 'rgba(78, 115, 223, 0.2)',
    successLight: 'rgba(28, 200, 138, 0.2)',
    infoLight: 'rgba(54, 185, 204, 0.2)',
    warningLight: 'rgba(246, 194, 62, 0.2)',
    dangerLight: 'rgba(231, 74, 59, 0.2)'
};

// Dati per il grafico Trend Ricavi/EBITDA nella dashboard
function getTrendRicaviEbitdaData_Dashboard() {
    return {
        labels: ['2022', '2023', '2024'],
        datasets: [
            {
                type: 'bar',
                label: 'Ricavi',
                data: [879411, 841337, 1150734],
                backgroundColor: chartColors.primaryLight,
                borderColor: chartColors.primary,
                borderWidth: 2,
                yAxisID: 'y'
            },
            {
                type: 'bar',
                label: 'EBITDA',
                data: [23438, -384881, 183717],
                backgroundColor: chartColors.successLight,
                borderColor: chartColors.success,
                borderWidth: 2,
                yAxisID: 'y'
            },
            {
                type: 'line',
                label: 'EBITDA Margin',
                data: [2.7, -45.7, 16.0],
                borderColor: chartColors.danger,
                backgroundColor: 'transparent',
                borderWidth: 3,
                pointBackgroundColor: chartColors.danger,
                pointRadius: 4,
                tension: 0.1,
                yAxisID: 'y1'
            }
        ]
    };
}

// Dati per il grafico Trend PFN/EBITDA nella dashboard
function getTrendPfnEbitdaData_Dashboard() {
    return {
        labels: ['2022', '2023', '2024'],
        datasets: [
            {
                label: 'PFN/EBITDA',
                data: [-1.52, null, -0.66],
                borderColor: chartColors.primary,
                backgroundColor: chartColors.primaryLight,
                borderWidth: 2,
                fill: false,
                pointBackgroundColor: chartColors.primary,
                pointRadius: 5,
                tension: 0.1
            },
            {
                label: 'Soglia critica',
                data: [3.0, 3.0, 3.0],
                borderColor: chartColors.danger,
                backgroundColor: 'transparent',
                borderWidth: 2,
                borderDash: [5, 5],
                pointRadius: 0,
                fill: false
            }
        ]
    };
}

// Dati per il grafico Composizione Ricavi nella pagina economica
function getComposizioneRicaviData() {
    return {
        labels: ['Servizi di consulenza', 'Sviluppo software', 'Formazione'],
        datasets: [{
            data: [75, 20, 5],
            backgroundColor: [
                chartColors.primary,
                chartColors.success,
                chartColors.info
            ],
            borderWidth: 1,
            hoverOffset: 10
        }]
    };
}

// Dati per il grafico Trend Marginalità nella pagina economica
function getTrendMarginalitaData() {
    return {
        labels: ['2022', '2023', '2024'],
        datasets: [
            {
                label: 'Margine di Contribuzione %',
                data: [2.7, -45.2, 17.4],
                borderColor: chartColors.primary,
                backgroundColor: chartColors.primaryLight,
                borderWidth: 2,
                fill: true,
                tension: 0.1
            },
            {
                label: 'EBITDA Margin %',
                data: [2.7, -45.7, 16.0],
                borderColor: chartColors.success,
                backgroundColor: chartColors.successLight,
                borderWidth: 2,
                fill: true,
                tension: 0.1
            },
            {
                label: 'Utile Netto %',
                data: [1.7, 4.4, 10.0],
                borderColor: chartColors.info,
                backgroundColor: chartColors.infoLight,
                borderWidth: 2,
                fill: true,
                tension: 0.1
            }
        ]
    };
}

// Dati per il grafico Struttura Costi nella pagina economica
function getStrutturaCostiData() {
    return {
        labels: ['Servizi', 'Acquisti', 'Personale', 'Altri costi', 'Oneri finanziari'],
        datasets: [{
            data: [79.1, 3.5, 1.5, 1.8, 0.3],
            backgroundColor: [
                chartColors.primary,
                chartColors.success,
                chartColors.warning,
                chartColors.info,
                chartColors.danger
            ],
            borderWidth: 1,
            hoverOffset: 10
        }]
    };
}

// Dati per il grafico Indici Redditività nella pagina economica
function getIndiciRedditivityData() {
    return {
        labels: ['2022', '2023', '2024'],
        datasets: [
            {
                label: 'ROE %',
                data: [20.63, 33.49, 51.21],
                borderColor: chartColors.primary,
                backgroundColor: 'transparent',
                borderWidth: 3,
                pointBackgroundColor: chartColors.primary,
                pointRadius: 4,
                tension: 0.1
            },
            {
                label: 'ROI %',
                data: [61.86, -2623.05, 175.03],
                borderColor: chartColors.success,
                backgroundColor: 'transparent',
                borderWidth: 3,
                pointBackgroundColor: chartColors.success,
                pointRadius: 4,
                tension: 0.1
            },
            {
                label: 'ROS %',
                data: [2.64, -45.83, 15.74],
                borderColor: chartColors.info,
                backgroundColor: 'transparent',
                borderWidth: 3,
                pointBackgroundColor: chartColors.info,
                pointRadius: 4,
                tension: 0.1
            }
        ]
    };
}

// Dati per il grafico Composizione Attivo nella pagina patrimoniale
function getComposizioneAttivoData() {
    return {
        labels: ['Crediti Clienti', 'Altri Crediti', 'Liquidità', 'Immobilizzazioni'],
        datasets: [{
            data: [64.5, 21.6, 12.3, 1.6],
            backgroundColor: [
                chartColors.primary,
                chartColors.success,
                chartColors.info,
                chartColors.warning
            ],
            borderWidth: 1,
            hoverOffset: 10
        }]
    };
}

// Dati per il grafico Composizione Passivo nella pagina patrimoniale
function getComposizionePassivoData() {
    return {
        labels: ['Debiti Fornitori', 'Altri Debiti', 'Fondi', 'Patrimonio Netto'],
        datasets: [{
            data: [69.9, 7.2, 0.1, 22.8],
            backgroundColor: [
                chartColors.danger,
                chartColors.warning,
                chartColors.info,
                chartColors.success
            ],
            borderWidth: 1,
            hoverOffset: 10
        }]
    };
}

// Dati per il grafico Trend PFN nella pagina patrimoniale
function getTrendPfnData() {
    return {
        labels: ['2022', '2023', '2024'],
        datasets: [
            {
                label: 'PFN',
                data: [-35529, -95061, -121512],
                borderColor: chartColors.primary,
                backgroundColor: chartColors.primaryLight,
                borderWidth: 2,
                fill: true,
                tension: 0.1
            },
            {
                label: 'Liquidità',
                data: [35529, 95061, 121512],
                borderColor: chartColors.success,
                backgroundColor: chartColors.successLight,
                borderWidth: 2,
                fill: true,
                tension: 0.1
            }
        ]
    };
}

// Dati per il grafico Indici Solidità nella pagina patrimoniale
function getIndiciSoliditaData() {
    return {
        labels: ['2022', '2023', '2024'],
        datasets: [
            {
                label: 'Copertura Immobilizzazioni',
                data: [22.88, 26.45, 14.23],
                borderColor: chartColors.primary,
                backgroundColor: 'transparent',
                borderWidth: 3,
                pointBackgroundColor: chartColors.primary,
                pointRadius: 4,
                tension: 0.1,
                yAxisID: 'y'
            },
            {
                label: 'Autonomia Finanziaria',
                data: [0.11, 0.32, 0.23],
                borderColor: chartColors.success,
                backgroundColor: 'transparent',
                borderWidth: 3,
                pointBackgroundColor: chartColors.success,
                pointRadius: 4,
                tension: 0.1,
                yAxisID: 'y1'
            }
        ]
    };
}

// Dati per il grafico Ciclo Circolante nella pagina finanziaria
function getCicloCircolanteData() {
    return {
        labels: ['2022', '2023', '2024'],
        datasets: [
            {
                label: 'Giorni Crediti Clienti (DSO)',
                data: [89, 4, 200],
                backgroundColor: chartColors.primary,
                borderColor: chartColors.primary,
                borderWidth: 1
            },
            {
                label: 'Giorni Debiti Fornitori (DPO)',
                data: [250, 60, 262],
                backgroundColor: chartColors.danger,
                borderColor: chartColors.danger,
                borderWidth: 1
            },
            {
                label: 'Ciclo del Circolante',
                data: [-161, -56, -62],
                type: 'line',
                borderColor: chartColors.success,
                backgroundColor: 'transparent',
                borderWidth: 3,
                pointBackgroundColor: chartColors.success,
                pointRadius: 5,
                tension: 0.1
            }
        ]
    };
}

// Dati per il grafico Cash Flow nella pagina finanziaria
function getCashFlowData() {
    return {
        labels: ['2022', '2023', '2024'],
        datasets: [
            {
                label: 'Cash Flow Operativo',
                data: [36709, 61171, 40742],
                backgroundColor: chartColors.primary,
                borderColor: chartColors.primary,
                borderWidth: 1
            },
            {
                label: 'Cash Flow Investimenti',
                data: [-3450, -1639, -14291],
                backgroundColor: chartColors.danger,
                borderColor: chartColors.danger,
                borderWidth: 1
            },
            {
                label: 'Variazione Netta di Cassa',
                data: [33259, 59532, 26451],
                type: 'line',
                borderColor: chartColors.success,
                backgroundColor: 'transparent',
                borderWidth: 3,
                pointBackgroundColor: chartColors.success,
                pointRadius: 5,
                tension: 0.1
            }
        ]
    };
}

// Dati per il grafico Indicatori Bancabilità nella pagina bancabilità
function getIndicatoriBancabilitaData() {
    return {
        labels: ['EBITDA Margin', 'PFN/EBITDA', 'Interest Coverage', 'Current Ratio', 'D/E Ratio'],
        datasets: [
            {
                label: 'Valore Attuale',
                data: [15.97, -0.66, 57.82, 1.16, 0.00],
                backgroundColor: chartColors.primaryLight,
                borderColor: chartColors.primary,
                borderWidth: 2,
                pointBackgroundColor: chartColors.primary,
                pointRadius: 5
            },
            {
                label: 'Soglia Critica',
                data: [8.0, 3.0, 3.0, 1.0, 1.0],
                backgroundColor: 'transparent',
                borderColor: chartColors.danger,
                borderWidth: 2,
                borderDash: [5, 5],
                pointBackgroundColor: chartColors.danger,
                pointRadius: 5
            }
        ]
    };
}

// Dati per il grafico Z-Score nella pagina rischi
function getZScoreData() {
    return {
        labels: ['2022', '2023', '2024'],
        datasets: [
            {
                label: 'Z-Score di Altman',
                data: [8.5, 12.3, 17.42],
                borderColor: chartColors.primary,
                backgroundColor: chartColors.primaryLight,
                borderWidth: 2,
                fill: true,
                tension: 0.1
            },
            {
                label: 'Soglia di Sicurezza',
                data: [2.99, 2.99, 2.99],
                borderColor: chartColors.success,
                backgroundColor: 'transparent',
                borderWidth: 2,
                borderDash: [5, 5],
                pointRadius: 0,
                fill: false
            },
            {
                label: 'Zona di Rischio',
                data: [1.81, 1.81, 1.81],
                borderColor: chartColors.danger,
                backgroundColor: 'transparent',
                borderWidth: 2,
                borderDash: [5, 5],
                pointRadius: 0,
                fill: false
            }
        ]
    };
}

// Dati per il grafico Stress Test nella pagina rischi
function getStressTestData() {
    return {
        labels: ['Var. Ricavi', 'Var. Costi Fissi', 'Var. Crediti', 'Var. Debiti', 'Var. Rimanenze'],
        datasets: [
            {
                label: 'Valore Critico',
                data: [-90.22, 1065.46, 39, -46, 0],
                backgroundColor: chartColors.primaryLight,
                borderColor: chartColors.primary,
                borderWidth: 2,
                pointBackgroundColor: chartColors.primary,
                pointRadius: 5
            }
        ]
    };
}

// Dati per il grafico IRP nella pagina rischi
function getIrpData() {
    return {
        labels: ['Component Score', 'Leanus Score', 'Rating MCC', 'Z-Score', 'IRP Finale'],
        datasets: [
            {
                label: 'Punteggio',
                data: [97.00, 87.50, 89.80, 58.43, 86.56],
                backgroundColor: [
                    chartColors.primary,
                    chartColors.success,
                    chartColors.info,
                    chartColors.warning,
                    chartColors.danger
                ],
                borderWidth: 1
            }
        ]
    };
}

// Dati per il grafico Ottimizzazioni nella pagina ottimizzazioni
function getOttimizzazioniData() {
    return {
        labels: ['EBITDA', 'EBIT', 'Utile Netto', 'DSO', 'Ciclo Circolante', 'Leanus Score'],
        datasets: [
            {
                label: 'Pre-ottimizzazione',
                data: [183717, 181085, 115211, 200, -62, 18.47],
                backgroundColor: chartColors.primaryLight,
                borderColor: chartColors.primary,
                borderWidth: 2,
                pointBackgroundColor: chartColors.primary,
                pointRadius: 5
            },
            {
                label: 'Post-ottimizzazione',
                data: [201217, 199217, 128711, 182, -80, 22.00],
                backgroundColor: chartColors.successLight,
                borderColor: chartColors.success,
                borderWidth: 2,
                pointBackgroundColor: chartColors.success,
                pointRadius: 5
            }
        ]
    };
}

// Dati per il grafico Impatto Ottimizzazioni nella pagina ottimizzazioni
function getImpattoOttimizzazioniData() {
    return {
        labels: ['Capitalizzazione costi', 'Revisione crediti', 'Ottimizzazione costi', 'Riclassificazione poste'],
        datasets: [{
            data: [100000, 60000, 25000, 15000],
            backgroundColor: [
                chartColors.primary,
                chartColors.success,
                chartColors.info,
                chartColors.warning
            ],
            borderWidth: 1,
            hoverOffset: 10
        }]
    };
}

// Dati per il grafico Proiezioni nella pagina ottimizzazioni
function getProiezioniData() {
    return {
        labels: ['2024', '2025', '2026', '2027', '2028'],
        datasets: [
            {
                label: 'Ricavi',
                data: [1150734, 1265807, 1392388, 1531627, 1684789],
                borderColor: chartColors.primary,
                backgroundColor: 'transparent',
                borderWidth: 3,
                pointBackgroundColor: chartColors.primary,
                pointRadius: 4,
                tension: 0.1
            },
            {
                label: 'EBITDA',
                data: [183717, 202089, 222297, 244527, 268980],
                borderColor: chartColors.success,
                backgroundColor: 'transparent',
                borderWidth: 3,
                pointBackgroundColor: chartColors.success,
                pointRadius: 4,
                tension: 0.1
            },
            {
                label: 'Cash Flow Operativo',
                data: [40742, 118693, 118693, 118693, 118693],
                borderColor: chartColors.info,
                backgroundColor: 'transparent',
                borderWidth: 3,
                pointBackgroundColor: chartColors.info,
                pointRadius: 4,
                tension: 0.1
            }
        ]
    };
}

// Esporta le funzioni per l'uso in altri file
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        commonChartOptions,
        formatCurrency,
        formatPercentage,
        formatDays,
        formatRatio,
        chartColors,
        getTrendRicaviEbitdaData_Dashboard,
        getTrendPfnEbitdaData_Dashboard,
        getComposizioneRicaviData,
        getTrendMarginalitaData,
        getStrutturaCostiData,
        getIndiciRedditivityData,
        getComposizioneAttivoData,
        getComposizionePassivoData,
        getTrendPfnData,
        getIndiciSoliditaData,
        getCicloCircolanteData,
        getCashFlowData,
        getIndicatoriBancabilitaData,
        getZScoreData,
        getStressTestData,
        getIrpData,
        getOttimizzazioniData,
        getImpattoOttimizzazioniData,
        getProiezioniData
    };
}