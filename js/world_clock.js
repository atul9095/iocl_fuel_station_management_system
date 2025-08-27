document.addEventListener('DOMContentLoaded', () => {
    const countryInput = document.getElementById('countryInput');
    const addClockBtn = document.getElementById('addClockBtn');
    const clockGrid = document.getElementById('clockGrid');

    let timezones = [];
    let activeClocks = {};

    // Fetch all timezones
    async function fetchTimezones() {
        try {
            const response = await fetch('http://worldtimeapi.org/api/timezone');
            timezones = await response.json();
        } catch (error) {
            console.error('Error fetching timezones:', error);
        }
    }

    // Find timezone by country
    function findTimezone(country) {
        const lowerCaseCountry = country.toLowerCase();
        // Simple mapping for common countries, can be expanded
        const countryTimezoneMap = {
            'usa': 'America/New_York',
            'uk': 'Europe/London',
            'india': 'Asia/Kolkata',
            'japan': 'Asia/Tokyo',
            'australia': 'Australia/Sydney',
            // Add more mappings as needed
        };

        if (countryTimezoneMap[lowerCaseCountry]) {
            return countryTimezoneMap[lowerCaseCountry];
        }

        // Search in the full list
        return timezones.find(tz => tz.toLowerCase().includes(lowerCaseCountry));
    }

    // Create a new clock
    async function createClock(timezone) {
        if (!timezone || activeClocks[timezone]) {
            alert('Invalid country or clock already exists.');
            return;
        }

        try {
            const response = await fetch(`http://worldtimeapi.org/api/timezone/${timezone}`);
            const data = await response.json();

            const clockElement = document.createElement('div');
            clockElement.className = 'clock';
            clockElement.dataset.timezone = timezone;

            const city = timezone.split('/').pop().replace(/_/g, ' ');

            clockElement.innerHTML = `
                <button class="delete-btn">&times;</button>
                <h3>${city}</h3>
                <div class="time"></div>
                <div class="date"></div>
            `;

            clockGrid.appendChild(clockElement);
            activeClocks[timezone] = setInterval(() => updateClock(clockElement, data.utc_offset), 1000);

            // Initial update
            updateClock(clockElement, data.utc_offset);

            // Add delete functionality
            clockElement.querySelector('.delete-btn').addEventListener('click', () => {
                clearInterval(activeClocks[timezone]);
                delete activeClocks[timezone];
                clockElement.remove();
            });

        } catch (error) {
            console.error('Error creating clock:', error);
            alert('Could not find time for the specified country.');
        }
    }

    // Update clock time
    function updateClock(clockElement, utcOffset) {
        const now = new Date();
        const localTime = now.getTime();
        const localOffset = now.getTimezoneOffset() * 60000;
        const utc = localTime + localOffset;
        const targetTime = new Date(utc + (1000 * parseInt(utcOffset)));

        const timeString = targetTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        const dateString = targetTime.toLocaleDateString([], { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

        clockElement.querySelector('.time').textContent = timeString;
        clockElement.querySelector('.date').textContent = dateString;
    }

    // Event listener for adding a clock
    addClockBtn.addEventListener('click', () => {
        const country = countryInput.value.trim();
        if (country) {
            const timezone = findTimezone(country);
            createClock(timezone);
            countryInput.value = '';
        }
    });

    // Initialize
    fetchTimezones();
});
