function getTransactions() {
    return JSON.parse(localStorage.getItem('ioclTransactions')) || [];
}

function saveTransactions(transactions) {
    localStorage.setItem('ioclTransactions', JSON.stringify(transactions));
}

function renderTransactions(transactionsToRender) {
    const tableBody = document.querySelector('#transactionTable tbody');
    const noTransactionsMessage = document.getElementById('noTransactionsMessage');
    tableBody.innerHTML = ''; // Clear existing rows

    if (transactionsToRender.length === 0) {
        noTransactionsMessage.style.display = 'block';
        return;
    }

    noTransactionsMessage.style.display = 'none';

    transactionsToRender.forEach(transaction => {
        const row = tableBody.insertRow();
        row.innerHTML = `
            <td>${transaction.id}</td>
            <td>${transaction.customerName}</td>
            <td>${transaction.vehicleNumber}</td>
            <td>${transaction.fuelType}</td>
            <td>${transaction.quantity.toFixed(2)}</td>
            <td>${transaction.pricePerLiter.toFixed(2)}</td>
            <td>${transaction.totalAmount.toFixed(2)}</td>
            <td>${transaction.dateTime}</td>
        `;
    });
}

function filterAndSortTransactions() {
    let transactions = getTransactions();
    const searchBar = document.getElementById('searchBar');
    const sortBy = document.getElementById('sortBy');

    // Filter
    const searchTerm = searchBar.value.toLowerCase();
    if (searchTerm) {
        transactions = transactions.filter(transaction =>
            transaction.customerName.toLowerCase().includes(searchTerm) ||
            transaction.vehicleNumber.toLowerCase().includes(searchTerm)
        );
    }

    // Sort
    const sortByKey = sortBy.value;
    transactions.sort((a, b) => {
        if (sortByKey === 'dateTime') {
            return new Date(b.dateTime).getTime() - new Date(a.dateTime).getTime(); // Newest first
        } else if (sortByKey === 'fuelType') {
            return a.fuelType.localeCompare(b.fuelType);
        } else if (sortByKey === 'totalAmount') {
            return b.totalAmount - a.totalAmount; // Highest first
        }
        return 0;
    });

    renderTransactions(transactions);
}

function clearAllTransactions() {
    if (confirm('Are you sure you want to clear all transaction history? This action cannot be undone.')) {
        localStorage.removeItem('ioclTransactions');
        filterAndSortTransactions(); // Re-render with empty data
        alert('All transaction history has been cleared.');
    }
}

function exportToCsv() {
    const transactions = getTransactions();
    if (transactions.length === 0) {
        alert('No transactions to export.');
        return;
    }

    const headers = ["ID", "Customer Name", "Vehicle Number", "Fuel Type", "Quantity (Liters)", "Price per Liter (₹)", "Total (₹)", "Date & Time"];
    const rows = transactions.map(t => [
        t.id,
        `"${t.customerName}"`, 
        `"${t.vehicleNumber}"`, 
        t.fuelType,
        t.quantity.toFixed(2),
        t.pricePerLiter.toFixed(2),
        t.totalAmount.toFixed(2),
        `"${t.dateTime}"`
    ]);

    let csvContent = headers.join(",") + "\n";
    rows.forEach(rowArray => {
        csvContent += rowArray.join(",") + "\n";
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'iocl_transactions.csv';
    link.click();
    URL.revokeObjectURL(link.href);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    const searchBar = document.getElementById('searchBar');
    const sortBy = document.getElementById('sortBy');
    const clearHistoryBtn = document.getElementById('clearHistoryBtn');
    const exportExcelBtn = document.getElementById('exportExcelBtn'); // New

    if (searchBar) {
        searchBar.addEventListener('input', filterAndSortTransactions);
    }
    if (sortBy) {
        sortBy.addEventListener('change', filterAndSortTransactions);
    }
    if (clearHistoryBtn) {
        clearHistoryBtn.addEventListener('click', clearAllTransactions);
    }
    if (exportExcelBtn) { // New
        exportExcelBtn.addEventListener('click', exportToCsv);
    }

    // Initial render
    filterAndSortTransactions();
});