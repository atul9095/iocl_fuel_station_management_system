/*************************************************************
 * 🚀 Card 1: Get Transactions Data (from Local Storage)
 *************************************************************/
function getTransactions() {
    return JSON.parse(localStorage.getItem('ioclTransactions')) || [];
}

/*************************************************************
 * 🚀 Card 2: KPI Summary (Transactions, Petrol, Diesel, Revenue)
 *************************************************************/
function calculateSummaryStatistics(transactions) {
    let totalTransactions = transactions.length;
    let totalPetrolSold = 0;
    let totalDieselSold = 0;
    let totalRevenue = 0;

    // Loop through transactions and calculate totals
    transactions.forEach(transaction => {
        totalRevenue += transaction.totalAmount;
        if (transaction.fuelType === 'Petrol') {
            totalPetrolSold += transaction.quantity;
        } else if (transaction.fuelType === 'Diesel') {
            totalDieselSold += transaction.quantity;
        }
    });

    // Update KPI card values in DOM
    document.getElementById('totalTransactions').textContent = totalTransactions;
    document.getElementById('totalPetrolSold').textContent = totalPetrolSold.toFixed(2);
    document.getElementById('totalDieselSold').textContent = totalDieselSold.toFixed(2);
    document.getElementById('totalRevenue').textContent = totalRevenue.toFixed(2);

    return { totalPetrolSold, totalDieselSold, totalRevenue };
}

/*************************************************************
 * 🚀 Card 3: Fuel Sales Share (Pie Chart)
 *************************************************************/
function prepareFuelShareData(totalPetrolSold, totalDieselSold) {
    return {
        labels: ['Petrol', 'Diesel'],
        datasets: [{
            data: [totalPetrolSold, totalDieselSold],
            backgroundColor: ['#c60021', '#007bff'], // IOCL Red, Bootstrap Blue
            hoverOffset: 4
        }]
    };
}

function renderFuelShareChart(chartData) {
    const ctx = document.getElementById('fuelShareChart').getContext('2d');
    new Chart(ctx, {
        type: 'pie',
        data: chartData,
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: 'Fuel Sales Share (Petrol vs Diesel)'
                }
            }
        },
    });
}

/*************************************************************
 * 🚀 Card 4: Daily Sales (Bar Chart)
 *************************************************************/
function prepareDailySalesData(transactions) {
    const dailySales = {};

    transactions.forEach(transaction => {
        const date = new Date(transaction.dateTime).toLocaleDateString(); // Extract only date
        if (!dailySales[date]) {
            dailySales[date] = 0;
        }
        dailySales[date] += transaction.quantity;
    });

    const dates = Object.keys(dailySales).sort((a, b) => new Date(a) - new Date(b));
    const quantities = dates.map(date => dailySales[date]);

    return {
        labels: dates,
        datasets: [{
            label: 'Liters Sold',
            data: quantities,
            backgroundColor: '#ffcc00', // Golden yellow
            borderColor: '#e6b800',
            borderWidth: 1
        }]
    };
}

function renderDailySalesChart(chartData) {
    const ctx = document.getElementById('dailySalesChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: chartData,
        options: {
            responsive: true,
            plugins: {
                legend: { display: false },
                title: {
                    display: true,
                    text: 'Daily Fuel Sales (Liters)'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: { display: true, text: 'Liters' }
                },
                x: {
                    title: { display: true, text: 'Date' }
                }
            }
        },
    });
}

/*************************************************************
 * 🚀 INIT: Load all Cards when Dashboard Opens
 *************************************************************/
document.addEventListener('DOMContentLoaded', () => {
    const transactions = getTransactions();

    // Update KPI card values
    const { totalPetrolSold, totalDieselSold } = calculateSummaryStatistics(transactions);

    // Render charts
    const fuelShareData = prepareFuelShareData(totalPetrolSold, totalDieselSold);
    renderFuelShareChart(fuelShareData);

    const dailySalesData = prepareDailySalesData(transactions);
    renderDailySalesChart(dailySalesData);
});
