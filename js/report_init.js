/**
 * SCAN - Configurazione Grafici Report Dettagliati
 * Configurazione dati per ECO LIFE SRL
 */

// Opzioni comuni per i grafici
const commonChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
        y: {
            beginAtZero: true
        }
    },
    plugins: {
        legend: {
            position: 'top',
        }
    }
};

// Opzioni specifiche per grafici a torta
const pieChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            position: 'right',
        },
        tooltip: {
            callbacks: {
                label: function(context) {
                    let label = context.label || '';
                    if (label) {
                        label += ': ';
                    }
                    label += formatPercentage(context.raw);
                    return label;
                }
            }
        }
    }
};

// Opzioni specifiche per grafici a ciambella
const doughnutChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '50%',
    plugins: {
        legend: {
            position: 'right',
        },
        tooltip: {
            callbacks: {
                label: function(context) {
                    let label = context.label || '';
                    if (label) {
                        label += ': ';
                    }
                    label += formatPercentage(context.raw);
                    return label;
                }
            }
        }
    }
};

// Opzioni specifiche per grafici radar
const radarChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
        r: {
            angleLines: {
                display: true
            },
            suggestedMin: 0,
            suggestedMax: 100,
            ticks: {
                stepSize: 20
            }
        }
    },
    plugins: {
        legend: {
            position: 'top',
        }
    }
};

// Funzione per inizializzare un grafico
function initChart(canvasId, type, data, options) {
    const ctx = document.getElementById(canvasId).getContext('2d');
    return new Chart(ctx, {
        type: type,
        data: data,
        options: options
    });
}

// Funzioni di formattazione
function formatCurrency(value) {
    return new Intl.NumberFormat('it-IT', {
        style: 'currency',
        currency: 'EUR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(value);
}

function formatPercentage(value) {
    return new Intl.NumberFormat('it-IT', {
        style: 'percent',
        minimumFractionDigits: 1,
        maximumFractionDigits: 1
    }).format(value / 100);
}

// --- PARTE 1: Sintesi ---
function getMainMetricsData() {
    return {
        labels: ['2022', '2023', '2024'],
        datasets: [
            {
                label: 'Ricavi',
                data: [879, 841, 1151],
                backgroundColor: 'rgba(54, 162, 235, 0.5)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1
            },
            {
                label: 'EBITDA',
                data: [23, -385, 184],
                backgroundColor: 'rgba(75, 192, 192, 0.5)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1
            },
            {
                label: 'Patrimonio Netto',
                data: [73, 110, 225],
                backgroundColor: 'rgba(153, 102, 255, 0.5)',
                borderColor: 'rgba(153, 102, 255, 1)',
                borderWidth: 1
            }
        ]
    };
}

function getCurrentAssetsLiabilitiesData() {
    return {
        labels: ['2022', '2023', '2024'],
        datasets: [
            {
                label: 'Attivo Circolante',
                data: [681444, 335024, 971945],
                backgroundColor: 'rgba(54, 162, 235, 0.5)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1
            },
            {
                label: 'Passività Correnti',
                data: [611637, 229342, 761879],
                backgroundColor: 'rgba(255, 99, 132, 0.5)',
                borderColor: 'rgba(255, 99, 132, 1)',
                borderWidth: 1
            }
        ]
    };
}

// --- PARTE 2: Economico ---
function getEconomicTrendData() {
    return {
        labels: ['2022', '2023', '2024'],
        datasets: [
            {
                label: 'Ricavi',
                data: [879, 841, 1151],
                backgroundColor: 'rgba(54, 162, 235, 0.5)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1,
                type: 'bar'
            },
            {
                label: 'EBITDA',
                data: [23, -385, 184],
                backgroundColor: 'rgba(75, 192, 192, 0.5)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1,
                type: 'bar'
            },
            {
                label: 'EBITDA %',
                data: [2.7, -45.7, 16.0],
                borderColor: 'rgba(255, 159, 64, 1)',
                backgroundColor: 'rgba(255, 159, 64, 0.2)',
                borderWidth: 2,
                type: 'line',
                yAxisID: 'y1'
            }
        ]
    };
}

function getMarginalityData() {
    return {
        labels: ['2022', '2023', '2024'],
        datasets: [
            {
                label: 'Margine di Contribuzione %',
                data: [2.7, -45.2, 17.4],
                borderColor: 'rgba(255, 99, 132, 1)',
                backgroundColor: 'rgba(255, 99, 132, 0.2)',
                borderWidth: 2,
                fill: false
            },
            {
                label: 'EBITDA %',
                data: [2.7, -45.7, 16.0],
                borderColor: 'rgba(54, 162, 235, 1)',
                backgroundColor: 'rgba(54, 162, 235, 0.2)',
                borderWidth: 2,
                fill: false
            },
            {
                label: 'ROS %',
                data: [2.6, -45.8, 15.7],
                borderColor: 'rgba(75, 192, 192, 1)',
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                borderWidth: 2,
                fill: false
            },
            {
                label: 'Utile Netto %',
                data: [1.7, 4.4, 10.0],
                borderColor: 'rgba(153, 102, 255, 1)',
                backgroundColor: 'rgba(153, 102, 255, 0.2)',
                borderWidth: 2,
                fill: false
            }
        ]
    };
}

function getProfitabilityIndicesData() {
    return {
        labels: ['2022', '2023', '2024'],
        datasets: [
            {
                label: 'ROI',
                data: [61.86, -2623.05, 175.03],
                borderColor: 'rgba(255, 99, 132, 1)',
                backgroundColor: 'rgba(255, 99, 132, 0.2)',
                borderWidth: 2,
                fill: false
            },
            {
                label: 'ROE',
                data: [20.63, 33.49, 51.21],
                borderColor: 'rgba(54, 162, 235, 1)',
                backgroundColor: 'rgba(54, 162, 235, 0.2)',
                borderWidth: 2,
                fill: false
            },
            {
                label: 'ROS',
                data: [2.64, -45.83, 15.74],
                borderColor: 'rgba(75, 192, 192, 1)',
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                borderWidth: 2,
                fill: false
            }
        ]
    };
}

function getLeverageData() {
    return {
        labels: ['2022', '2023', '2024'],
        datasets: [
            {
                label: 'ROI',
                data: [61.86, -2623.05, 175.03],
                backgroundColor: 'rgba(54, 162, 235, 0.5)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1
            },
            {
                label: 'ROE',
                data: [20.63, 33.49, 51.21],
                backgroundColor: 'rgba(75, 192, 192, 0.5)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1
            }
        ]
    };
}

// --- PARTE 3: Patrimoniale ---
function getAssetsData() {
    return {
        labels: ['Liquidità', 'Crediti Clienti', 'Altri Crediti', 'Immobilizzazioni'],
        datasets: [
            {
                data: [12.3, 64.5, 21.6, 1.6],
                backgroundColor: [
                    'rgba(54, 162, 235, 0.7)',
                    'rgba(255, 99, 132, 0.7)',
                    'rgba(255, 206, 86, 0.7)',
                    'rgba(75, 192, 192, 0.7)'
                ],
                borderColor: [
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 99, 132, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(75, 192, 192, 1)'
                ],
                borderWidth: 1
            }
        ]
    };
}

function getLiabilitiesData() {
    return {
        labels: ['Patrimonio Netto', 'Debiti Fornitori', 'Altri Debiti', 'Fondi'],
        datasets: [
            {
                data: [22.8, 69.9, 7.2, 0.1],
                backgroundColor: [
                    'rgba(75, 192, 192, 0.7)',
                    'rgba(255, 99, 132, 0.7)',
                    'rgba(255, 206, 86, 0.7)',
                    'rgba(153, 102, 255, 0.7)'
                ],
                borderColor: [
                    'rgba(75, 192, 192, 1)',
                    'rgba(255, 99, 132, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(153, 102, 255, 1)'
                ],
                borderWidth: 1
            }
        ]
    };
}

function getInvestmentsStructureData() {
    return {
        labels: ['2022', '2023', '2024'],
        datasets: [
            {
                label: 'Liquidità',
                data: [35529, 95061, 121512],
                backgroundColor: 'rgba(54, 162, 235, 0.5)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1
            },
            {
                label: 'Crediti Clienti',
                data: [217055, 7473, 637109],
                backgroundColor: 'rgba(255, 99, 132, 0.5)',
                borderColor: 'rgba(255, 99, 132, 1)',
                borderWidth: 1
            },
            {
                label: 'Altri Crediti',
                data: [428860, 232490, 213324],
                backgroundColor: 'rgba(255, 206, 86, 0.5)',
                borderColor: 'rgba(255, 206, 86, 1)',
                borderWidth: 1
            },
            {
                label: 'Immobilizzazioni',
                data: [3191, 4149, 15808],
                backgroundColor: 'rgba(75, 192, 192, 0.5)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1
            }
        ]
    };
}

function getEquityCompositionData() {
    return {
        labels: ['Capitale Sociale', 'Riserve e Utili Precedenti', 'Utile d\'esercizio'],
        datasets: [
            {
                data: [22.2, 26.6, 51.2],
                backgroundColor: [
                    'rgba(54, 162, 235, 0.7)',
                    'rgba(75, 192, 192, 0.7)',
                    'rgba(255, 206, 86, 0.7)'
                ],
                borderColor: [
                    'rgba(54, 162, 235, 1)',
                    'rgba(75, 192, 192, 1)',
                    'rgba(255, 206, 86, 1)'
                ],
                borderWidth: 1
            }
        ]
    };
}

function getFinancialDebtData() {
    return {
        labels: ['Debiti a Breve Termine', 'Debiti a M/L Termine', 'Liquidità'],
        datasets: [
            {
                data: [0, 0, 100],
                backgroundColor: [
                    'rgba(255, 99, 132, 0.7)',
                    'rgba(255, 159, 64, 0.7)',
                    'rgba(54, 162, 235, 0.7)'
                ],
                borderColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(255, 159, 64, 1)',
                    'rgba(54, 162, 235, 1)'
                ],
                borderWidth: 1
            }
        ]
    };
}

function getPfnTrendData() {
    return {
        labels: ['2022', '2023', '2024'],
        datasets: [
            {
                label: 'Debiti Finanziari',
                data: [0, 0, 0],
                backgroundColor: 'rgba(255, 99, 132, 0.5)',
                borderColor: 'rgba(255, 99, 132, 1)',
                borderWidth: 1
            },
            {
                label: 'Liquidità',
                data: [-35529, -95061, -121512],
                backgroundColor: 'rgba(54, 162, 235, 0.5)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1
            },
            {
                label: 'PFN',
                data: [-35529, -95061, -121512],
                backgroundColor: 'rgba(75, 192, 192, 0)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 2
            }
        ]
    };
}

// --- PARTE 4: Bancabilità ---
function getDebtSustainabilityData() {
    return {
        labels: ['PFN/EBITDA', 'Leva Finanziaria (D/E)', 'EBITDA/Oneri Finanziari', 'DSCR', 'Cash Flow/Debiti Finanziari', 'Autonomia Finanziaria'],
        datasets: [
            {
                label: 'ECO LIFE SRL',
                data: [100, 100, 100, 100, 100, 77],
                backgroundColor: 'rgba(54, 162, 235, 0.2)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 2,
                fill: true
            },
            {
                label: 'Benchmark Settore',
                data: [70, 60, 65, 60, 65, 60],
                backgroundColor: 'rgba(255, 99, 132, 0.2)',
                borderColor: 'rgba(255, 99, 132, 1)',
                borderWidth: 2,
                fill: true
            }
        ]
    };
}

function getDebtCostData() {
    return {
        labels: ['2022', '2023', '2024', '2025 (P)', '2026 (P)', '2027 (P)', '2028 (P)'],
        datasets: [
            {
                label: 'EBITDA',
                data: [23, -385, 184, 184, 184, 184, 184],
                backgroundColor: 'rgba(75, 192, 192, 0.5)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1,
                type: 'bar'
            },
            {
                label: 'Capacità Teorica di Indebitamento',
                data: [70, 0, 673, 673, 791, 910, 1029],
                borderColor: 'rgba(255, 99, 132, 1)',
                backgroundColor: 'rgba(255, 99, 132, 0.2)',
                borderWidth: 2,
                type: 'line',
                yAxisID: 'y1'
            }
        ]
    };
}

// --- PARTE 5: Circolante e Flussi ---
function getWorkingCapitalCycleData() {
    return {
        labels: ['DSO (Crediti)', 'DIO (Magazzino)', 'DPO (Fornitori)', 'Ciclo del Circolante'],
        datasets: [
            {
                label: 'ECO LIFE SRL',
                data: [200, 0, 262, -62],
                backgroundColor: 'rgba(54, 162, 235, 0.5)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1
            },
            {
                label: 'Benchmark Settore',
                data: [65, 0, 85, -20],
                backgroundColor: 'rgba(255, 99, 132, 0.5)',
                borderColor: 'rgba(255, 99, 132, 1)',
                borderWidth: 1
            }
        ]
    };
}

function getCashFlowWaterfallData() {
    return {
        labels: ['EBITDA', 'Imposte', 'Var. Capitale Circolante', 'Cash Flow Operativo', 'Investimenti', 'Free Cash Flow'],
        datasets: [
            {
                data: [183717, -44000, -24345, 40742, -14291, 26451],
                backgroundColor: [
                    'rgba(75, 192, 192, 0.7)',
                    'rgba(255, 99, 132, 0.7)',
                    'rgba(255, 159, 64, 0.7)',
                    'rgba(54, 162, 235, 0.7)',
                    'rgba(255, 99, 132, 0.7)',
                    'rgba(75, 192, 192, 0.7)'
                ],
                borderColor: [
                    'rgba(75, 192, 192, 1)',
                    'rgba(255, 99, 132, 1)',
                    'rgba(255, 159, 64, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 99, 132, 1)',
                    'rgba(75, 192, 192, 1)'
                ],
                borderWidth: 1
            }
        ]
    };
}

function getCashFlowTrendData() {
    return {
        labels: ['2022', '2023', '2024'],
        datasets: [
            {
                label: 'Cash Flow Operativo',
                data: [36709, 61171, 40742],
                borderColor: 'rgba(54, 162, 235, 1)',
                backgroundColor: 'rgba(54, 162, 235, 0.2)',
                borderWidth: 2,
                fill: false
            },
            {
                label: 'Cash Flow Investimenti',
                data: [-3450, -1639, -14291],
                borderColor: 'rgba(255, 99, 132, 1)',
                backgroundColor: 'rgba(255, 99, 132, 0.2)',
                borderWidth: 2,
                fill: false
            },
            {
                label: 'Variazione Netta di Cassa',
                data: [33259, 59532, 26451],
                borderColor: 'rgba(75, 192, 192, 1)',
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                borderWidth: 2,
                fill: false
            }
        ]
    };
}

function getCashFlowProjectionData() {
    return {
        labels: ['2024', '2025 (P)', '2026 (P)', '2027 (P)', '2028 (P)'],
        datasets: [
            {
                label: 'Cash Flow Operativo',
                data: [40742, 118693, 118693, 118693, 118693],
                backgroundColor: 'rgba(54, 162, 235, 0.5)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1,
                type: 'bar'
            },
            {
                label: 'Cash Flow Investimenti',
                data: [-14291, 0, 0, 0, 0],
                backgroundColor: 'rgba(255, 99, 132, 0.5)',
                borderColor: 'rgba(255, 99, 132, 1)',
                borderWidth: 1,
                type: 'bar'
            },
            {
                label: 'Liquidità Finale',
                data: [121512, 240205, 358898, 477591, 596284],
                borderColor: 'rgba(75, 192, 192, 1)',
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                borderWidth: 2,
                type: 'line',
                yAxisID: 'y1'
            }
        ]
    };
}

// --- PARTE 6: Rischi ---
function getZscoreData() {
    return {
        labels: ['2022', '2023', '2024'],
        datasets: [
            {
                label: 'Z-Score',
                data: [5.2, 8.1, 17.42],
                borderColor: 'rgba(54, 162, 235, 1)',
                backgroundColor: 'rgba(54, 162, 235, 0.2)',
                borderWidth: 2,
                fill: false
            },
            {
                label: 'Soglia di Sicurezza',
                data: [2.99, 2.99, 2.99],
                borderColor: 'rgba(75, 192, 192, 1)',
                borderDash: [5, 5],
                backgroundColor: 'rgba(0, 0, 0, 0)',
                borderWidth: 2,
                fill: false
            },
            {
                label: 'Zona di Incertezza',
                data: [1.81, 1.81, 1.81],
                borderColor: 'rgba(255, 159, 64, 1)',
                borderDash: [5, 5],
                backgroundColor: 'rgba(0, 0, 0, 0)',
                borderWidth: 2,
                fill: false
            }
        ]
    };
}

function getRiskIndicatorsData() {
    return {
        labels: ['Redditività', 'Liquidità', 'Solidità Patrimoniale', 'Efficienza Operativa', 'Sostenibilità del Debito', 'Crescita'],
        datasets: [
            {
                label: 'ECO LIFE SRL',
                data: [95, 90, 85, 80, 100, 85],
                backgroundColor: 'rgba(54, 162, 235, 0.2)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 2,
                fill: true
            },
            {
                label: 'Benchmark Settore',
                data: [70, 65, 60, 65, 70, 60],
                backgroundColor: 'rgba(255, 99, 132, 0.2)',
                borderColor: 'rgba(255, 99, 132, 1)',
                borderWidth: 2,
                fill: true
            }
        ]
    };
}

function getSensitivityData() {
    return {
        labels: ['Variazione Ricavi', 'Variazione Costi Fissi', 'Variazione Crediti', 'Variazione Debiti'],
        datasets: [
            {
                label: 'Variazione Critica',
                data: [-90.22, 1065.46, 39, -46],
                backgroundColor: 'rgba(54, 162, 235, 0.5)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1
            }
        ]
    };
}

// --- PARTE 7: Ottimizzazione Contabile ---
function getOptimizationImpactData() {
    return {
        labels: ['EBITDA', 'EBIT', 'Utile Netto', 'Crediti Commerciali', 'Immobilizzazioni'],
        datasets: [
            {
                label: 'Pre-ottimizzazione',
                data: [183717, 181085, 115211, 637109, 15808],
                backgroundColor: 'rgba(255, 99, 132, 0.5)',
                borderColor: 'rgba(255, 99, 132, 1)',
                borderWidth: 1
            },
            {
                label: 'Post-ottimizzazione',
                data: [201217, 199285, 128711, 587109, 105808],
                backgroundColor: 'rgba(54, 162, 235, 0.5)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1
            }
        ]
    };
}

function getIndicatorsImprovementData() {
    return {
        labels: ['EBITDA', 'EBIT', 'Utile Netto', 'DSO', 'Ciclo Circolante', 'Leanus Score'],
        datasets: [
            {
                label: 'Miglioramento %',
                data: [9.5, 10.0, 11.7, -7.5, -29.0, 19.1],
                backgroundColor: 'rgba(75, 192, 192, 0.5)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1
            }
        ]
    };
}

function getOptimizationRadarData() {
    return {
        labels: ['Redditività', 'Liquidità', 'Solidità Patrimoniale', 'Efficienza Operativa', 'Sostenibilità del Debito', 'Bancabilità'],
        datasets: [
            {
                label: 'Pre-ottimizzazione',
                data: [85, 80, 85, 75, 95, 80],
                backgroundColor: 'rgba(255, 99, 132, 0.2)',
                borderColor: 'rgba(255, 99, 132, 1)',
                borderWidth: 2,
                fill: true
            },
            {
                label: 'Post-ottimizzazione',
                data: [90, 85, 90, 85, 95, 90],
                backgroundColor: 'rgba(54, 162, 235, 0.2)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 2,
                fill: true
            }
        ]
    };
}

function getImplementationTimelineData() {
    return {
        labels: ['Immediato (0-3 mesi)', 'Breve termine (3-6 mesi)', 'Medio termine (6-12 mesi)'],
        datasets: [
            {
                label: 'Revisione crediti',
                data: [60, 30, 10],
                backgroundColor: 'rgba(255, 99, 132, 0.5)',
                borderColor: 'rgba(255, 99, 132, 1)',
                borderWidth: 1
            },
            {
                label: 'Capitalizzazione costi',
                data: [40, 40, 20],
                backgroundColor: 'rgba(54, 162, 235, 0.5)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1
            },
            {
                label: 'Ottimizzazione classificazione',
                data: [70, 20, 10],
                backgroundColor: 'rgba(75, 192, 192, 0.5)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1
            },
            {
                label: 'Rafforzamento disclosure',
                data: [20, 50, 30],
                backgroundColor: 'rgba(255, 206, 86, 0.5)',
                borderColor: 'rgba(255, 206, 86, 1)',
                borderWidth: 1
            }
        ]
    };
}