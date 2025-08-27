const FUEL_PRICES = {
    Petrol: 100,
    Diesel: 90
};

function calculateTotal() {
    const fuelType = document.getElementById('fuelType').value;
    const quantity = parseFloat(document.getElementById('quantity').value);
    const pricePerLiterDisplay = document.getElementById('pricePerLiterDisplay');
    const totalAmountDisplay = document.getElementById('totalAmountDisplay');

    let pricePerLiter = 0;
    if (fuelType && FUEL_PRICES[fuelType]) {
        pricePerLiter = FUEL_PRICES[fuelType];
    }

    pricePerLiterDisplay.textContent = `₹${pricePerLiter.toFixed(2)}`;

    if (!isNaN(quantity) && quantity > 0 && pricePerLiter > 0) {
        const totalAmount = quantity * pricePerLiter;
        totalAmountDisplay.textContent = `₹${totalAmount.toFixed(2)}`;
    } else {
        totalAmountDisplay.textContent = `₹0.00`;
    }
    calculateEstimatedDistance();
}

function calculateEstimatedDistance() {
    const quantity = parseFloat(document.getElementById('quantity').value);
    const mileage = parseFloat(document.getElementById('mileage').value);
    const estimatedDistanceHint = document.getElementById('estimatedDistanceHint');

    if (!isNaN(quantity) && quantity > 0 && !isNaN(mileage) && mileage > 0) {
        const estimatedDistance = quantity * mileage;
        estimatedDistanceHint.textContent = `With ${quantity.toFixed(2)} liters, your vehicle can run approximately ${estimatedDistance.toFixed(2)} km.`;
    } else {
        estimatedDistanceHint.textContent = '';
    }
}

function suggestFuelType() {
    const vehicleNumber = document.getElementById('vehicleNumber').value.trim().toUpperCase();
    const fuelTypeSelect = document.getElementById('fuelType');
    const transactions = JSON.parse(localStorage.getItem('ioclTransactions')) || [];

    if (vehicleNumber) {
        // Find the last transaction for this vehicle
        const lastTransaction = transactions.slice().reverse().find(t => t.vehicleNumber.toUpperCase() === vehicleNumber);
        if (lastTransaction) {
            fuelTypeSelect.value = lastTransaction.fuelType;
            calculateTotal(); // Recalculate total based on suggested fuel type
        }
    }
}

function validateForm() {
    let isValid = true;
    const customerName = document.getElementById('customerName');
    const vehicleNumber = document.getElementById('vehicleNumber');
    const fuelType = document.getElementById('fuelType');
    const quantity = document.getElementById('quantity');

    // Clear previous errors
    document.querySelectorAll('.error-message').forEach(span => span.textContent = '');

    if (customerName.value.trim() === '') {
        document.getElementById('customerNameError').textContent = 'Customer Name is required.';
        isValid = false;
    }
    if (vehicleNumber.value.trim() === '') {
        document.getElementById('vehicleNumberError').textContent = 'Vehicle Number is required.';
        isValid = false;
    }
    if (fuelType.value === '') {
        document.getElementById('fuelTypeError').textContent = 'Fuel Type is required.';
        isValid = false;
    }
    if (isNaN(parseFloat(quantity.value)) || parseFloat(quantity.value) <= 0) {
        document.getElementById('quantityError').textContent = 'Quantity must be a positive number.';
        isValid = false;
    }

    return isValid;
}

function saveTransaction(event) {
    event.preventDefault(); // Prevent default form submission

    if (!validateForm()) {
        return;
    }

    const customerName = document.getElementById('customerName').value;
    const vehicleNumber = document.getElementById('vehicleNumber').value;
    const fuelType = document.getElementById('fuelType').value;
    const quantity = parseFloat(document.getElementById('quantity').value);
    const mileage = parseFloat(document.getElementById('mileage').value) || 0; // Get mileage, default to 0 if not entered
    const markAsRegular = document.getElementById('markAsRegular').checked;

    const pricePerLiter = FUEL_PRICES[fuelType];
    const totalAmount = quantity * pricePerLiter;
    const dateTime = new Date().toLocaleString();

    // Get existing transactions or initialize an empty array
    const transactions = JSON.parse(localStorage.getItem('ioclTransactions')) || [];

    // Generate a simple unique ID (for simulation purposes)
    const id = transactions.length > 0 ? Math.max(...transactions.map(t => t.id)) + 1 : 1;

    const newTransaction = {
        id,
        customerName,
        vehicleNumber,
        fuelType,
        quantity,
        pricePerLiter,
        totalAmount,
        dateTime,
        mileage // Save mileage with transaction
    };

    transactions.push(newTransaction);
    localStorage.setItem('ioclTransactions', JSON.stringify(transactions));

    // Handle Regular Customers
    if (markAsRegular) {
        let regularCustomers = JSON.parse(localStorage.getItem('ioclRegularCustomers')) || {};
        const customerKey = vehicleNumber.toUpperCase(); // Use vehicle number as unique key

        if (regularCustomers[customerKey]) {
            regularCustomers[customerKey].totalVisits++;
        } else {
            regularCustomers[customerKey] = {
                customerName: customerName,
                vehicleNumber: vehicleNumber,
                totalVisits: 1
            };
        }
        localStorage.setItem('ioclRegularCustomers', JSON.stringify(regularCustomers));
    }

    alert('Transaction saved successfully!');
    clearForm();
}

function clearForm() {
    document.getElementById('transactionForm').reset();
    document.getElementById('pricePerLiterDisplay').textContent = '₹0.00';
    document.getElementById('totalAmountDisplay').textContent = '₹0.00';
    document.getElementById('estimatedDistanceHint').textContent = ''; // Clear hint
    document.querySelectorAll('.error-message').forEach(span => span.textContent = '');
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    const fuelTypeElement = document.getElementById('fuelType');
    const quantityElement = document.getElementById('quantity');
    const mileageElement = document.getElementById('mileage'); // New
    const vehicleNumberElement = document.getElementById('vehicleNumber'); // New
    const transactionForm = document.getElementById('transactionForm');
    const clearFormBtn = document.getElementById('clearFormBtn');

    if (fuelTypeElement) {
        fuelTypeElement.addEventListener('change', calculateTotal);
    }
    if (quantityElement) {
        quantityElement.addEventListener('input', calculateTotal);
    }
    if (mileageElement) { // New
        mileageElement.addEventListener('input', calculateEstimatedDistance);
    }
    if (vehicleNumberElement) { // New
        vehicleNumberElement.addEventListener('input', suggestFuelType);
    }
    if (transactionForm) {
        transactionForm.addEventListener('submit', saveTransaction);
    }
    if (clearFormBtn) {
        clearFormBtn.addEventListener('click', clearForm);
    }

    // Initial calculation in case of pre-filled values (e.g., browser autofill)
    calculateTotal();
});