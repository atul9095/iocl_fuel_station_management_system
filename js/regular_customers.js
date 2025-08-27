function getRegularCustomers() {
    return JSON.parse(localStorage.getItem('ioclRegularCustomers')) || {};
}

function renderRegularCustomers() {
    const tableBody = document.querySelector('#regularCustomersTable tbody');
    const noRegularCustomersMessage = document.getElementById('noRegularCustomersMessage');
    tableBody.innerHTML = ''; // Clear existing rows

    const regularCustomers = getRegularCustomers();
    const customerKeys = Object.keys(regularCustomers);

    if (customerKeys.length === 0) {
        noRegularCustomersMessage.style.display = 'block';
        return;
    }

    noRegularCustomersMessage.style.display = 'none';

    // Sort by total visits (descending)
    const sortedCustomers = customerKeys.map(key => regularCustomers[key])
                                        .sort((a, b) => b.totalVisits - a.totalVisits);

    sortedCustomers.forEach(customer => {
        const row = tableBody.insertRow();
        row.innerHTML = `
            <td>${customer.customerName}</td>
            <td>${customer.vehicleNumber}</td>
            <td>${customer.totalVisits}</td>
        `;
    });
}

// Event Listener
document.addEventListener('DOMContentLoaded', () => {
    renderRegularCustomers();
});
