// ===== CHART CONFIGURATIONS =====
const chartDefaults = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
        legend: {
            labels: {
                color: '#8892a4',
                font: { family: 'Inter', size: 12 },
                padding: 16
            }
        },
        tooltip: {
            backgroundColor: '#141a2a',
            titleColor: '#e8eaf0',
            bodyColor: '#8892a4',
            borderColor: '#1e2a3a',
            borderWidth: 1,
            cornerRadius: 8,
            padding: 12,
            titleFont: { family: 'Space Grotesk', weight: 600 },
            bodyFont: { family: 'Inter' }
        }
    },
    scales: {
        x: {
            ticks: { color: '#5a6478', font: { family: 'Inter', size: 12 } },
            grid: { color: 'rgba(30,42,58,0.5)' }
        },
        y: {
            ticks: { color: '#5a6478', font: { family: 'Inter', size: 12 } },
            grid: { color: 'rgba(30,42,58,0.5)' }
        }
    }
};

// Chart init dispatcher
window.initChart = function(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    switch (canvasId) {
        case 'marketChart':
            createMarketChart(ctx);
            break;
        case 'cacChart':
            createCACChart(ctx);
            break;
        case 'budgetChart':
            createBudgetChart(ctx);
            break;
        case 'revenueChart':
            createRevenueChart(ctx);
            break;
        case 'userChart':
            createUserChart(ctx);
            break;
        case 'cogsChart':
            createCOGSChart(ctx);
            break;
    }
};

// ===== TAM / SAM / SOM =====
function createMarketChart(ctx) {
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['TAM', 'SAM', 'SOM (Year 3)'],
            datasets: [
                {
                    label: 'Workers (Millions)',
                    data: [100, 40, 0.5],
                    backgroundColor: ['rgba(0,212,170,0.7)', 'rgba(0,136,255,0.7)', 'rgba(123,97,255,0.7)'],
                    borderColor: ['#00D4AA', '#0088FF', '#7B61FF'],
                    borderWidth: 1,
                    borderRadius: 6,
                    yAxisID: 'y'
                },
                {
                    label: 'Market Value (₹ Cr)',
                    data: [6000, 2400, 30],
                    backgroundColor: ['rgba(0,212,170,0.15)', 'rgba(0,136,255,0.15)', 'rgba(123,97,255,0.15)'],
                    borderColor: ['#00D4AA', '#0088FF', '#7B61FF'],
                    borderWidth: 2,
                    borderDash: [5, 5],
                    borderRadius: 6,
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            ...chartDefaults,
            scales: {
                x: {
                    ticks: { color: '#8892a4', font: { family: 'Inter', size: 13, weight: 600 } },
                    grid: { display: false }
                },
                y: {
                    position: 'left',
                    title: { display: true, text: 'Workers (Millions)', color: '#5a6478', font: { family: 'Inter', size: 11 } },
                    ticks: { color: '#5a6478', font: { family: 'Inter', size: 11 } },
                    grid: { color: 'rgba(30,42,58,0.4)' }
                },
                y1: {
                    position: 'right',
                    title: { display: true, text: 'Value (₹ Cr)', color: '#5a6478', font: { family: 'Inter', size: 11 } },
                    ticks: { color: '#5a6478', font: { family: 'Inter', size: 11 } },
                    grid: { display: false }
                }
            }
        }
    });
}

// ===== CAC BREAKDOWN =====
function createCACChart(ctx) {
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['B2B Direct Sales (₹8)', 'HRMS Partnerships (₹0)', 'B2C Viral & Referrals (₹4)'],
            datasets: [{
                data: [8, 0.1, 4],
                backgroundColor: ['rgba(0,212,170,0.8)', 'rgba(0,136,255,0.8)', 'rgba(123,97,255,0.8)'],
                borderColor: '#0a0e17',
                borderWidth: 3,
                hoverOffset: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            cutout: '60%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: '#8892a4',
                        font: { family: 'Inter', size: 12 },
                        padding: 16,
                        usePointStyle: true,
                        pointStyleWidth: 12
                    }
                },
                tooltip: chartDefaults.plugins.tooltip
            }
        }
    });
}

// ===== BUDGET ALLOCATION =====
function createBudgetChart(ctx) {
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: [
                'Engineering Team (₹36L)',
                'B2B Sales & GTM (₹14L)',
                'Working Capital (₹12L)',
                'Legal & Compliance (₹10L)',
                'Contingency (₹10L)',
                'Founder Stipends (₹8L)',
                'Tech Infra (₹6L)',
                'Misc & Office (₹4L)'
            ],
            datasets: [{
                data: [36, 14, 12, 10, 10, 8, 6, 4],
                backgroundColor: [
                    'rgba(0,212,170,0.85)',
                    'rgba(0,136,255,0.85)',
                    'rgba(123,97,255,0.85)',
                    'rgba(255,195,18,0.85)',
                    'rgba(255,107,53,0.85)',
                    'rgba(255,71,87,0.7)',
                    'rgba(0,212,170,0.45)',
                    'rgba(0,136,255,0.45)'
                ],
                borderColor: '#0a0e17',
                borderWidth: 3,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            cutout: '55%',
            plugins: {
                legend: {
                    position: 'right',
                    labels: {
                        color: '#8892a4',
                        font: { family: 'Inter', size: 11 },
                        padding: 10,
                        usePointStyle: true,
                        pointStyleWidth: 10
                    }
                },
                tooltip: chartDefaults.plugins.tooltip
            }
        }
    });
}

// ===== REVENUE GROWTH =====
function createRevenueChart(ctx) {
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Year 1', 'Year 2', 'Year 3'],
            datasets: [
                {
                    label: 'Txn Fees (₹9/txn)',
                    data: [32, 162, 324],
                    backgroundColor: 'rgba(255,195,18,0.7)',
                    borderColor: '#FFC312',
                    borderWidth: 1,
                    borderRadius: 6
                },
                {
                    label: 'SaaS / B2B Fees',
                    data: [98, 440, 740],
                    backgroundColor: 'rgba(0,212,170,0.7)',
                    borderColor: '#00D4AA',
                    borderWidth: 1,
                    borderRadius: 6
                },
                {
                    label: 'Interchange & APIs',
                    data: [80, 348, 560],
                    backgroundColor: 'rgba(0,136,255,0.7)',
                    borderColor: '#0088FF',
                    borderWidth: 1,
                    borderRadius: 6
                },
                {
                    label: 'Cross-sell & Lending',
                    data: [90, 550, 1376],
                    backgroundColor: 'rgba(123,97,255,0.7)',
                    borderColor: '#7B61FF',
                    borderWidth: 1,
                    borderRadius: 6
                }
            ]
        },
        options: {
            ...chartDefaults,
            plugins: {
                ...chartDefaults.plugins,
                legend: {
                    ...chartDefaults.plugins.legend,
                    position: 'top'
                }
            },
            scales: {
                x: {
                    stacked: true,
                    ticks: { color: '#8892a4', font: { family: 'Inter', size: 13, weight: 600 } },
                    grid: { display: false }
                },
                y: {
                    stacked: true,
                    title: { display: true, text: 'Revenue (₹ Lakhs)', color: '#5a6478', font: { family: 'Inter', size: 11 } },
                    ticks: { color: '#5a6478', font: { family: 'Inter', size: 11 } },
                    grid: { color: 'rgba(30,42,58,0.4)' }
                }
            }
        }
    });
}

// ===== USER GROWTH =====
function createUserChart(ctx) {
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Year 1', 'Year 2', 'Year 3'],
            datasets: [{
                label: 'Active Users',
                data: [50000, 250000, 500000],
                borderColor: '#00D4AA',
                backgroundColor: 'rgba(0,212,170,0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#00D4AA',
                pointBorderColor: '#0a0e17',
                pointBorderWidth: 3,
                pointRadius: 6,
                pointHoverRadius: 8
            }]
        },
        options: {
            ...chartDefaults,
            scales: {
                x: {
                    ticks: { color: '#8892a4', font: { family: 'Inter', size: 13, weight: 600 } },
                    grid: { display: false }
                },
                y: {
                    title: { display: true, text: 'Active Users', color: '#5a6478', font: { family: 'Inter', size: 11 } },
                    ticks: {
                        color: '#5a6478',
                        font: { family: 'Inter', size: 11 },
                        callback: function(value) {
                            if (value >= 1000) return (value / 1000) + 'K';
                            return value;
                        }
                    },
                    grid: { color: 'rgba(30,42,58,0.4)' }
                }
            }
        }
    });
}

// ===== COGS BREAKDOWN =====
function createCOGSChart(ctx) {
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Cloud Hosting', 'Communication', 'HRMS API', 'Payment Switch (×2 txns)'],
            datasets: [{
                label: 'Monthly Cost per User (₹)',
                data: [4.00, 5.00, 2.50, 7.00],
                backgroundColor: [
                    'rgba(0,212,170,0.7)',
                    'rgba(0,136,255,0.7)',
                    'rgba(123,97,255,0.7)',
                    'rgba(255,195,18,0.7)'
                ],
                borderColor: ['#00D4AA', '#0088FF', '#7B61FF', '#FFC312'],
                borderWidth: 1,
                borderRadius: 6
            }]
        },
        options: {
            ...chartDefaults,
            indexAxis: 'y',
            plugins: {
                ...chartDefaults.plugins,
                legend: { display: false }
            },
            scales: {
                x: {
                    title: { display: true, text: 'Cost (₹)', color: '#5a6478', font: { family: 'Inter', size: 11 } },
                    ticks: { color: '#5a6478', font: { family: 'Inter', size: 11 } },
                    grid: { color: 'rgba(30,42,58,0.4)' }
                },
                y: {
                    ticks: { color: '#8892a4', font: { family: 'Inter', size: 12 } },
                    grid: { display: false }
                }
            }
        }
    });
}

// ===== AUTO-INIT VISIBLE CHARTS =====
document.addEventListener('DOMContentLoaded', () => {
    // Try to render charts that are already visible
    document.querySelectorAll('canvas').forEach(canvas => {
        const rect = canvas.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            setTimeout(() => {
                if (typeof window.initChart === 'function') {
                    window.initChart(canvas.id);
                }
            }, 500);
        }
    });
});
